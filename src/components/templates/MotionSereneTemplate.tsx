"use client";

import Image from "next/image";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Gift,
  MapPin,
  MessageCircle,
  Phone,
  PenLine,
  Send,
  X,
} from "lucide-react";
import {
  type CSSProperties,
  type FormEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import type { InvitationData } from "@/lib/data";

/* ─── types ─── */
type DockKey = "rsvp" | "gift" | "wishlist" | "contact" | "location" | "calendar";

const dockItems: Array<{ key: DockKey; label: string; icon: ReactNode }> = [
  { key: "rsvp", label: "RSVP", icon: <MessageCircle /> },
  { key: "gift", label: "Money Gift", icon: <Gift /> },
  { key: "wishlist", label: "Wishlist", icon: <Gift /> },
  { key: "contact", label: "Contact", icon: <Phone /> },
  { key: "location", label: "Location", icon: <MapPin /> },
  { key: "calendar", label: "Calendar", icon: <CalendarDays /> },
];

const fallbackCountdownDate = new Date("2026-12-12T00:00:00+08:00");

/* ═══════════════════════════════════════
   MAIN TEMPLATE COMPONENT
   ═══════════════════════════════════════ */
export function MotionSereneTemplate({
  invitation,
  embedded = false,
  backgroundColor,
}: {
  invitation: InvitationData;
  embedded?: boolean;
  backgroundColor?: string;
}) {
  const [isOpen, setIsOpen] = useState(embedded);
  const [activePanel, setActivePanel] = useState<DockKey | null>(null);
  const [rsvpStatus, setRsvpStatus] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const darkBackground = backgroundColor ? isDarkHex(backgroundColor) : false;

  const programme = invitation.programme ?? [
    {
      label: "Reception",
      time: `${invitation.event.startTime} - ${invitation.event.endTime}`,
    },
  ];
  const gallery = [
    "/motion-serene/gallery-1.png",
    "/motion-serene/gallery-2.png",
    "/motion-serene/gallery-3.png",
  ];
  const bankAccounts = invitation.bankAccounts?.length
    ? invitation.bankAccounts
    : [invitation.gift];
  const wishlist = invitation.wishlist ?? [];

  async function handleRsvp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setRsvpStatus("Sending...");
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());
    try {
      const [rsvpRes, wishRes] = await Promise.all([
        fetch("/api/rsvp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ invitationId: invitation.id, ...payload }),
        }),
        fetch("/api/wishes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            invitationId: invitation.id,
            guestName: payload.guestName,
            message: payload.message,
          }),
        }),
      ]);
      setRsvpStatus(
        rsvpRes.ok && wishRes.ok
          ? "Thank you, your reply was received."
          : "Could not send yet. Try again later."
      );
    } catch {
      setRsvpStatus("Could not send yet. Try again later.");
    }
  }

  return (
    <main
      className={
        embedded
          ? "h-full bg-[var(--ms-bone)]"
          : "min-h-screen bg-[var(--ms-bone)]"
      }
      style={
        backgroundColor
          ? ({
              "--ms-bone": backgroundColor,
              "--ms-cream": darkBackground ? "#2f2a24" : "#f0ede8",
              "--ms-charcoal": darkBackground ? "#f8f5ed" : "#3a3a3f",
              "--ms-muted": darkBackground ? "#d8d1c2" : "#6b6b6f",
              "--ms-card": darkBackground ? "#2a251f" : "#ffffff",
            } as CSSProperties)
          : undefined
      }
    >
      <div
        className={
          embedded
            ? "relative mx-auto h-full max-w-[430px] overflow-y-auto bg-[var(--ms-bone)] shadow-2xl shadow-stone-950/10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            : "relative mx-auto min-h-screen max-w-[430px] overflow-hidden bg-[var(--ms-bone)] shadow-2xl shadow-stone-950/10"
        }
      >
        {/* ═══ COVER ═══ */}
        <AnimatePresence>
          {!embedded && !isOpen && (
            <motion.div
              key="cover"
              initial={false}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -40 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-0 z-50 flex items-center justify-center"
            >
              <CoverSection
                invitation={invitation}
                onOpen={() => setIsOpen(true)}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ═══ MAIN CONTENT (visible after cover opens) ═══ */}
        {isOpen && (
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Section 1: Hero */}
            <HeroSection invitation={invitation} reduce={reduce} />

            {/* Section 2: Music Bar + Greeting / Hosts */}
            <GreetingSection invitation={invitation} reduce={reduce} />

            {/* Section 3: Event Details + Programme */}
            <EventDetailsSection
              invitation={invitation}
              programme={programme}
              reduce={reduce}
            />

            {/* Ornamental Divider */}
            <OrnamentalDivider />

            {/* Section 4: Countdown */}
            <CountdownSection
              eventDate={invitation.event.date}
              reduce={reduce}
            />

            {/* Ornamental Divider */}
            <OrnamentalDivider />

            {/* Section 5: Gallery */}
            <GallerySection images={gallery} reduce={reduce} />

            {/* Ornamental Divider */}
            <OrnamentalDivider />

            {/* Section 6: Guestbook / Wishes */}
            <GuestbookSection
              wishes={invitation.wishes}
              onWriteWish={() => setActivePanel("rsvp")}
              reduce={reduce}
            />

            {/* Ornamental Divider */}
            <OrnamentalDivider />

            {/* Section 7: Prayer Card */}
            <PrayerSection reduce={reduce} />

            {/* Section 8: Footer */}
            <FooterSection invitation={invitation} />

            {/* Spacer for dock */}
            <div className="h-20" />

            {/* Sticky Bottom Dock */}
            <div className="sticky bottom-0 z-40 border-t border-stone-200 bg-[var(--ms-bone)]/95 px-2 py-2 backdrop-blur-md">
              <div className="grid grid-cols-6 gap-1">
                {dockItems.map((item) => (
                  <button
                    key={item.key}
                    onClick={() => setActivePanel(item.key)}
                    className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-[10px] font-medium text-[var(--ms-charcoal)] transition hover:bg-white active:scale-95 [&_svg]:h-4 [&_svg]:w-4"
                  >
                    {item.icon}
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ═══ DOCK PANELS ═══ */}
        <AnimatePresence>
          {activePanel && (
            <DockPanel
              panelKey={activePanel}
              onClose={() => setActivePanel(null)}
            >
              {activePanel === "rsvp" && (
                <RsvpPanel
                  invitation={invitation}
                  status={rsvpStatus}
                  onSubmit={handleRsvp}
                />
              )}
              {activePanel === "gift" && (
                <GiftPanel bankAccounts={bankAccounts} />
              )}
              {activePanel === "wishlist" && (
                <WishlistPanel wishlist={wishlist} />
              )}
              {activePanel === "contact" && (
                <ContactPanel invitation={invitation} />
              )}
              {activePanel === "location" && (
                <LocationPanel invitation={invitation} />
              )}
              {activePanel === "calendar" && (
                <CalendarPanel invitation={invitation} />
              )}
            </DockPanel>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

/* ═══════════════════════════════════════
   SECTION: COVER
   ═══════════════════════════════════════ */
function CoverSection({
  invitation,
  onOpen,
}: {
  invitation: InvitationData;
  onOpen: () => void;
}) {
  return (
    <div className="relative flex min-h-[100dvh] w-screen flex-col items-center justify-center overflow-hidden bg-[var(--ms-bone)]">
      {/* Botanical overlays */}
      <div className="absolute -top-6 -left-10 h-[280px] w-[280px] swing-0 pointer-events-none opacity-80">
        <Image
          src="/motion-serene/botanical-top.png"
          alt=""
          fill
          className="object-contain"
          sizes="280px"
          priority
        />
      </div>
      <div className="absolute -top-10 left-[15%] h-[260px] w-[260px] swing-1 pointer-events-none opacity-60">
        <Image
          src="/motion-serene/botanical-top.png"
          alt=""
          fill
          className="object-contain rotate-[25deg]"
          sizes="260px"
          priority
        />
      </div>
      <div className="absolute top-[-5%] right-[-8%] h-[240px] w-[240px] swing-2 pointer-events-none opacity-70">
        <Image
          src="/motion-serene/botanical-top.png"
          alt=""
          fill
          className="object-contain rotate-[80deg]"
          sizes="240px"
          priority
        />
      </div>
      <div className="absolute -bottom-4 -right-8 h-[280px] w-[280px] swing-3 pointer-events-none opacity-80">
        <Image
          src="/motion-serene/botanical-bottom.png"
          alt=""
          fill
          className="object-contain"
          sizes="280px"
          priority
        />
      </div>
      <div className="absolute -bottom-8 right-[20%] h-[260px] w-[260px] swing-4 pointer-events-none opacity-60">
        <Image
          src="/motion-serene/botanical-bottom.png"
          alt=""
          fill
          className="object-contain rotate-[-20deg]"
          sizes="260px"
          priority
        />
      </div>
      <div className="absolute bottom-[-3%] left-[-6%] h-[240px] w-[240px] swing-5 pointer-events-none opacity-70">
        <Image
          src="/motion-serene/botanical-bottom.png"
          alt=""
          fill
          className="object-contain rotate-[-70deg]"
          sizes="240px"
          priority
        />
      </div>

      {/* Watercolor wash overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-100/20 via-transparent to-blue-100/30 pointer-events-none" />

      {/* Cover content */}
      <div className="relative z-10 flex flex-col items-center px-8 text-center">
        <p
          className="text-xs font-semibold uppercase tracking-[0.34em] text-[var(--ms-charcoal)]"
          style={{ fontVariant: "small-caps" }}
        >
          {invitation.eventType ?? "Walimatul Urus"}
        </p>

        <h1 className="font-cormorant mt-10 text-[3.2rem] leading-[1.05] italic text-[var(--ms-charcoal)]">
          {invitation.couple.bride}
        </h1>
        <span className="font-cormorant my-2 text-3xl text-[var(--ms-gold)]">
          &
        </span>
        <h2 className="font-cormorant text-[3.2rem] leading-[1.05] italic text-[var(--ms-charcoal)]">
          {invitation.couple.groom}
        </h2>

        <button
          onClick={onOpen}
          className="mt-12 rounded-full bg-[var(--ms-gold)] px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-lg shadow-[var(--ms-gold)]/20 transition-all hover:bg-[var(--ms-gold-light)] active:scale-[0.97]"
        >
          Open Invitation
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════
   SECTION: HERO (post-cover)
   ═══════════════════════════════════════ */
function HeroSection({
  invitation,
  reduce,
}: {
  invitation: InvitationData;
  reduce: boolean | null;
}) {
  return (
    <section className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-7 py-16 text-center">
      {/* Botanical overlays (same animation) */}
      <div className="absolute -top-4 -left-8 h-[260px] w-[260px] swing-0 pointer-events-none opacity-75">
        <Image
          src="/motion-serene/botanical-top.png"
          alt=""
          fill
          className="object-contain"
          sizes="260px"
        />
      </div>
      <div className="absolute -top-8 left-[10%] h-[230px] w-[230px] swing-1 pointer-events-none opacity-55">
        <Image
          src="/motion-serene/botanical-top.png"
          alt=""
          fill
          className="object-contain rotate-[20deg]"
          sizes="230px"
        />
      </div>
      <div className="absolute top-[-3%] right-[-5%] h-[210px] w-[210px] swing-2 pointer-events-none opacity-65">
        <Image
          src="/motion-serene/botanical-top.png"
          alt=""
          fill
          className="object-contain rotate-[75deg]"
          sizes="210px"
        />
      </div>
      <div className="absolute -bottom-2 -right-6 h-[260px] w-[260px] swing-3 pointer-events-none opacity-75">
        <Image
          src="/motion-serene/botanical-bottom.png"
          alt=""
          fill
          className="object-contain"
          sizes="260px"
        />
      </div>
      <div className="absolute -bottom-6 right-[15%] h-[230px] w-[230px] swing-4 pointer-events-none opacity-55">
        <Image
          src="/motion-serene/botanical-bottom.png"
          alt=""
          fill
          className="object-contain rotate-[-15deg]"
          sizes="230px"
        />
      </div>
      <div className="absolute bottom-[-2%] left-[-4%] h-[210px] w-[210px] swing-5 pointer-events-none opacity-65">
        <Image
          src="/motion-serene/botanical-bottom.png"
          alt=""
          fill
          className="object-contain rotate-[-65deg]"
          sizes="210px"
        />
      </div>

      {/* Watercolor wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-100/15 via-transparent to-blue-100/25 pointer-events-none" />

      {/* Sparkle dots */}
      <SparkleField />

      {/* Content */}
      <motion.div
        className="relative z-10"
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <p
          className="text-xs font-semibold uppercase tracking-[0.34em] text-[var(--ms-charcoal)]"
          style={{ fontVariant: "small-caps" }}
        >
          {invitation.eventType ?? "Walimatul Urus"}
        </p>

        <h1 className="font-cormorant mt-10 text-[3.5rem] leading-[1.05] italic text-[var(--ms-charcoal)]">
          {invitation.couple.bride}
        </h1>
        <span className="font-cormorant my-3 block text-3xl text-[var(--ms-gold)]">
          &
        </span>
        <h2 className="font-cormorant text-[3.5rem] leading-[1.05] italic text-[var(--ms-charcoal)]">
          {invitation.couple.groom}
        </h2>

        <p
          className="mt-10 text-sm font-semibold uppercase tracking-[0.24em] text-[var(--ms-charcoal)]"
          style={{ fontVariant: "small-caps" }}
        >
          {getDayOfWeek(invitation.event.date)}
        </p>
        <p
          className="mt-1 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--ms-charcoal)]"
          style={{ fontVariant: "small-caps" }}
        >
          {invitation.event.date}
        </p>
        <p
          className="mt-3 text-sm tracking-wider text-[var(--ms-muted)]"
          style={{ fontVariant: "small-caps" }}
        >
          {invitation.event.venue}
        </p>
      </motion.div>
    </section>
  );
}

/* ═══════════════════════════════════════
   SECTION: GREETING / HOSTS
   ═══════════════════════════════════════ */
function GreetingSection({
  invitation,
  reduce,
}: {
  invitation: InvitationData;
  reduce: boolean | null;
}) {
  return (
    <section className="relative px-7 py-12 text-center">
      {/* Music bar */}
      <div className="mx-auto mb-10 flex max-w-[320px] items-center gap-3 rounded-full border border-stone-200 bg-white px-4 py-2.5 shadow-sm">
        <span className="flex gap-[2px]">
          <span className="inline-block h-3 w-[3px] animate-pulse rounded-full bg-[var(--ms-gold)]" />
          <span className="inline-block h-4 w-[3px] animate-pulse rounded-full bg-[var(--ms-gold)] [animation-delay:0.15s]" />
          <span className="inline-block h-2.5 w-[3px] animate-pulse rounded-full bg-[var(--ms-gold)] [animation-delay:0.3s]" />
        </span>
        <span className="truncate text-xs text-[var(--ms-charcoal)]">
          A Thousand Years — Christina Perri (Instrumental)
        </span>
      </div>

      <ScrollReveal reduce={reduce}>
        <p className="text-xs uppercase tracking-[0.28em] text-[var(--ms-muted)]">
          {invitation.greetPhrase ?? "Assalamualaikum Wbt & Salam Sejahtera"}
        </p>

        <div className="mt-8">
          <p
            className="font-cormorant text-2xl font-semibold uppercase tracking-wide text-[var(--ms-charcoal)]"
            style={{ fontVariant: "small-caps" }}
          >
            {invitation.parents?.brideSide ?? "Mahmud Bin Jaafar"}
          </p>
          <p className="font-cormorant my-1 text-xl text-[var(--ms-charcoal)]">
            &
          </p>
          <p
            className="font-cormorant text-2xl font-semibold uppercase tracking-wide text-[var(--ms-charcoal)]"
            style={{ fontVariant: "small-caps" }}
          >
            {invitation.parents?.groomSide ?? "Azizah Binti Hashim"}
          </p>
        </div>

        <p className="mx-auto mt-8 max-w-[280px] text-sm leading-7 text-[var(--ms-muted)]">
          {invitation.invitePhrase ??
            "Dengan penuh kesyukuran kehadrat Illahi, kami mempersilakan Dato'/Datin/Dr/Tuan/Puan/Encik/Cik ke walimatulurus anakanda kesayangan kami"}
        </p>

        <div className="mt-8">
          <p
            className="font-cormorant text-2xl font-semibold uppercase tracking-wide text-[var(--ms-charcoal)]"
            style={{ fontVariant: "small-caps" }}
          >
            {invitation.couple.bride}
          </p>
          <p className="font-cormorant my-1 text-xl text-[var(--ms-charcoal)]">
            &
          </p>
          <p
            className="font-cormorant text-2xl font-semibold uppercase tracking-wide text-[var(--ms-charcoal)]"
            style={{ fontVariant: "small-caps" }}
          >
            {invitation.couple.groom}
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}

/* ═══════════════════════════════════════
   SECTION: EVENT DETAILS
   ═══════════════════════════════════════ */
function EventDetailsSection({
  invitation,
  programme,
  reduce,
}: {
  invitation: InvitationData;
  programme: Array<{ label: string; time: string }>;
  reduce: boolean | null;
}) {
  return (
    <section className="px-7 py-10 text-center">
      <ScrollReveal reduce={reduce}>
        <DetailBlock
          label="Tarikh"
          value={`${getDayOfWeek(invitation.event.date)}, ${invitation.event.date}`}
        />
        <DetailBlock
          label="Masa"
          value={`${invitation.event.startTime} - ${invitation.event.endTime}`}
        />
        <DetailBlock label="Tempat">
          <p className="text-sm leading-6 text-[var(--ms-charcoal)]">
            {invitation.event.venue}
          </p>
          <p className="text-sm leading-6 text-[var(--ms-muted)]">
            {invitation.event.address}
          </p>
        </DetailBlock>

        {/* Programme */}
        <div className="mt-10">
          <p className="text-sm font-semibold italic text-[var(--ms-gold)]">
            Aturcara Majlis
          </p>
          <div className="mt-4 space-y-2">
            {programme.map((item) => (
              <div
                key={`${item.label}-${item.time}`}
                className="flex justify-center gap-4 text-sm text-[var(--ms-charcoal)]"
              >
                <span className="font-mono text-xs text-[var(--ms-muted)] w-20 text-right">
                  {item.time}
                </span>
                <span className="w-40 text-left">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

/* ═══════════════════════════════════════
   SECTION: COUNTDOWN
   ═══════════════════════════════════════ */
function CountdownSection({
  eventDate,
  reduce,
}: {
  eventDate: string;
  reduce: boolean | null;
}) {
  const targetDate = useMemo(() => {
    const parsed = Date.parse(eventDate);
    return Number.isNaN(parsed) ? fallbackCountdownDate : new Date(parsed);
  }, [eventDate]);

  const [countdown, setCountdown] = useState(() => getCountdown(targetDate));

  useEffect(() => {
    const id = setInterval(() => setCountdown(getCountdown(targetDate)), 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return (
    <section className="px-7 py-10 text-center">
      <ScrollReveal reduce={reduce}>
        <h3
          className="font-cormorant text-3xl font-semibold uppercase tracking-wide text-[var(--ms-charcoal)]"
          style={{ fontVariant: "small-caps" }}
        >
          Menanti Hari
        </h3>
        <div className="mt-6 flex justify-center gap-2">
          {countdown.map((item) => (
            <div key={item.label} className="flex flex-col items-center">
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--ms-muted)]">
                {item.label}
              </p>
              <div className="flex gap-[3px]">
                {item.value.split("").map((digit, i) => (
                  <div
                    key={`${item.label}-${i}`}
                    className="flex h-14 w-10 items-center justify-center rounded-lg bg-[#1c1917] text-xl font-semibold tabular-nums text-white shadow-md"
                  >
                    {digit}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}

/* ═══════════════════════════════════════
   SECTION: GALLERY
   ═══════════════════════════════════════ */
function GallerySection({
  images,
  reduce,
}: {
  images: string[];
  reduce: boolean | null;
}) {
  const [current, setCurrent] = useState(0);

  const prev = useCallback(
    () => setCurrent((c) => (c === 0 ? images.length - 1 : c - 1)),
    [images.length]
  );
  const next = useCallback(
    () => setCurrent((c) => (c === images.length - 1 ? 0 : c + 1)),
    [images.length]
  );

  useEffect(() => {
    const id = setInterval(next, 4000);
    return () => clearInterval(id);
  }, [next]);

  return (
    <section className="px-7 py-10 text-center">
      <ScrollReveal reduce={reduce}>
        <h3
          className="font-cormorant text-3xl font-semibold uppercase tracking-wide text-[var(--ms-charcoal)]"
          style={{ fontVariant: "small-caps" }}
        >
          Galeri
        </h3>

        <div className="relative mt-6 overflow-hidden rounded-2xl">
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {images.map((src, i) => (
              <div
                key={src}
                className="relative aspect-[4/3] w-full shrink-0"
              >
                <Image
                  src={src}
                  alt={`Gallery photo ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 430px) 100vw, 430px"
                />
              </div>
            ))}
          </div>

          {/* Arrows */}
          <button
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 shadow-sm backdrop-blur transition active:scale-95"
            aria-label="Previous photo"
          >
            <ChevronLeft className="h-4 w-4 text-[var(--ms-charcoal)]" />
          </button>
          <button
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 shadow-sm backdrop-blur transition active:scale-95"
            aria-label="Next photo"
          >
            <ChevronRight className="h-4 w-4 text-[var(--ms-charcoal)]" />
          </button>
        </div>

        {/* Dots */}
        <div className="mt-4 flex justify-center gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 w-2 rounded-full transition-all ${
                i === current
                  ? "bg-[var(--ms-charcoal)] scale-125"
                  : "bg-stone-300"
              }`}
              aria-label={`Go to photo ${i + 1}`}
            />
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}

/* ═══════════════════════════════════════
   SECTION: GUESTBOOK / WISHES
   ═══════════════════════════════════════ */
function GuestbookSection({
  wishes,
  onWriteWish,
  reduce,
}: {
  wishes: InvitationData["wishes"];
  onWriteWish: () => void;
  reduce: boolean | null;
}) {
  const [current, setCurrent] = useState(0);

  const displayWishes =
    wishes.length > 0
      ? wishes
      : [
          {
            guestName: "Nurrul Akhmar",
            message:
              "Selamat melayari bahtera rumahtangga. Tahniah & Selamat Pengantin Baru!",
          },
          {
            guestName: "Amirul",
            message:
              "Semoga kekal hingga ke Jannah. Barakallahu lakuma.",
          },
        ];

  useEffect(() => {
    if (displayWishes.length <= 1) return;
    const id = setInterval(
      () => setCurrent((c) => (c + 1) % displayWishes.length),
      5000
    );
    return () => clearInterval(id);
  }, [displayWishes.length]);

  return (
    <section className="px-7 py-10 text-center">
      <ScrollReveal reduce={reduce}>
        <h3
          className="font-cormorant text-3xl font-semibold uppercase tracking-wide text-[var(--ms-charcoal)]"
          style={{ fontVariant: "small-caps" }}
        >
          Guestbook
        </h3>

        <div className="mt-6 min-h-[160px] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={current}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="px-4"
            >
              <p className="font-cormorant text-lg italic leading-7 text-[var(--ms-charcoal)]">
                &ldquo;{displayWishes[current].message}&rdquo;
              </p>
              <footer className="mt-4 text-sm text-[var(--ms-muted)]">
                &mdash;{displayWishes[current].guestName}&mdash;
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
          {displayWishes.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 w-2 rounded-full transition-all ${
                i === current
                  ? "bg-[var(--ms-charcoal)] scale-125"
                  : "bg-stone-300"
              }`}
              aria-label={`Wish ${i + 1}`}
            />
          ))}
        </div>

        <button
          onClick={onWriteWish}
          className="mx-auto mt-6 flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-2.5 text-xs font-semibold text-[var(--ms-charcoal)] shadow-sm transition hover:bg-stone-50 active:scale-[0.97]"
        >
          <PenLine className="h-3.5 w-3.5" />
          Ucapan
        </button>
      </ScrollReveal>
    </section>
  );
}

/* ═══════════════════════════════════════
   SECTION: PRAYER CARD
   ═══════════════════════════════════════ */
function PrayerSection({ reduce }: { reduce: boolean | null }) {
  return (
    <section className="px-5 py-10">
      <ScrollReveal reduce={reduce}>
        <div className="relative overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
          {/* Floral frame image */}
          <div className="relative aspect-[3/4] w-full">
            <Image
              src="/motion-serene/prayer-frame.png"
              alt=""
              fill
              className="object-cover pointer-events-none"
              sizes="(max-width: 430px) 100vw, 430px"
            />
            {/* Prayer text overlaid on the frame */}
            <div className="absolute inset-0 flex items-center justify-center p-10">
              <p className="text-center text-sm leading-7 text-[var(--ms-muted)]">
                Ya Allah, berkatilah majlis perkahwinan ini, limpahkan baraqah
                dan rahmat kepada kedua mempelai ini, Kurniakanlah mereka zuriat
                yang soleh dan solehah. Kekalkanlah jodoh mereka di dunia dan di
                akhirat dan sempurnakanlah agama mereka dengan berkat ikatan ini.
              </p>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

/* ═══════════════════════════════════════
   SECTION: FOOTER
   ═══════════════════════════════════════ */
function FooterSection({ invitation }: { invitation: InvitationData }) {
  return (
    <section className="px-7 py-10 text-center">
      <p className="font-cormorant text-2xl italic text-[var(--ms-charcoal)]">
        #{invitation.couple.bride}
        {invitation.couple.groom}
      </p>

      <div className="mt-6 space-y-1">
        <p className="text-xs text-[var(--ms-muted)]">
          Created with{" "}
          <span className="text-rose-400">&#9829;</span> by
        </p>
        <p className="text-sm font-semibold text-[var(--ms-gold)]">
          Elegant Invite
        </p>
      </div>

      <div className="mt-6 space-y-2">
        <p className="text-xs text-[var(--ms-muted)]">Follow Us</p>
        <div className="flex justify-center gap-4">
          <SocialIcon label="Facebook">
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
          </SocialIcon>
          <SocialIcon label="Instagram">
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
          </SocialIcon>
          <SocialIcon label="TikTok">
            <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
          </SocialIcon>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   ORNAMENTAL DIVIDER
   ═══════════════════════════════════════ */
function OrnamentalDivider() {
  return (
    <div className="flex items-center justify-center gap-0 px-8 py-4">
      {/* Left diamond */}
      <div className="h-2 w-2 rotate-45 border border-[var(--ms-gold)] bg-[var(--ms-gold)]" />
      {/* Left line */}
      <div className="h-px flex-1 bg-gradient-to-r from-[var(--ms-gold)] to-[var(--ms-gold)]/40" />
      {/* Left cross */}
      <div className="mx-1 text-[10px] text-[var(--ms-gold)]">&#10070;</div>
      {/* Center diamond large */}
      <div className="h-3 w-3 rotate-45 border-2 border-[var(--ms-gold)] bg-[var(--ms-gold)]" />
      <div className="h-2.5 w-2.5 -ml-[11px] rotate-45 border border-white bg-[var(--ms-gold)]" />
      {/* Right cross */}
      <div className="mx-1 text-[10px] text-[var(--ms-gold)]">&#10070;</div>
      {/* Right line */}
      <div className="h-px flex-1 bg-gradient-to-l from-[var(--ms-gold)] to-[var(--ms-gold)]/40" />
      {/* Right diamond */}
      <div className="h-2 w-2 rotate-45 border border-[var(--ms-gold)] bg-[var(--ms-gold)]" />
    </div>
  );
}

/* ═══════════════════════════════════════
   DOCK PANELS
   ═══════════════════════════════════════ */
function DockPanel({
  panelKey,
  onClose,
  children,
}: {
  panelKey: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const labels: Record<string, string> = {
    rsvp: "RSVP",
    gift: "Money Gift",
    wishlist: "Wishlist",
    contact: "Contact",
    location: "Location",
    calendar: "Calendar",
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end justify-center bg-stone-950/45 p-3 sm:items-center"
      onClick={onClose}
    >
      <motion.section
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[86dvh] w-full max-w-[430px] overflow-y-auto rounded-t-[1.5rem] bg-[var(--ms-bone)] p-5 shadow-2xl sm:rounded-[1.5rem]"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-cormorant text-3xl font-semibold text-[var(--ms-charcoal)]">
            {labels[panelKey] ?? panelKey}
          </h2>
          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white transition active:scale-95"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </motion.section>
    </motion.div>
  );
}

function RsvpPanel({
  invitation,
  status,
  onSubmit,
}: {
  invitation: InvitationData;
  status: string | null;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block text-sm font-medium text-[var(--ms-charcoal)]">
        Name
        <input
          name="guestName"
          required
          className="mt-2 h-12 w-full rounded-2xl border border-stone-200 bg-white px-4 outline-none focus:border-[var(--ms-gold)]"
        />
      </label>
      <label className="block text-sm font-medium text-[var(--ms-charcoal)]">
        Attendance
        <select
          name="attendance"
          defaultValue="attending"
          className="mt-2 h-12 w-full rounded-2xl border border-stone-200 bg-white px-4 outline-none focus:border-[var(--ms-gold)]"
        >
          <option value="attending">Attending</option>
          <option value="not_attending">Not attending</option>
        </select>
      </label>
      <label className="block text-sm font-medium text-[var(--ms-charcoal)]">
        Pax
        <input
          name="pax"
          type="number"
          min="0"
          defaultValue="1"
          className="mt-2 h-12 w-full rounded-2xl border border-stone-200 bg-white px-4 outline-none focus:border-[var(--ms-gold)]"
        />
      </label>
      <label className="block text-sm font-medium text-[var(--ms-charcoal)]">
        Wish
        <textarea
          name="message"
          required
          className="mt-2 min-h-28 w-full rounded-2xl border border-stone-200 bg-white p-4 outline-none focus:border-[var(--ms-gold)]"
        />
      </label>
      <input type="hidden" name="slug" value={invitation.slug} />
      <button className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[var(--ms-charcoal)] px-4 text-sm font-semibold text-white transition active:scale-[0.98]">
        <Send className="h-4 w-4" />
        Send reply
      </button>
      {status && (
        <p className="text-sm text-[var(--ms-muted)]">{status}</p>
      )}
    </form>
  );
}

function GiftPanel({
  bankAccounts,
}: {
  bankAccounts: InvitationData["bankAccounts"];
}) {
  return (
    <div className="space-y-3">
      {bankAccounts?.map((account) => (
        <div
          key={`${account.bank}-${account.accountNumber}`}
          className="rounded-2xl border border-stone-200 bg-white p-4"
        >
          <p className="text-sm font-semibold text-[var(--ms-charcoal)]">
            {account.bank}
          </p>
          <p className="mt-2 text-sm text-[var(--ms-muted)]">
            {account.accountName}
          </p>
          <p className="mt-1 font-mono text-base text-[var(--ms-charcoal)]">
            {account.accountNumber}
          </p>
        </div>
      ))}
    </div>
  );
}

function WishlistPanel({
  wishlist,
}: {
  wishlist: NonNullable<InvitationData["wishlist"]>;
}) {
  if (wishlist.length === 0)
    return (
      <p className="rounded-2xl border border-stone-200 bg-white p-4 text-sm text-[var(--ms-muted)]">
        No wishlist items added yet.
      </p>
    );

  return (
    <div className="space-y-3">
      {wishlist.map((item) => (
        <button
          key={item.name}
          type="button"
          disabled={item.status === "reserved"}
          className="flex w-full items-center justify-between rounded-2xl border border-stone-200 bg-white p-4 text-left text-sm transition active:scale-[0.98] disabled:opacity-55"
        >
          <span className="text-[var(--ms-charcoal)]">{item.name}</span>
          <span className="rounded-full border border-stone-200 px-3 py-1 text-[11px] text-[var(--ms-muted)]">
            {item.actionLabel ??
              (item.status === "reserved" ? "Reserved" : "Reserve")}
          </span>
        </button>
      ))}
    </div>
  );
}

function ContactPanel({ invitation }: { invitation: InvitationData }) {
  return (
    <div className="space-y-3">
      {invitation.contacts.map((contact) => (
        <a
          key={contact.phone}
          href={`https://wa.me/${contact.phone}`}
          className="flex items-center justify-between rounded-2xl border border-stone-200 bg-white p-4 text-sm transition active:scale-[0.98]"
        >
          <span>
            <strong className="text-[var(--ms-charcoal)]">
              {contact.name}
            </strong>
            <span className="block text-[var(--ms-muted)]">
              {contact.role}
            </span>
          </span>
          <span className="text-[var(--ms-gold)]">WhatsApp</span>
        </a>
      ))}
    </div>
  );
}

function LocationPanel({ invitation }: { invitation: InvitationData }) {
  const encoded = encodeURIComponent(invitation.event.address);
  return (
    <div className="space-y-3">
      <p className="text-sm leading-6 text-[var(--ms-muted)]">
        {invitation.event.venue}
        <br />
        {invitation.event.address}
      </p>
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${encoded}`}
        className="flex min-h-12 items-center justify-between rounded-2xl border border-stone-200 bg-white px-4 text-sm font-semibold text-[var(--ms-charcoal)] transition active:scale-[0.98]"
      >
        Google Maps <ChevronRight className="h-4 w-4" />
      </a>
      <a
        href={`https://waze.com/ul?q=${encoded}`}
        className="flex min-h-12 items-center justify-between rounded-2xl bg-[var(--ms-charcoal)] px-4 text-sm font-semibold text-white transition active:scale-[0.98]"
      >
        Waze <ChevronRight className="h-4 w-4" />
      </a>
    </div>
  );
}

function CalendarPanel({ invitation }: { invitation: InvitationData }) {
  const title = `${invitation.couple.bride} & ${invitation.couple.groom}`;
  const body = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "BEGIN:VEVENT",
    `SUMMARY:${title}`,
    `LOCATION:${invitation.event.venue}, ${invitation.event.address}`,
    `DESCRIPTION:Wedding invitation for ${title}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\n");
  const dataUrl = `data:text/calendar;charset=utf-8,${encodeURIComponent(body)}`;

  return (
    <div className="space-y-3">
      <p className="text-sm leading-6 text-[var(--ms-muted)]">
        {invitation.event.date}, {invitation.event.startTime} -{" "}
        {invitation.event.endTime}
      </p>
      <a
        href={dataUrl}
        download={`${invitation.slug}.ics`}
        className="flex min-h-12 items-center justify-between rounded-2xl bg-[var(--ms-charcoal)] px-4 text-sm font-semibold text-white transition active:scale-[0.98]"
      >
        Save to calendar <ChevronRight className="h-4 w-4" />
      </a>
    </div>
  );
}

/* ═══════════════════════════════════════
   SHARED COMPONENTS
   ═══════════════════════════════════════ */
function DetailBlock({
  label,
  value,
  children,
}: {
  label: string;
  value?: string;
  children?: ReactNode;
}) {
  return (
    <div className="mt-6 first:mt-0">
      <p className="text-sm font-semibold italic text-[var(--ms-gold)]">
        {label}
      </p>
      {value ? (
        <p className="mt-1 text-sm text-[var(--ms-charcoal)]">{value}</p>
      ) : (
        <div className="mt-1">{children}</div>
      )}
    </div>
  );
}

function ScrollReveal({
  children,
  reduce,
  delay = 0,
}: {
  children: ReactNode;
  reduce: boolean | null;
  delay?: number;
}) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

function SparkleField() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="absolute h-1 w-1 rounded-full bg-[var(--ms-gold)]/30 animate-gentle-float"
          style={{
            left: `${12 + (i * 67) % 80}%`,
            top: `${8 + (i * 43) % 85}%`,
            animationDelay: `${i * 0.4}s`,
            opacity: 0.2 + (i % 3) * 0.15,
          }}
        />
      ))}
    </div>
  );
}

function SocialIcon({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href="#"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 text-[var(--ms-charcoal)] transition hover:bg-white active:scale-95"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </a>
  );
}

/* ═══════════════════════════════════════
   UTILITIES
   ═══════════════════════════════════════ */
function getCountdown(target: Date) {
  const diff = Math.max(0, target.getTime() - Date.now());
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff / 3_600_000) % 24);
  const minutes = Math.floor((diff / 60_000) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return [
    { label: "Hari", value: days.toString().padStart(2, "0") },
    { label: "Jam", value: hours.toString().padStart(2, "0") },
    { label: "Minit", value: minutes.toString().padStart(2, "0") },
    { label: "Saat", value: seconds.toString().padStart(2, "0") },
  ];
}

function getDayOfWeek(dateStr: string) {
  const days = [
    "Ahad",
    "Isnin",
    "Selasa",
    "Rabu",
    "Khamis",
    "Jumaat",
    "Sabtu",
  ];
  const parsed = Date.parse(dateStr);
  if (Number.isNaN(parsed)) return "Sabtu";
  return days[new Date(parsed).getDay()];
}

function isDarkHex(hex: string) {
  const normalized = hex.replace("#", "");
  if (normalized.length !== 6) return false;
  const red = Number.parseInt(normalized.slice(0, 2), 16);
  const green = Number.parseInt(normalized.slice(2, 4), 16);
  const blue = Number.parseInt(normalized.slice(4, 6), 16);
  const luminance = (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255;
  return luminance < 0.35;
}
