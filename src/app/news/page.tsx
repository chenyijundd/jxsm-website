import type { Metadata } from "next";
import Link from "next/link";
import { newsItems } from "@/data/news";
import { SectionTitle } from "@/components/Section";

export const metadata: Metadata = {
  title: "新闻动态",
  description: "洞口叁明文化传播有限公司官方新闻、活动预告、新品发布等最新动态。",
};

export default function NewsPage() {
  const news = newsItems.filter((n) => n.category === "news");
  const events = newsItems.filter((n) => n.category === "event");

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <SectionTitle title="📰 新闻动态" subtitle="公司新闻 · 活动预告" />

      {/* 活动预告 */}
      {events.length > 0 && (
        <section className="mb-12">
          <h2 className="text-lg font-bold text-vermillion tracking-widest mb-6 border-l-4 border-vermillion pl-4">活动预告</h2>
          <div className="space-y-4">
            {events.map((item) => (
              <Link key={item.slug} href={`/news/${item.slug}`} className="block bg-white border border-vermillion/20 rounded-lg p-6 hover:border-vermillion/40 hover:shadow-sm transition-all">
                <span className="text-xs text-vermillion tracking-widest">📅 {item.date}</span>
                <h3 className="text-lg font-bold text-ink mt-1">{item.title}</h3>
                <p className="text-sm text-ink/50 mt-2 line-clamp-2">{item.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 公司新闻 */}
      <section>
        <h2 className="text-lg font-bold text-gold tracking-widest mb-6 border-l-4 border-gold pl-4">公司新闻</h2>
        <div className="space-y-4">
          {news.map((item) => (
            <Link key={item.slug} href={`/news/${item.slug}`} className="block bg-white border border-gold/20 rounded-lg p-6 hover:border-gold/40 hover:shadow-sm transition-all">
              <span className="text-xs text-gold tracking-widest">📋 {item.date}</span>
              <h3 className="text-lg font-bold text-ink mt-1">{item.title}</h3>
              <p className="text-sm text-ink/50 mt-2 line-clamp-2">{item.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      {newsItems.length === 0 && (
        <div className="text-center py-16 text-ink/30">
          <p className="text-5xl mb-4">📭</p>
          <p>暂无新闻动态</p>
        </div>
      )}
    </div>
  );
}
