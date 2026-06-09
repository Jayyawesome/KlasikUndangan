import { NextResponse } from "next/server";
import { extractChipPurchaseId, isChipPaidEvent } from "@/lib/chip";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export async function POST(req: Request) {
  const payload = await req.json();
  const purchaseId = extractChipPurchaseId(payload);

  if (!purchaseId) {
    return NextResponse.json({ error: "Missing CHIP purchase id." }, { status: 400 });
  }

  if (!process.env.SUPABASE_SECRET_KEY) {
    return NextResponse.json({
      error: "SUPABASE_SECRET_KEY is required for CHIP payment fulfillment.",
    }, { status: 503 });
  }

  const supabase = getSupabaseAdmin();

  if (isChipPaidEvent(payload)) {
    const { data: order, error } = await supabase
      .from("orders")
      .update({
        status: "paid",
        provider_payment_id: purchaseId,
      })
      .eq("provider", "chip")
      .eq("provider_session_id", purchaseId)
      .select("id, invitation_id")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    if (order?.invitation_id) {
      await supabase
        .from("invitations")
        .update({
          status: "draft",
          updated_at: new Date().toISOString(),
        })
        .eq("id", order.invitation_id);
    }
  }

  return NextResponse.json({ received: true });
}
