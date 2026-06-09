"use client";

import Image from "next/image";
import {
  CalendarDays,
  ChevronRight,
  Gift,
  MapPin,
  MessageCircle,
  Music,
  Phone,
  Send,
  X,
} from "lucide-react";
import { type CSSProperties, FormEvent, ReactNode, useEffect, useMemo, useState } from "react";
import { InvitationData } from "@/lib/data";
import { getTemplate } from "@/lib/data";
import { cn } from "@/lib/utils";

type DockKey = "calendar" | "contact" | "gift" | "location" | "song" | "rsvp";
export type InvitationDesignSettings = {
  themeColor?: string;
  textColor?: string;
  fontFamily?: "serif" | "sans" | "mono";
  fontScale?: number;
  coverImage?: string;
  backgroundColor?: string;
  surfaceColor?: string;
};

export type InvitationCopySettings = {
  welcomeMessage?: string;
  invitationWording?: string;
};

const dockItems: Array<{ key: DockKey; label: string; icon: ReactNode }> = [
  { key: "calendar", label: "Calendar", icon: <CalendarDays /> },
  { key: "contact", label: "Contact", icon: <Phone /> },
  { key: "gift", label: "Gift", icon: <Gift /> },
  { key: "location", label: "Location", icon: <MapPin /> },
  { key: "song", label: "Song", icon: <Music /> },
  { key: "rsvp", label: "RSVP", icon: <MessageCircle /> },
];

const fallbackEventDate = new Date("2026-12-12T00:00:00+08:00");
const initialCountdown = [
  { label: "Days", value: "00" },
  { label: "Hours", value: "00" },
  { label: "Minutes", value: "00" },
  { label: "Seconds", value: "00" },
];

