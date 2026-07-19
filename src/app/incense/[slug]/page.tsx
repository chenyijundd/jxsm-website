import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { incenseProducts } from "@/data/products";
import { BASE_PATH } from "@/lib/constants";
import { ProductDetail } from "@/components/ProductDetail";

export function generateStaticParams() {
  return incenseProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = incenseProducts.find((p) => p.slug === slug);
  if (!product) return {};
  return {
    title: `${product.name} - 自然之香`,
    description: `${product.tagline}。${product.effect.join("、")}。${product.description.slice(0, 80)}`,
  };
}

export default async function IncenseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = incenseProducts.find((p) => p.slug === slug);
  if (!product) notFound();
  return <ProductDetail product={product} backHref={`${BASE_PATH}/incense`} backLabel="返回自然之香" />;
}
