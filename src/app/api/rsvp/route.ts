import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export async function POST(req: Request) {
  const payload = await req.json();

  if (!payload.guestName || !payload.attendance) {
    return NextResponse.json({ error: "Name and attendance are required." }, { status: 400 });
  }

  if (!process.env.SUPABASE_SECRET_KEY) {
    return NextResponse.json({ ok: true, demo: true });
  }

  const supabase = getSupabaseAdmin();
  const { error } = await supabase.from("rsvps").insert({
    invitation_id: payload.invitationId,
    guest_name: payload.guestName,
    attendance: payload.attendance,
    pax: Number(payload.pax ?? 1),
    message: payload.message ?? null,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
