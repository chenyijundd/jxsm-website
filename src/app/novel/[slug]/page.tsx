import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { novelChapters, novelInfo } from "@/data/novel";
import { site } from "@/data/site";

export function generateStaticParams() {
  return novelChapters.filter((c) => c.published).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ch = novelChapters.find((c) => c.slug === slug);
  if (!ch) return {};
  return {
    title: `第${ch.chapter}回：${ch.title}`,
    description: ch.summary || `《${novelInfo.title}》第${ch.chapter}回在线阅读。`,
  };
}

export default async function NovelChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ch = novelChapters.find((c) => c.slug === slug && c.published);
  if (!ch) notFound();

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <Link href="/novel" className="text-sm text-ink/40 hover:text-gold transition-colors">← 返回目录</Link>

      <article className="mt-6 bg-white border border-gold/20 rounded-lg p-8 md:p-12">
        <header className="text-center mb-10">
          <p className="text-xs text-gold tracking-widest">第{ch.chapter}回</p>
          <h1 className="text-2xl md:text-3xl font-bold text-ink mt-2 tracking-wide">{ch.title}</h1>
          <p className="text-sm text-ink/30 mt-2">作者：{novelInfo.author}</p>
        </header>

        <div
          className="prose prose-stone max-w-none text-ink/70 leading-loose text-sm space-y-4"
          dangerouslySetInnerHTML={{ __html: ch.content || "" }}
        />
      </article>

      {/* 追更引导 */}
      <div className="mt-10 p-8 border border-gold/20 rounded-lg text-center bg-gradient-to-b from-paper to-white">
        <h3 className="font-bold text-ink">📢 追更《{novelInfo.title}》</h3>
        <p className="text-sm text-ink/50 mt-2">
          关注微信公众号「{site.platforms.wechat.name}」，第一时间获取最新章节推送。
        </p>
        <Link
          href="/novel"
          className="inline-block mt-4 px-6 py-2 border border-gold text-gold hover:bg-gold hover:text-ink transition-colors text-sm tracking-widest"
        >
          返回章节目录
        </Link>
      </div>
    </div>
  );
}
