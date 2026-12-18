import { getNewsDataset } from "@/lib/news";
import { SITE_URL } from "@/lib/brand";

export default async function sitemap() {
  const { categories, articles } = await getNewsDataset();
  const now = new Date();

  const staticRoutes = [
    { path: "", freq: "always", priority: 1.0 },
    { path: "/newstoday", freq: "hourly", priority: 0.9 },
    { path: "/archive", freq: "hourly", priority: 0.85 },
    { path: "/archive-calendar", freq: "daily", priority: 0.7 },
    { path: "/photostory", freq: "daily", priority: 0.8 },
    { path: "/tube", freq: "daily", priority: 0.8 },
    { path: "/llms.txt", freq: "hourly", priority: 0.8 },
    { path: "/llms-full.txt", freq: "hourly", priority: 0.75 },
    { path: "/sitemap-page", freq: "weekly", priority: 0.6 },
    { path: "/about", freq: "monthly", priority: 0.7 },
    { path: "/ethics", freq: "monthly", priority: 0.65 },
    { path: "/contact", freq: "monthly", priority: 0.65 },
    { path: "/advertise", freq: "monthly", priority: 0.6 },
    { path: "/privacy", freq: "yearly", priority: 0.5 },
    { path: "/cookies", freq: "yearly", priority: 0.45 },
    { path: "/terms", freq: "yearly", priority: 0.5 },
    { path: "/dmca", freq: "yearly", priority: 0.45 },
  ].map(({ path, freq, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: freq,
    priority,
  }));

  const categoryRoutes = categories.map((c) => ({
    url: `${SITE_URL}/category/${encodeURIComponent(c.slug)}`,
    lastModified: now,
    changeFrequency: "hourly",
    priority: 0.85,
  }));

  const articleRoutes = articles.map((a) => ({
    url: `${SITE_URL}/news/${encodeURIComponent(a.id)}`,
    lastModified: a.updatedISO
      ? new Date(a.updatedISO)
      : a.publishedISO
      ? new Date(a.publishedISO)
      : now,
    changeFrequency: "daily",
    priority: 0.8,
    ...(a.image ? { images: [a.image] } : {}),
  }));

  return [...staticRoutes, ...categoryRoutes, ...articleRoutes];
}
