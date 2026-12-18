import { getNewsDataset } from "@/lib/news";
import { BRAND, SITE_URL, categoryDisplayName } from "@/lib/brand";

export async function GET() {
  const { articles } = await getNewsDataset();
  const updated = new Date().toISOString();

  const entries = articles
    .slice(0, 30)
    .map((a, idx) => {
      const url = `${SITE_URL}/news/${encodeURIComponent(a.id)}`;
      const cat = categoryDisplayName(a.category, a.categoryLabel);
      const districts = Array.isArray(a.districts)
        ? a.districts.map((d) => d.name).filter(Boolean).join(", ")
        : "";
      const summary = (a.aiSummary || a.subtitle || "").replace(/\s+/g, " ").trim();
      const bodyPreview = Array.isArray(a.content)
        ? a.content.slice(0, 3).join("\n\n")
        : "";

      return `### ${idx + 1}. ${a.title}
- **URL:** ${url}
- **Category:** ${cat}
- **Published:** ${a.publishedISO || a.publicationDate || ""}
- **Author:** ${a.author || BRAND.banglaName}${districts ? `\n- **Location / Districts:** ${districts}` : ""}

${summary ? `**Summary:** ${summary}\n` : ""}${bodyPreview ? `\n${bodyPreview}\n` : ""}`;
    })
    .join("\n---\n\n");

  const doc = `# ${BRAND.banglaName} (${BRAND.name}) — Full AI News Digest

> Official machine-readable news digest for ${SITE_URL}
> Language: bn-BD | Country: Bangladesh | Updated: ${updated}
> Summary Index: ${SITE_URL}/llms.txt | RSS: ${SITE_URL}/rss.xml

---

${entries || "No published stories available."}
`;

  return new Response(doc, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      "X-Robots-Tag": "index, follow",
    },
  });
}
