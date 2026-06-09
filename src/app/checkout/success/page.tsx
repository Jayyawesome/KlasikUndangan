import Link from "next/link";

export default function CheckoutSuccessPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#faf8f3] px-5 text-center text-stone-900">
      <div className="max-w-xl">
        <p className="text-sm uppercase tracking-[0.25em] text-amber-800">Payment received</p>
        <h1 className="mt-4 font-serif text-6xl">Your invitation is unlocked.</h1>
        <p className="mt-5 text-stone-600">CHIP redirects here after checkout. Final fulfillment happens when CHIP sends the paid callback to your webhook.</p>
        <Link href="/dashboard" className="mt-8 inline-flex h-11 items-center rounded-full bg-stone-950 px-5 text-sm font-medium text-white">Go to dashboard</Link>
      </div>
    </main>
  );
}
