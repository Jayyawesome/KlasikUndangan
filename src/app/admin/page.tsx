import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { redirect } from "next/navigation";
import { formatPrice, packages, templates } from "@/lib/data";
import { createClient } from "@/lib/supabase-server";

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const adminEmails = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);

  if (!user?.email || !adminEmails.includes(user.email.toLowerCase())) {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen bg-[#f7f4ee] px-4 py-8 text-stone-950 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <Link href="/" className="text-sm font-medium text-stone-500">Elegant Invite</Link>
        <div className="mt-4 flex items-center gap-3">
          <ShieldCheck className="h-8 w-8 text-rose-700" />
          <h1 className="font-serif text-5xl leading-tight sm:text-6xl">Admin Studio</h1>
        </div>
        <p className="mt-3 max-w-2xl text-lg leading-8 text-stone-600">Manage packages, templates, and launch content. In production, protect this route with a `profiles.role = admin` check.</p>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xl shadow-stone-900/5">
            <h2 className="font-serif text-3xl">Templates</h2>
            <div className="mt-5 space-y-3">
              {templates.map((template) => (
                <div key={template.slug} className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
                  <p className="font-medium">{template.name}</p>
                  <p className="text-sm text-stone-500">{template.style} - {template.colorTags.join(", ")}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xl shadow-stone-900/5">
            <h2 className="font-serif text-3xl">Packages</h2>
            <div className="mt-5 space-y-3">
              {packages.map((tier) => (
                <div key={tier.id} className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
                  <p className="font-medium">{tier.name} - {formatPrice(tier.priceCents)}</p>
                  <p className="text-sm text-stone-500">{tier.features.length} features</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
