import { NextResponse } from "next/server";
import { createChipPurchase, isChipConfigured } from "@/lib/chip";
import { demoInvitation, packages } from "@/lib/data";
import { coupleNameFromInvitation } from "@/lib/invitation-mappers";
import { createClient } from "@/lib/supabase-server";
import { appUrl } from "@/lib/utils";

export async function POST(req: Request) {
  const { packageId, templateSlug } = await req.json();
  const tier = packages.find((item) => item.id === packageId);

  if (!tier) {
    return NextResponse.json({ error: "Unknown package." }, { status: 400 });
  }

  if (!isChipConfigured()) {
    return NextResponse.json({
      error: "CHIP is not configured yet. Add CHIP_SECRET_KEY, CHIP_BRAND_ID, and CHIP_API_URL to .env.local.",
    }, { status: 503 });
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) {
    return NextResponse.json({ error: "Please sign in before checkout." }, { status: 401 });
  }

  const [{ data: template }, { data: packageRow }] = await Promise.all([
    supabase.from("templates").select("id").eq("slug", templateSlug ?? demoInvitation.templateSlug).single(),
    supabase.from("packages").select("id").eq("name", tier.name).single(),
  ]);

  const slug = `${demoInvitation.slug}-${crypto.randomUUID().slice(0, 6)}`;
  const invitationData = {
    ...demoInvitation,
    id: "",
    slug,
    templateSlug: templateSlug ?? demoInvitation.templateSlug,
    packageName: tier.name,
  };

  const { data: invitation, error: invitationError } = await supabase
    .from("invitations")
    .insert({
      user_id: user.id,
      template_id: template?.id ?? null,
      package_id: packageRow?.id ?? null,
      slug,
      status: "pending_payment",
      couple_name: coupleNameFromInvitation(invitationData),
      data: invitationData,
    })
    .select("id, slug")
    .single();

  if (invitationError) {
    return NextResponse.json({ error: invitationError.message }, { status: 400 });
  }

  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      user_id: user.id,
      invitation_id: invitation.id,
      package_id: packageRow?.id ?? null,
      amount_cents: tier.priceCents,
      currency: "myr",
      provider: "chip",
      status: "pending",
    })
    .select("id")
    .single();

  if (orderError) {
    return NextResponse.json({ error: orderError.message }, { status: 400 });
  }

  try {
    const purchase = await createChipPurchase({
      client: {
        email: user.email,
        full_name: user.user_metadata?.full_name ?? user.email,
      },
      purchase: {
        products: [
          {
            name: `Elegant Invite - ${tier.name}`,
            price: tier.priceCents,
          },
        ],
        currency: "MYR",
        reference: order.id,
        success_redirect: appUrl(`/checkout/success?order_id=${order.id}`),
        failure_redirect: appUrl("/checkout/cancel"),
        cancel_redirect: appUrl("/checkout/cancel"),
        success_callback: appUrl("/api/chip/webhook"),
        send_receipt: true,
        platform: "web",
        creator_agent: "elegant-invite",
        payment_method_whitelist: ["fpx", "mastercard", "visa", "duitnow_qr", "razer_tng"],
      },
    });

    await supabase
      .from("orders")
      .update({
        provider_session_id: purchase.id,
      })
      .eq("id", order.id)
      .eq("user_id", user.id);

    if (!purchase.checkout_url) {
      return NextResponse.json({ error: "CHIP did not return a checkout URL." }, { status: 502 });
    }

    return NextResponse.json({ url: purchase.checkout_url });
  } catch (error) {
    await supabase
      .from("orders")
      .update({ status: "failed" })
      .eq("id", order.id)
      .eq("user_id", user.id);

    return NextResponse.json({
      error: error instanceof Error ? error.message : "Could not create CHIP payment.",
    }, { status: 502 });
  }
}
