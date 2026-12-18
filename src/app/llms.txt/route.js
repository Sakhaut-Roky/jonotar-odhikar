import { getNewsDataset } from "@/lib/news";
import { BRAND, SITE_URL, categoryDisplayName } from "@/lib/brand";

export async function GET() {
  const { categories, articles } = await getNewsDataset();
  const updated = new Date().toISOString();

  const catLines = categories
    .map(
      (c) =>
        `- [${c.name}](${SITE_URL}/category/${encodeURIComponent(c.slug)}): ${BRAND.banglaName}-এর ${c.name} বিভাগের সর্বশেষ সংবাদ ও প্রতিবেদন`
    )
    .join("\n");

  const storyLines = articles
    .slice(0, 25)
    .map((a) => {
      const url = `${SITE_URL}/news/${encodeURIComponent(a.id)}`;
      const cat = categoryDisplayName(a.category, a.categoryLabel);
      const date = a.publicationDate || a.publishedISO || "";
      const summary = (a.aiSummary || a.subtitle || "").replace(/\s+/g, " ").trim().slice(0, 220);
      return `- [${a.title}](${url}) (${cat}${date ? ` · ${date}` : ""})${summary ? ` — ${summary}` : ""}`;
    })
    .join("\n");

  const content = `# ${BRAND.banglaName} (${BRAND.name})

> ${BRAND.tagline} (${BRAND.englishTagline}). ${BRAND.description}

## Publication Identity
- **Bangla Name:** ${BRAND.banglaName}
- **English Name:** ${BRAND.name}
- **Official Domain:** ${SITE_URL}
- **Primary Language:** Bengali (bn-BD)
- **Geographic Focus:** Bangladesh (8 Divisions, 64 Districts, Dhaka Headquarters)
- **Publisher:** ${BRAND.publisher}
- **Editorial Contact:** ${BRAND.email}
- **Last Updated (UTC):** ${updated}

## Discovery & Machine-Readable Feeds
- [Full AI News Digest (llms-full.txt)](${SITE_URL}/llms-full.txt): Extended markdown summaries of latest published news stories
- [XML Sitemap](${SITE_URL}/sitemap.xml): Complete index of categories, pages, and published articles
- [Google News Sitemap](${SITE_URL}/news-sitemap.xml): Recent news stories formatted for Google News & Discover
- [RSS 2.0 Feed](${SITE_URL}/rss.xml): Real-time syndicated feed of latest Bangla news

## Editorial & Trust Pages
- [About & Editorial Board](${SITE_URL}/about)
- [Code of Ethics](${SITE_URL}/ethics)
- [Contact Newsroom](${SITE_URL}/contact)
- [Privacy Policy](${SITE_URL}/privacy)
- [Terms & Conditions](${SITE_URL}/terms)

## News Categories
${catLines || `- [সর্বশেষ সংবাদ](${SITE_URL}/archive)`}

## Latest Published Headlines
${storyLines || "No published headlines available at this moment."}
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      "X-Robots-Tag": "index, follow",
    },
  });
}
