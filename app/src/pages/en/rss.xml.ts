import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getAllPublishedDocs } from "../../lib/content";
import { UI } from "../../lib/i18n";

export async function GET(context: APIContext) {
  const allDocs = await getAllPublishedDocs("en");
  const buildDate = new Date();

  const items = allDocs.map((doc) => ({
    title: doc.title,
    description: doc.description,
    link: doc.url,
    categories: [doc.categoryName, ...doc.tags],
    pubDate: doc.pubDate ? new Date(doc.pubDate) : buildDate,
  }));

  return rss({
    title: `${UI.en.siteName} — ${UI.en.tagline}`,
    description: UI.en.heroDesc,
    site: context.site!,
    items,
    customData: "<language>en-US</language>",
  });
}
