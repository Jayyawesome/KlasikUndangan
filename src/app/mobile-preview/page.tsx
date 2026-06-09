import Image from "next/image";
import {
  CalendarDays,
  Check,
  Gift,
  Heart,
  Mail,
  MapPin,
  Music2,
  Phone,
  Play,
  X,
} from "lucide-react";

const gallery = [
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=700&q=80",
  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=700&q=80",
];

const navItems = [
  { label: "Call", icon: Phone },
  { label: "Song", icon: Play },
  { label: "Map", icon: MapPin },
  { label: "Gift", icon: Gift },
  { label: "RSVP", icon: Mail },
];

export default function MobilePreviewPage() {
  return (
    <main className="min-h-dvh bg-[#ece6dc] px-3 py-5 text-[#312c25] sm:px-6 lg:px-10">
      <section className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[minmax(0,1fr)_420px]">
        <div className="hidden min-h-[calc(100dvh-40px)] flex-col justify-center lg:flex">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#8d7550]">
            Mobile Preview Template
          </p>
          <h1 className="mt-5 max-w-2xl font-serif text-6xl leading-none text-[#3a3329]">
            Adam & Hawa
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-[#6e6559]">
            A tall-scroll wedding card preview with an opening cover, venue details,
            guest actions, money gift, song, and RSVP.
          </p>
        </div>

        <article className="mx-auto h-[calc(100dvh-40px)] w-full max-w-[420px] overflow-hidden rounded-[34px] border border-white/80 bg-[#f8f6f1] shadow-2xl shadow-[#8a775d]/25">
          <div className="h-full overflow-y-auto overscroll-contain scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <InvitationCover />
            <InvitationDetails />
            <ActionRail />
            <GiftPanel />
            <SongPanel />
            <GalleryPanel />
            <RsvpPanel />
          </div>
        </article>
      </section>
    </main>
  );
}

function InvitationCover() {
  return (
    <section className="relative flex min-h-[760px] flex-col items-center overflow-hidden bg-[#f8f7f3] px-7 py-10 text-center">
      <BotanicalCorner className="-left-10 top-0 rotate-12" />
      <BotanicalCorner className="-right-12 top-4 -rotate-[18deg]" />
      <BotanicalCorner className="-bottom-8 left-0 -rotate-[10deg]" />
      <BotanicalCorner className="-bottom-6 right-0 rotate-[16deg]" />

      <div className="pointer-events-none absolute left-1/2 top-28 h-[520px] w-[82%] -translate-x-1/2 rounded-t-full border-[12px] border-[#ddcda8] opacity-90 shadow-[inset_0_0_0_2px_rgba(255,255,255,0.7),0_10px_24px_rgba(93,75,48,0.14)]" />
      <div className="pointer-events-none absolute left-1/2 top-[136px] h-[490px] w-[72%] -translate-x-1/2 rounded-t-full border border-[#b69d70]/40" />
      <div className="pointer-events-none absolute left-1/2 top-[112px] h-[540px] w-px -translate-x-1/2 bg-[#a7a096]/40" />

      <button
        className="relative z-10 mt-72 flex h-40 w-40 flex-col items-center justify-center rounded-full bg-[#f5f3ee]/95 text-[#a3895d] shadow-xl shadow-[#6b5b45]/20 ring-1 ring-[#d9d0bd]"
        type="button"
        aria-label="Open invitation preview"
      >
        <span className="font-serif text-4xl leading-8">ADAM</span>
        <span className="font-serif text-3xl leading-8">HAWA</span>
        <span className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#827767]">
          Open
        </span>
      </button>

      <div className="relative z-10 mt-auto">
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#918879]">
          The Wedding Of
        </p>
        <h2 className="mt-5 font-serif text-5xl leading-none text-[#a68b62]">
          Adam
        </h2>
        <p className="my-1 font-serif text-3xl text-[#b8a06f]">&</p>
        <h2 className="font-serif text-5xl leading-none text-[#a68b62]">
          Hawa
        </h2>
        <p className="mt-5 text-sm font-medium text-[#7f776b]">
          Sunday - 05.07.26
        </p>
      </div>
    </section>
  );
}

function InvitationDetails() {
  return (
    <section className="relative overflow-hidden bg-[#f1f1ef] px-8 py-12 text-center">
      <BotanicalCorner className="-left-12 top-20 rotate-12 opacity-70" />
      <BotanicalCorner className="-right-12 bottom-8 -rotate-12 opacity-70" />

      <p className="mx-auto max-w-[250px] text-sm leading-6 text-[#8c857b]">
        With joy and gratitude to Almighty God
      </p>
      <p className="mt-7 font-serif text-xl italic text-[#958568]">
        Ahmad Bin Abdullah
      </p>
      <p className="mt-7 font-serif text-xl italic text-[#958568]">
        Fatimah Binti Omar
      </p>
      <p className="mx-auto mt-7 max-w-[260px] text-sm leading-6 text-[#8c857b]">
        cordially invite Dato&apos; / Datin / Mr. / Mrs. / Ms. to the wedding
        reception of our son and daughter
      </p>

      <h3 className="mt-8 font-serif text-2xl uppercase leading-8 text-[#9b917f]">
        Noradam Bin Ahmad
      </h3>
      <p className="my-2 font-serif text-2xl text-[#9b917f]">&</p>
      <h3 className="font-serif text-2xl uppercase leading-8 text-[#9b917f]">
        Nur Hawa Binti Ali
      </h3>

      <div className="mx-auto mt-10 max-w-[280px] space-y-7 text-sm uppercase tracking-[0.08em] text-[#81786b]">
        <EventLine title="Venue">
          Glass House Glenmarie, Lot 16859, 3 Stone Park, Jalan Penyair U1/44,
          Hicom-Glenmarie Industrial Park, Shah Alam
        </EventLine>
        <EventLine title="Date">
          Sunday, 5th July 2026
          <span className="block normal-case italic">16 Rejab 1440H</span>
        </EventLine>
        <EventLine title="Time">11:00 AM - 5:00 PM</EventLine>
      </div>

      <button
        className="mt-9 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#cfc4ad] bg-[#faf9f5] px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#8b795f] shadow-sm"
        type="button"
      >
        <CalendarDays className="h-4 w-4" />
        Save The Date
      </button>

      <div className="mt-10 grid grid-cols-4 gap-2">
        {["Days", "Hours", "Minutes", "Seconds"].map((label, index) => (
          <div key={label} className="rounded-xl border border-[#dfd6c2] bg-white/70 p-3">
            <p className="font-serif text-2xl text-[#9b7f53]">
              {[28, 14, 35, 8][index]}
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-[#857b6d]">
              {label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ActionRail() {
  return (
    <nav className="grid grid-cols-5 border-y border-[#d8c9aa] bg-[#e6d8bd]/95 px-2 py-2 backdrop-blur" aria-label="Invitation actions">
      {navItems.map(({ label, icon: Icon }) => (
        <button
          key={label}
          className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl text-[#655c4f] transition hover:bg-white/45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b795f]"
          type="button"
        >
          <Icon className="h-5 w-5" />
          <span className="sr-only">{label}</span>
        </button>
      ))}
    </nav>
  );
}

function GiftPanel() {
  return (
    <section className="bg-[#f1f1ef] px-6 py-16">
      <div className="rounded-2xl border border-[#cbbd9e] bg-[#eadbbd] p-5 text-center shadow-lg shadow-[#837154]/20">
        <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[#4f473b]">
          Gift
        </h3>
        <div className="mt-5 rounded-2xl border border-[#d7c7a7] bg-[#f3e7ce] p-4">
          <p className="text-sm font-semibold text-[#4f473b]">Touch &apos;n Go</p>
          <div className="mx-auto mt-4 grid h-44 w-44 grid-cols-7 gap-1 rounded-xl bg-white p-3 shadow-inner">
            {Array.from({ length: 49 }).map((_, index) => (
              <span
                key={index}
                className={[
                  0, 1, 2, 6, 7, 9, 13, 14, 16, 20, 28, 30, 34, 35, 36, 40, 42,
                  43, 44, 48,
                ].includes(index) ? "bg-[#22201d]" : "bg-[#f6f0e4]"}
              />
            ))}
          </div>
          <p className="mt-4 font-mono text-sm text-[#6d604e]">5122 1335 5570</p>
        </div>
      </div>
    </section>
  );
}

function SongPanel() {
  return (
    <section className="bg-[#f1f1ef] px-6 pb-16">
      <div className="rounded-2xl border border-[#cbbd9e] bg-[#eadbbd] p-5 shadow-lg shadow-[#837154]/20">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[#4f473b]">
            Song
          </h3>
          <Music2 className="h-5 w-5 text-[#7f6f53]" />
        </div>
        <div className="mt-5 flex items-center gap-4 rounded-2xl bg-[#f4e9d3] p-4">
          <button
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#8a7754] text-white shadow-md"
            type="button"
            aria-label="Play song"
          >
            <Play className="h-5 w-5 fill-current" />
          </button>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-[#4f473b]">
              Until I Found You
            </p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#d5c49f]">
              <div className="h-full w-2/5 rounded-full bg-[#8a7754]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function GalleryPanel() {
  return (
    <section className="bg-[#f8f7f3] px-6 py-14">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="font-serif text-3xl text-[#8d7550]">Gallery</h3>
        <Heart className="h-5 w-5 text-[#a88959]" />
      </div>
      <div className="grid grid-cols-3 gap-3">
        {gallery.map((src) => (
          <div key={src} className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#e8ddc9]">
            <Image src={src} alt="Wedding gallery preview" fill className="object-cover" sizes="126px" />
          </div>
        ))}
      </div>
    </section>
  );
}

function RsvpPanel() {
  return (
    <section className="bg-[#f1f1ef] px-6 pb-24">
      <div className="rounded-2xl border border-[#cbbd9e] bg-[#eadbbd] p-5 text-center shadow-xl shadow-[#5f533e]/20">
        <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[#4f473b]">
          RSVP & Wishes
        </h3>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#9c8b6c] bg-[#f7ecd4] text-sm font-medium text-[#4f473b]" type="button">
            <Check className="h-4 w-4" />
            Attending
          </button>
          <button className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#9c8b6c] bg-[#f7ecd4] text-sm font-medium text-[#4f473b]" type="button">
            <X className="h-4 w-4" />
            Not Attending
          </button>
        </div>
        <blockquote className="mt-5 rounded-2xl bg-[#f7ecd4] p-4 text-left text-sm leading-6 text-[#665b4a]">
          May your marriage be filled with barakah, patience, and a lifetime of
          tenderness.
          <footer className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#8a7754]">
            Nadia
          </footer>
        </blockquote>
      </div>
    </section>
  );
}

function EventLine({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="mb-2 text-xs font-bold">{title}</p>
      <p className="text-xs leading-5 tracking-normal">{children}</p>
    </div>
  );
}

function BotanicalCorner({ className }: { className: string }) {
  return (
    <div className={`pointer-events-none absolute h-56 w-48 ${className}`} aria-hidden="true">
      <span className="absolute left-20 top-14 h-28 w-px rotate-[32deg] bg-[#c3a45f]" />
      {[
        "left-12 top-10 rotate-[-24deg]",
        "left-20 top-4 rotate-[18deg]",
        "left-24 top-28 rotate-[-8deg]",
        "left-6 top-28 rotate-[26deg]",
        "left-28 top-20 rotate-[-28deg]",
      ].map((position) => (
        <span
          key={position}
          className={`absolute h-9 w-5 rounded-[60%_40%_60%_40%] bg-[#aeb59a]/80 ${position}`}
        />
      ))}
      {["left-8 top-20", "left-32 top-8", "left-36 top-32", "left-16 top-40"].map((position) => (
        <span key={position} className={`absolute h-7 w-7 rounded-full bg-white shadow-[inset_0_0_0_2px_rgba(224,211,176,0.8)] ${position}`} />
      ))}
      {["left-[44px] top-[92px]", "left-[140px] top-[44px]", "left-[156px] top-[140px]", "left-[76px] top-[172px]"].map((position) => (
        <span key={position} className={`absolute h-2 w-2 rounded-full bg-[#d7bd72] ${position}`} />
      ))}
    </div>
  );
}
