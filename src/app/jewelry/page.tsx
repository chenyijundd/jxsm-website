import type { Metadata } from "next";
import Link from "next/link";
import { jewelryProducts } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { SectionTitle } from "@/components/Section";

export const metadata: Metadata = {
  title: "天珍异宝",
  description: "九光八色之韫，天珍异宝系列——道家传统首饰、护身手串、玉佩、念珠，庄严护持。",
};

export default function JewelryPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <SectionTitle title="天珍异宝" subtitle="九光八色 · 庄严护持 · 正气常伴" />

      <div className="max-w-3xl mx-auto mb-12 bg-white border border-gold/20 rounded-lg p-8">
        <blockquote className="text-sm text-ink/60 leading-relaxed italic text-center">
          「披九光八色之韫，灵锦之囊，金书玉篆，微妙秘密，运御乾坤。」
          <br />
          <span className="not-italic text-gold text-xs mt-2 block">——《九霄叁明》第一回·叁明启仙途</span>
        </blockquote>
      </div>

      <div className="mb-12 p-6 border border-vermillion/30 bg-vermillion/5 rounded-lg text-center">
        <p className="text-sm text-ink/70">
          所有饰品请通过微信小程序购买，确保正品与服务质量。
          <Link href="/contact" className="text-vermillion ml-2 hover:underline">查看购买方式 →</Link>
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {jewelryProducts.map((product) => (
          <ProductCard key={product.slug} product={product} href={`/jewelry/${product.slug}`} />
        ))}
      </div>
    </div>
  );
}
