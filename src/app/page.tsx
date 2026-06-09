import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CalendarDays,
  Gift,
  MapPin,
  MessageCircle,
  Palette,
  Phone,
  Sparkles,
} from "lucide-react";
import { CheckoutButton } from "@/components/CheckoutButton";
import { InvitationCard } from "@/components/InvitationCard";
import { SiteNav } from "@/components/SiteNav";
import { demoInvitation, formatPrice, packages, templates } from "@/lib/data";
import {
  RevealOnScroll,
  RevealStagger,
} from "@/components/motion/RevealOnScroll";
import {
  HeroEntrance,
  HeroImageReveal,
} from "@/components/motion/HeroEntrance";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50">
      {/* ═══════ SECTION 1: HERO ═══════ */}
      <section className="relative min-h-[100dvh] overflow-hidden">
        {/* hero background image */}
        <HeroImageReveal className="absolute inset-0">
          <Image
            src="/hero-wedding.png"
            alt="Malaysian couple in traditional wedding attire during golden hour"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </HeroImageReveal>

        {/* gradient overlay: left-heavy for text readability */}
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(9,9,11,0.92)_0%,rgba(9,9,11,0.72)_40%,rgba(9,9,11,0.28)_70%,rgba(9,9,11,0.12)_100%)]" />

        {/* nav */}
        <div className="relative z-10">
          <SiteNav inverse />
        </div>

        {/* hero content: left-aligned, asymmetric split */}
        <div className="relative z-10 mx-auto flex max-w-[1400px] items-end px-6 pb-20 pt-12 md:min-h-[calc(100dvh-80px)] md:items-center md:pb-24">
          <HeroEntrance className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-emerald-400">
              Digital wedding studio
            </p>
            <h1 className="mt-6 text-4xl leading-[1.05] tracking-tighter text-white md:text-5xl lg:text-6xl">
              Publish your wedding invitation page tonight.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-300">
              Mobile-first cards with RSVP, wishes, gallery, countdown, maps,
              music, and money gift built in.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/catalog"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 text-sm font-semibold text-zinc-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400 active:scale-[0.98]"
              >
                Browse templates
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/i/aisyah-hakim"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-zinc-600 bg-zinc-900/60 px-6 text-sm font-semibold text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-800/60 active:scale-[0.98]"
              >
                View live sample
              </Link>
            </div>
          </HeroEntrance>
        </div>
      </section>

      {/* ═══════ SECTION 2: FEATURE STRIP (bento) ═══════ */}
      <section className="border-t border-zinc-800 bg-zinc-900/50 px-6 py-20">
        <div className="mx-auto max-w-[1400px]">
          <RevealOnScroll>
            <h2 className="max-w-lg text-3xl tracking-tighter text-zinc-100 md:text-4xl">
              Everything your guests need, on one page.
            </h2>
          </RevealOnScroll>
          <RevealStagger
            className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
            staggerDelay={0.06}
          >
            {[
              {
                icon: Palette,
                title: "Templates",
                body: `${templates.length} launch designs`,
              },
              {
                icon: MessageCircle,
                title: "RSVP",
                body: "Attendance, pax and wishes",
              },
              {
                icon: MapPin,
                title: "Venue",
                body: "Google Maps and Waze",
              },
              {
                icon: Gift,
                title: "Gifts",
                body: "Bank accounts and wishlist",
              },
            ].map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="group rounded-2xl border border-zinc-800 bg-zinc-900 p-6 transition hover:border-zinc-700 hover:bg-zinc-800/80"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-xl tracking-tight text-zinc-100">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-400">{body}</p>
              </div>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* ═══════ SECTION 3: BUILDER (asymmetric split, text left, card right) ═══════ */}
      <section className="border-t border-zinc-800 px-6 py-24">
        <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-[minmax(0,1fr)_430px]">
          <RevealOnScroll>
            <div>
              <h2 className="max-w-lg text-3xl tracking-tighter text-zinc-100 md:text-4xl">
                A premium editor without the design mess.
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-400">
                Customers edit structured details while the template preserves
                typography, spacing, and mobile presentation. It feels like a
                studio, not a form dump.
              </p>
              <div className="mt-10 grid gap-2 sm:grid-cols-2">
                {[
                  "Opening cover",
                  "Countdown",
                  "Calendar download",
                  "Phone and WhatsApp",
                  "Google Maps and Waze",
                  "Song link",
                  "Photo gallery",
                  "Money gift",
                  "Wishlist",
                  "RSVP and wishes",
                  "Attendance stats",
                  "CHIP checkout",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-3 text-sm text-zinc-300 transition hover:border-zinc-700"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-500/10 text-[10px] font-semibold tabular-nums text-emerald-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item}
                  </div>
                ))}
              </div>
              <Link
                href="/studio"
                className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-zinc-100 px-6 text-sm font-semibold text-zinc-950 transition hover:bg-white active:scale-[0.98]"
              >
                Open studio
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </RevealOnScroll>
          <RevealOnScroll delay={0.2}>
            <div className="lg:sticky lg:top-8">
              <InvitationCard invitation={demoInvitation} compact />
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ═══════ SECTION 4: HOW IT WORKS (vertical stacked, no zigzag) ═══════ */}
      <section className="border-t border-zinc-800 bg-zinc-900/30 px-6 py-24">
        <div className="mx-auto max-w-[1400px]">
          <RevealOnScroll>
            <h2 className="max-w-md text-3xl tracking-tighter text-zinc-100 md:text-4xl">
              Three steps to a live invitation.
            </h2>
          </RevealOnScroll>
          <RevealStagger
            className="mt-12 grid gap-6 md:grid-cols-3"
            staggerDelay={0.1}
          >
            {[
              {
                step: "01",
                title: "Pick a template",
                body: "Browse the catalog and choose a design that fits your ceremony style.",
              },
              {
                step: "02",
                title: "Fill your details",
                body: "Add couple names, venue, schedule, RSVP, gallery, and gift accounts.",
              },
              {
                step: "03",
                title: "Share the link",
                body: "Copy your unique URL and send it to guests via WhatsApp or social media.",
              },
            ].map(({ step, title, body }) => (
              <div
                key={step}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 transition hover:border-zinc-700"
              >
                <span className="font-mono text-xs tracking-wider text-emerald-400">
                  {step}
                </span>
                <h3 className="mt-4 text-xl tracking-tight text-zinc-100">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{body}</p>
              </div>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* ═══════ SECTION 5: TEMPLATE GALLERY (horizontal scroll) ═══════ */}
      <section className="border-t border-zinc-800 px-6 py-24">
        <div className="mx-auto max-w-[1400px]">
          <RevealOnScroll>
            <div className="flex items-end justify-between gap-6">
              <h2 className="max-w-md text-3xl tracking-tighter text-zinc-100 md:text-4xl">
                Designs that match your style.
              </h2>
              <Link
                href="/catalog"
                className="hidden shrink-0 items-center gap-2 text-sm font-medium text-emerald-400 transition hover:text-emerald-300 md:inline-flex"
              >
                View all
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </RevealOnScroll>
          <div className="mt-10 flex gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {templates.slice(0, 6).map((template) => (
              <Link
                key={template.slug}
                href={`/templates/${template.slug}`}
                className="group w-[260px] shrink-0 rounded-2xl border border-zinc-800 bg-zinc-900 p-4 transition hover:border-zinc-700 hover:bg-zinc-800/80"
              >
                <div
                  className={`h-36 rounded-xl bg-gradient-to-br ${template.palette}`}
                />
                <h3 className="mt-4 text-base font-medium tracking-tight text-zinc-100">
                  {template.name}
                </h3>
                <p className="mt-1 text-xs text-zinc-500">
                  {template.colorTags.join(", ")}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ SECTION 6: PRICING (full-width, no 3-equal-card cliche per skill) ═══════ */}
      <section className="border-t border-zinc-800 bg-zinc-900/30 px-6 py-24">
        <div className="mx-auto max-w-[1400px]">
          <RevealOnScroll>
            <h2 className="max-w-md text-3xl tracking-tighter text-zinc-100 md:text-4xl">
              Simple one-card pricing.
            </h2>
            <p className="mt-4 max-w-lg text-lg leading-8 text-zinc-400">
              Choose a tier, pay once, and publish your invitation. No
              subscriptions, no hidden fees.
            </p>
          </RevealOnScroll>

          <RevealStagger
            className="mt-12 grid gap-5 lg:grid-cols-3"
            staggerDelay={0.08}
          >
            {packages.map((tier, index) => (
              <div
                key={tier.id}
                className={`relative rounded-2xl border p-8 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-500/5 ${
                  index === 2
                    ? "border-emerald-500/40 bg-emerald-500/5"
                    : "border-zinc-800 bg-zinc-900/60"
                }`}
              >
                {index === 2 && (
                  <span className="absolute -top-3 right-6 rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-zinc-950">
                    Popular
                  </span>
                )}
                <h3 className="text-2xl tracking-tight text-zinc-100">
                  {tier.name}
                </h3>
                <p className="mt-4 text-4xl font-semibold tabular-nums tracking-tight text-zinc-50">
                  {formatPrice(tier.priceCents)}
                </p>
                <p className="mt-3 min-h-12 text-sm leading-6 text-zinc-400">
                  {tier.summary}
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-zinc-300">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5">
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 flex-none text-emerald-400" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <CheckoutButton
                    packageId={tier.id}
                    label={`Buy ${tier.name}`}
                  />
                </div>
              </div>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* ═══════ SECTION 7: SOCIAL PROOF / FEATURES (different layout from above) ═══════ */}
      <section className="border-t border-zinc-800 px-6 py-24">
        <div className="mx-auto max-w-[1400px]">
          <RevealOnScroll>
            <div className="grid gap-12 lg:grid-cols-[1fr_minmax(0,500px)]">
              <div>
                <h2 className="max-w-lg text-3xl tracking-tighter text-zinc-100 md:text-4xl">
                  Built for Malaysian weddings.
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-400">
                  RSVP tracking, Bahasa Melayu support, Hijri dates, multiple
                  bank accounts for money gifts, and WhatsApp contact buttons.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: CalendarDays, label: "Hijri dates" },
                  { icon: Phone, label: "WhatsApp calls" },
                  { icon: Gift, label: "Money gift" },
                  { icon: MessageCircle, label: "Guest wishes" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 text-sm text-zinc-300"
                  >
                    <Icon className="h-4 w-4 text-emerald-400" />
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ═══════ SECTION 8: FOOTER CTA ═══════ */}
      <section className="border-t border-zinc-800 bg-zinc-900/30 px-6 py-24">
        <div className="mx-auto max-w-[1400px] text-center">
          <RevealOnScroll>
            <h2 className="mx-auto max-w-xl text-3xl tracking-tighter text-zinc-100 md:text-4xl">
              Start building your invitation page today.
            </h2>
            <p className="mx-auto mt-5 max-w-md text-lg leading-8 text-zinc-400">
              Pick a template, fill in your details, and share the link with
              your guests.
            </p>
            <div className="mt-8 flex justify-center gap-3">
              <Link
                href="/catalog"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-emerald-500 px-6 text-sm font-semibold text-zinc-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400 active:scale-[0.98]"
              >
                Browse templates
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ═══════ FOOTER ═══════ */}
      <footer className="border-t border-zinc-800 px-6 py-10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 text-xs text-zinc-500 md:flex-row">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-800 text-zinc-300">
              <Sparkles className="h-3 w-3" />
            </span>
            <span className="font-medium text-zinc-400">Elegant Invite</span>
          </div>
          <div className="flex gap-6">
            <Link href="/catalog" className="transition hover:text-zinc-300">
              Catalog
            </Link>
            <Link href="/studio" className="transition hover:text-zinc-300">
              Studio
            </Link>
            <Link href="/auth" className="transition hover:text-zinc-300">
              Sign in
            </Link>
          </div>
          <p>2025 Elegant Invite. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
