"use server";

import { redirect } from "next/navigation";
import { demoInvitation } from "@/lib/data";
import { coupleNameFromInvitation } from "@/lib/invitation-mappers";
import { createClient } from "@/lib/supabase-server";

export async function createDemoInvitation() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth");
  }

  const [{ data: template }, { data: tier }] = await Promise.all([
    supabase.from("templates").select("id").eq("slug", demoInvitation.templateSlug).single(),
    supabase.from("packages").select("id").eq("name", demoInvitation.packageName).single(),
  ]);

  const slug = `${demoInvitation.slug}-${crypto.randomUUID().slice(0, 6)}`;
  const { data: invitation, error } = await supabase
    .from("invitations")
    .insert({
      user_id: user.id,
      template_id: template?.id ?? null,
      package_id: tier?.id ?? null,
      slug,
      status: "draft",
      couple_name: coupleNameFromInvitation(demoInvitation),
      data: { ...demoInvitation, id: "", slug },
    })
    .select("id")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  redirect(`/editor/${invitation.id}`);
}
