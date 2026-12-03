import type { Locale } from "./i18n";

export type BM25DocKind = "post" | "topic" | "dev" | "provider";

export interface BM25DocMeta {
  id: number;
  slug: string;
  kind: BM25DocKind;
  title: string;
  url: string;
  category: string;
  tags: string[];
  summary: string;
  snippetSource: string;
  docLen: number;
}

export interface BM25Index {
  version: number;
  lang: Locale;
  k1: number;
  b: number;
  totalDocs: number;
  avgDocLen: number;
  docs: BM25DocMeta[];
  /** term -> array of [docId, weightedTermFreq] */
  inverted: Record<string, [number, number][]>;
}

export interface BM25InputDoc {
  slug: string;
  kind: BM25DocKind;
  title: string;
  url: string;
  category: string;
  tags: string[];
  summary: string;
  headings: string[];
  body: string;
}

export interface BM25SearchResult {
  doc: BM25DocMeta;
  score: number;
  snippet: string;
}

const EN_STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "for", "from",
  "has", "have", "in", "is", "it", "of", "on", "or", "that", "the",
  "this", "to", "was", "were", "will", "with", "you", "your", "can",
]);

const CJK_RE = /[\u4e00-\u9fff]/;

let zhSegmenter: Intl.Segmenter | null = null;
function getZhSegmenter(): Intl.Segmenter | null {
  if (zhSegmenter) return zhSegmenter;
  if (typeof Intl !== "undefined" && typeof Intl.Segmenter === "function") {
    zhSegmenter = new Intl.Segmenter("zh-CN", { granularity: "word" });
  }
  return zhSegmenter;
}

/**
 * Bilingual tokenizer supporting Chinese (Intl.Segmenter + CJK bi-gram fallback)
 * and English/technical identifiers (e.g., r2, d1, next.js, s3, pgvector).
 */
export function tokenize(text: string, lang: Locale): string[] {
  if (!text) return [];
  const lower = text.toLowerCase();
  const tokens: string[] = [];

  // 1. Extract ASCII/alphanumeric technical words (including dots/hyphens/pluses like next.js, c++, fly.io)
  const asciiMatches = lower.match(/[a-z0-9]+(?:[._+-][a-z0-9]+)*/g);
  if (asciiMatches) {
    for (const raw of asciiMatches) {
      if (raw.length === 1 && !/^[a-z0-9]$/.test(raw)) continue;
      if (lang === "en" && EN_STOP_WORDS.has(raw)) continue;
      tokens.push(raw);
      // Also split hyphen/dot sub-parts so "cloud-run" or "fly.io" matches "fly" / "run"
      if (/[._-]/.test(raw)) {
        for (const part of raw.split(/[._-]+/)) {
          if (part.length >= 2 && !(lang === "en" && EN_STOP_WORDS.has(part))) {
            tokens.push(part);
          }
        }
      }
    }
  }

  // 2. Extract CJK runs and segment them
  if (CJK_RE.test(lower)) {
    const seg = getZhSegmenter();
    const cjkRuns = lower.match(/[\u4e00-\u9fff]+/g) || [];
    for (const run of cjkRuns) {
      if (seg) {
        for (const { segment, isWordLike } of seg.segment(run)) {
          if (!isWordLike) continue;
          tokens.push(segment);
          // Add overlapping bi-grams for longer Chinese compounds so partial queries hit reliably
          if (segment.length >= 3) {
            for (let i = 0; i < segment.length - 1; i++) {
              tokens.push(segment.slice(i, i + 2));
            }
          }
        }
      } else {
        // Fallback bi-grams if Intl.Segmenter is unavailable
        if (run.length === 1) {
          tokens.push(run);
        } else {
          for (let i = 0; i < run.length - 1; i++) {
            tokens.push(run.slice(i, i + 2));
          }
        }
      }
    }
  }

  return tokens;
}

const FIELD_WEIGHTS = {
  title: 4.5,
  tags: 2.4,
  category: 2.2,
  headings: 1.8,
  summary: 1.6,
  body: 1.0,
} as const;

