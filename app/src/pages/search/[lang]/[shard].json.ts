import type { APIRoute, GetStaticPaths } from "astro";
import { getAllDocs } from "../../../lib/content";
import { buildBM25Index, type BM25DocKind } from "../../../lib/bm25";
import type { Locale } from "../../../lib/i18n";
import type { DocKind } from "../../../lib/markdown";

const SHARD_TO_DOC_KIND: Record<BM25DocKind, DocKind> = {
  post: "posts",
  topic: "topics",
  dev: "dev",
  provider: "providers",
};

export const getStaticPaths: GetStaticPaths = () => {
  const langs: Locale[] = ["zh", "en"];
  const shards: BM25DocKind[] = ["post", "topic", "dev", "provider"];
  return langs.flatMap((lang) => shards.map((shard) => ({ params: { lang, shard } })));
};

export const GET: APIRoute = async ({ params }) => {
  const lang = (params.lang === "en" ? "en" : "zh") as Locale;
  const shard = (params.shard || "post") as BM25DocKind;
  const docKind = SHARD_TO_DOC_KIND[shard] || "posts";

  const docs = await getAllDocs(lang, docKind);

  const index = buildBM25Index(
    docs.map((d) => ({
      slug: d.slug,
      kind: shard,
      title: d.title,
      url: d.url,
      category: d.categoryName,
      tags: d.tags,
      summary: d.description,
      headings: d.headings.map((h) => h.text),
      body: d.plainText,
    })),
    lang,
  );

  return new Response(JSON.stringify(index), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
};
