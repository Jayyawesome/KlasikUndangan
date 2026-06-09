import { notFound } from "next/navigation";
import { PublicInvitationExperience } from "@/components/PublicInvitationExperience";
import { demoInvitation } from "@/lib/data";
import { invitationDataFromRow } from "@/lib/invitation-mappers";
import { createClient } from "@/lib/supabase-server";

export default async function PublicInvitationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: row } = await supabase
    .from("invitations")
    .select("id, slug, status, data")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (!row && slug !== demoInvitation.slug) {
    notFound();
  }

  const invitation = row ? invitationDataFromRow(row) : demoInvitation;

  return <PublicInvitationExperience invitation={invitation} />;
}
