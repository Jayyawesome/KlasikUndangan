import { CalendarDays, Gift, MapPin, MessageCircle, Music, Phone } from "lucide-react";
import Image from "next/image";
import { InvitationData, getTemplate } from "@/lib/data";
import { cn } from "@/lib/utils";

type InvitationCardProps = {
  invitation: InvitationData;
  compact?: boolean;
};

export function InvitationCard({ invitation, compact = false }: InvitationCardProps) {
  const template = getTemplate(invitation.templateSlug);
  const isDark = ["luxury-noir", "heritage-songket", "celestial-vow", "royal-blue"].includes(template.slug);
  const isOrnate = template.motif === "ornate";
  const text = isDark ? "text-stone-50" : "text-stone-900";
  const muted = isDark ? "text-stone-300" : "text-stone-600";
  const line = isDark ? "border-amber-300/30" : "border-amber-700/20";
  const accent = template.accent;

  return (
    <article
      className={cn(
        "mx-auto w-full max-w-[430px] overflow-hidden border shadow-xl shadow-stone-900/10",
        isOrnate ? "rounded-none" : "rounded-3xl",
        compact ? "min-h-[660px]" : "min-h-[760px]",
        isDark ? "border-stone-700 bg-stone-950" : "border-stone-200 bg-white",
      )}
    >
      <section className={cn("relative flex min-h-[660px] flex-col bg-gradient-to-b px-6 py-8 sm:min-h-[720px] sm:px-8 sm:py-10", template.palette, text)}>
        <TemplateMotif motif={template.motif} isDark={isDark} />
        <div className={cn("absolute inset-x-8 top-8 h-px border-t", line)} />
        <div className={cn("absolute inset-x-8 bottom-8 h-px border-t", line)} />

        <header className={cn("relative z-10 flex flex-1 flex-col text-center", template.motif === "editorial" ? "items-start justify-center text-left" : "items-center justify-center")}>
          {template.motif === "monogram" && (
            <div className={cn("mb-8 flex h-20 w-20 items-center justify-center rounded-full border font-serif text-3xl", isDark ? "border-amber-200/30 text-amber-100" : "border-stone-300 text-stone-800")}>
              {invitation.couple.bride.charAt(0)}{invitation.couple.groom.charAt(0)}
            </div>
          )}
          <p className={cn("text-xs uppercase tracking-[0.35em]", muted)}>The Wedding Of</p>
          <h1 className="mt-8 font-serif text-5xl leading-none tracking-normal sm:text-6xl">
            {invitation.couple.bride}
          </h1>
          <p className={cn("my-3 font-serif text-4xl", accent)}>&</p>
          <h2 className="font-serif text-5xl leading-none tracking-normal sm:text-6xl">
            {invitation.couple.groom}
          </h2>
          <div className={cn("mt-10 h-10 border-l", line)} />
          <p className={cn("mt-8 text-sm uppercase tracking-[0.25em]", muted)}>{invitation.event.date}</p>
          <p className="mt-3 text-sm">{invitation.event.startTime} - {invitation.event.endTime}</p>
        </header>

        <div className={cn("relative z-10 border p-5 text-center", isOrnate ? "rounded-none" : "rounded-2xl", line, isDark ? "bg-white/5" : "bg-white/80")}>
          <MapPin className={cn("mx-auto h-5 w-5", accent)} />
          <h3 className="mt-3 font-serif text-2xl">{invitation.event.venue}</h3>
          <p className={cn("mt-2 text-sm leading-6", muted)}>{invitation.event.address}</p>
          <div className="mt-4 flex justify-center gap-3">
            <a className="inline-flex min-h-10 items-center rounded-full border border-current/30 px-4 py-2 text-xs uppercase tracking-[0.18em]" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(invitation.event.address)}`}>
              Maps
            </a>
            <a className="inline-flex min-h-10 items-center rounded-full border border-current/30 px-4 py-2 text-xs uppercase tracking-[0.18em]" href={`https://waze.com/ul?q=${encodeURIComponent(invitation.event.address)}`}>
              Waze
            </a>
          </div>
        </div>
      </section>

      {!compact && (
        <section className={cn("space-y-8 px-6 py-10 [contain-intrinsic-size:900px] [content-visibility:auto] sm:px-8", isDark ? "bg-stone-950 text-stone-50" : "bg-stone-50 text-stone-900")}>
          <InfoBlock icon={<CalendarDays />} title="Calendar">
            <p>{invitation.event.date}, {invitation.event.startTime}</p>
          </InfoBlock>

          <InfoBlock icon={<Phone />} title="Contacts">
            <div className="space-y-3">
              {invitation.contacts.map((contact) => (
                <a key={contact.phone} className="flex items-center justify-between rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-900" href={`https://wa.me/${contact.phone}`}>
                  <span>
                    <strong>{contact.name}</strong>
                    <span className="block text-stone-500">{contact.role}</span>
                  </span>
                  WhatsApp
                </a>
              ))}
            </div>
          </InfoBlock>

          {invitation.settings.moneyGift && (
            <InfoBlock icon={<Gift />} title="Money Gift">
              <div className="rounded-xl border border-stone-200 bg-white p-4 text-sm text-stone-900">
                <p className="font-medium">{invitation.gift.bank}</p>
                <p>{invitation.gift.accountName}</p>
                <p className="font-mono text-base">{invitation.gift.accountNumber}</p>
              </div>
            </InfoBlock>
          )}

          {invitation.settings.gallery && invitation.gallery.length > 0 && (
            <InfoBlock icon={<Music />} title="Gallery">
              <div className="grid grid-cols-3 gap-3">
                {invitation.gallery.map((image) => (
                  <div key={image} className="relative aspect-[3/4] overflow-hidden rounded-xl">
                    <Image src={image} alt="Wedding gallery" fill className="object-cover" sizes="(max-width: 480px) 28vw, 120px" />
                  </div>
                ))}
              </div>
            </InfoBlock>
          )}

          {invitation.settings.music && invitation.musicUrl && (
            <InfoBlock icon={<Music />} title="Music">
              <a className="inline-flex min-h-11 items-center rounded-full border border-stone-300 bg-white px-4 text-sm font-medium text-stone-900" href={invitation.musicUrl}>
                Open music
              </a>
            </InfoBlock>
          )}

          {invitation.settings.wishes && (
            <InfoBlock icon={<MessageCircle />} title="Wishes">
              <div className="space-y-3">
                {invitation.wishes.map((wish) => (
                  <blockquote key={`${wish.guestName}-${wish.message}`} className="rounded-xl border border-stone-200 bg-white p-4 text-sm text-stone-800">
                    <p>{wish.message}</p>
                    <footer className="mt-2 text-xs uppercase tracking-[0.18em] text-stone-500">{wish.guestName}</footer>
                  </blockquote>
                ))}
              </div>
            </InfoBlock>
          )}
        </section>
      )}
    </article>
  );
}

