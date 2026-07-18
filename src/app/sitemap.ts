import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export const dynamic = "force-static";
import { incenseProducts, jewelryProducts } from "@/data/products";
import { novelChapters } from "@/data/novel";
import { newsItems } from "@/data/news";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = site.url;

  const staticPages = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 1 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${baseUrl}/incense`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${baseUrl}/jewelry`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${baseUrl}/novel`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${baseUrl}/news`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 },
  ];

  const productPages = [
    ...incenseProducts.map((p) => ({ url: `${baseUrl}/incense/${p.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 })),
    ...jewelryProducts.map((p) => ({ url: `${baseUrl}/jewelry/${p.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 })),
  ];

  const novelPages = novelChapters
    .filter((c) => c.published)
    .map((c) => ({ url: `${baseUrl}/novel/${c.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 }));

  const newsPages = newsItems.map((n) => ({ url: `${baseUrl}/news/${n.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 }));

  return [...staticPages, ...productPages, ...novelPages, ...newsPages];
}
