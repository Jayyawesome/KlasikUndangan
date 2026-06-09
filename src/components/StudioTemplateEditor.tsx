"use client";

import Link from "next/link";
import {
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  Gift,
  Heart,
  ImagePlus,
  MapPin,
  Music2,
  Phone,
  Save,
  Sparkles,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  PublicInvitationExperience,
  type InvitationDesignSettings,
} from "@/components/PublicInvitationExperience";
import { MotionSereneTemplate } from "@/components/templates/MotionSereneTemplate";
import { InvitationData, Template } from "@/lib/data";
import { cn } from "@/lib/utils";

type BuilderStep = "style" | "couple" | "event" | "details" | "features";

type StudioTemplateEditorProps = {
  initialInvitation: InvitationData;
  templates: Template[];
};

const steps: Array<{ id: BuilderStep; label: string; icon: typeof Heart }> = [
  { id: "style", label: "Style", icon: Sparkles },
  { id: "couple", label: "Couple", icon: Heart },
  { id: "event", label: "Event", icon: CalendarDays },
  { id: "details", label: "Details", icon: MapPin },
  { id: "features", label: "Features", icon: Check },
];

const featuredStyleSlugs = [
  "elegant-jemputan-gold",
  "motion-serene",
  "minimal-ivory",
  "garden-floral",
];

