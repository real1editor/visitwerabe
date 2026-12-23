import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { news, getNews } from "@/data/news";
import { CategoryLabel } from "@/components/news/NewsExplorer";
import { DualDate } from "@/components/news/FeaturedStory";

export function generateStaticParams() {
  return news.map((item) => ({ slug: item.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const item = getNews(params.slug);
  if (!item) return {};
  const url = `https://visitwerabe.vercel.app/news/${item.slug}`;
  return {
    title: item.title,
    description: item.excerpt,
    alternates: { canonical: url },
    openGraph: { url, title: `${item.title} | Visit Werabe`, description: item.excerpt, images: [{ url: item.image }], type: "article" },
    twitter: { card: "summary_large_image", title: `${item.title} | Visit Werabe`, description: item.excerpt, images: [item.image] },
  };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const item = getNews(params.slug);
  if (!item) notFound();
  const related = news.filter((post) => post.slug !== item.slug).slice(0, 2);

  return (
    <article>
      <div className="relative min-h-[55svh] overflow-hidden">
        <Image src={item.image} alt={item.title} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/50 to-transparent" />
        <div className="wrap relative flex min-h-[55svh] flex-col justify-end pb-10 pt-24 text-white">
          <Link href="/news" className="mb-4 text-xs text-white/70">← All news</Link>
          <p className="text-xs uppercase tracking-[0.2em] text-gold"><CategoryLabel category={item.category} /></p>
          <h1 className="mt-2 max-w-4xl text-3xl font-semibold md:text-5xl">{item.title}</h1>
          <p className="mt-3 text-xs text-white/70">{item.author} · <DualDate ethiopianDate={item.ethiopianDate} date={item.date} /></p>
        </div>
      </div>
      <div className="wrap grid gap-10 py-16 lg:grid-cols-3">
        <div className="prose-werabe lg:col-span-2">
          <p className="text-lg font-medium">{item.excerpt}</p>
          {item.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <aside>
          <h2 className="text-lg font-semibold">More stories</h2>
          <div className="mt-4 space-y-3">
            {related.map((post) => (
              <Link key={post.slug} href={`/news/${post.slug}`} className="block rounded-2xl border border-white/10 bg-charcoal p-4">
                <p className="text-[10px] uppercase tracking-wider text-gold"><CategoryLabel category={post.category} /></p>
                <p className="mt-1 text-sm font-semibold">{post.title}</p>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </article>
  );
}
