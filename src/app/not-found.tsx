import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-24 text-center">
      <p className="font-mono text-sm uppercase tracking-widest text-tomato">Service suspended</p>
      <h1 className="mt-4 font-display text-5xl font-extrabold">This station doesn&apos;t exist.</h1>
      <Link href="/" className="mt-8 inline-block rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper">Back to the map</Link>
    </div>
  );
}
