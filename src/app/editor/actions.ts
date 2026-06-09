"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { type InvitationData } from "@/lib/data";
import { coupleNameFromInvitation } from "@/lib/invitation-mappers";
import { createClient } from "@/lib/supabase-server";

export async function saveInvitation(invitationId: string, invitation: InvitationData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth");
  }

  const { error } = await supabase
    .from("invitations")
    .update({
      couple_name: coupleNameFromInvitation(invitation),
      data: invitation,
      updated_at: new Date().toISOString(),
    })
    .eq("id", invitationId)
    .eq("user_id", user.id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
  revalidatePath(`/editor/${invitationId}`);
  revalidatePath(`/i/${invitation.slug}`);
}

export async function publishInvitation(invitationId: string, invitation: InvitationData) {
  await saveInvitation(invitationId, invitation);
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth");
  }

  const { error } = await supabase
    .from("invitations")
    .update({
      status: "published",
      published_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", invitationId)
    .eq("user_id", user.id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
  revalidatePath(`/editor/${invitationId}`);
  revalidatePath(`/i/${invitation.slug}`);
}

export async function unpublishInvitation(invitationId: string, slug: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth");
  }

  const { error } = await supabase
    .from("invitations")
    .update({
      status: "draft",
      updated_at: new Date().toISOString(),
    })
    .eq("id", invitationId)
    .eq("user_id", user.id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard");
  revalidatePath(`/editor/${invitationId}`);
  revalidatePath(`/i/${slug}`);
}
