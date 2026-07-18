import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { newsItems } from "@/data/news";

export function generateStaticParams() {
  return newsItems.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = newsItems.find((n) => n.slug === slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.summary.slice(0, 120),
  };
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = newsItems.find((n) => n.slug === slug);
  if (!item) notFound();

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <Link href="/news" className="text-sm text-ink/40 hover:text-gold transition-colors">← 返回新闻动态</Link>

      <article className="mt-6 bg-white border border-gold/20 rounded-lg p-8 md:p-12">
        <header className="mb-8 border-b border-ink/5 pb-6">
          <span className={`text-xs tracking-widest ${item.category === "event" ? "text-vermillion" : "text-gold"}`}>
            {item.category === "event" ? "活动预告" : "公司新闻"} · {item.date}
          </span>
          <h1 className="text-2xl md:text-3xl font-bold text-ink mt-2 tracking-wide">{item.title}</h1>
        </header>

        <div className="prose prose-stone max-w-none text-ink/70 leading-loose">
          <p>{item.summary}</p>
        </div>
      </article>

      <div className="mt-8 text-center">
        <Link href="/news" className="text-sm text-gold hover:text-vermillion transition-colors">← 返回新闻动态</Link>
      </div>
    </div>
  );
}
