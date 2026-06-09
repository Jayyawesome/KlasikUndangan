import Link from "next/link";
import { Search, SlidersHorizontal } from "lucide-react";
import { SiteNav } from "@/components/SiteNav";
import { templates } from "@/lib/data";

export default function CatalogPage() {
  return (
    <main className="min-h-screen bg-[#f7f4ee] text-stone-950">
      <SiteNav />
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6">
        <Header />
        <div className="mt-10 grid gap-8 lg:grid-cols-[260px_1fr]">
          <aside className="h-fit rounded-3xl border border-stone-200 bg-white p-5 shadow-sm lg:sticky lg:top-5">
            <div className="flex items-center gap-2 text-sm font-medium">
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </div>
            <div className="mt-5 space-y-5 text-sm text-stone-600">
              <Filter title="Style" items={["Minimalist", "Modern", "Ornate", "Floral", "Luxury", "Traditional", "Rustic", "Islamic", "Watercolor"]} />
              <Filter title="Color" items={["Ivory", "Gold", "Champagne", "Sage", "Blush", "Black", "Blue", "Terracotta", "Pearl"]} />
            </div>
          </aside>

          <section>
            <label className="flex min-h-12 items-center gap-3 rounded-full border border-stone-200 bg-white px-4 text-sm text-stone-500 shadow-sm">
              <Search className="h-4 w-4" />
              <input className="w-full bg-transparent outline-none" placeholder="Search minimalist, floral, sage..." />
            </label>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {templates.map((template) => (
                <Link key={template.slug} href={`/templates/${template.slug}`} className="group overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-900/10">
                  <div className={`flex aspect-[4/5] items-center justify-center bg-gradient-to-br ${template.palette} p-8 text-center`}>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rose-800">{template.style}</p>
                      <h2 className="mt-5 text-balance font-serif text-5xl leading-none">{template.name}</h2>
                      <p className="mt-5 text-sm leading-6 text-stone-600">{template.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-5">
                    <div>
                      <h3 className="font-serif text-2xl">{template.name}</h3>
                      <p className="text-sm text-stone-500">{template.colorTags.join(", ")}</p>
                    </div>
                    <span className="rounded-full border border-stone-300 px-3 py-1 text-xs uppercase tracking-[0.18em]">Try</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

function Header() {
  return (
    <header className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-rose-800">Design library</p>
        <h1 className="mt-4 text-balance font-serif text-5xl leading-tight sm:text-6xl">Template Catalog</h1>
        <p className="mt-3 max-w-2xl text-lg leading-8 text-stone-600">Start with a polished wedding layout, personalize names, then sell the full digital invitation link.</p>
      </div>
      <Link href="/i/aisyah-hakim" className="inline-flex min-h-11 items-center rounded-full border border-stone-300 bg-white px-5 text-sm font-medium shadow-sm transition hover:border-stone-400">Live sample</Link>
    </header>
  );
}

function Filter({ title, items }: { title: string; items: string[] }) {
  return (
    <fieldset>
      <legend className="mb-3 font-medium text-stone-900">{title}</legend>
      <div className="space-y-2">
        {items.map((item) => (
          <label key={item} className="flex min-h-9 items-center gap-2">
            <input type="checkbox" defaultChecked className="accent-amber-700" />
            {item}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
