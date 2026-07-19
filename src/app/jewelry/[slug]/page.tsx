import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { jewelryProducts } from "@/data/products";
import { BASE_PATH } from "@/lib/constants";
import { ProductDetail } from "@/components/ProductDetail";

export function generateStaticParams() {
  return jewelryProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = jewelryProducts.find((p) => p.slug === slug);
  if (!product) return {};
  return {
    title: `${product.name} - 天珍异宝`,
    description: `${product.tagline}。${product.effect.join("、")}。${product.description.slice(0, 80)}`,
  };
}

export default async function JewelryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = jewelryProducts.find((p) => p.slug === slug);
  if (!product) notFound();
  return <ProductDetail product={product} backHref={`${BASE_PATH}/jewelry`} backLabel="返回天珍异宝" />;
}
