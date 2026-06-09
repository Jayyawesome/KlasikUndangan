"use client";

import Link from "next/link";
import {
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  Heart,
  MapPin,
  Save,
  Sparkles,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { ComboBox, Input, Label, ListBox } from "@/components/ui/heroui-combo-box";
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
];

const backgroundColors: Record<string, { background: string; surface: string }> = {
  "minimal-ivory": { background: "#efeae1", surface: "#f8f5ed" },
  "modern-nikah": { background: "#eaf2e8", surface: "#fbfbf5" },
  "garden-floral": { background: "#f8e9e9", surface: "#fff8f7" },
  "luxury-noir": { background: "#171411", surface: "#25211c" },
  "soft-sage": { background: "#e8f0e4", surface: "#f8faf4" },
  "editorial-blush": { background: "#f4e0df", surface: "#fff8f6" },
  "heritage-songket": { background: "#17382f", surface: "#24483b" },
  "pearl-monogram": { background: "#f4f0e6", surface: "#fffdfa" },
  "celestial-vow": { background: "#151827", surface: "#202436" },
  "terracotta-majlis": { background: "#f0dccb", surface: "#fff8ef" },
  "coastal-serenade": { background: "#dfeaf0", surface: "#f8fcff" },
  "botanical-mono": { background: "#e9eee8", surface: "#fbfdf9" },
  "royal-blue": { background: "#17294f", surface: "#203868" },
  "watercolor-dawn": { background: "#f6dfd8", surface: "#fff7f2" },
  "akad-minimal": { background: "#f3f5ec", surface: "#fffffb" },
  "classic-script": { background: "#eee5d7", surface: "#fbf8f1" },
};