function TemplateMotif({ motif, isDark }: { motif: string; isDark: boolean }) {
  const softLine = isDark ? "border-white/12" : "border-stone-900/10";
  const softFill = isDark ? "bg-white/8" : "bg-stone-900/5";

  if (motif === "editorial") {
    return (
      <>
        <div className={cn("absolute left-8 top-20 h-40 border-l", softLine)} />
        <div className={cn("absolute left-8 top-20 w-24 border-t", softLine)} />
      </>
    );
  }

  if (motif === "heritage") {
    return (
      <>
        <div className={cn("absolute inset-5 border", softLine)} />
        <div className={cn("absolute inset-8 border", softLine)} />
      </>
    );
  }

  if (motif === "botanical") {
    return (
      <>
        <div className={cn("absolute -left-10 top-28 h-48 w-28 rotate-12 rounded-[60%] border", softLine)} />
        <div className={cn("absolute -right-10 bottom-28 h-48 w-28 rotate-12 rounded-[60%] border", softLine)} />
      </>
    );
  }

  if (motif === "celestial") {
    return (
      <>
        <div className={cn("absolute left-12 top-28 h-px w-36 rotate-12", softFill)} />
        <div className={cn("absolute right-12 top-44 h-px w-28 -rotate-12", softFill)} />
        <div className={cn("absolute left-20 bottom-44 h-px w-40 -rotate-6", softFill)} />
      </>
    );
  }

  if (motif === "coastal") {
    return (
      <>
        <div className={cn("absolute inset-x-0 top-28 h-px", softFill)} />
        <div className={cn("absolute inset-x-0 top-32 h-px", softFill)} />
        <div className={cn("absolute inset-x-0 bottom-28 h-px", softFill)} />
      </>
    );
  }

  if (motif === "ornate") {
    return (
      <>
        <div
          className="absolute inset-0 opacity-25 mix-blend-multiply"
          style={{
            backgroundImage: 'url("https://jemputan.me/images/upload/staticbg/1772502101_ISL016_StaticBG.png")',
            backgroundPosition: "center top",
            backgroundSize: "cover",
          }}
        />
        <div className="absolute inset-x-4 top-0 bottom-0 border-x border-[#a48e6d]/30" />
        <div className="absolute inset-6 border border-[#a48e6d]/35" />
        <div className="absolute inset-x-16 top-20 h-px bg-gradient-to-r from-transparent via-[#a48e6d] to-transparent" />
        <div className="absolute inset-x-16 bottom-28 h-px bg-gradient-to-r from-transparent via-[#a48e6d] to-transparent" />
      </>
    );
  }

  if (motif === "frame") {
    return <div className={cn("absolute inset-6 rounded-[24px] border", softLine)} />;
  }

  return null;
}

function InfoBlock({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-rose-700/20 text-rose-700 [&_svg]:h-4 [&_svg]:w-4">
          {icon}
        </span>
        <h3 className="font-serif text-2xl">{title}</h3>
      </div>
      {children}
    </section>
  );
}
