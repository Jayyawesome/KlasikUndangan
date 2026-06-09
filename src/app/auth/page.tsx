"use client";

import Link from "next/link";
import { KeyRound, Mail, UserPlus } from "lucide-react";
import { useState } from "react";
import { createClient } from "@/lib/supabase-browser";

export default function AuthPage() {
  const [status, setStatus] = useState<string | null>(null);

  async function signIn(formData: FormData) {
    const email = String(formData.get("email"));
    setStatus("Sending magic link...");

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
        },
      });
      setStatus(error ? error.message : "Check your email for the login link.");
    } catch {
      setStatus("Add Supabase URL and publishable key to .env.local first.");
    }
  }

  async function signInWithPassword(formData: FormData) {
    const email = String(formData.get("email"));
    const password = String(formData.get("password"));
    setStatus("Signing in...");

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setStatus(error.message);
        return;
      }
      window.location.href = "/dashboard";
    } catch {
      setStatus("Add Supabase URL and publishable key to .env.local first.");
    }
  }

  async function signUpWithPassword(formData: FormData) {
    const email = String(formData.get("email"));
    const password = String(formData.get("password"));
    setStatus("Creating account...");

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
        },
      });
      setStatus(error ? error.message : "Account created. If email confirmation is enabled, check your inbox once.");
    } catch {
      setStatus("Add Supabase URL and publishable key to .env.local first.");
    }
  }

  return (
    <main className="grid min-h-screen bg-[#f7f4ee] text-stone-950 lg:grid-cols-[1fr_520px]">
      <section className="relative hidden overflow-hidden bg-stone-950 lg:block">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#1c1917,#4a1d1f_52%,#0f172a)]" />
        <div className="relative flex h-full flex-col justify-end p-12 text-white">
          <Link href="/" className="font-serif text-3xl">Elegant Invite</Link>
          <h1 className="mt-10 max-w-lg font-serif text-6xl leading-tight">Your studio dashboard is one secure link away.</h1>
          <p className="mt-5 max-w-md text-lg leading-8 text-stone-200">Sign in to create, edit, publish, and manage premium digital invitation cards.</p>
        </div>
      </section>
      <section className="flex items-center justify-center px-5 py-10">
      <form action={signIn} className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-7 shadow-xl shadow-stone-900/10">
        <Link href="/" className="text-sm font-medium text-stone-500">Elegant Invite</Link>
        <h1 className="mt-5 font-serif text-5xl">Sign in</h1>
        <p className="mt-3 text-sm leading-6 text-stone-600">Use password login for testing. Magic link is still available when you need it.</p>
        <label className="mt-6 grid gap-2 text-sm font-medium text-stone-700">
          Email
          <input name="email" type="email" required className="min-h-12 rounded-2xl border border-stone-200 px-4 text-base outline-none transition focus:border-rose-700 focus:ring-4 focus:ring-rose-700/10" />
        </label>
        <label className="mt-4 grid gap-2 text-sm font-medium text-stone-700">
          Password
          <input name="password" type="password" minLength={6} className="min-h-12 rounded-2xl border border-stone-200 px-4 text-base outline-none transition focus:border-rose-700 focus:ring-4 focus:ring-rose-700/10" />
        </label>
        <div className="mt-5 flex flex-wrap gap-2">
          <button formAction={signInWithPassword} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-stone-950 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-stone-800">
            <KeyRound className="h-4 w-4" />
            Sign in
          </button>
          <button formAction={signUpWithPassword} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-stone-300 px-5 text-sm font-semibold transition hover:border-stone-400">
            <UserPlus className="h-4 w-4" />
            Create account
          </button>
        </div>
        <button formAction={signIn} className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-stone-600 transition hover:bg-stone-100">
          <Mail className="h-4 w-4" />
          Send magic link instead
        </button>
        {status && <p className="mt-4 text-sm text-stone-600">{status}</p>}
      </form>
      </section>
    </main>
  );
}
