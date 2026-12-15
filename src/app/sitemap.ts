import type { MetadataRoute } from "next";
import { praise, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "/book", priority: 0.9 },
    { path: "/about", priority: 0.8 },
    { path: "/reviews", priority: 0.7 },
    { path: "/media", priority: 0.6 },
    { path: "/contact", priority: 0.5 },
    ...praise.reviews.map((r) => ({ path: `/reviews/${r.slug}`, priority: 0.4 })),
  ];
  return routes.map((r) => ({
    url: `${site.url}${r.path}`,
    changeFrequency: "monthly",
    priority: r.priority,
  }));
}
