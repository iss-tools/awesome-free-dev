import { withBase, type Locale } from "./i18n";
import type { BM25DocKind } from "./bm25";

/**
 * Search engine mode:
 * - "single":   Single static BM25 JSON per locale (`search-zh.json` / `search-en.json`). Best for < 500 docs.
 * - "sharded":  BM25 split by content kind (`post`, `topic`, `dev`, `provider`) with on-demand shard loading.
 *               Preserves full Google/Baidu boolean & field syntax (`AND`, `OR`, `tag:`, `type:`, etc.).
 * - "pagefind": Static chunked WASM search via `/pagefind/pagefind.js` (run `npx pagefind --site dist` after build).
 *               Automatically falls back to single BM25 index if `/pagefind/pagefind.js` is not present.
 */
export type SearchMode = "single" | "sharded" | "pagefind";

/** Default search mode when `PUBLIC_SEARCH_MODE` env var is not set. */
export const DEFAULT_SEARCH_MODE: SearchMode = "single";

export const SEARCH_SHARD_KINDS: readonly BM25DocKind[] = ["post", "topic", "dev", "provider"] as const;

export function getSearchMode(): SearchMode {
  const raw = (import.meta.env.PUBLIC_SEARCH_MODE || "").trim().toLowerCase();
  if (raw === "single" || raw === "sharded" || raw === "pagefind") {
    return raw;
  }
  return DEFAULT_SEARCH_MODE;
}

export interface SearchWidgetConfig {
  mode: SearchMode;
  indexUrl: string;
  manifestUrl: string;
  pagefindUrl: string;
  badgeText: string;
}

export function getSearchWidgetConfig(locale: Locale): SearchWidgetConfig {
  const mode = getSearchMode();
  return {
    mode,
    indexUrl: withBase(`search-${locale}.json`),
    manifestUrl: withBase(`search/${locale}/manifest.json`),
    pagefindUrl: withBase("pagefind/pagefind.js"),
    badgeText: mode === "sharded" ? "BM25·Shard" : mode === "pagefind" ? "Pagefind" : "BM25",
  };
}
