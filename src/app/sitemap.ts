import type { MetadataRoute } from "next";
import { destinations } from "@/data/destinations";
import { news } from "@/data/news";

const base = "https://visitwerabe.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/destinations", "/news", "/hotels", "/culture", "/gallery", "/ai", "/invest", "/calendar", "/plan"];
  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
    ...destinations.map((item) => ({
      url: `${base}/destinations/${item.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...news.map((item) => ({
      url: `${base}/news/${item.slug}`,
      lastModified: new Date(item.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