export function buildBM25Index(inputs: BM25InputDoc[], lang: Locale): BM25Index {
  const k1 = 1.5;
  const b = 0.75;
  const inverted: Record<string, [number, number][]> = Object.create(null);
  const docs: BM25DocMeta[] = [];
  let totalDocLen = 0;

  inputs.forEach((item, docId) => {
    const tfMap = new Map<string, number>();

    const addField = (text: string, weight: number) => {
      const toks = tokenize(text, lang);
      for (const tok of toks) {
        tfMap.set(tok, (tfMap.get(tok) || 0) + weight);
      }
      return toks.length;
    };

    const lenTitle = addField(item.title, FIELD_WEIGHTS.title);
    const lenTags = addField((item.tags || []).join(" "), FIELD_WEIGHTS.tags);
    const lenCat = addField(item.category, FIELD_WEIGHTS.category);
    const lenHead = addField(item.headings.join(" "), FIELD_WEIGHTS.headings);
    const lenSum = addField(item.summary, FIELD_WEIGHTS.summary);
    const lenBody = addField(item.body, FIELD_WEIGHTS.body);

    const docLen = Math.max(1, lenTitle + lenTags + lenCat + lenHead + lenSum + lenBody);
    totalDocLen += docLen;

    for (const [term, wTf] of tfMap.entries()) {
      if (!inverted[term]) inverted[term] = [];
      // Round to 2 decimals to keep JSON compact
      inverted[term].push([docId, Math.round(wTf * 100) / 100]);
    }

    // Keep compact plain-text excerpt for snippet & phrase matching
    const snippetSource = `${item.summary} ${item.body}`.replace(/\s+/g, " ").trim().slice(0, 1000);

    docs.push({
      id: docId,
      slug: item.slug,
      kind: item.kind,
      title: item.title,
      url: item.url,
      category: item.category,
      tags: item.tags || [],
      summary: item.summary,
      snippetSource,
      docLen,
    });
  });

  return {
    version: 1,
    lang,
    k1,
    b,
    totalDocs: docs.length,
    avgDocLen: docs.length > 0 ? Math.round((totalDocLen / docs.length) * 100) / 100 : 1,
    docs,
    inverted,
  };
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildSnippet(source: string, queryTerms: string[]): string {
  if (!source) return "";
  const lower = source.toLowerCase();
  let matchIdx = -1;
  for (const term of queryTerms) {
    if (term.length < 1) continue;
    const idx = lower.indexOf(term);
    if (idx !== -1 && (matchIdx === -1 || idx < matchIdx)) {
      matchIdx = idx;
    }
  }

  const windowSize = 140;
  let start = matchIdx > 36 ? matchIdx - 36 : 0;
  let end = Math.min(source.length, start + windowSize);
  let slice = source.slice(start, end).trim();
  if (start > 0) slice = `…${slice}`;
  if (end < source.length) slice = `${slice}…`;

  const escaped = escapeHtml(slice);
  const highlightTerms = Array.from(new Set(queryTerms.filter((t) => t.length >= 1)))
    .sort((a, b) => b.length - a.length)
    .slice(0, 8);

  if (highlightTerms.length === 0) return escaped;
  const re = new RegExp(`(${highlightTerms.map(escapeRegExp).join("|")})`, "gi");
  return escaped.replace(re, "<mark>$1</mark>");
}

type QueryField = "title" | "cat" | "tag" | "type";

type QueryToken =
  | { type: "LPAREN" }
  | { type: "RPAREN" }
  | { type: "AND" }
  | { type: "OR" }
  | {
      type: "LEAF";
      negated: boolean;
      exact: boolean;
      field?: QueryField;
      value: string;
    };

type QueryNode =
  | { kind: "AND"; left: QueryNode; right: QueryNode }
  | { kind: "OR"; left: QueryNode; right: QueryNode }
  | { kind: "NOT"; child: QueryNode }
  | { kind: "LEAF"; exact: boolean; field?: QueryField; value: string };

function normalizeField(raw: string): QueryField | undefined {
  const f = raw.toLowerCase();
  if (f === "title" || f === "intitle") return "title";
  if (f === "cat" || f === "category") return "cat";
  if (f === "tag" || f === "tags") return "tag";
  if (f === "type" || f === "kind") return "type";
  return undefined;
}

/**
 * Lex a Google/Baidu-style search query supporting:
 * - "exact phrase"
 * - AND / && / +term / implicit space-AND
 * - OR / |
 * - -exclude (prefix negation)
 * - (grouping)
 * - title: / intitle: / cat: / category: / type:
 */
function lexQuery(raw: string): QueryToken[] {
  const tokens: QueryToken[] = [];
  const len = raw.length;
  let i = 0;

  while (i < len) {
    while (i < len && /\s/.test(raw[i])) i++;
    if (i >= len) break;

    const ch = raw[i];
    if (ch === "(" || ch === "（") {
      tokens.push({ type: "LPAREN" });
      i++;
      continue;
    }
    if (ch === ")" || ch === "）") {
      tokens.push({ type: "RPAREN" });
      i++;
      continue;
    }
    if (ch === "|") {
      tokens.push({ type: "OR" });
      i++;
      continue;
    }
    if (ch === "&" && raw[i + 1] === "&") {
      tokens.push({ type: "AND" });
      i += 2;
      continue;
    }

    let negated = false;
    if (ch === "-" && i + 1 < len && !/\s/.test(raw[i + 1])) {
      negated = true;
      i++;
    } else if (ch === "+" && i + 1 < len && !/\s/.test(raw[i + 1])) {
      i++;
    }

    // Check optional field prefix: title:, intitle:, cat:, category:, tag:, tags:, type:, kind:
    let field: QueryField | undefined;
    const rest = raw.slice(i);
    const fieldMatch = rest.match(/^(intitle|title|category|cat|tags|tag|type|kind)[:：]/i);
    if (fieldMatch) {
      field = normalizeField(fieldMatch[1]);
      i += fieldMatch[0].length;
    }

    // Quoted exact phrase
    if (i < len && (raw[i] === '"' || raw[i] === "“")) {
      const closeChar = raw[i] === "“" ? "”" : '"';
      i++;
      const start = i;
      while (i < len && raw[i] !== closeChar && raw[i] !== '"') i++;
      const value = raw.slice(start, i).trim();
      if (i < len) i++;
      if (value) {
        tokens.push({ type: "LEAF", negated, exact: true, field, value });
      }
      continue;
    }

    // Unquoted word/term
    const start = i;
    while (i < len && !/[\s()（）|]/.test(raw[i]) && !(raw[i] === "&" && raw[i + 1] === "&")) {
      i++;
    }
    const word = raw.slice(start, i).trim();
    if (!word) continue;

    if (!negated && !field) {
      if (word === "AND" || word === "and") {
        tokens.push({ type: "AND" });
        continue;
      }
      if (word === "OR" || word === "or") {
        tokens.push({ type: "OR" });
        continue;
      }
    }

    tokens.push({ type: "LEAF", negated, exact: false, field, value: word });
  }

  return tokens;
}

function parseQuery(raw: string): QueryNode | null {
  const tokens = lexQuery(raw);
  if (tokens.length === 0) return null;
  let pos = 0;

  function peek(): QueryToken | undefined {
    return tokens[pos];
  }

  function parseOr(): QueryNode | null {
    let left = parseAnd();
    while (left && peek()?.type === "OR") {
      pos++;
      const right = parseAnd();
      if (!right) break;
      left = { kind: "OR", left, right };
    }
    return left;
  }

  function parseAnd(): QueryNode | null {
    let left = parsePrimary();
    while (left) {
      const next = peek();
      if (!next || next.type === "RPAREN" || next.type === "OR") break;
      if (next.type === "AND") pos++;
      const right = parsePrimary();
      if (!right) break;
      left = { kind: "AND", left, right };
    }
    return left;
  }

  function parsePrimary(): QueryNode | null {
    const tok = peek();
    if (!tok) return null;
    if (tok.type === "LPAREN") {
      pos++;
      const inner = parseOr();
      if (peek()?.type === "RPAREN") pos++;
      return inner;
    }
    if (tok.type === "LEAF") {
      pos++;
      const leaf: QueryNode = {
        kind: "LEAF",
        exact: tok.exact,
        field: tok.field,
        value: tok.value,
      };
      return tok.negated ? { kind: "NOT", child: leaf } : leaf;
    }
    // Skip stray operator tokens cleanly
    pos++;
    return parsePrimary();
  }

  return parseOr();
}

function normalizeKindQuery(val: string): BM25DocKind | null {
  const v = val.toLowerCase();
  if (["post", "posts", "blog", "article", "文章", "博客"].includes(v)) {
    return "post";
  }
  if (["topic", "topics", "series", "专题"].includes(v)) {
    return "topic";
  }
  if (["dev", "guide", "guides", "comparison", "comparisons", "方案", "方案比对"].includes(v)) {
    return "dev";
  }
  if (["provider", "providers", "vendor", "厂商", "服务"].includes(v)) {
    return "provider";
  }
  return null;
}

export function searchBM25(index: BM25Index, rawQuery: string, limit = 15): BM25SearchResult[] {
  const trimmed = rawQuery.trim();
  if (!trimmed) return [];

  const ast = parseQuery(trimmed);
  if (!ast) return [];

  const { k1, b, totalDocs: N, avgDocLen, inverted, docs } = index;
  const allTerms = Object.keys(inverted);
  const highlightTerms: string[] = [];

  // Cache per-leaf BM25 scoring across docs
  const termScoreCache = new Map<string, Map<number, number>>();

  const getTermScores = (rawVal: string): Map<number, number> => {
    const key = rawVal.toLowerCase();
    const cached = termScoreCache.get(key);
    if (cached) return cached;

    const scores = new Map<number, number>();
    const qTokens = Array.from(new Set(tokenize(rawVal, index.lang)));

    const scorePostings = (postings: [number, number][], multiplier: number) => {
      const df = postings.length;
      const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
      for (const [docId, tf] of postings) {
        const docLen = docs[docId].docLen;
        const denom = tf + k1 * (1 - b + b * (docLen / avgDocLen));
        const bm25 = idf * ((tf * (k1 + 1)) / denom) * multiplier;
        scores.set(docId, (scores.get(docId) || 0) + bm25);
      }
    };

    for (const term of qTokens) {
      const exact = inverted[term];
      if (exact) scorePostings(exact, 1.0);
      if (term.length >= 2) {
        let prefixHits = 0;
        for (const candidate of allTerms) {
          if (candidate !== term && candidate.startsWith(term)) {
            scorePostings(inverted[candidate], 0.65);
            prefixHits++;
            if (prefixHits >= 12) break;
          }
        }
      }
    }

    // Exact substring boost in title/slug so searching "R2", "Neon", "Cloudflare" ranks #1
    for (const doc of docs) {
      const lowerTitle = doc.title.toLowerCase();
      const lowerSlug = doc.slug.toLowerCase();
      if (lowerTitle.includes(key) || lowerSlug.includes(key)) {
        const boost = lowerSlug === key || lowerTitle.startsWith(key) ? 12 : 6;
        scores.set(doc.id, (scores.get(doc.id) || 0) + boost);
      }
    }

    termScoreCache.set(key, scores);
    return scores;
  };

  // Collect positive terms for snippet highlighting
  const collectHighlights = (node: QueryNode, negated = false) => {
    if (node.kind === "NOT") {
      collectHighlights(node.child, !negated);
      return;
    }
    if (node.kind === "AND" || node.kind === "OR") {
      collectHighlights(node.left, negated);
      collectHighlights(node.right, negated);
      return;
    }
    if (!negated && node.field !== "type" && node.field !== "cat") {
      highlightTerms.push(node.value.toLowerCase());
      if (!node.exact) {
        for (const tok of tokenize(node.value, index.lang)) {
          highlightTerms.push(tok);
        }
      }
    }
  };
  collectHighlights(ast);

  const evalNode = (node: QueryNode, doc: BM25DocMeta): { matched: boolean; score: number } => {
    if (node.kind === "NOT") {
      const res = evalNode(node.child, doc);
      return { matched: !res.matched, score: 0 };
    }
    if (node.kind === "AND") {
      const l = evalNode(node.left, doc);
      if (!l.matched) return { matched: false, score: 0 };
      const r = evalNode(node.right, doc);
      if (!r.matched) return { matched: false, score: 0 };
      return { matched: true, score: l.score + r.score };
    }
    if (node.kind === "OR") {
      const l = evalNode(node.left, doc);
      const r = evalNode(node.right, doc);
      if (!l.matched && !r.matched) return { matched: false, score: 0 };
      const hi = Math.max(l.score, r.score);
      const lo = Math.min(l.score, r.score);
      return { matched: true, score: hi + lo * 0.25 };
    }

    // LEAF evaluation
    const valLower = node.value.toLowerCase();

    if (node.field === "type") {
      const target = normalizeKindQuery(valLower);
      const matched = target ? doc.kind === target : doc.kind.includes(valLower);
      return { matched, score: matched ? 1 : 0 };
    }

    if (node.field === "cat") {
      const matched = doc.category.toLowerCase().includes(valLower);
      return { matched, score: matched ? 2 : 0 };
    }

    if (node.field === "tag") {
      const matched = (doc.tags || []).some((tg) => tg.toLowerCase().includes(valLower));
      return { matched, score: matched ? 4 : 0 };
    }

    if (node.field === "title") {
      const lowerTitle = doc.title.toLowerCase();
      const lowerSlug = doc.slug.toLowerCase();
      const matched = lowerTitle.includes(valLower) || lowerSlug.includes(valLower);
      if (!matched) return { matched: false, score: 0 };
      const boost = lowerSlug === valLower || lowerTitle.startsWith(valLower) ? 10 : 6;
      return { matched: true, score: boost };
    }

    if (node.exact) {
      const haystack = `${doc.title} ${doc.category} ${doc.summary} ${doc.snippetSource}`.toLowerCase();
      if (!haystack.includes(valLower)) return { matched: false, score: 0 };
      const bm25 = getTermScores(node.value).get(doc.id) || 0;
      return { matched: true, score: bm25 + 8 };
    }

    const bm25 = getTermScores(node.value).get(doc.id) || 0;
    if (bm25 > 0) return { matched: true, score: bm25 };

    // Substring fallback for symbols/short technical strings
    const haystack = `${doc.title} ${doc.slug} ${doc.category} ${doc.summary} ${doc.snippetSource}`.toLowerCase();
    if (haystack.includes(valLower)) {
      return { matched: true, score: 2 };
    }
    return { matched: false, score: 0 };
  };

  const results: BM25SearchResult[] = [];
  for (const doc of docs) {
    const res = evalNode(ast, doc);
    if (res.matched) {
      results.push({
        doc,
        score: res.score,
        snippet: buildSnippet(doc.snippetSource, highlightTerms),
      });
    }
  }

  return results
    .sort((a, b) => b.score - a.score || a.doc.id - b.doc.id)
    .slice(0, limit);
}

export interface BM25ShardManifest {
  version: number;
  lang: Locale;
  totalDocs: number;
  shards: {
    kind: BM25DocKind;
    count: number;
    url: string;
  }[];
}

const ALL_DOC_KINDS: readonly BM25DocKind[] = ["post", "topic", "dev", "provider"] as const;

/**
 * Inspects a raw query using the boolean AST to determine the minimal set of
 * content-kind shards that could possibly match.
 * Examples:
 * - `type:post astro`         -> ["post"]
 * - `(r2 OR b2) type:provider` -> ["provider"]
 * - `type:post OR type:topic` -> ["post", "topic"]
 * - `-type:provider postgres` -> ["post", "topic", "dev"]
 * - `postgres`                -> ["post", "topic", "dev", "provider"]
 */
export function detectQueryKinds(rawQuery: string): BM25DocKind[] {
  const ast = parseQuery(rawQuery);
  if (!ast) return [...ALL_DOC_KINDS];

  const infer = (node: QueryNode): Set<BM25DocKind> => {
    if (node.kind === "LEAF") {
      if (node.field === "type") {
        const k = normalizeKindQuery(node.value.toLowerCase());
        if (k) return new Set([k]);
      }
      return new Set(ALL_DOC_KINDS);
    }
    if (node.kind === "NOT") {
      if (node.child.kind === "LEAF" && node.child.field === "type") {
        const excluded = normalizeKindQuery(node.child.value.toLowerCase());
        if (excluded) {
          return new Set(ALL_DOC_KINDS.filter((k) => k !== excluded));
        }
      }
      return new Set(ALL_DOC_KINDS);
    }
    if (node.kind === "AND") {
      const l = infer(node.left);
      const r = infer(node.right);
      const out = new Set<BM25DocKind>();
      for (const k of l) {
        if (r.has(k)) out.add(k);
      }
      return out;
    }
    // OR
    const l = infer(node.left);
    const r = infer(node.right);
    const out = new Set<BM25DocKind>(l);
    for (const k of r) out.add(k);
    return out;
  };

  const set = infer(ast);
  return ALL_DOC_KINDS.filter((k) => set.has(k));
}

/**
 * Merges multiple shard BM25Index objects into a single unified BM25Index
 * with contiguous document IDs and recalculated average document length.
 */
export function mergeBM25Indexes(indexes: BM25Index[], lang: Locale): BM25Index {
  const docs: BM25DocMeta[] = [];
  const inverted: Record<string, [number, number][]> = {};
  let totalLen = 0;
  let k1 = 1.5;
  let b = 0.75;

  for (const idx of indexes) {
    if (!idx || idx.docs.length === 0) continue;
    k1 = idx.k1;
    b = idx.b;
    const offset = docs.length;

    for (const d of idx.docs) {
      docs.push({
        ...d,
        id: d.id + offset,
      });
      totalLen += d.docLen;
    }

    for (const [term, postings] of Object.entries(idx.inverted)) {
      let bucket = inverted[term];
      if (!bucket) {
        bucket = [];
        inverted[term] = bucket;
      }
      for (const [docId, tf] of postings) {
        bucket.push([docId + offset, tf]);
      }
    }
  }

  return {
    version: 1,
    lang,
    k1,
    b,
    totalDocs: docs.length,
    avgDocLen: docs.length ? Number((totalLen / docs.length).toFixed(2)) : 0,
    docs,
    inverted,
  };
}
