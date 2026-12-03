import type { APIRoute } from "astro";
import { getAllPublishedDocs } from "../lib/content";
import { buildBM25Index, type BM25DocKind } from "../lib/bm25";

function mapKind(kind: string): BM25DocKind {
  if (kind === "posts") return "post";
  if (kind === "topics") return "topic";
  if (kind === "dev") return "dev";
  return "provider";
}

export const GET: APIRoute = async () => {
  const allDocs = await getAllPublishedDocs("en");

  const index = buildBM25Index(
    allDocs.map((d) => ({
      slug: d.slug,
      kind: mapKind(d.kind),
      title: d.title,
      url: d.url,
      category: d.categoryName,
      tags: d.tags,
      summary: d.description,
      headings: d.headings.map((h) => h.text),
      body: d.plainText,
    })),
    "en",
  );

  return new Response(JSON.stringify(index), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
};
