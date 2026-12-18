import { SITE_URL } from "@/lib/brand";

const PUBLIC_AI_PATHS = [
  "/",
  "/news/",
  "/category/",
  "/about",
  "/ethics",
  "/llms.txt",
  "/llms-full.txt",
  "/rss.xml",
  "/sitemap.xml",
  "/news-sitemap.xml",
];

const PRIVATE_PATHS = ["/admin", "/admin/", "/api/", "/en"];

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
      {
        userAgent: "Googlebot-News",
        allow: ["/", "/news/", "/category/"],
        disallow: ["/admin", "/api/"],
      },
      {
        userAgent: "Google-Extended",
        allow: PUBLIC_AI_PATHS,
        disallow: PRIVATE_PATHS,
      },
      {
        userAgent: "Bingbot",
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
      {
        userAgent: "OAI-SearchBot",
        allow: PUBLIC_AI_PATHS,
        disallow: PRIVATE_PATHS,
      },
      {
        userAgent: "ChatGPT-User",
        allow: PUBLIC_AI_PATHS,
        disallow: PRIVATE_PATHS,
      },
      {
        userAgent: "GPTBot",
        allow: PUBLIC_AI_PATHS,
        disallow: PRIVATE_PATHS,
      },
      {
        userAgent: "PerplexityBot",
        allow: PUBLIC_AI_PATHS,
        disallow: PRIVATE_PATHS,
      },
      {
        userAgent: "Perplexity-User",
        allow: PUBLIC_AI_PATHS,
        disallow: PRIVATE_PATHS,
      },
      {
        userAgent: "ClaudeBot",
        allow: PUBLIC_AI_PATHS,
        disallow: PRIVATE_PATHS,
      },
      {
        userAgent: "anthropic-ai",
        allow: PUBLIC_AI_PATHS,
        disallow: PRIVATE_PATHS,
      },
      {
        userAgent: "Applebot-Extended",
        allow: PUBLIC_AI_PATHS,
        disallow: PRIVATE_PATHS,
      },
    ],
    sitemap: [`${SITE_URL}/sitemap.xml`, `${SITE_URL}/news-sitemap.xml`],
    host: SITE_URL,
  };
}
