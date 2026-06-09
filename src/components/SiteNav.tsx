import Link from "next/link";
import { ArrowRight, LogIn, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function SiteNav({ inverse = false }: { inverse?: boolean }) {
  return (
    <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
      <Link href="/" className="flex min-h-11 items-center gap-3">
        <span className={cn("flex h-10 w-10 items-center justify-center rounded-2xl shadow-sm", inverse ? "bg-white text-stone-950" : "bg-stone-950 text-white")}>
          <Sparkles className="h-4 w-4" />
        </span>
        <span className="text-xl font-semibold tracking-tight leading-none">Elegant Invite</span>
      </Link>
      <div className={cn("hidden items-center gap-7 text-sm font-medium md:flex", inverse ? "text-stone-200" : "text-stone-600")}>
        <Link className={cn("transition", inverse ? "hover:text-white" : "hover:text-stone-950")} href="/catalog">Catalog</Link>
        <Link className={cn("transition", inverse ? "hover:text-white" : "hover:text-stone-950")} href="/studio">Studio</Link>
        <Link className={cn("transition", inverse ? "hover:text-white" : "hover:text-stone-950")} href="/dashboard">Dashboard</Link>
        <Link className={cn("transition", inverse ? "hover:text-white" : "hover:text-stone-950")} href="/admin">Admin</Link>
      </div>
      <div className="flex items-center gap-2">
        <Link href="/auth" className={cn("inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium shadow-sm transition", inverse ? "border-white/25 bg-white/10 text-white hover:bg-white/15" : "border-stone-300 bg-white/80 hover:border-stone-400 hover:bg-white")}>
          <LogIn className="h-4 w-4" />
          Sign in
        </Link>
        <Link href="/catalog" className={cn("hidden min-h-11 items-center gap-2 rounded-full px-5 text-sm font-medium shadow-sm transition sm:inline-flex", inverse ? "bg-white text-stone-950 hover:bg-stone-100" : "bg-stone-950 text-white hover:bg-stone-800")}>
          Browse <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </nav>
  );
}
