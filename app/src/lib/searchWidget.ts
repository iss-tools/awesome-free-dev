import {
  detectQueryKinds,
  mergeBM25Indexes,
  searchBM25,
  type BM25DocKind,
  type BM25Index,
  type BM25ShardManifest,
} from "./bm25";
import type { Locale } from "./i18n";
import type { SearchMode } from "./searchConfig";

interface PagefindResultData {
  url: string;
  excerpt: string;
  meta?: {
    title?: string;
    category?: string;
  };
}

interface PagefindModule {
  init?: () => Promise<void>;
  search: (query: string) => Promise<{
    results: Array<{
      id: string;
      score?: number;
      data: () => Promise<PagefindResultData>;
    }>;
  }>;
}

interface RenderSearchHit {
  kind: BM25DocKind;
  title: string;
  url: string;
  category: string;
  snippet: string;
  scoreLabel: string;
}

const sharedSingleRequests = new Map<string, Promise<BM25Index>>();
const sharedManifestRequests = new Map<string, Promise<BM25ShardManifest>>();
const sharedShardRequests = new Map<string, Promise<BM25Index>>();
const sharedPagefindRequests = new Map<string, Promise<PagefindModule | null>>();

function fetchBM25Index(indexUrl: string): Promise<BM25Index> {
  const existing = sharedSingleRequests.get(indexUrl);
  if (existing) return existing;
  const req = fetch(indexUrl).then((res) => {
    if (!res.ok) throw new Error(`Failed to load BM25 index: ${res.status}`);
    return res.json() as Promise<BM25Index>;
  });
  sharedSingleRequests.set(indexUrl, req);
  return req;
}

function fetchShardManifest(manifestUrl: string): Promise<BM25ShardManifest> {
  const existing = sharedManifestRequests.get(manifestUrl);
  if (existing) return existing;
  const req = fetch(manifestUrl).then((res) => {
    if (!res.ok) throw new Error(`Failed to load shard manifest: ${res.status}`);
    return res.json() as Promise<BM25ShardManifest>;
  });
  sharedManifestRequests.set(manifestUrl, req);
  return req;
}

function fetchShardIndex(shardUrl: string): Promise<BM25Index> {
  const existing = sharedShardRequests.get(shardUrl);
  if (existing) return existing;
  const req = fetch(shardUrl).then((res) => {
    if (!res.ok) throw new Error(`Failed to load BM25 shard: ${res.status}`);
    return res.json() as Promise<BM25Index>;
  });
  sharedShardRequests.set(shardUrl, req);
  return req;
}

function loadPagefind(pagefindUrl: string): Promise<PagefindModule | null> {
  const existing = sharedPagefindRequests.get(pagefindUrl);
  if (existing) return existing;
  const req = (async () => {
    try {
      // Bypass Vite static import analysis since /pagefind/pagefind.js is generated post-build.
      const dynamicImport = new Function("u", "return import(u)") as (u: string) => Promise<PagefindModule>;
      const mod = await dynamicImport(pagefindUrl);
      if (typeof mod?.search !== "function") return null;
      await mod.init?.();
      return mod;
    } catch (err) {
      console.warn(
        `[search] Pagefind bundle not found at ${pagefindUrl}. Falling back to single BM25 index.`,
        err,
      );
      return null;
    }
  })();
  sharedPagefindRequests.set(pagefindUrl, req);
  return req;
}