export function StudioTemplateEditor({
  initialInvitation,
  templates,
}: StudioTemplateEditorProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [invitation, setInvitation] = useState(initialInvitation);
  const [status, setStatus] = useState("Live preview ready");

  const activeStep = steps[stepIndex];
  const activeTemplate = useMemo(
    () =>
      templates.find((template) => template.slug === invitation.templateSlug) ??
      templates[0],
    [invitation.templateSlug, templates]
  );
  const styleChoices = useMemo(() => {
    const featured = featuredStyleSlugs
      .map((slug) => templates.find((template) => template.slug === slug))
      .filter(Boolean) as Template[];
    const rest = templates.filter(
      (template) => !featuredStyleSlugs.includes(template.slug)
    );
    return [...featured, ...rest];
  }, [templates]);

  const design: InvitationDesignSettings = {
    themeColor: activeTemplate.slug === "motion-serene" ? "#9b7a32" : "#8f713d",
    textColor: "#1c1917",
    fontFamily: "serif",
    fontScale: 1,
    coverImage: "",
  };

  function update(path: string, value: string) {
    setInvitation((current) => {
      const next = structuredClone(current);
      const parts = path.split(".");
      let target = next as unknown as Record<string, unknown>;
      for (const part of parts.slice(0, -1)) {
        if (target[part] === undefined || target[part] === null) {
          target[part] = {};
        }
        target = target[part] as Record<string, unknown>;
      }
      target[parts.at(-1)!] = value;
      return next;
    });
    setStatus("Editing live preview");
  }

  function updateBoolean(path: string, value: boolean) {
    setInvitation((current) => {
      const next = structuredClone(current);
      const parts = path.split(".");
      let target = next as unknown as Record<string, unknown>;
      for (const part of parts.slice(0, -1)) {
        if (target[part] === undefined || target[part] === null) {
          target[part] = {};
        }
        target = target[part] as Record<string, unknown>;
      }
      target[parts.at(-1)!] = value;
      return next;
    });
    setStatus("Editing live preview");
  }

  function updateContact(index: number, field: "name" | "role" | "phone", value: string) {
    setInvitation((current) => {
      const contacts = [...current.contacts];
      contacts[index] = { ...contacts[index], [field]: value };
      return { ...current, contacts };
    });
    setStatus("Editing live preview");
  }

  function nextStep() {
    setStepIndex((current) => Math.min(current + 1, steps.length - 1));
  }

  function previousStep() {
    setStepIndex((current) => Math.max(current - 1, 0));
  }

  return (
    <div className="min-h-screen bg-[#f7f4ee] text-stone-950">
      <header className="border-b border-stone-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/catalog"
              className="inline-flex min-h-10 items-center rounded-full border border-stone-300 bg-white px-4 text-sm font-medium text-stone-700 shadow-sm transition hover:border-stone-400"
            >
              Catalog
            </Link>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9b7a32]">
                Customer studio
              </p>
              <h1 className="truncate text-2xl font-semibold tracking-normal">
                {activeTemplate.name}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex min-h-10 items-center rounded-full border border-stone-200 bg-white px-4 text-sm text-stone-600">
              {status}
            </span>
            <Link
              href={`/templates/${activeTemplate.slug}`}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-stone-300 bg-white px-4 text-sm font-medium text-stone-800 shadow-sm transition hover:border-stone-400"
            >
              <Eye className="h-4 w-4" />
              Preview
            </Link>
            <button
              type="button"
              onClick={() => setStatus("Draft saved locally")}
              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-stone-950 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-stone-800"
            >
              <Save className="h-4 w-4" />
              Save draft
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1500px] gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1fr)_430px]">
        <section className="min-w-0">
          <div className="overflow-hidden border border-stone-200 bg-white shadow-xl shadow-stone-950/5">
            <div className="border-b border-stone-200 px-5 py-5 sm:px-6">
              <p className="text-sm font-medium text-[#9b7a32]">
                Step {stepIndex + 1} of {steps.length}
              </p>
              <h2 className="mt-1 text-3xl font-semibold tracking-normal">
                {activeStep.label}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600">
                Fill only what matters first. The mobile preview updates beside
                the form while the customer edits.
              </p>
            </div>

            <div className="border-b border-stone-200 px-5 py-4 sm:px-6">
              <div className="grid grid-cols-5 gap-2">
                {steps.map(({ id, label, icon: Icon }, index) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setStepIndex(index)}
                    className={cn(
                      "flex min-h-12 flex-col items-center justify-center gap-1 border text-xs font-medium transition",
                      index === stepIndex
                        ? "border-stone-950 bg-stone-950 text-white"
                        : "border-stone-200 bg-white text-stone-600 hover:border-stone-300"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="hidden sm:inline">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="max-h-[calc(100dvh-285px)] min-h-[520px] overflow-y-auto p-5 sm:p-6">
              {activeStep.id === "style" && (
                <StyleStep
                  templates={styleChoices}
                  selectedSlug={invitation.templateSlug}
                  onSelect={(slug) => update("templateSlug", slug)}
                />
              )}

              {activeStep.id === "couple" && (
                <div className="grid gap-5">
                  <Panel title="Couple names" icon={Heart}>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        label="Bride name"
                        value={invitation.couple.bride}
                        onChange={(value) => update("couple.bride", value)}
                      />
                      <Field
                        label="Groom name"
                        value={invitation.couple.groom}
                        onChange={(value) => update("couple.groom", value)}
                      />
                    </div>
                  </Panel>
                  <Panel title="Parents / hosts" icon={Users}>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        label="Bride family"
                        value={invitation.parents?.brideSide ?? ""}
                        onChange={(value) => update("parents.brideSide", value)}
                      />
                      <Field
                        label="Groom family"
                        value={invitation.parents?.groomSide ?? ""}
                        onChange={(value) => update("parents.groomSide", value)}
                      />
                    </div>
                  </Panel>
                </div>
              )}

              {activeStep.id === "event" && (
                <div className="grid gap-5">
                  <Panel title="Event date and time" icon={CalendarDays}>
                    <div className="grid gap-4 sm:grid-cols-3">
                      <Field
                        label="Date"
                        value={invitation.event.date}
                        onChange={(value) => update("event.date", value)}
                      />
                      <Field
                        label="Start time"
                        value={invitation.event.startTime}
                        onChange={(value) => update("event.startTime", value)}
                      />
                      <Field
                        label="End time"
                        value={invitation.event.endTime}
                        onChange={(value) => update("event.endTime", value)}
                      />
                    </div>
                  </Panel>
                  <Panel title="Venue" icon={MapPin}>
                    <div className="grid gap-4">
                      <Field
                        label="Venue name"
                        value={invitation.event.venue}
                        onChange={(value) => update("event.venue", value)}
                      />
                      <TextArea
                        label="Full address"
                        value={invitation.event.address}
                        onChange={(value) => update("event.address", value)}
                      />
                    </div>
                  </Panel>
                </div>
              )}

              {activeStep.id === "details" && (
                <div className="grid gap-5">
                  <Panel title="Contact person" icon={Phone}>
                    <div className="grid gap-4 sm:grid-cols-3">
                      <Field
                        label="Name"
                        value={invitation.contacts[0]?.name ?? ""}
                        onChange={(value) => updateContact(0, "name", value)}
                      />
                      <Field
                        label="Role"
                        value={invitation.contacts[0]?.role ?? ""}
                        onChange={(value) => updateContact(0, "role", value)}
                      />
                      <Field
                        label="WhatsApp phone"
                        value={invitation.contacts[0]?.phone ?? ""}
                        onChange={(value) => updateContact(0, "phone", value)}
                      />
                    </div>
                  </Panel>
                  <Panel title="Money gift" icon={Gift}>
                    <div className="grid gap-4 sm:grid-cols-3">
                      <Field
                        label="Bank"
                        value={invitation.gift.bank}
                        onChange={(value) => update("gift.bank", value)}
                      />
                      <Field
                        label="Account name"
                        value={invitation.gift.accountName}
                        onChange={(value) => update("gift.accountName", value)}
                      />
                      <Field
                        label="Account number"
                        value={invitation.gift.accountNumber}
                        onChange={(value) => update("gift.accountNumber", value)}
                      />
                    </div>
                  </Panel>
                </div>
              )}

              {activeStep.id === "features" && (
                <div className="grid gap-5">
                  <Panel title="Show or hide sections" icon={Check}>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Toggle
                        icon={Users}
                        label="RSVP"
                        checked={invitation.settings.rsvp}
                        onChange={(value) => updateBoolean("settings.rsvp", value)}
                      />
                      <Toggle
                        icon={Heart}
                        label="Guest wishes"
                        checked={invitation.settings.wishes}
                        onChange={(value) => updateBoolean("settings.wishes", value)}
                      />
                      <Toggle
                        icon={Gift}
                        label="Money gift"
                        checked={invitation.settings.moneyGift}
                        onChange={(value) =>
                          updateBoolean("settings.moneyGift", value)
                        }
                      />
                      <Toggle
                        icon={ImagePlus}
                        label="Gallery"
                        checked={invitation.settings.gallery}
                        onChange={(value) =>
                          updateBoolean("settings.gallery", value)
                        }
                      />
                      <Toggle
                        icon={Music2}
                        label="Music"
                        checked={invitation.settings.music}
                        onChange={(value) =>
                          updateBoolean("settings.music", value)
                        }
                      />
                    </div>
                  </Panel>
                  <Panel title="Music link" icon={Music2}>
                    <Field
                      label="YouTube or Spotify URL"
                      value={invitation.musicUrl}
                      onChange={(value) => update("musicUrl", value)}
                    />
                  </Panel>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-stone-200 px-5 py-4 sm:px-6">
              <button
                type="button"
                onClick={previousStep}
                disabled={stepIndex === 0}
                className="inline-flex min-h-11 items-center gap-2 border border-stone-300 bg-white px-4 text-sm font-medium text-stone-800 transition hover:border-stone-400 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
                Back
              </button>
              <button
                type="button"
                onClick={stepIndex === steps.length - 1 ? () => setStatus("Ready to publish") : nextStep}
                className="inline-flex min-h-11 items-center gap-2 bg-stone-950 px-5 text-sm font-semibold text-white transition hover:bg-stone-800"
              >
                {stepIndex === steps.length - 1 ? "Finish" : "Next"}
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        <aside className="lg:sticky lg:top-6">
          <div className="border border-stone-200 bg-[#171411] p-3 shadow-2xl shadow-stone-900/20">
            <div className="mb-3 flex items-center justify-between px-2 pt-1 text-xs font-medium uppercase tracking-[0.18em] text-stone-300">
              <span>Live preview</span>
              <span>Mobile</span>
            </div>
            <div className="h-[760px] overflow-hidden bg-[#efeae1] shadow-2xl shadow-black/35">
              {invitation.templateSlug === "motion-serene" ? (
                <MotionSereneTemplate invitation={invitation} embedded />
              ) : (
                <PublicInvitationExperience
                  invitation={invitation}
                  embedded
                  design={design}
                  copy={{
                    welcomeMessage: "Together with their families",
                    invitationWording:
                      "With joy and gratitude, we invite you to celebrate our wedding reception.",
                  }}
                />
              )}
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}

function StyleStep({
  templates,
  selectedSlug,
  onSelect,
}: {
  templates: Template[];
  selectedSlug: string;
  onSelect: (slug: string) => void;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {templates.map((template) => {
        const selected = template.slug === selectedSlug;
        return (
          <button
            key={template.slug}
            type="button"
            onClick={() => onSelect(template.slug)}
            className={cn(
              "overflow-hidden border bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg",
              selected
                ? "border-stone-950 ring-4 ring-stone-950/10"
                : "border-stone-200"
            )}
          >
            <div
              className={cn(
                "flex aspect-[4/3] items-center justify-center bg-gradient-to-br p-5 text-center",
                template.palette
              )}
            >
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-stone-600">
                  {template.style}
                </p>
                <h3 className="mt-3 font-serif text-3xl leading-none">
                  {template.name}
                </h3>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="font-medium">{template.name}</p>
                {selected && (
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-stone-950 text-white">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {template.description}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}

function Panel({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: typeof Heart;
  children: React.ReactNode;
}) {
  return (
    <section className="border border-stone-200 bg-[#fbfaf7] p-5">
      <div className="mb-4 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center border border-stone-200 bg-white text-[#9b7a32]">
          <Icon className="h-4 w-4" />
        </span>
        <h3 className="text-lg font-semibold tracking-normal">{title}</h3>
      </div>
      {children}
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const fieldId = toFieldId(label);

  return (
    <label htmlFor={fieldId} className="grid gap-1.5 text-sm font-medium text-stone-600">
      {label}
      <input
        id={fieldId}
        name={fieldId}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-11 w-full border border-stone-200 bg-white px-3 text-sm text-stone-950 outline-none transition focus:border-[#9b7a32] focus:ring-4 focus:ring-[#9b7a32]/10"
      />
    </label>
  );
}

function TextArea({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const fieldId = toFieldId(label);

  return (
    <label htmlFor={fieldId} className="grid gap-1.5 text-sm font-medium text-stone-600">
      {label}
      <textarea
        id={fieldId}
        name={fieldId}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={4}
        className="w-full resize-none border border-stone-200 bg-white px-3 py-3 text-sm leading-6 text-stone-950 outline-none transition focus:border-[#9b7a32] focus:ring-4 focus:ring-[#9b7a32]/10"
      />
    </label>
  );
}

function Toggle({
  icon: Icon,
  label,
  checked,
  onChange,
}: {
  icon: typeof Heart;
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  const fieldId = toFieldId(label);

  return (
    <label htmlFor={fieldId} className="flex min-h-14 cursor-pointer items-center justify-between gap-4 border border-stone-200 bg-white px-4 text-sm font-medium text-stone-800 transition hover:border-stone-300">
      <span className="flex items-center gap-3">
        <Icon className="h-4 w-4 text-[#9b7a32]" />
        {label}
      </span>
      <input
        id={fieldId}
        name={fieldId}
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="h-5 w-5 accent-[#9b7a32]"
      />
    </label>
  );
}

function toFieldId(label: string) {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