export function StudioTemplateEditor({
  initialInvitation,
  templates,
}: StudioTemplateEditorProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [invitation, setInvitation] = useState(initialInvitation);
  const [backgroundSlug, setBackgroundSlug] = useState("minimal-ivory");
  const [language, setLanguage] = useState<"en" | "my">("my");
  const [packageChoice, setPackageChoice] = useState("gold");
  const [ownDesign, setOwnDesign] = useState(false);
  const [videoCover, setVideoCover] = useState(false);
  const [customOpenText, setCustomOpenText] = useState(false);
  const [openingButtonColor, setOpeningButtonColor] = useState("#9b7a32");
  const [effectColor, setEffectColor] = useState("#ffffff");
  const [menuBackgroundColor, setMenuBackgroundColor] = useState("#ffffff");
  const [menuIconColor, setMenuIconColor] = useState("#000000");
  const [showMenuLabels, setShowMenuLabels] = useState(true);
  const [showMenuMusic, setShowMenuMusic] = useState(true);
  const [showMenuCalendar, setShowMenuCalendar] = useState(true);
  const [showFullPreview, setShowFullPreview] = useState(false);
  const [status, setStatus] = useState("Live preview ready");

  const activeStep = steps[stepIndex];
  const activeTemplate = useMemo(
    () =>
      templates.find((template) => template.slug === invitation.templateSlug) ??
      templates[0],
    [invitation.templateSlug, templates]
  );
  const styleChoices = useMemo(() => {
    return featuredStyleSlugs
      .map((slug) => templates.find((template) => template.slug === slug))
      .filter(Boolean) as Template[];
  }, [templates]);
  const backgroundChoices = useMemo(
    () => templates.filter((template) => !featuredStyleSlugs.includes(template.slug)),
    [templates]
  );
  const selectedBackground =
    backgroundChoices.find((template) => template.slug === backgroundSlug) ??
    backgroundChoices[0];
  const selectedBackgroundColors = backgroundColors[selectedBackground?.slug ?? "minimal-ivory"] ?? backgroundColors["minimal-ivory"];

  const design: InvitationDesignSettings = {
    themeColor: activeTemplate.slug === "motion-serene" ? "#9b7a32" : "#8f713d",
    textColor: ["luxury-noir", "heritage-songket", "celestial-vow", "royal-blue"].includes(backgroundSlug)
      ? "#f8f5ed"
      : "#1c1917",
    fontFamily: "serif",
    fontScale: 1,
    coverImage: "",
    backgroundColor: selectedBackgroundColors.background,
    surfaceColor: selectedBackgroundColors.surface,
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
    <div className="min-h-screen bg-[#fbfbfa] text-stone-950">
      <header className="border-b border-stone-200 bg-white backdrop-blur">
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
            <button
              type="button"
              onClick={() => setShowFullPreview(true)}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-stone-300 bg-white px-4 text-sm font-medium text-stone-800 shadow-sm transition hover:border-stone-400"
            >
              <Eye className="h-4 w-4" />
              Preview
            </button>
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
          <div className="overflow-hidden border border-stone-200 bg-[#fdfdfd] shadow-lg shadow-stone-950/5">
            <div className="border-b border-stone-200 bg-white px-5 py-5 sm:px-6">
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-[#9b7a32]">
                Studio
              </p>
              <h2 className="mt-1 text-3xl font-semibold tracking-normal">
                {activeStep.label}
              </h2>
              <p className="mt-1 text-sm text-stone-500">
                Step {stepIndex + 1} of {steps.length}
              </p>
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
                    data-testid={`studio-step-${id}`}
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

            <div className="max-h-[calc(100dvh-285px)] min-h-[520px] overflow-y-auto bg-[#fdfdfd] p-5 sm:p-6">
              {activeStep.id === "style" && (
                <StyleStep
                  designTemplates={styleChoices}
                  backgroundTemplates={backgroundChoices}
                  selectedSlug={invitation.templateSlug}
                  selectedBackgroundSlug={backgroundSlug}
                  language={language}
                  packageChoice={packageChoice}
                  ownDesign={ownDesign}
                  videoCover={videoCover}
                  customOpenText={customOpenText}
                  openingButtonColor={openingButtonColor}
                  effectColor={effectColor}
                  menuBackgroundColor={menuBackgroundColor}
                  menuIconColor={menuIconColor}
                  showMenuLabels={showMenuLabels}
                  showMenuMusic={showMenuMusic}
                  showMenuCalendar={showMenuCalendar}
                  onLanguageChange={setLanguage}
                  onPackageChange={setPackageChoice}
                  onOwnDesignChange={setOwnDesign}
                  onVideoCoverChange={setVideoCover}
                  onCustomOpenTextChange={setCustomOpenText}
                  onOpeningButtonColorChange={setOpeningButtonColor}
                  onEffectColorChange={setEffectColor}
                  onMenuBackgroundColorChange={setMenuBackgroundColor}
                  onMenuIconColorChange={setMenuIconColor}
                  onShowMenuLabelsChange={setShowMenuLabels}
                  onShowMenuMusicChange={setShowMenuMusic}
                  onShowMenuCalendarChange={setShowMenuCalendar}
                  onSelect={(slug) => update("templateSlug", slug)}
                  onBackgroundSelect={(slug) => {
                    setBackgroundSlug(slug);
                    setStatus("Background colour updated");
                  }}
                />
              )}

              {activeStep.id === "couple" && (
                <CoupleStep invitation={invitation} update={update} />
              )}

              {activeStep.id === "event" && (
                <EventStep invitation={invitation} update={update} />
              )}

              {activeStep.id === "details" && (
                <DetailsStep
                  invitation={invitation}
                  update={update}
                  updateContact={updateContact}
                />
              )}

              {activeStep.id === "features" && (
                <FeaturesStep
                  invitation={invitation}
                  update={update}
                  updateBoolean={updateBoolean}
                />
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
                <MotionSereneTemplate invitation={invitation} embedded backgroundColor={selectedBackgroundColors.surface} />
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

      {showFullPreview && (
        <div className="fixed inset-0 z-[100] bg-stone-950">
          <div className="absolute right-4 top-4 z-[110] flex items-center gap-2">
            <span className="hidden rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur sm:inline-flex">
              Live mobile preview
            </span>
            <button
              type="button"
              onClick={() => setShowFullPreview(false)}
              className="grid h-11 w-11 place-items-center rounded-full bg-white text-stone-950 shadow-lg transition hover:bg-stone-100"
              aria-label="Close full preview"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="h-dvh w-screen overflow-y-auto bg-[#efeae1]">
            {invitation.templateSlug === "motion-serene" ? (
              <MotionSereneTemplate
                key={`full-${invitation.templateSlug}-${backgroundSlug}`}
                invitation={invitation}
                backgroundColor={selectedBackgroundColors.surface}
              />
            ) : (
              <PublicInvitationExperience
                key={`full-${invitation.templateSlug}-${backgroundSlug}`}
                invitation={invitation}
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
      )}
    </div>
  );
}

function StyleStep({
  designTemplates,
  backgroundTemplates,
  selectedSlug,
  selectedBackgroundSlug,
  language,
  packageChoice,
  ownDesign,
  videoCover,
  customOpenText,
  openingButtonColor,
  effectColor,
  menuBackgroundColor,
  menuIconColor,
  showMenuLabels,
  showMenuMusic,
  showMenuCalendar,
  onLanguageChange,
  onPackageChange,
  onOwnDesignChange,
  onVideoCoverChange,
  onCustomOpenTextChange,
  onOpeningButtonColorChange,
  onEffectColorChange,
  onMenuBackgroundColorChange,
  onMenuIconColorChange,
  onShowMenuLabelsChange,
  onShowMenuMusicChange,
  onShowMenuCalendarChange,
  onSelect,
  onBackgroundSelect,
}: {
  designTemplates: Template[];
  backgroundTemplates: Template[];
  selectedSlug: string;
  selectedBackgroundSlug: string;
  language: "en" | "my";
  packageChoice: string;
  ownDesign: boolean;
  videoCover: boolean;
  customOpenText: boolean;
  openingButtonColor: string;
  effectColor: string;
  menuBackgroundColor: string;
  menuIconColor: string;
  showMenuLabels: boolean;
  showMenuMusic: boolean;
  showMenuCalendar: boolean;
  onLanguageChange: (value: "en" | "my") => void;
  onPackageChange: (value: string) => void;
  onOwnDesignChange: (value: boolean) => void;
  onVideoCoverChange: (value: boolean) => void;
  onCustomOpenTextChange: (value: boolean) => void;
  onOpeningButtonColorChange: (value: string) => void;
  onEffectColorChange: (value: string) => void;
  onMenuBackgroundColorChange: (value: string) => void;
  onMenuIconColorChange: (value: string) => void;
  onShowMenuLabelsChange: (value: boolean) => void;
  onShowMenuMusicChange: (value: boolean) => void;
  onShowMenuCalendarChange: (value: boolean) => void;
  onSelect: (slug: string) => void;
  onBackgroundSelect: (slug: string) => void;
}) {
  const selectedTemplate = designTemplates.find((template) => template.slug === selectedSlug) ?? designTemplates[0];

  return (
    <div className="mx-auto max-w-[980px] bg-[#fdfdfd]">
      <div className="mb-5">
        <h3 className="text-base font-semibold uppercase tracking-[0.18em] text-stone-900">
          Studio
        </h3>
        <p className="mt-1 text-sm text-stone-600 underline">
          Bahasa & Rekaan
        </p>
      </div>

      <div className="grid gap-5">
        <FormGroup title="Bahasa Kad">
          <p className="mb-3 text-xs italic text-stone-500">
            Sokongan dwibahasa tersedia sebahagian sahaja.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <LanguageOption
              active={language === "en"}
              label="English"
              onClick={() => onLanguageChange("en")}
            />
            <LanguageOption
              active={language === "my"}
              label="Melayu"
              onClick={() => onLanguageChange("my")}
            />
          </div>
        </FormGroup>

        <FormGroup title="Pakej Pilihan">
          <NativeSelect
            label="Pakej Pilihan"
            value={packageChoice}
            onChange={onPackageChange}
            options={[
              { value: "bronze", label: "Bronze (RM30)" },
              { value: "silver", label: "Silver (RM40)" },
              { value: "gold", label: "Gold (RM60)" },
            ]}
          />
          <div className="mt-4 grid gap-2">
            <MiniSwitch
              checked={ownDesign}
              label="Muatnaik Rekaan Sendiri (+RM10)"
              onChange={onOwnDesignChange}
            />
            <MiniSwitch
              checked={videoCover}
              label="Muatnaik Cover Video (+RM10)"
              onChange={onVideoCoverChange}
            />
          </div>
        </FormGroup>

        <FormGroup title="Kod Rekaan">
          <div className="grid gap-4 md:grid-cols-[120px_1fr]">
            <div className={cn("flex min-h-28 items-center justify-center border border-stone-200 bg-gradient-to-br p-3 text-center", selectedTemplate?.palette)}>
              <span className="font-serif text-xl leading-tight text-stone-900">
                {selectedTemplate?.name ?? "Design"}
              </span>
            </div>
            <div className="min-w-0">
              <p className="mb-2 text-sm font-medium text-stone-800">
                Kod Rekaan <span className="text-red-500">*</span>
              </p>
              <p className="mb-3 text-xs italic text-stone-500">
                Anda boleh tukar rekaan kemudian, tanpa had.
              </p>
              <ComboBox
                fullWidth
                selectedKey={selectedSlug}
                onSelectionChange={(key) => {
                  if (key) onSelect(String(key));
                }}
              >
                <Label>Pilih rekaan</Label>
                <ComboBox.InputGroup>
                  <Input placeholder="Elegant Jemputan Gold or Motion Serene" />
                  <ComboBox.Trigger />
                </ComboBox.InputGroup>
                <ComboBox.Popover>
                  <ListBox>
                    {designTemplates.map((template) => (
                      <ListBox.Item key={template.slug} id={template.slug} textValue={template.name}>
                        {template.name}
                        <ListBox.ItemIndicator />
                      </ListBox.Item>
                    ))}
                  </ListBox>
                </ComboBox.Popover>
              </ComboBox>
            </div>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {designTemplates.map((template) => {
              const selected = template.slug === selectedSlug;
              return (
                <DesignCard
                  key={template.slug}
                  selected={selected}
                  template={template}
                  onSelect={onSelect}
                />
              );
            })}
          </div>
        </FormGroup>

        <FormGroup title="Latar Rekaan">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {backgroundTemplates.map((template) => {
              const selected = template.slug === selectedBackgroundSlug;
              return (
                <button
                  key={template.slug}
                  data-testid={`background-colour-${template.slug}`}
                  type="button"
                  onClick={() => onBackgroundSelect(template.slug)}
                  className={cn(
                    "flex min-h-24 items-center gap-3 border bg-white p-3 text-left transition hover:border-stone-400",
                    selected ? "border-[#9b7a32] ring-2 ring-[#9b7a32]/20" : "border-stone-200"
                  )}
                >
                  <span className={cn("h-14 w-14 shrink-0 bg-gradient-to-br", template.palette)} />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-stone-900">
                      {template.name}
                    </span>
                    <span className="mt-1 block text-xs text-stone-500">
                      {template.colorTags.join(" / ")}
                    </span>
                  </span>
                  {selected && (
                    <span className="ml-auto inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-stone-950 text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </FormGroup>

        <FormGroup title="Gaya Bukaan">
          <NativeSelect
            label="Gaya Bukaan"
            value="window-a"
            onChange={() => undefined}
            options={[
              { value: "none", label: "Tiada (lagu/video tak boleh autoplay)" },
              { value: "window-a", label: "Tingkap A" },
              { value: "window-b", label: "Tingkap B" },
              { value: "slide-a", label: "Gelongsor A" },
              { value: "envelope-a", label: "Sampul A" },
              { value: "fade", label: "Memudar" },
              { value: "rise", label: "Menaik" },
            ]}
          />
        </FormGroup>

        <FormGroup title="Butang Buka">
          <MiniSwitch
            checked={customOpenText}
            label="Teks Custom"
            onChange={onCustomOpenTextChange}
          />
          <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
            <Field
              label="Teks butang"
              value="Open Invitation"
              onChange={() => undefined}
            />
            <ColorControl
              label="Latar"
              value={openingButtonColor}
              onChange={onOpeningButtonColorChange}
            />
          </div>
        </FormGroup>

        <FormGroup title="Animasi Efek">
          <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
            <NativeSelect
              label="Animasi Efek"
              value="bubbles-1"
              onChange={() => undefined}
              options={[
                { value: "none", label: "Tiada" },
                { value: "snow-1", label: "Salji #1" },
                { value: "snow-2", label: "Salji #2" },
                { value: "bubbles-1", label: "Buih #1" },
                { value: "bubbles-2", label: "Buih #2" },
                { value: "sparkle", label: "Kelip-Kelip" },
                { value: "stars", label: "Bintang" },
              ]}
            />
            <ColorControl label="Warna" value={effectColor} onChange={onEffectColorChange} />
          </div>
        </FormGroup>

        <FormGroup title="Bar Menu">
          <div className="grid gap-3 sm:grid-cols-2">
            <ColorControl label="Latar" value={menuBackgroundColor} onChange={onMenuBackgroundColorChange} />
            <ColorControl label="Ikon" value={menuIconColor} onChange={onMenuIconColorChange} />
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            <MiniSwitch checked={showMenuLabels} label="Label" onChange={onShowMenuLabelsChange} />
            <MiniSwitch checked={showMenuMusic} label="Muzik" onChange={onShowMenuMusicChange} />
            <MiniSwitch checked={showMenuCalendar} label="Kalendar" onChange={onShowMenuCalendarChange} />
          </div>
        </FormGroup>
      </div>
    </div>
  );
}

function CoupleStep({
  invitation,
  update,
}: {
  invitation: InvitationData;
  update: (path: string, value: string) => void;
}) {
  return (
    <div className="mx-auto max-w-[980px] bg-[#fdfdfd]">
      <div className="mb-5">
        <h3 className="text-base font-semibold uppercase tracking-[0.18em] text-stone-900">
          Studio
        </h3>
        <p className="mt-1 text-sm text-stone-600 underline">
          Nama & Keluarga
        </p>
      </div>

      <div className="grid gap-5">
        <FormGroup title="Jenis Majlis">
          <TextArea
            label="Jenis Majlis"
            value={invitation.eventType ?? ""}
            onChange={(value) => update("eventType", value)}
          />
        </FormGroup>

        <FormGroup title="Nama Panggilan">
          <p className="mb-3 text-xs italic text-stone-500">
            Nama ini digunakan pada cover dan bahagian utama kad.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Nama pengantin perempuan"
              value={invitation.couple.bride}
              onChange={(value) => update("couple.bride", value)}
            />
            <Field
              label="Nama pengantin lelaki"
              value={invitation.couple.groom}
              onChange={(value) => update("couple.groom", value)}
            />
          </div>
        </FormGroup>

        <FormGroup title="Nama Ibu Bapa / Tuan Rumah">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextArea
              label="Keluarga pihak perempuan"
              value={invitation.parents?.brideSide ?? ""}
              onChange={(value) => update("parents.brideSide", value)}
            />
            <TextArea
              label="Keluarga pihak lelaki"
              value={invitation.parents?.groomSide ?? ""}
              onChange={(value) => update("parents.groomSide", value)}
            />
          </div>
        </FormGroup>

        <FormGroup title="Ayat Jemputan">
          <TextArea
            label="Pembuka Ucapan"
            value={invitation.greetPhrase ?? ""}
            onChange={(value) => update("greetPhrase", value)}
          />
          <div className="mt-4">
            <TextArea
              label="Ayat Jemputan"
              value={invitation.invitePhrase ?? ""}
              onChange={(value) => update("invitePhrase", value)}
            />
          </div>
        </FormGroup>
      </div>
    </div>
  );
}

function EventStep({
  invitation,
  update,
}: {
  invitation: InvitationData;
  update: (path: string, value: string) => void;
}) {
  return (
    <div className="mx-auto max-w-[980px] bg-[#fdfdfd]">
      <div className="mb-5">
        <h3 className="text-base font-semibold uppercase tracking-[0.18em] text-stone-900">
          Studio
        </h3>
        <p className="mt-1 text-sm text-stone-600 underline">
          Tarikh & Tempat
        </p>
      </div>

      <div className="grid gap-5">
        <FormGroup title="Tarikh & Waktu Majlis">
          <div className="grid gap-4 sm:grid-cols-3">
            <Field
              label="Tarikh Majlis"
              value={invitation.event.date}
              onChange={(value) => update("event.date", value)}
            />
            <Field
              label="Waktu Bermula"
              value={invitation.event.startTime}
              onChange={(value) => update("event.startTime", value)}
            />
            <Field
              label="Waktu Berakhir"
              value={invitation.event.endTime}
              onChange={(value) => update("event.endTime", value)}
            />
          </div>
          <div className="mt-4">
            <Field
              label="Tarikh Hijri"
              value={invitation.event.hijriDate ?? ""}
              onChange={(value) => update("event.hijriDate", value)}
            />
          </div>
        </FormGroup>

        <FormGroup title="Lokasi Majlis">
          <TextArea
            label="Nama Tempat / Hashtag / dll"
            value={invitation.event.venue}
            onChange={(value) => update("event.venue", value)}
          />
          <div className="mt-4">
            <TextArea
              label="Alamat penuh"
              value={invitation.event.address}
              onChange={(value) => update("event.address", value)}
            />
          </div>
        </FormGroup>

        <FormGroup title="Pautan Peta">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Google Maps"
              value={invitation.mapLinks?.googleMaps ?? ""}
              onChange={(value) => update("mapLinks.googleMaps", value)}
            />
            <Field
              label="Waze"
              value={invitation.mapLinks?.waze ?? ""}
              onChange={(value) => update("mapLinks.waze", value)}
            />
          </div>
          <div className="mt-4">
            <Field
              label="Koordinat GPS"
              value={invitation.coordinates ?? ""}
              onChange={(value) => update("coordinates", value)}
            />
          </div>
        </FormGroup>

        <FormGroup title="Tetapan Tambahan">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Dress code"
              value={invitation.dressCode ?? ""}
              onChange={(value) => update("dressCode", value)}
            />
            <Field
              label="Hashtag"
              value={invitation.hashtag ?? ""}
              onChange={(value) => update("hashtag", value)}
            />
          </div>
        </FormGroup>
      </div>
    </div>
  );
}

function DetailsStep({
  invitation,
  update,
  updateContact,
}: {
  invitation: InvitationData;
  update: (path: string, value: string) => void;
  updateContact: (index: number, field: "name" | "role" | "phone", value: string) => void;
}) {
  return (
    <div className="mx-auto max-w-[980px] bg-[#fdfdfd]">
      <div className="mb-5">
        <h3 className="text-base font-semibold uppercase tracking-[0.18em] text-stone-900">
          Studio
        </h3>
        <p className="mt-1 text-sm text-stone-600 underline">
          Hubungi & Hadiah
        </p>
      </div>

      <div className="grid gap-5">
        <FormGroup title="Hubungi">
          <div className="grid gap-4 sm:grid-cols-3">
            <Field
              label="Nama"
              value={invitation.contacts[0]?.name ?? ""}
              onChange={(value) => updateContact(0, "name", value)}
            />
            <Field
              label="Peranan"
              value={invitation.contacts[0]?.role ?? ""}
              onChange={(value) => updateContact(0, "role", value)}
            />
            <Field
              label="Nombor WhatsApp"
              value={invitation.contacts[0]?.phone ?? ""}
              onChange={(value) => updateContact(0, "phone", value)}
            />
          </div>
        </FormGroup>

        <FormGroup title="Money Gift">
          <div className="grid gap-4 sm:grid-cols-3">
            <Field
              label="Bank"
              value={invitation.gift.bank}
              onChange={(value) => update("gift.bank", value)}
            />
            <Field
              label="Nama akaun"
              value={invitation.gift.accountName}
              onChange={(value) => update("gift.accountName", value)}
            />
            <Field
              label="Nombor akaun"
              value={invitation.gift.accountNumber}
              onChange={(value) => update("gift.accountNumber", value)}
            />
          </div>
          <div className="mt-4">
            <TextArea
              label="Nota hadiah"
              value={invitation.giftNote ?? ""}
              onChange={(value) => update("giftNote", value)}
            />
          </div>
        </FormGroup>

        <FormGroup title="Teks Kongsi">
          <TextArea
            label="Teks WhatsApp / Share"
            value={invitation.shareText ?? ""}
            onChange={(value) => update("shareText", value)}
          />
        </FormGroup>
      </div>
    </div>
  );
}

function FeaturesStep({
  invitation,
  update,
  updateBoolean,
}: {
  invitation: InvitationData;
  update: (path: string, value: string) => void;
  updateBoolean: (path: string, value: boolean) => void;
}) {
  return (
    <div className="mx-auto max-w-[980px] bg-[#fdfdfd]">
      <div className="mb-5">
        <h3 className="text-base font-semibold uppercase tracking-[0.18em] text-stone-900">
          Studio
        </h3>
        <p className="mt-1 text-sm text-stone-600 underline">
          Fungsi Kad
        </p>
      </div>

      <div className="grid gap-5">
        <FormGroup title="Paparan Bahagian">
          <div className="grid gap-2 sm:grid-cols-2">
            <MiniSwitch
              checked={invitation.settings.rsvp}
              label="RSVP"
              onChange={(value) => updateBoolean("settings.rsvp", value)}
            />
            <MiniSwitch
              checked={invitation.settings.wishes}
              label="Ucapan Tetamu"
              onChange={(value) => updateBoolean("settings.wishes", value)}
            />
            <MiniSwitch
              checked={invitation.settings.moneyGift}
              label="Money Gift"
              onChange={(value) => updateBoolean("settings.moneyGift", value)}
            />
            <MiniSwitch
              checked={invitation.settings.gallery}
              label="Galeri"
              onChange={(value) => updateBoolean("settings.gallery", value)}
            />
            <MiniSwitch
              checked={invitation.settings.music}
              label="Muzik"
              onChange={(value) => updateBoolean("settings.music", value)}
            />
          </div>
        </FormGroup>

        <FormGroup title="Lagu">
          <Field
            label="Pautan YouTube atau Spotify"
            value={invitation.musicUrl}
            onChange={(value) => update("musicUrl", value)}
          />
        </FormGroup>

        <FormGroup title="RSVP">
          <div className="grid gap-4 sm:grid-cols-3">
            <NativeSelect
              label="Jenis RSVP"
              value={invitation.rsvpConfig?.type ?? "standard"}
              onChange={(value) => update("rsvpConfig.type", value)}
              options={[
                { value: "standard", label: "Standard" },
                { value: "slots", label: "Slot masa" },
                { value: "external", label: "External form" },
              ]}
            />
            <Field
              label="Had tetamu"
              value={String(invitation.rsvpConfig?.guestLimit ?? 500)}
              onChange={(value) => update("rsvpConfig.guestLimit", value)}
            />
            <Field
              label="Had pax"
              value={String(invitation.rsvpConfig?.slots?.[0]?.paxLimit ?? 10)}
              onChange={(value) => update("rsvpConfig.slots.0.paxLimit", value)}
            />
          </div>
          <div className="mt-4">
            <TextArea
              label="Nota RSVP"
              value={invitation.rsvpConfig?.note ?? ""}
              onChange={(value) => update("rsvpConfig.note", value)}
            />
          </div>
        </FormGroup>

        <FormGroup title="Galeri">
          <div className="grid gap-4 sm:grid-cols-3">
            <Field
              label="Margin"
              value={String(invitation.gallerySettings?.margin ?? 20)}
              onChange={(value) => update("gallerySettings.margin", value)}
            />
            <NativeSelect
              label="Efek galeri"
              value={invitation.gallerySettings?.effect ?? "coverflow"}
              onChange={(value) => update("gallerySettings.effect", value)}
              options={[
                { value: "coverflow", label: "Coverflow" },
                { value: "slide", label: "Slide" },
                { value: "fade", label: "Fade" },
              ]}
            />
            <Field
              label="Border radius"
              value={String(invitation.gallerySettings?.borderRadius ?? 10)}
              onChange={(value) => update("gallerySettings.borderRadius", value)}
            />
          </div>
        </FormGroup>
      </div>
    </div>
  );
}

function FormGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-b border-stone-200 bg-[#fdfdfd] pb-5 last:border-b-0">
      <h4 className="mb-3 text-sm font-semibold text-stone-800">{title}</h4>
      {children}
    </section>
  );
}

function LanguageOption({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex min-h-12 items-center justify-center gap-3 border px-4 text-sm font-medium transition",
        active
          ? "border-[#9b7a32] bg-[#f8f5ed] text-stone-950 ring-2 ring-[#9b7a32]/15"
          : "border-stone-200 bg-white text-stone-600 hover:border-stone-300"
      )}
    >
      <span className="grid h-6 w-6 place-items-center rounded-full border border-current text-[10px] uppercase">
        {label.slice(0, 2)}
      </span>
      {label}
    </button>
  );
}

function NativeSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: Array<{ value: string; label: string }>;
  onChange: (value: string) => void;
}) {
  const fieldId = toFieldId(label);

  return (
    <label htmlFor={fieldId} className="grid gap-1.5 text-sm font-medium text-stone-600">
      {label}
      <select
        id={fieldId}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-11 w-full border border-stone-200 bg-white px-3 text-sm text-stone-950 outline-none transition focus:border-[#9b7a32] focus:ring-4 focus:ring-[#9b7a32]/10"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function MiniSwitch({
  checked,
  label,
  onChange,
}: {
  checked: boolean;
  label: string;
  onChange: (value: boolean) => void;
}) {
  const fieldId = toFieldId(label);

  return (
    <label htmlFor={fieldId} className="flex min-h-10 cursor-pointer items-center gap-3 text-sm text-stone-700">
      <span
        className={cn(
          "relative h-6 w-11 rounded-full border transition",
          checked ? "border-[#9b7a32] bg-[#9b7a32]" : "border-stone-300 bg-stone-100"
        )}
      >
        <input
          id={fieldId}
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          className="sr-only"
        />
        <span
          className={cn(
            "absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition",
            checked ? "left-6" : "left-1"
          )}
        />
      </span>
      <span>{label}</span>
    </label>
  );
}

function ColorControl({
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
      <span className="flex min-h-11 items-center border border-stone-200 bg-white">
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="min-h-10 w-[96px] border-0 bg-white px-3 font-mono text-xs text-stone-950 outline-none"
        />
        <input
          id={fieldId}
          type="color"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-10 w-12 border-0 bg-transparent p-1"
        />
      </span>
    </label>
  );
}

function DesignCard({
  template,
  selected,
  onSelect,
}: {
  template: Template;
  selected: boolean;
  onSelect: (slug: string) => void;
}) {
  return (
    <button
      data-testid={`design-style-${template.slug}`}
      type="button"
      onClick={() => onSelect(template.slug)}
      className={cn(
        "group overflow-hidden border bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg",
        selected
          ? "border-[#9b7a32] ring-2 ring-[#9b7a32]/20"
          : "border-stone-200"
      )}
    >
      <div
        className={cn(
          "relative flex min-h-[190px] items-center justify-center overflow-hidden bg-gradient-to-br p-6 text-center",
          template.palette
        )}
      >
        <div className="absolute inset-5 border border-[#aa956f]/35" />
        <div className="absolute inset-x-12 top-10 h-px bg-gradient-to-r from-transparent via-[#aa956f] to-transparent" />
        <div className="relative">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-stone-600">
            {template.style}
          </p>
          <h3 className="mt-4 font-serif text-4xl leading-none">
            {template.name}
          </h3>
          <span className="mt-8 inline-flex min-h-10 items-center rounded-full bg-[#9b7a32] px-5 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-lg shadow-[#9b7a32]/20 transition group-hover:bg-[#806428]">
            Open Invitation
          </span>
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

function toFieldId(label: string) {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
