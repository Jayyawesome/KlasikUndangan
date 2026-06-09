import Link from "next/link";

export default function CheckoutCancelPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#faf8f3] px-5 text-center text-stone-900">
      <div className="max-w-xl">
        <p className="text-sm uppercase tracking-[0.25em] text-stone-500">Checkout cancelled</p>
        <h1 className="mt-4 font-serif text-6xl">No payment was made.</h1>
        <p className="mt-5 text-stone-600">You can return to the catalog and choose a package whenever you are ready.</p>
        <Link href="/catalog" className="mt-8 inline-flex h-11 items-center rounded-full border border-stone-300 px-5 text-sm font-medium">Back to catalog</Link>
      </div>
    </main>
  );
}
