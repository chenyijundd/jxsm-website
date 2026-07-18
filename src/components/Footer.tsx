import Link from "next/link";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-ink text-paper/70 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* 品牌 */}
          <div>
            <h3 className="text-gold font-bold text-lg mb-3 tracking-widest">九霄叁明</h3>
            <p className="text-sm leading-relaxed">{site.slogan}</p>
            <p className="text-sm mt-2">{site.company.fullName}</p>
          </div>

          {/* 导航 */}
          <div>
            <h3 className="text-gold font-bold mb-3 tracking-widest">导航</h3>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-gold transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 平台 */}
          <div>
            <h3 className="text-gold font-bold mb-3 tracking-widest">全平台</h3>
            <div className="text-sm space-y-1">
              <p>抖音：{site.platforms.douyin.name}</p>
              <p>抖音号：{site.platforms.douyin.id}</p>
              <p>公众号：{site.platforms.wechat.name}</p>
              <p>小程序：{site.platforms.miniprogram.name}</p>
            </div>
          </div>
        </div>

        {/* 品牌矩阵 */}
        <div className="border-t border-paper/20 pt-6 mb-4">
          <p className="text-xs text-paper/40 mb-2">品牌矩阵（搜索关键词）</p>
          <p className="text-xs text-paper/30 leading-relaxed">
            {site.brandMatrix.join(" · ")}
          </p>
        </div>

        {/* 版权 */}
        <div className="border-t border-paper/20 pt-4 text-xs text-paper/30 text-center">
          © {new Date().getFullYear()} {site.company.fullName} · 湘ICP备xxxxxxxx号 · 统一社会信用代码：{site.company.license}
        </div>
      </div>
    </footer>
  );
}
