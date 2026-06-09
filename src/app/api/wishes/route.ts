import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export async function POST(req: Request) {
  const payload = await req.json();

  if (!payload.guestName || !payload.message) {
    return NextResponse.json({ error: "Name and message are required." }, { status: 400 });
  }

  if (!process.env.SUPABASE_SECRET_KEY) {
    return NextResponse.json({ ok: true, demo: true });
  }

  const supabase = getSupabaseAdmin();
  const { error } = await supabase.from("wishes").insert({
    invitation_id: payload.invitationId,
    guest_name: payload.guestName,
    message: payload.message,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
