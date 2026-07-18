import type { Metadata } from "next";
import Link from "next/link";
import { novelChapters, novelInfo } from "@/data/novel";
import { SectionTitle } from "@/components/Section";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "小说连载",
  description: `《${novelInfo.title}》——${novelInfo.description.slice(0, 120)}`,
};

export default function NovelPage() {
  const published = novelChapters.filter((c) => c.published);

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <SectionTitle title="📜 小说连载" subtitle={`《${novelInfo.title}》作者：${novelInfo.author}`} />

      {/* 小说简介 */}
      <div className="bg-white border border-gold/20 rounded-lg p-8 mb-10">
        <p className="text-sm text-ink/60 leading-relaxed">{novelInfo.description}</p>
      </div>

      {/* 章节目录 */}
      <div className="bg-white border border-gold/20 rounded-lg overflow-hidden">
        <div className="p-6 border-b border-gold/10">
          <h2 className="font-bold text-ink tracking-widest">章节目录</h2>
        </div>
        <ul className="divide-y divide-ink/5">
          {novelChapters.map((ch) => (
            <li key={ch.slug}>
              {ch.published ? (
                <Link
                  href={`/novel/${ch.slug}`}
                  className="flex items-center justify-between p-5 hover:bg-paper transition-colors"
                >
                  <div>
                    <span className="text-xs text-gold tracking-widest">第{ch.chapter}回</span>
                    <h3 className="font-bold text-ink mt-0.5">{ch.title}</h3>
                    {ch.summary && <p className="text-sm text-ink/40 mt-1 line-clamp-1">{ch.summary}</p>}
                  </div>
                  <span className="text-gold text-sm shrink-0 ml-4">阅读 →</span>
                </Link>
              ) : (
                <div className="flex items-center justify-between p-5 opacity-40">
                  <div>
                    <span className="text-xs text-ink/40 tracking-widest">第{ch.chapter}回</span>
                    <h3 className="font-bold text-ink mt-0.5">{ch.title}</h3>
                  </div>
                  <span className="text-ink/30 text-sm shrink-0 ml-4">敬请期待</span>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* 追更提示 */}
      <div className="mt-10 p-8 border border-gold/20 rounded-lg text-center bg-gradient-to-b from-paper to-white">
        <h3 className="font-bold text-ink tracking-widest">📢 追更提示</h3>
        <p className="text-sm text-ink/50 mt-2">
          关注微信公众号「{site.platforms.wechat.name}」，第一时间获取小说更新推送。
        </p>
        <p className="text-xs text-ink/30 mt-2">
          官网刊登前两回全文（用于搜索引擎索引），后续章节请移步微信公众号阅读完整内容。
        </p>
      </div>
    </div>
  );
}
