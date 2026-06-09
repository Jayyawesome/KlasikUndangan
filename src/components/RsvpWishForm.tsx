"use client";

import { Send } from "lucide-react";
import { useState } from "react";

export function RsvpWishForm({ invitationId }: { invitationId: string }) {
  const [status, setStatus] = useState<string | null>(null);

  async function submit(formData: FormData) {
    setStatus("Sending...");
    const payload = Object.fromEntries(formData.entries());

    const [rsvpRes, wishRes] = await Promise.all([
      fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invitationId, ...payload }),
      }),
      fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invitationId, guestName: payload.guestName, message: payload.message }),
      }),
    ]);

    setStatus(rsvpRes.ok && wishRes.ok ? "Thank you, your reply was received." : "Could not send yet. Try again later.");
  }

  return (
    <form action={submit} className="mx-auto mt-10 max-w-md rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
      <h2 className="font-serif text-3xl text-stone-900">RSVP & Wishes</h2>
      <div className="mt-5 grid gap-4">
        <input name="guestName" required placeholder="Your name" className="h-11 rounded-xl border border-stone-200 px-3 outline-none focus:border-amber-700" />
        <select name="attendance" className="h-11 rounded-xl border border-stone-200 px-3 outline-none focus:border-amber-700" defaultValue="attending">
          <option value="attending">Attending</option>
          <option value="not_attending">Not attending</option>
        </select>
        <input name="pax" type="number" min="0" defaultValue="1" className="h-11 rounded-xl border border-stone-200 px-3 outline-none focus:border-amber-700" />
        <textarea name="message" required placeholder="Your wish" className="min-h-28 rounded-xl border border-stone-200 p-3 outline-none focus:border-amber-700" />
      </div>
      <button className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-stone-950 px-5 text-sm font-medium text-white">
        <Send className="h-4 w-4" />
        Send reply
      </button>
      {status && <p className="mt-4 text-sm text-stone-600">{status}</p>}
    </form>
  );
}
