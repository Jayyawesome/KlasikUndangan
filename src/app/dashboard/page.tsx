import Link from "next/link";
import { Edit3, Eye, Plus } from "lucide-react";
import { redirect } from "next/navigation";
import { createDemoInvitation } from "@/app/dashboard/actions";
import { createClient } from "@/lib/supabase-server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth");
  }

  const { data: invitations, error } = await supabase
    .from("invitations")
    .select("id, slug, status, couple_name, updated_at")
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (
    <main className="min-h-screen bg-[#f7f4ee] px-4 py-8 text-stone-950 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <Link href="/" className="text-sm font-medium text-stone-500">Elegant Invite</Link>
            <h1 className="mt-4 font-serif text-5xl leading-tight sm:text-6xl">Dashboard</h1>
            <p className="mt-3 max-w-2xl text-stone-600">Create, edit, and publish customer invitation links from one studio workspace.</p>
          </div>
          <form action={createDemoInvitation}>
            <button className="inline-flex min-h-12 items-center gap-2 rounded-full bg-stone-950 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-stone-800">
              <Plus className="h-4 w-4" /> New invitation
            </button>
          </form>
        </div>

        <section className="mt-10 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xl shadow-stone-900/5">
          <div className="grid grid-cols-1 gap-4 border-b border-stone-200 p-5 text-sm text-stone-500 md:grid-cols-[1fr_160px_220px]">
            <span>Invitation</span>
            <span>Status</span>
            <span>Actions</span>
          </div>
          {invitations.length === 0 ? (
            <div className="p-8 text-sm text-stone-600">
              No invitations yet. Create one to test real Supabase reads and writes.
            </div>
          ) : (
            invitations.map((invitation) => (
              <div key={invitation.id} className="grid grid-cols-1 gap-4 border-b border-stone-100 p-5 last:border-b-0 md:grid-cols-[1fr_160px_220px] md:items-center">
                <div>
                  <h2 className="font-serif text-3xl">{invitation.couple_name ?? "Untitled invitation"}</h2>
                  <p className="text-sm text-stone-500">/{invitation.slug}</p>
                </div>
                <span className={`w-fit rounded-full px-3 py-1 text-sm capitalize ${statusClass(invitation.status)}`}>{invitation.status.replace("_", " ")}</span>
                <div className="flex gap-2">
                  <Link href={`/editor/${invitation.id}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-stone-300 px-4 text-sm font-medium transition hover:border-stone-400">
                    <Edit3 className="h-4 w-4" /> Edit
                  </Link>
                  <Link href={`/i/${invitation.slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-stone-950 px-4 text-sm font-medium text-white transition hover:bg-stone-800">
                    <Eye className="h-4 w-4" /> View
                  </Link>
                </div>
              </div>
            ))
          )}
        </section>
      </div>
    </main>
  );
}

function statusClass(status: string) {
  if (status === "published") {
    return "bg-emerald-50 text-emerald-800";
  }

  if (status === "pending_payment") {
    return "bg-amber-50 text-amber-800";
  }

  return "bg-stone-100 text-stone-700";
}
