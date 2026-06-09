import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { EditorForm } from "@/components/EditorForm";
import { InvitationCard } from "@/components/InvitationCard";
import { invitationDataFromRow } from "@/lib/invitation-mappers";
import { createClient } from "@/lib/supabase-server";

export default async function EditorPage({ params }: { params: Promise<{ invitationId: string }> }) {
  const { invitationId } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth");
  }

  const { data: row, error } = await supabase
    .from("invitations")
    .select("id, slug, data")
    .eq("id", invitationId)
    .eq("user_id", user.id)
    .single();

  if (error || !row) {
    notFound();
  }

  const invitation = invitationDataFromRow(row);

  return (
    <main className="min-h-screen bg-[#f7f4ee] px-4 py-8 text-stone-950 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <Link href="/dashboard" className="text-sm font-medium text-stone-500">Back to dashboard</Link>
        <h1 className="mt-4 font-serif text-5xl leading-tight sm:text-6xl">Invitation Editor</h1>
        <p className="mt-3 max-w-2xl text-lg leading-8 text-stone-600">Edit structured content while the template preserves spacing, typography, and mobile elegance.</p>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_430px]">
          <EditorForm invitationId={invitationId} initialInvitation={invitation} />
          <div className="lg:sticky lg:top-6">
            <InvitationCard invitation={invitation} compact />
          </div>
        </div>
      </div>
    </main>
  );
}
