import type { Metadata } from "next";
import Link from "next/link";
import { incenseProducts } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { SectionTitle } from "@/components/Section";

export const metadata: Metadata = {
  title: "自然之香",
  description: "微妙解脱自然之香——元始天尊所赐，普度六道众生。道家传统香品、修行香粉、清净香薰。",
};

export default function IncensePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <SectionTitle title="自然之香" subtitle="微妙解脱 · 普度六道 · 清净身心" />

      {/* 产品理念 */}
      <div className="max-w-3xl mx-auto mb-12 bg-white border border-gold/20 rounded-lg p-8">
        <blockquote className="text-sm text-ink/60 leading-relaxed italic text-center">
          「是香芬馥，周遍诸天极妙乐土，及诸大地一切福处六道。一切众生，闻是香者，普蒙开度。」
          <br />
          <span className="not-italic text-gold text-xs mt-2 block">——《九霄叁明》第二回·得道自然香</span>
        </blockquote>
      </div>

      {/* 购买引导 */}
      <div className="mb-12 p-6 border border-vermillion/30 bg-vermillion/5 rounded-lg text-center">
        <p className="text-sm text-ink/70">
          所有香品请通过微信小程序购买，确保正品与服务质量。
          <Link href="/contact" className="text-vermillion ml-2 hover:underline">查看购买方式 →</Link>
        </p>
      </div>

      {/* 产品列表 */}
      <div className="grid md:grid-cols-3 gap-6">
        {incenseProducts.map((product) => (
          <ProductCard key={product.slug} product={product} href={`/incense/${product.slug}`} />
        ))}
      </div>
    </div>
  );
}
