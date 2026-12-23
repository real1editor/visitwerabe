import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you requested could not be found on Visit Werabe.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[60svh] flex-col items-start justify-center py-20">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">404 — Page not found</p>
      <h1 className="mt-4 text-4xl font-semibold md:text-6xl">This page is not on the map.</h1>
      <p className="muted mt-4 max-w-2xl text-base leading-7">
        The link may be outdated, or the page may have moved. Explore Worabe and Silte Zone from one of the routes below.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="rounded-full bg-gold px-5 py-3 text-sm font-semibold text-obsidian hover:bg-yellow-300">
          Return home
        </Link>
        <Link href="/destinations" className="rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold hover:border-gold/60">
          Explore destinations
        </Link>
        <Link href="/news" className="rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold hover:border-gold/60">
          Read the news
        </Link>
      </div>
    </section>
  );
}
