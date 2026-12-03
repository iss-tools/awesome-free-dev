import type { APIRoute, GetStaticPaths } from "astro";
import { getAllDocs } from "../../../lib/content";
import { withBase, type Locale } from "../../../lib/i18n";
import type { BM25DocKind, BM25ShardManifest } from "../../../lib/bm25";
import type { DocKind } from "../../../lib/markdown";

const KIND_MAP: { shard: BM25DocKind; docKind: DocKind }[] = [
  { shard: "post", docKind: "posts" },
  { shard: "topic", docKind: "topics" },
  { shard: "dev", docKind: "dev" },
  { shard: "provider", docKind: "providers" },
];

export const getStaticPaths: GetStaticPaths = () => [
  { params: { lang: "zh" } },
  { params: { lang: "en" } },
];

export const GET: APIRoute = async ({ params }) => {
  const lang = (params.lang === "en" ? "en" : "zh") as Locale;

  const shards = await Promise.all(
    KIND_MAP.map(async ({ shard, docKind }) => {
      const docs = await getAllDocs(lang, docKind);
      return {
        kind: shard,
        count: docs.length,
        url: withBase(`search/${lang}/${shard}.json`),
      };
    }),
  );

  const manifest: BM25ShardManifest = {
    version: 1,
    lang,
    totalDocs: shards.reduce((sum, s) => sum + s.count, 0),
    shards,
  };

  return new Response(JSON.stringify(manifest), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
};
