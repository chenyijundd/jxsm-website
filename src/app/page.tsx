import Link from "next/link";
import { site } from "@/data/site";
import { newsItems } from "@/data/news";
import { SectionTitle } from "@/components/Section";
import { novelChapters } from "@/data/novel";

export default function HomePage() {
  const latestNews = newsItems.slice(0, 3);
  const latestChapter = novelChapters.filter((c) => c.published).at(-1);

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-b from-ink to-ink/90 text-paper py-24 md:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,169,110,0.15),transparent)]" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-[0.3em] mb-4">九霄叁明</h1>
          <div className="w-16 h-px bg-gold mx-auto mb-6" />
          <p className="text-lg md:text-xl text-paper/60 tracking-widest mb-8">{site.slogan}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/about" className="px-8 py-3 border border-gold text-gold hover:bg-gold hover:text-ink transition-colors tracking-widest text-sm">了解品牌</Link>
            <Link href="/incense" className="px-8 py-3 border border-gold/40 text-paper/80 hover:border-gold hover:text-gold transition-colors tracking-widest text-sm">自然之香</Link>
            <Link href="/jewelry" className="px-8 py-3 border border-gold/40 text-paper/80 hover:border-gold hover:text-gold transition-colors tracking-widest text-sm">天珍异宝</Link>
          </div>
        </div>
      </section>

      {/* 玄朙先生 */}
      <section className="max-w-4xl mx-auto px-4 mt-16">
        <div className="bg-white border border-gold/20 rounded-lg p-8 md:p-10 shadow-sm">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gold/30 to-gold/10 flex items-center justify-center shrink-0">
              <span className="text-3xl">☯</span>
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-xl font-bold text-ink tracking-widest">{site.master.name}</h2>
              <p className="text-sm text-gold mt-1">{site.master.title}</p>
              <p className="text-sm text-ink/60 mt-2 leading-relaxed max-w-2xl">{site.master.description}</p>
              <Link href="/about" className="inline-block mt-3 text-sm text-gold hover:text-vermillion transition-colors">了解玄朙先生 →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 产品入口 */}
      <section className="max-w-5xl mx-auto px-4 py-20">
        <SectionTitle title="法 · 香 · 宝" subtitle="传承千年修行智慧" />
        <div className="grid md:grid-cols-2 gap-8 mt-8">
          {[
            {
              href: "/incense", label: "自然之香", title: "微妙解脱 · 自然之香",
              desc: "元始天尊所赐，普度六道众生。燃一缕香烟，得清净自在。",
              icon: "incense",
            },
            {
              href: "/jewelry", label: "天珍异宝", title: "九光八色 · 天珍异宝",
              desc: "上古神兽护持，九光八色之韫。佩戴于身，正气常伴，庄严守护。",
              icon: "jewelry",
            },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="group relative overflow-hidden rounded-lg border border-gold/20 bg-white p-8 hover:border-gold hover:shadow-lg transition-all">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs text-gold tracking-widest">{item.label}</span>
                  <h3 className="text-2xl font-bold text-ink mt-2 tracking-wide">{item.title}</h3>
                  <p className="text-sm text-ink/50 mt-2 leading-relaxed max-w-xs">{item.desc}</p>
                </div>
                <span className="shrink-0 opacity-30">
                  {item.icon === "incense" ? (
                    <svg className="w-14 h-14" viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                      <line x1="28" y1="50" x2="28" y2="16" />
                      <circle cx="28" cy="13" r="3" fill="currentColor" stroke="none" />
                      <path d="M28 11 Q20 6 25 1" strokeOpacity="0.5" />
                      <path d="M28 10 Q36 5 31 0" strokeOpacity="0.35" />
                    </svg>
                  ) : (
                    <svg className="w-14 h-14" viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                      <circle cx="28" cy="28" r="18" />
                      <circle cx="28" cy="28" r="7" />
                      <line x1="28" y1="10" x2="28" y2="4" strokeOpacity="0.5" />
                      <line x1="28" y1="46" x2="28" y2="52" strokeOpacity="0.5" />
                    </svg>
                  )}
                </span>
              </div>
              <span className="inline-block mt-6 text-sm text-gold group-hover:translate-x-1 transition-transform">了解更多 →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 最新动态 */}
      <section className="bg-white border-y border-gold/10 py-20">
        <div className="max-w-5xl mx-auto px-4">
          <SectionTitle title="最新动态" />
          <div className="grid md:grid-cols-3 gap-6">
            {latestNews.map((item) => (
              <Link key={item.slug} href={`/news/${item.slug}`} className="block border border-gold/10 rounded-lg p-5 hover:border-gold/30 hover:shadow-sm transition-all">
                <span className={`text-xs tracking-widest ${item.category === "event" ? "text-vermillion" : "text-gold"}`}>
                  {item.category === "event" ? "活动预告" : "公司新闻"}
                </span>
                <h3 className="mt-2 font-bold text-ink line-clamp-2">{item.title}</h3>
                <p className="mt-1 text-xs text-ink/40">{item.date}</p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/news" className="text-sm text-gold hover:text-vermillion transition-colors">查看全部 →</Link>
          </div>
        </div>
      </section>

      {/* 小说更新提示 */}
      {latestChapter && (
        <section className="max-w-5xl mx-auto px-4 py-20">
          <div className="border border-gold/20 rounded-lg p-8 text-center bg-gradient-to-b from-paper to-white">
            <span className="text-xs text-gold tracking-widest">小说连载</span>
            <h2 className="text-xl font-bold text-ink mt-2">《九霄叁明》</h2>
            <p className="text-sm text-ink/50 mt-1">作者：叁朙</p>
            <p className="mt-4 text-ink/70">最新：第{latestChapter.chapter}回「{latestChapter.title}」</p>
            <Link href={`/novel/${latestChapter.slug}`} className="inline-block mt-4 px-6 py-2 border border-gold text-gold hover:bg-gold hover:text-ink transition-colors text-sm tracking-widest">立即阅读</Link>
          </div>
        </section>
      )}

      {/* 全平台连接 */}
      <section className="bg-ink text-paper py-16">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold tracking-widest">全平台连接</h2>
          <p className="mt-2 text-paper/40 text-sm">随时随地，与玄朙先生同行</p>
          <div className="w-12 h-px bg-gold mx-auto mt-4 mb-8" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: "🎵", label: "抖音", desc: site.platforms.douyin.name },
              { icon: "💬", label: "微信公众号", desc: site.platforms.wechat.name },
              { icon: "🛒", label: "微信小程序", desc: site.platforms.miniprogram.name },
              { icon: "💼", label: "企业微信", desc: `${site.platforms.enterpriseWechat[0].name}` },
            ].map((p) => (
              <div key={p.label} className="p-4 border border-paper/10 rounded-lg">
                <span className="text-2xl">{p.icon}</span>
                <h3 className="mt-2 text-sm font-bold text-gold">{p.label}</h3>
                <p className="text-xs text-paper/80 mt-1 font-bold">{p.desc}</p>
              </div>
            ))}
          </div>
          <Link href="/contact" className="inline-block mt-8 px-8 py-3 border border-gold text-gold hover:bg-gold hover:text-ink transition-colors text-sm tracking-widest">查看全部联系方式</Link>
        </div>
      </section>
    </>
  );
}