export function PublicInvitationExperience({
  invitation,
  embedded = false,
  design,
  copy,
}: {
  invitation: InvitationData;
  embedded?: boolean;
  design?: InvitationDesignSettings;
  copy?: InvitationCopySettings;
}) {
  const [status, setStatus] = useState<string | null>(null);
  const template = getTemplate(invitation.templateSlug);
  const isDark = ["luxury-noir", "heritage-songket", "celestial-vow", "royal-blue"].includes(template.slug);
  const targetDate = useMemo(() => parseEventDate(invitation.event.date), [invitation.event.date]);
  const [countdown, setCountdown] = useState(initialCountdown);
  const gallery = invitation.gallery.length ? invitation.gallery : ["/window.svg", "/globe.svg", "/file.svg"];
  const bankAccounts = invitation.bankAccounts?.length ? invitation.bankAccounts : [invitation.gift];
  const wishlist = invitation.wishlist ?? [];
  const programme = invitation.programme ?? [
    { label: "Reception", time: `${invitation.event.startTime} - ${invitation.event.endTime}` },
  ];
  const accentColor = design?.themeColor ?? "#8f713d";
  const textColor = design?.textColor ?? "#1c1917";
  const backgroundColor = design?.backgroundColor ?? "#efeae1";
  const surfaceColor = design?.surfaceColor ?? "#f8f5ed";
  const fontStack =
    design?.fontFamily === "sans"
      ? "var(--font-sans)"
      : design?.fontFamily === "mono"
        ? "var(--font-mono)"
        : 'Georgia, "Times New Roman", serif';
  const scale = design?.fontScale ?? 1;

  useEffect(() => {
    const updateCountdown = () => setCountdown(getCountdown(targetDate));
    const timeoutId = window.setTimeout(updateCountdown, 0);
    const intervalId = window.setInterval(updateCountdown, 1000);
    return () => {
      window.clearTimeout(timeoutId);
      window.clearInterval(intervalId);
    };
  }, [targetDate]);

  async function handleRsvp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("Sending...");
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    const [rsvpRes, wishRes] = await Promise.all([
      fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invitationId: invitation.id, ...payload }),
      }),
      fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invitationId: invitation.id, guestName: payload.guestName, message: payload.message }),
      }),
    ]);

    setStatus(rsvpRes.ok && wishRes.ok ? "Thank you, your reply was received." : "Could not send yet. Try again later.");
  }

  return (
    <main
      className={cn("text-stone-900", embedded ? "relative h-full overflow-hidden" : "min-h-screen")}
      style={
        {
          "--invite-accent": accentColor,
          "--invite-text": textColor,
          "--invite-font-scale": scale,
          backgroundColor,
        } as CSSProperties
      }
    >
      <div
        className={cn("mx-auto max-w-[430px] shadow-2xl shadow-stone-950/20", embedded ? "h-full overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" : "min-h-screen")}
        style={{ backgroundColor: surfaceColor }}
      >
        {!embedded && <div id="opening-cover" className="fixed inset-0 z-50 flex h-dvh w-screen flex-col items-center justify-center bg-[#1f1b18]/95 px-6 text-center text-white">
          <div className="flex flex-col items-center">
            <span className="text-xs uppercase tracking-[0.34em] text-amber-100/75">The Wedding Of</span>
            <span className="mt-8 font-serif text-6xl leading-none">{invitation.couple.bride}</span>
            <span className="my-3 font-serif text-4xl text-amber-200">&</span>
            <span className="font-serif text-6xl leading-none">{invitation.couple.groom}</span>
            <a href="#invite" className="mt-10 rounded-full border border-white/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/90 transition active:scale-[0.98]">
              Open Invitation
            </a>
          </div>
        </div>}

        <section
          id="invite"
          className={cn("relative flex min-h-[100dvh] flex-col overflow-hidden px-7 py-9 text-center", !design?.coverImage && !design?.backgroundColor && "bg-gradient-to-b", !design?.coverImage && !design?.backgroundColor && template.palette, isDark && "text-white")}
          style={design?.backgroundColor && !design?.coverImage ? { backgroundColor: surfaceColor } : undefined}
        >
          {design?.coverImage && (
            <>
              <Image src={design.coverImage} alt="Invitation cover" fill priority={embedded} className="object-cover" sizes="430px" />
              <div className="absolute inset-0 bg-[#1f1b18]/45" />
            </>
          )}
          <Ornament />
          <div className="relative z-10 mt-auto" style={{ color: design?.coverImage ? "white" : undefined }}>
            <p className="text-xs uppercase tracking-[0.32em] opacity-70">The Wedding Of</p>
            <h1 className="mt-9 text-6xl leading-none" style={{ fontFamily: fontStack, fontSize: `calc(3.75rem * ${scale})` }}>{invitation.couple.bride}</h1>
            <p className="my-4 text-5xl" style={{ color: accentColor, fontFamily: fontStack }}>&</p>
            <h2 className="text-6xl leading-none" style={{ fontFamily: fontStack, fontSize: `calc(3.75rem * ${scale})` }}>{invitation.couple.groom}</h2>
            <p className="mt-9 text-sm uppercase tracking-[0.24em] opacity-75">{invitation.event.date}</p>
            <p className="mt-2 text-sm opacity-80">{invitation.event.startTime} - {invitation.event.endTime}</p>
          </div>
          <div className="relative z-10 mt-auto rounded-[1.25rem] border border-current/15 bg-white/55 p-4 text-left text-stone-900 shadow-sm backdrop-blur">
            <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500">Venue</p>
            <h3 className="mt-2 font-serif text-2xl">{invitation.event.venue}</h3>
            <p className="mt-2 text-sm leading-6 text-stone-600">{invitation.event.address}</p>
          </div>
        </section>

        <section className="space-y-11 px-7 py-12" style={{ color: textColor }}>
          <SectionTitle eyebrow={copy?.welcomeMessage ?? "With joy and gratitude"} title="You are invited" accentColor={accentColor} fontStack={fontStack} />
          <div className="space-y-5 text-center text-sm leading-7 text-stone-600">
            <p>{invitation.parents?.brideSide ?? "Our families"} & {invitation.parents?.groomSide ?? "beloved parents"}</p>
            <p>{copy?.invitationWording ?? "cordially invite you to celebrate the wedding reception of"}</p>
            <p className="text-3xl leading-tight text-stone-950" style={{ fontFamily: fontStack, fontSize: `calc(1.875rem * ${scale})` }}>{invitation.couple.bride} & {invitation.couple.groom}</p>
          </div>

          <div className="grid gap-3">
            <DetailRow label="Date" value={`${invitation.event.date}${invitation.event.hijriDate ? ` / ${invitation.event.hijriDate}` : ""}`} />
            <DetailRow label="Time" value={`${invitation.event.startTime} - ${invitation.event.endTime}`} />
            <DetailRow label="Venue" value={invitation.event.venue} />
          </div>

          <section className="rounded-[1.25rem] border border-stone-200 bg-white p-5 shadow-sm">
            <SectionTitle eyebrow="Programme" title="Majlis itinerary" compact accentColor={accentColor} fontStack={fontStack} />
            <div className="mt-5 divide-y divide-stone-100">
              {programme.map((item) => (
                <div key={`${item.label}-${item.time}`} className="grid grid-cols-[88px_1fr] gap-4 py-3 text-sm">
                  <span className="font-mono text-xs text-stone-500">{item.time}</span>
                  <span className="font-medium">{item.label}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <SectionTitle eyebrow="Counting days" title="Save the date" compact accentColor={accentColor} fontStack={fontStack} />
            <div className="mt-5 grid grid-cols-4 gap-2">
              {countdown.map((item) => (
                <div key={item.label} className="rounded-2xl border border-stone-200 bg-white py-4 text-center shadow-sm">
                  <p className="font-serif text-3xl">{item.value}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-stone-500">{item.label}</p>
                </div>
              ))}
            </div>
          </section>

          {invitation.settings.gallery && (
            <section>
              <SectionTitle eyebrow="Gallery" title="Our moments" compact accentColor={accentColor} fontStack={fontStack} />
              <div className="mt-5 grid grid-cols-3 gap-2">
                {gallery.slice(0, 6).map((image, index) => (
                  <div key={`${image}-${index}`} className={cn("relative overflow-hidden rounded-2xl", index === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square")}>
                    <Image src={image} alt="Wedding gallery" fill className="object-cover" sizes="(max-width: 480px) 60vw, 240px" />
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="grid grid-cols-2 gap-3">
            <StatCard label="Attending" value={invitation.attendance?.attending ?? 0} />
            <StatCard label="Not attending" value={invitation.attendance?.notAttending ?? 0} />
          </section>

          {invitation.settings.wishes && (
            <section>
              <SectionTitle eyebrow="Wishes" title="Guest messages" compact accentColor={accentColor} fontStack={fontStack} />
              <div className="mt-5 max-h-[360px] space-y-3 overflow-y-auto pr-1">
                {invitation.wishes.map((wish) => (
                  <blockquote key={`${wish.guestName}-${wish.message}`} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
                    <p className="text-sm leading-6 text-stone-700">&ldquo;{wish.message}&rdquo;</p>
                    <footer className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">{wish.guestName}</footer>
                  </blockquote>
                ))}
              </div>
            </section>
          )}
        </section>

        <div className="sticky bottom-0 z-40 border-t border-stone-200 bg-[#f8f5ed]/95 px-2 py-2 backdrop-blur">
          <div className="grid grid-cols-6 gap-1">
            {dockItems.map((item) => (
              <a
                key={item.key}
                href={`#${item.key}-panel`}
                className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-[10px] font-medium text-stone-600 transition hover:bg-white active:scale-95 [&_svg]:h-4 [&_svg]:w-4"
              >
                {item.icon}
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <TargetPanel embedded={embedded} id="calendar-panel" title="Calendar"><CalendarPanel invitation={invitation} /></TargetPanel>
      <TargetPanel embedded={embedded} id="contact-panel" title="Contact"><ContactPanel invitation={invitation} /></TargetPanel>
      <TargetPanel embedded={embedded} id="gift-panel" title="Gift"><GiftPanel bankAccounts={bankAccounts} wishlist={wishlist} /></TargetPanel>
      <TargetPanel embedded={embedded} id="location-panel" title="Location"><LocationPanel invitation={invitation} /></TargetPanel>
      <TargetPanel embedded={embedded} id="song-panel" title="Song"><SongPanel invitation={invitation} /></TargetPanel>
      <TargetPanel embedded={embedded} id="rsvp-panel" title="RSVP"><RsvpPanel invitation={invitation} status={status} onSubmit={handleRsvp} /></TargetPanel>
    </main>
  );
}

function TargetPanel({ embedded, id, title, children }: { embedded: boolean; id: string; title: string; children: ReactNode }) {
  return (
    <div id={id} className={cn("inset-0 z-50 hidden items-end justify-center bg-stone-950/45 p-3 target:flex sm:items-center", embedded ? "absolute" : "fixed")}>
      <section className="max-h-[86dvh] w-full max-w-[430px] overflow-y-auto rounded-t-[1.5rem] bg-[#fbf8f1] p-5 shadow-2xl sm:rounded-[1.5rem]">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-serif text-3xl">{title}</h2>
          <a href="#invite" className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white transition active:scale-95">
            <X className="h-4 w-4" />
          </a>
        </div>
        {children}
      </section>
    </div>
  );
}

function SectionTitle({
  eyebrow,
  title,
  compact = false,
  accentColor = "#8f713d",
  fontStack = 'Georgia, "Times New Roman", serif',
}: {
  eyebrow: string;
  title: string;
  compact?: boolean;
  accentColor?: string;
  fontStack?: string;
}) {
  return (
    <header className={compact ? "" : "text-center"}>
      <p className="text-[11px] font-semibold uppercase tracking-[0.24em]" style={{ color: accentColor }}>{eyebrow}</p>
      <h2 className={cn("mt-2 leading-tight text-stone-950", compact ? "text-3xl" : "text-4xl")} style={{ fontFamily: fontStack }}>{title}</h2>
    </header>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.25rem] border border-stone-200 bg-white p-4 shadow-sm">
      <p className="text-[11px] uppercase tracking-[0.22em] text-stone-500">{label}</p>
      <p className="mt-2 text-sm font-medium leading-6">{value}</p>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-[1.25rem] border border-stone-200 bg-white p-5 text-center shadow-sm">
      <p className="font-serif text-5xl">{value}</p>
      <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-stone-500">{label}</p>
    </div>
  );
}

function CalendarPanel({ invitation }: { invitation: InvitationData }) {
  return (
    <div className="space-y-3">
      <p className="text-sm leading-6 text-stone-600">{invitation.event.date}, {invitation.event.startTime} - {invitation.event.endTime}</p>
      <a href={calendarDataUrl(invitation)} download={`${invitation.slug}.ics`} className="flex min-h-12 items-center justify-between rounded-2xl bg-stone-950 px-4 text-sm font-semibold text-white transition active:scale-[0.98]">
        Save to calendar <ChevronRight className="h-4 w-4" />
      </a>
    </div>
  );
}

function ContactPanel({ invitation }: { invitation: InvitationData }) {
  return (
    <div className="space-y-3">
      {invitation.contacts.map((contact) => (
        <a key={contact.phone} href={`https://wa.me/${contact.phone}`} className="flex items-center justify-between rounded-2xl border border-stone-200 bg-white p-4 text-sm transition active:scale-[0.98]">
          <span><strong>{contact.name}</strong><span className="block text-stone-500">{contact.role}</span></span>
          WhatsApp
        </a>
      ))}
    </div>
  );
}

function GiftPanel({ bankAccounts, wishlist }: { bankAccounts: InvitationData["bankAccounts"]; wishlist: NonNullable<InvitationData["wishlist"]> }) {
  return (
    <div className="space-y-5">
      <div className="space-y-3">
        {bankAccounts?.map((account) => (
          <div key={`${account.bank}-${account.accountNumber}`} className="rounded-2xl border border-stone-200 bg-white p-4">
            <p className="text-sm font-semibold">{account.bank}</p>
            <p className="mt-2 text-sm text-stone-600">{account.accountName}</p>
            <p className="mt-1 font-mono text-base">{account.accountNumber}</p>
          </div>
        ))}
      </div>
      {wishlist.length > 0 && (
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">Wishlist</p>
          {wishlist.map((item) => (
            <button key={item.name} type="button" disabled={item.status === "reserved"} className="flex w-full items-center justify-between rounded-2xl border border-stone-200 bg-white p-4 text-left text-sm transition active:scale-[0.98] disabled:opacity-55">
              <span>{item.name}</span>
              <span className="rounded-full border border-stone-200 px-3 py-1 text-[11px]">{item.actionLabel ?? (item.status === "reserved" ? "Reserved" : "Reserve")}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function LocationPanel({ invitation }: { invitation: InvitationData }) {
  const encoded = encodeURIComponent(invitation.event.address);
  return (
    <div className="space-y-3">
      <p className="text-sm leading-6 text-stone-600">{invitation.event.venue}<br />{invitation.event.address}</p>
      <a href={`https://www.google.com/maps/search/?api=1&query=${encoded}`} className="flex min-h-12 items-center justify-between rounded-2xl border border-stone-200 bg-white px-4 text-sm font-semibold transition active:scale-[0.98]">Google Maps <ChevronRight className="h-4 w-4" /></a>
      <a href={`https://waze.com/ul?q=${encoded}`} className="flex min-h-12 items-center justify-between rounded-2xl bg-stone-950 px-4 text-sm font-semibold text-white transition active:scale-[0.98]">Waze <ChevronRight className="h-4 w-4" /></a>
    </div>
  );
}

function SongPanel({ invitation }: { invitation: InvitationData }) {
  return invitation.settings.music && invitation.musicUrl ? (
    <a href={invitation.musicUrl} className="flex min-h-12 items-center justify-between rounded-2xl bg-stone-950 px-4 text-sm font-semibold text-white transition active:scale-[0.98]">Open music <ChevronRight className="h-4 w-4" /></a>
  ) : (
    <p className="rounded-2xl border border-stone-200 bg-white p-4 text-sm text-stone-600">No song has been added to this invitation yet.</p>
  );
}

function RsvpPanel({ invitation, status, onSubmit }: { invitation: InvitationData; status: string | null; onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block text-sm font-medium">Name<input name="guestName" required className="mt-2 h-12 w-full rounded-2xl border border-stone-200 bg-white px-4 outline-none focus:border-[#8f713d]" /></label>
      <label className="block text-sm font-medium">Attendance<select name="attendance" defaultValue="attending" className="mt-2 h-12 w-full rounded-2xl border border-stone-200 bg-white px-4 outline-none focus:border-[#8f713d]"><option value="attending">Attending</option><option value="not_attending">Not attending</option></select></label>
      <label className="block text-sm font-medium">Pax<input name="pax" type="number" min="0" defaultValue="1" className="mt-2 h-12 w-full rounded-2xl border border-stone-200 bg-white px-4 outline-none focus:border-[#8f713d]" /></label>
      <label className="block text-sm font-medium">Wish<textarea name="message" required className="mt-2 min-h-28 w-full rounded-2xl border border-stone-200 bg-white p-4 outline-none focus:border-[#8f713d]" /></label>
      <input type="hidden" name="slug" value={invitation.slug} />
      <button className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-stone-950 px-4 text-sm font-semibold text-white transition active:scale-[0.98]">
        <Send className="h-4 w-4" /> Send reply
      </button>
      {status && <p className="text-sm text-stone-600">{status}</p>}
    </form>
  );
}

function Ornament() {
  return (
    <>
      <div className="absolute inset-4 border border-[#aa956f]/30" />
      <div className="absolute inset-8 border border-[#aa956f]/20" />
      <div className="absolute inset-x-16 top-24 h-px bg-gradient-to-r from-transparent via-[#aa956f] to-transparent" />
      <div className="absolute inset-x-16 bottom-28 h-px bg-gradient-to-r from-transparent via-[#aa956f] to-transparent" />
    </>
  );
}

function parseEventDate(date: string) {
  const parsed = Date.parse(date);
  return Number.isNaN(parsed) ? fallbackEventDate : new Date(parsed);
}

function getCountdown(target: Date) {
  const diff = Math.max(0, target.getTime() - Date.now());
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff / 3_600_000) % 24);
  const minutes = Math.floor((diff / 60_000) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return [
    { label: "Days", value: days.toString().padStart(2, "0") },
    { label: "Hours", value: hours.toString().padStart(2, "0") },
    { label: "Minutes", value: minutes.toString().padStart(2, "0") },
    { label: "Seconds", value: seconds.toString().padStart(2, "0") },
  ];
}

function calendarDataUrl(invitation: InvitationData) {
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

  return `data:text/calendar;charset=utf-8,${encodeURIComponent(body)}`;
}