function inferKindFromUrl(url: string): BM25DocKind {
  if (/\/posts(\/|\.html|$)/.test(url)) return "post";
  if (/\/topics(\/|\.html|$)/.test(url)) return "topic";
  if (/\/dev(\/|\.html|$)/.test(url)) return "dev";
  return "provider";
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export interface SearchWidgetOptions {
  wrapper: HTMLElement | null;
  box: HTMLElement | null;
  input: HTMLInputElement | null;
  clearBtn: HTMLElement | null;
  dropdown: HTMLElement | null;
  resultsEl: HTMLElement | null;
  statusEl: HTMLElement | null;
  kbdEl?: HTMLElement | null;
  collapsedClasses?: string[];
  expandedClasses?: string[];
  triggerSelector?: string;
  enableShortcut?: boolean;
}

export function attachBM25Search(options: SearchWidgetOptions): void {
  const {
    wrapper,
    box,
    input,
    clearBtn,
    dropdown,
    resultsEl,
    statusEl,
    kbdEl = null,
    collapsedClasses = [],
    expandedClasses = ["border-[var(--accent)]", "ring-2", "ring-blue-500/15"],
    triggerSelector,
    enableShortcut = false,
  } = options;

  if (!wrapper || !box || !input || !dropdown || !resultsEl || !statusEl) return;

  const rawMode = (wrapper.dataset.searchMode || "single").toLowerCase();
  let activeMode: SearchMode =
    rawMode === "sharded" || rawMode === "pagefind" ? rawMode : "single";

  const indexUrl = wrapper.dataset.indexUrl || "/search-zh.json";
  const manifestUrl = wrapper.dataset.manifestUrl || "/search/zh/manifest.json";
  const pagefindUrl = wrapper.dataset.pagefindUrl || "/pagefind/pagefind.js";

  const locale: Locale = wrapper.dataset.locale === "en" ? "en" : "zh";
  const badgePost = wrapper.dataset.badgePost || (locale === "en" ? "Post" : "技术文章");
  const badgeTopic = wrapper.dataset.badgeTopic || (locale === "en" ? "Topic" : "专题");
  const badgeDev = wrapper.dataset.badgeDev || "Comparison";
  const badgeProvider = wrapper.dataset.badgeProvider || "Provider";
  const noResultsText = wrapper.dataset.noResults || "No results";
  const loadingText = wrapper.dataset.loading || "Loading...";
  const hintText = wrapper.dataset.hint || "";

  let cachedSingle: BM25Index | null = null;
  let cachedManifest: BM25ShardManifest | null = null;
  let cachedPagefind: PagefindModule | null = null;
  let activeIdx = -1;
  let searchSeq = 0;

  function updateClearButton() {
    const hasVal = input!.value.length > 0;
    clearBtn?.classList.toggle("hidden", !hasVal);
    clearBtn?.classList.toggle("inline-flex", hasVal);
  }

  function setExpanded(expanded: boolean) {
    if (expanded) {
      if (collapsedClasses.length) box!.classList.remove(...collapsedClasses);
      if (expandedClasses.length) box!.classList.add(...expandedClasses);
      dropdown!.classList.remove("hidden");
      kbdEl?.classList.add("sm:hidden");
    } else {
      if (expandedClasses.length) box!.classList.remove(...expandedClasses);
      if (collapsedClasses.length) box!.classList.add(...collapsedClasses);
      dropdown!.classList.add("hidden");
      kbdEl?.classList.remove("sm:hidden");
      activeIdx = -1;
    }
    updateClearButton();
  }

  async function warmEngine(): Promise<void> {
    if (activeMode === "pagefind") {
      if (!cachedPagefind) {
        statusEl!.textContent = loadingText;
        const pf = await loadPagefind(pagefindUrl);
        if (pf) {
          cachedPagefind = pf;
          statusEl!.textContent =
            locale === "zh" ? "Pagefind 分片索引就绪" : "Pagefind Chunked Index Ready";
          return;
        }
        // Fallback cleanly to single BM25 mode
        activeMode = "single";
      } else {
        return;
      }
    }

    if (activeMode === "sharded") {
      if (!cachedManifest) {
        statusEl!.textContent = loadingText;
        cachedManifest = await fetchShardManifest(manifestUrl);
      }
      statusEl!.textContent =
        locale === "zh"
          ? `BM25 分片就绪 · ${cachedManifest.totalDocs} 篇文档（按需加载）`
          : `BM25 Sharded Ready · ${cachedManifest.totalDocs} docs (on-demand)`;
      return;
    }

    if (!cachedSingle) {
      statusEl!.textContent = loadingText;
      cachedSingle = await fetchBM25Index(indexUrl);
    }
    statusEl!.textContent =
      locale === "zh"
        ? `BM25 索引就绪 · ${cachedSingle.totalDocs} 篇文档`
        : `BM25 Ready · ${cachedSingle.totalDocs} docs`;
  }

  function updateSelection() {
    const links = resultsEl!.querySelectorAll<HTMLAnchorElement>("a[data-search-item]");
    links.forEach((el, idx) => {
      if (idx === activeIdx) {
        el.classList.add("bg-[var(--accent-soft)]");
        el.scrollIntoView({ block: "nearest" });
      } else {
        el.classList.remove("bg-[var(--accent-soft)]");
      }
    });
  }

  function paintHits(hits: RenderSearchHit[], statusText: string) {
    statusEl!.textContent = statusText;

    if (hits.length === 0) {
      resultsEl!.innerHTML = `<div class="px-4 py-8 text-center text-sm text-[var(--text-muted)]">${noResultsText}</div>`;
      activeIdx = -1;
      return;
    }

    const badgeMap: Record<BM25DocKind, { label: string; cls: string }> = {
      post: { label: badgePost, cls: "bg-[var(--bg-subtle)] text-[var(--text)] border" },
      topic: { label: badgeTopic, cls: "bg-amber-500/10 text-amber-700 dark:text-amber-300" },
      dev: { label: badgeDev, cls: "bg-[var(--success-soft)] text-[var(--success)]" },
      provider: { label: badgeProvider, cls: "bg-[var(--accent-soft)] text-[var(--accent-text)]" },
    };

    resultsEl!.innerHTML = hits
      .map((hit) => {
        const badge = badgeMap[hit.kind] || badgeMap.provider;
        return `
          <a data-search-item href="${hit.url}" class="block px-4 py-3 hover:bg-[var(--bg-subtle)] transition-colors text-left">
            <div class="flex items-center justify-between gap-2 mb-1">
              <div class="flex items-center gap-2 min-w-0">
                <span class="px-1.5 py-0.5 text-[10px] font-semibold rounded ${badge.cls} shrink-0">${badge.label}</span>
                <span class="font-semibold text-sm text-[var(--text)] truncate">${escapeHtml(hit.title)}</span>
              </div>
              <span class="text-[10px] font-mono text-[var(--text-faint)] shrink-0">${hit.scoreLabel}</span>
            </div>
            ${hit.category ? `<div class="text-[11px] text-[var(--text-faint)] mb-1">${escapeHtml(hit.category)}</div>` : ""}
            <p class="text-xs text-[var(--text-muted)] line-clamp-2 leading-relaxed">${hit.snippet}</p>
          </a>
        `;
      })
      .join("");

    activeIdx = 0;
    updateSelection();
  }

  async function executeSearch(query: string): Promise<void> {
    const seq = ++searchSeq;
    const trimmed = query.trim();

    if (!trimmed) {
      resultsEl!.innerHTML = `<div class="px-4 py-6 text-center text-xs text-[var(--text-faint)]">${hintText}</div>`;
      await warmEngine();
      if (seq !== searchSeq) return;
      activeIdx = -1;
      return;
    }

    await warmEngine();
    if (seq !== searchSeq) return;

    const t0 = performance.now();

    if (activeMode === "pagefind" && cachedPagefind) {
      const search = await cachedPagefind.search(trimmed);
      if (seq !== searchSeq) return;
      const top = await Promise.all(search.results.slice(0, 15).map((r) => r.data()));
      if (seq !== searchSeq) return;

      const elapsed = Math.max(0.1, Math.round((performance.now() - t0) * 10) / 10);
      const hits: RenderSearchHit[] = top.map((item) => ({
        kind: inferKindFromUrl(item.url),
        title: item.meta?.title || item.url,
        url: item.url,
        category: item.meta?.category || "",
        snippet: item.excerpt || "",
        scoreLabel: "Pagefind",
      }));

      paintHits(
        hits,
        locale === "zh"
          ? `Pagefind 命中 ${hits.length} 条 · ${elapsed} ms`
          : `Pagefind · ${hits.length} result${hits.length === 1 ? "" : "s"} in ${elapsed} ms`,
      );
      return;
    }

    if (activeMode === "sharded" && cachedManifest) {
      const targetKinds = detectQueryKinds(trimmed);
      const targetShards = cachedManifest.shards.filter((s) => targetKinds.includes(s.kind) && s.count > 0);

      if (targetShards.some((s) => !sharedShardRequests.has(s.url))) {
        statusEl!.textContent = loadingText;
      }

      const shardIndexes = await Promise.all(targetShards.map((s) => fetchShardIndex(s.url)));
      if (seq !== searchSeq) return;

      const merged =
        shardIndexes.length === 1 ? shardIndexes[0] : mergeBM25Indexes(shardIndexes, locale);
      const rawHits = searchBM25(merged, trimmed, 15);
      const elapsed = Math.max(0.1, Math.round((performance.now() - t0) * 10) / 10);
      const totalShards = cachedManifest.shards.length;

      const hits: RenderSearchHit[] = rawHits.map(({ doc, score, snippet }) => ({
        kind: doc.kind,
        title: doc.title,
        url: doc.url,
        category: doc.category,
        snippet,
        scoreLabel: `BM25 ${score.toFixed(1)}`,
      }));

      paintHits(
        hits,
        locale === "zh"
          ? `BM25 分片 (${targetShards.length}/${totalShards}) 命中 ${hits.length} 条 · ${elapsed} ms`
          : `BM25 Sharded (${targetShards.length}/${totalShards}) · ${hits.length} result${hits.length === 1 ? "" : "s"} in ${elapsed} ms`,
      );
      return;
    }

    // Default: single BM25 index
    if (!cachedSingle) return;
    const rawHits = searchBM25(cachedSingle, trimmed, 15);
    const elapsed = Math.max(0.1, Math.round((performance.now() - t0) * 10) / 10);

    const hits: RenderSearchHit[] = rawHits.map(({ doc, score, snippet }) => ({
      kind: doc.kind,
      title: doc.title,
      url: doc.url,
      category: doc.category,
      snippet,
      scoreLabel: `BM25 ${score.toFixed(1)}`,
    }));

    paintHits(
      hits,
      locale === "zh"
        ? `BM25 命中 ${hits.length} 条 · ${elapsed} ms`
        : `BM25 · ${hits.length} result${hits.length === 1 ? "" : "s"} in ${elapsed} ms`,
    );
  }

  function openAndSearch(prefill?: string) {
    setExpanded(true);
    if (typeof prefill === "string") {
      input!.value = prefill;
      updateClearButton();
    }
    input!.focus();
    void executeSearch(input!.value);
  }

  input.addEventListener("focus", () => openAndSearch());
  box.addEventListener("click", () => {
    if (document.activeElement !== input) openAndSearch();
  });

  input.addEventListener("input", () => {
    updateClearButton();
    setExpanded(true);
    void executeSearch(input.value);
  });

  clearBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    input.value = "";
    updateClearButton();
    input.focus();
    void executeSearch("");
  });

  if (triggerSelector) {
    document.querySelectorAll<HTMLElement>(triggerSelector).forEach((el) => {
      el.addEventListener("click", () => {
        openAndSearch(el.dataset.query);
      });
    });
  }

  document.addEventListener("pointerdown", (e) => {
    const target = e.target as Node | null;
    if (!target) return;
    const isTrigger = triggerSelector && (target as Element)?.closest?.(triggerSelector);
    if (!wrapper.contains(target) && !isTrigger) {
      setExpanded(false);
    }
  });

  window.addEventListener("keydown", (e) => {
    if (enableShortcut && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (dropdown.classList.contains("hidden")) openAndSearch();
      else {
        setExpanded(false);
        input.blur();
      }
      return;
    }

    if (dropdown.classList.contains("hidden") || document.activeElement !== input) return;

    if (e.key === "Escape") {
      e.preventDefault();
      setExpanded(false);
      input.blur();
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      const links = resultsEl.querySelectorAll<HTMLAnchorElement>("a[data-search-item]");
      if (links.length === 0) return;
      e.preventDefault();
      activeIdx =
        e.key === "ArrowDown"
          ? (activeIdx + 1) % links.length
          : (activeIdx - 1 + links.length) % links.length;
      updateSelection();
    } else if (e.key === "Enter" && activeIdx >= 0) {
      const links = resultsEl.querySelectorAll<HTMLAnchorElement>("a[data-search-item]");
      if (links[activeIdx]) {
        e.preventDefault();
        window.location.href = links[activeIdx].href;
      }
    }
  });
}
