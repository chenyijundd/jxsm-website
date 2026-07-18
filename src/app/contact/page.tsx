import type { Metadata } from "next";
import { site } from "@/data/site";
import { SectionTitle } from "@/components/Section";

export const metadata: Metadata = {
  title: "联系我们",
  description: `联系${site.company.fullName}——企业微信、微信小程序、抖音、微信公众号，多渠道连接九霄叁明。`,
};

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <SectionTitle title="📞 联系我们" subtitle="多渠道连接九霄叁明" />

      {/* 企业微信 */}
      <section className="mb-12">
        <h2 className="text-lg font-bold text-ink tracking-widest mb-6 border-l-4 border-gold pl-4">📱 企业微信</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {site.platforms.enterpriseWechat.map((ew) => (
            <div key={ew.role} className="bg-white border border-gold/20 rounded-lg p-6 flex items-center gap-4">
              <div className="w-16 h-16 rounded bg-paper-dark flex items-center justify-center shrink-0">
                <span className="text-2xl opacity-30">💼</span>
              </div>
              <div>
                <span className="text-xs text-gold tracking-widest">{ew.role}</span>
                <p className="font-bold text-ink mt-1">{ew.name}</p>
                <p className="text-xs text-ink/40 mt-1">扫码添加企业微信</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 企业微信粉丝群 */}
      <section className="mb-12">
        <h2 className="text-lg font-bold text-ink tracking-widest mb-6 border-l-4 border-gold pl-4">👥 企业微信粉丝群</h2>
        <div className="bg-white border border-gold/20 rounded-lg p-8">
          <p className="text-sm text-ink/50 mb-6">扫码加入粉丝群，与同修交流修行心得、获取最新活动通知：</p>
          <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
            {site.platforms.fanGroups.map((g) => (
              <div key={g.name} className="border border-gold/10 rounded-lg p-3 text-center hover:border-gold/30 transition-colors">
                <div className="aspect-square bg-paper-dark rounded flex items-center justify-center mb-2 overflow-hidden">
                  <span className="text-2xl opacity-20">👥</span>
                </div>
                <p className="text-xs text-ink/50 truncate">{g.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 微信小程序 */}
      <section className="mb-12">
        <h2 className="text-lg font-bold text-ink tracking-widest mb-6 border-l-4 border-gold pl-4">🛒 微信小程序</h2>
        <div className="bg-white border border-gold/20 rounded-lg p-8 text-center">
          <div className="w-32 h-32 mx-auto rounded bg-paper-dark flex items-center justify-center mb-4 overflow-hidden">
            <img
              src={site.platforms.miniprogram.qrcode}
              alt="微信小程序码"
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="font-bold text-ink">{site.platforms.miniprogram.name}</h3>
          <p className="text-sm text-ink/50 mt-2">
            微信扫描小程序码，或在微信中搜索「{site.platforms.miniprogram.name}」
            <br />进入商城购买自然之香、天珍异宝系列产品。
          </p>
        </div>
      </section>

      {/* 抖音 */}
      <section className="mb-12">
        <h2 className="text-lg font-bold text-ink tracking-widest mb-6 border-l-4 border-gold pl-4">🎵 抖音</h2>
        <div className="bg-white border border-gold/20 rounded-lg p-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gold/20 to-gold/5 flex items-center justify-center shrink-0">
              <span className="text-3xl">🎵</span>
            </div>
            <div className="text-center md:text-left">
              <h3 className="font-bold text-ink text-lg">{site.platforms.douyin.name}</h3>
              <p className="text-sm text-ink/50 mt-1">抖音号：{site.platforms.douyin.id}</p>
              <a
                href={site.platforms.douyin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 px-6 py-2 border border-gold text-gold hover:bg-gold hover:text-ink transition-colors text-sm tracking-widest"
              >
                打开抖音主页
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 微信公众号 */}
      <section className="mb-12">
        <h2 className="text-lg font-bold text-ink tracking-widest mb-6 border-l-4 border-gold pl-4">💬 微信公众号</h2>
        <div className="bg-white border border-gold/20 rounded-lg p-8 text-center">
          <div className="w-32 h-32 mx-auto rounded bg-paper-dark flex items-center justify-center mb-4">
            <span className="text-4xl opacity-30">💬</span>
          </div>
          <h3 className="font-bold text-ink">{site.platforms.wechat.name}</h3>
          <p className="text-sm text-ink/50 mt-2">
            微信扫描二维码关注公众号，获取小说连载更新、活动通知和修行文章。
          </p>
        </div>
      </section>

      {/* 商务合作 */}
      <section>
        <h2 className="text-lg font-bold text-ink tracking-widest mb-6 border-l-4 border-gold pl-4">🤝 商务合作</h2>
        <div className="bg-white border border-gold/20 rounded-lg p-8">
          <p className="text-sm text-ink/50 leading-relaxed mb-4">
            如您有商务合作、媒体采访、品牌联名等需求，请通过以下方式联系我们：
          </p>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="flex justify-between border-b border-ink/5 pb-2">
              <span className="text-ink/40">公司全称</span>
              <span className="text-ink/70">{site.company.fullName}</span>
            </div>
            <div className="flex justify-between border-b border-ink/5 pb-2">
              <span className="text-ink/40">联系电话</span>
              <span className="text-ink/70">{site.company.phone}</span>
            </div>
            <div className="flex justify-between border-b border-ink/5 pb-2">
              <span className="text-ink/40">公司地址</span>
              <span className="text-ink/70 text-right">{site.company.address}</span>
            </div>
            <div className="flex justify-between border-b border-ink/5 pb-2">
              <span className="text-ink/40">法定代表人</span>
              <span className="text-ink/70">{site.company.legalRep}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
