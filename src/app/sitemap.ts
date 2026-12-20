import type { MetadataRoute } from "next";
import { productRepository } from "@/lib/data";
import { absoluteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, ranges] = await Promise.all([
    productRepository.list({ sort: "default" }),
    productRepository.ranges(),
  ]);
  return [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/boutique"), changeFrequency: "weekly", priority: 0.9 },
    ...ranges.map((r) => ({
      url: absoluteUrl(`/boutique?gamme=${r.slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...products.map((p) => ({
      url: absoluteUrl(`/boutique/${p.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.3 },
  ];
}
