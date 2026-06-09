"use client";

import { EyeOff, ImagePlus, Rocket, Save, UploadCloud } from "lucide-react";
import { useState } from "react";
import { publishInvitation, saveInvitation, unpublishInvitation } from "@/app/editor/actions";
import { InvitationData } from "@/lib/data";
import { createClient } from "@/lib/supabase-browser";

export function EditorForm({
  invitationId,
  initialInvitation,
}: {
  invitationId: string;
  initialInvitation: InvitationData;
}) {
  const [invitation, setInvitation] = useState(initialInvitation);
  const [status, setStatus] = useState<string | null>(null);

  function update(path: string, value: string) {
    setInvitation((current) => {
      const next = structuredClone(current);
      const parts = path.split(".");
      let target: Record<string, unknown> = next as unknown as Record<string, unknown>;
      for (const part of parts.slice(0, -1)) {
        target = target[part] as Record<string, unknown>;
      }
      target[parts.at(-1)!] = value;
      return next;
    });
  }

  function updateBoolean(path: string, value: boolean) {
    setInvitation((current) => {
      const next = structuredClone(current);
      const parts = path.split(".");
      let target: Record<string, unknown> = next as unknown as Record<string, unknown>;
      for (const part of parts.slice(0, -1)) {
        target = target[part] as Record<string, unknown>;
      }
      target[parts.at(-1)!] = value;
      return next;
    });
  }

  async function uploadGalleryImage(file: File) {
    setStatus("Uploading image...");
    const supabase = createClient();
    const extension = file.name.split(".").pop() ?? "jpg";
    const path = `${invitationId}/${crypto.randomUUID()}.${extension}`;
    const { error } = await supabase.storage.from("invitation-media").upload(path, file, {
      cacheControl: "3600",
      upsert: false,
    });

    if (error) {
      setStatus(error.message);
      return;
    }

    const { data } = supabase.storage.from("invitation-media").getPublicUrl(path);
    setInvitation((current) => ({
      ...current,
      gallery: [...current.gallery, data.publicUrl],
    }));
    setStatus("Image added. Save draft to keep it.");
  }

  return (
    <form className="space-y-8 rounded-3xl border border-stone-200 bg-white p-6 shadow-xl shadow-stone-900/5">
      <Section title="Couple">
        <Input label="Bride name" value={invitation.couple.bride} onChange={(value) => update("couple.bride", value)} />
        <Input label="Groom name" value={invitation.couple.groom} onChange={(value) => update("couple.groom", value)} />
      </Section>

      <Section title="Event">
        <Input label="Date" value={invitation.event.date} onChange={(value) => update("event.date", value)} />
        <Input label="Start time" value={invitation.event.startTime} onChange={(value) => update("event.startTime", value)} />
        <Input label="End time" value={invitation.event.endTime} onChange={(value) => update("event.endTime", value)} />
        <Input label="Venue" value={invitation.event.venue} onChange={(value) => update("event.venue", value)} />
        <Input label="Address" value={invitation.event.address} onChange={(value) => update("event.address", value)} />
      </Section>

      <Section title="Money Gift">
        <Input label="Bank" value={invitation.gift.bank} onChange={(value) => update("gift.bank", value)} />
        <Input label="Account name" value={invitation.gift.accountName} onChange={(value) => update("gift.accountName", value)} />
        <Input label="Account number" value={invitation.gift.accountNumber} onChange={(value) => update("gift.accountNumber", value)} />
      </Section>

      <Section title="Features">
        <Toggle label="RSVP form" checked={invitation.settings.rsvp} onChange={(value) => updateBoolean("settings.rsvp", value)} />
        <Toggle label="Guest wishes" checked={invitation.settings.wishes} onChange={(value) => updateBoolean("settings.wishes", value)} />
        <Toggle label="Money gift" checked={invitation.settings.moneyGift} onChange={(value) => updateBoolean("settings.moneyGift", value)} />
        <Toggle label="Gallery" checked={invitation.settings.gallery} onChange={(value) => updateBoolean("settings.gallery", value)} />
        <Toggle label="Music link" checked={invitation.settings.music} onChange={(value) => updateBoolean("settings.music", value)} />
        <Input label="Music URL" value={invitation.musicUrl} onChange={(value) => update("musicUrl", value)} />
      </Section>

      <Section title="Image Upload">
        <div className="rounded-2xl border border-dashed border-stone-300 bg-stone-50 p-5">
          <ImagePlus className="h-5 w-5 text-stone-500" />
          <p className="mt-3 text-sm text-stone-600">Upload gallery photos to Supabase Storage. Save draft after upload to persist the image list.</p>
          <label className="mt-4 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium transition hover:border-stone-400">
            <UploadCloud className="h-4 w-4" />
            Choose images
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) {
                  void uploadGalleryImage(file);
                }
              }}
            />
          </label>
          {invitation.gallery.length > 0 && (
            <p className="mt-3 text-xs text-stone-500">{invitation.gallery.length} gallery images attached.</p>
          )}
        </div>
      </Section>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={async () => {
            setStatus("Saving...");
            await saveInvitation(invitationId, invitation);
            setStatus("Saved to Supabase.");
          }}
          className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-stone-950 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-stone-800 focus:outline-none focus:ring-4 focus:ring-stone-950/15"
        >
          <Save className="h-4 w-4" />
          Save draft
        </button>
        <button
          type="button"
          onClick={async () => {
            setStatus("Publishing...");
            await publishInvitation(invitationId, invitation);
            setStatus(`Published at /i/${invitation.slug}.`);
          }}
          className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-rose-700 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-800 focus:outline-none focus:ring-4 focus:ring-rose-700/15"
        >
          <Rocket className="h-4 w-4" />
          Publish
        </button>
        <button
          type="button"
          onClick={async () => {
            setStatus("Unpublishing...");
            await unpublishInvitation(invitationId, invitation.slug);
            setStatus("Invitation moved back to draft.");
          }}
          className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-stone-300 px-5 text-sm font-semibold transition hover:border-stone-400 focus:outline-none focus:ring-4 focus:ring-stone-950/10"
        >
          <EyeOff className="h-4 w-4" />
          Unpublish
        </button>
      </div>
      {status && <p className="text-sm text-stone-600">{status}</p>}
    </form>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="grid gap-4">
      <legend className="mb-3 font-serif text-2xl text-stone-950">{title}</legend>
      {children}
    </fieldset>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <label className="flex min-h-11 items-center justify-between gap-4 rounded-2xl border border-stone-200 px-4 py-3 text-sm font-medium text-stone-700">
      {label}
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="h-5 w-5 accent-rose-700"
      />
    </label>
  );
}

function Input({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-stone-700">
      {label}
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-12 rounded-2xl border border-stone-200 bg-white px-4 text-base text-stone-950 outline-none transition focus:border-rose-700 focus:ring-4 focus:ring-rose-700/10"
      />
    </label>
  );
}
