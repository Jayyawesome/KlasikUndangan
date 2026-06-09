import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckoutButton } from "@/components/CheckoutButton";
import { InvitationCard } from "@/components/InvitationCard";
import { demoInvitation, formatPrice, getTemplate, packages, templates } from "@/lib/data";

export function generateStaticParams() {
  return templates.map((template) => ({ slug: template.slug }));
}

export default async function TemplatePreviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const template = getTemplate(slug);

  if (!template) {
    notFound();
  }

  const invitation = { ...demoInvitation, templateSlug: template.slug };

  return (
    <main className="min-h-screen bg-[#f7f4ee] px-4 py-8 text-stone-950 sm:px-6">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,1fr)_430px]">
        <section>
          <Link href="/catalog" className="text-sm font-medium text-stone-500">Back to catalog</Link>
          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.22em] text-rose-800">{template.style}</p>
          <h1 className="mt-3 text-balance font-serif text-5xl leading-tight sm:text-6xl">{template.name}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-600">{template.description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/studio" className="inline-flex min-h-11 items-center rounded-full bg-stone-950 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-stone-800">
              Customize in Studio
            </Link>
            <Link href="/catalog" className="inline-flex min-h-11 items-center rounded-full border border-stone-300 bg-white px-5 text-sm font-medium text-stone-800 shadow-sm transition hover:border-stone-400">
              Browse catalog
            </Link>
          </div>

          <div className="mt-8 rounded-3xl border border-stone-200 bg-white p-6 shadow-xl shadow-stone-900/5">
            <h2 className="font-serif text-3xl">Choose package</h2>
            <div className="mt-5 grid gap-4">
              {packages.map((tier) => (
                <div key={tier.id} className="flex flex-col justify-between gap-4 rounded-2xl border border-stone-200 bg-stone-50 p-4 md:flex-row md:items-center">
                  <div>
                    <h3 className="font-medium">{tier.name} - {formatPrice(tier.priceCents)}</h3>
                    <p className="mt-1 text-sm text-stone-600">{tier.summary}</p>
                  </div>
                  <CheckoutButton packageId={tier.id} templateSlug={template.slug} label="Checkout" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="lg:sticky lg:top-6">
          <InvitationCard invitation={invitation} compact />
        </div>
      </div>
    </main>
  );
}
