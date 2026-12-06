import fs from "node:fs";
import path from "node:path";
import GithubSlugger from "github-slugger";
import { localePath, type Locale } from "./i18n";
import { parseFrontmatter, renderDocMarkdown, stripMarkdownToPlain, type DocKind, type TocHeading } from "./markdown";

const REPO_ROOT = path.resolve(process.cwd(), "..");

export const POSTS_PAGE_SIZE = 10;

export interface ProviderSummary {
  slug: string;
  name: string;
  highlights: string;
  caveats: string;
  categoryId: string;
  categoryName: string;
  noCardFriendly: boolean;
  url: string;
  subPath: string;
}

export interface ProviderCategory {
  id: string;
  order: number;
  name: string;
  shortName: string;
  providers: ProviderSummary[];
}

export interface DevGuideSummary {
  slug: string;
  name: string;
  summary: string;
  url: string;
  subPath: string;
}

export interface FullDoc {
  slug: string;
  kind: DocKind;
  locale: Locale;
  title: string;
  displayName: string;
  description: string;
  keywords: string[];
  categoryId: string;
  categoryName: string;
  categorySlug: string;
  tags: string[];
  highlights?: string;
  caveats?: string;
  noCardFriendly?: boolean;
  pubDate?: string;
  updatedDate?: string;
  readingMinutes: number;
  featured?: boolean;
  topicSlug?: string;
  topicTitle?: string;
  topicDescription?: string;
  topicOrder?: number;
  url: string;
  subPath: string;
  sourceRelPath: string;
  html: string;
  headings: TocHeading[];
  hasMermaid: boolean;
  plainText: string;
  prev?: { title: string; url: string };
  next?: { title: string; url: string };
}

export interface TopicSeries {
  slug: string;
  title: string;
  description: string;
  url: string;
  subPath: string;
  updatedDate?: string;
  chapters: FullDoc[];
}

export interface TaxonomyGroup {
  slug: string;
  name: string;
  count: number;
  url: string;
  subPath: string;
  docs: FullDoc[];
}

export interface SiteTaxonomy {
  categories: TaxonomyGroup[];
  tags: TaxonomyGroup[];
  categoryBySlug: Map<string, TaxonomyGroup>;
  tagBySlug: Map<string, TaxonomyGroup>;
}

export interface ArchiveYear {
  year: string;
  docs: FullDoc[];
}

export interface SiteCatalog {
  locale: Locale;
  devGuides: DevGuideSummary[];
  categories: ProviderCategory[];
  providersBySlug: Map<string, ProviderSummary>;
  devGuidesBySlug: Map<string, DevGuideSummary>;
}

const USE_MEMORY_CACHE = !import.meta.env.DEV;
const catalogCache = new Map<Locale, SiteCatalog>();
const docsCache = new Map<string, Promise<FullDoc[]>>();
const taxonomyCache = new Map<Locale, Promise<SiteTaxonomy>>();
const topicsCache = new Map<Locale, Promise<TopicSeries[]>>();

/** Create deterministic URL-safe slug for categories & tags (supporting ASCII + CJK) */
export function slugifyTaxonomy(raw: string): string {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/[（(][^）)]*[）)]/g, "")
    .replace(/[/\\&+]+/g, "-")
    .replace(/[\s_]+/g, "-")
    .replace(/[^a-z0-9\u4e00-\u9fff-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return cleaned || "general";
}

function estimateReadingMinutes(plainText: string): number {
  const cjkChars = (plainText.match(/[\u4e00-\u9fff]/g) || []).length;
  const enWords = (plainText.replace(/[\u4e00-\u9fff]/g, " ").match(/[a-zA-Z0-9_-]+/g) || []).length;
  const minutes = Math.ceil(cjkChars / 320 + enWords / 200);
  return Math.max(1, minutes);
}

function cleanCell(raw: string): string {
  return raw
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\*\*/g, "")
    .replace(/`/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function splitTableRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  return trimmed.split(/(?<!\\)\|/).map((c) => c.trim());
}

function detectNoCardFriendly(highlights: string, caveats: string, rawDocText?: string): boolean {
  const combined = `${highlights} ${caveats}`;
  if (/需绑卡|Card required|Strict card|绑卡审核|需要绑定信用卡/i.test(combined)) {
    return false;
  }
  if (/免绑卡|无需绑卡|无需绑定信用卡|No card required|no-signup|without a card|100% 免费|100% forever-free/i.test(combined)) {
    return true;
  }
  if (rawDocText) {
    if (/无需绑定信用卡|免绑卡|无需绑卡|no credit card required|without a credit card/i.test(rawDocText.slice(0, 900))) {
      return true;
    }
  }
  return false;
}

/**
 * Parse README.md (zh) or README.en.md (en) to extract the authoritative
 * provider category taxonomy, dev guides list, provider highlights, and caveats.
 */
export function getSiteCatalog(locale: Locale): SiteCatalog {
  if (USE_MEMORY_CACHE) {
    const cached = catalogCache.get(locale);
    if (cached) return cached;
  }

  const readmeFile = path.join(REPO_ROOT, locale === "en" ? "README.en.md" : "README.md");
  const content = fs.readFileSync(readmeFile, "utf-8");
  const lines = content.split(/\r?\n/);

  const slugger = new GithubSlugger();
  const devGuides: DevGuideSummary[] = [];
  const categories: ProviderCategory[] = [];
  const providersBySlug = new Map<string, ProviderSummary>();
  const devGuidesBySlug = new Map<string, DevGuideSummary>();

  let currentSection: "none" | "dev" | "category" = "none";
  let currentCategory: ProviderCategory | null = null;

  for (const line of lines) {
    if (line.startsWith("## ")) {
      const heading = line.slice(3).trim();
      const catMatch = heading.match(/^(\d+)\.\s*(.+)$/);
      if (catMatch) {
        const order = Number(catMatch[1]);
        const name = catMatch[2].trim();
        const id = `cat-${order}-${slugger.slug(name).replace(/[^a-z0-9\u4e00-\u9fff-]/gi, "") || order}`;
        const shortName = name.replace(/[（(][^）)]*[）)]/g, "").trim();
        currentCategory = { id, order, name, shortName, providers: [] };
        categories.push(currentCategory);
        currentSection = "category";
      } else if (/docs\/(zh|en)\/dev|方案比对|实战指南|Solution Comparisons|Architecture Guides/i.test(heading)) {
        currentSection = "dev";
        currentCategory = null;
      } else {
        currentSection = "none";
        currentCategory = null;
      }
      continue;
    }

    if (!line.trim().startsWith("|")) continue;
    if (/^\|\s*:?---/.test(line.trim())) continue;

    const cells = splitTableRow(line);
    if (currentSection === "dev" && cells.length >= 3) {
      const linkMatch = cells[2].match(/\.\/docs\/(?:zh|en)\/dev\/([a-z0-9-]+)\.md/i);
      if (!linkMatch) continue;
      const slug = linkMatch[1];
      const name = cleanCell(cells[0]);
      const summary = cleanCell(cells[1]);
      const subPath = `dev/${slug}/`;
      const guide: DevGuideSummary = {
        slug,
        name,
        summary,
        subPath,
        url: localePath(locale, subPath),
      };
      devGuides.push(guide);
      devGuidesBySlug.set(slug, guide);
    } else if (currentSection === "category" && currentCategory && cells.length >= 4) {
      const linkMatch = cells[3].match(/\.\/docs\/(?:zh|en)\/providers\/([a-z0-9-]+)\.md/i);
      if (!linkMatch) continue;
      const slug = linkMatch[1];
      const name = cleanCell(cells[0]);
      const highlights = cleanCell(cells[1]);
      const caveats = cleanCell(cells[2]);
      const subPath = `providers/${slug}/`;
      const docPath = path.join(REPO_ROOT, "docs", locale, "providers", `${slug}.md`);
      const rawDoc = fs.existsSync(docPath) ? fs.readFileSync(docPath, "utf-8") : undefined;
      const provider: ProviderSummary = {
        slug,
        name,
        highlights,
        caveats,
        categoryId: currentCategory.id,
        categoryName: currentCategory.name,
        noCardFriendly: detectNoCardFriendly(highlights, caveats, rawDoc),
        subPath,
        url: localePath(locale, subPath),
      };
      currentCategory.providers.push(provider);
      providersBySlug.set(slug, provider);
    }
  }

  const catalog: SiteCatalog = {
    locale,
    devGuides,
    categories,
    providersBySlug,
    devGuidesBySlug,
  };
  if (USE_MEMORY_CACHE) {
    catalogCache.set(locale, catalog);
  }
  return catalog;
}

const DEV_GUIDE_TAGS: Record<string, { zh: string[]; en: string[] }> = {
  "zero-cost-fullstack": { zh: ["全栈架构", "Cloudflare", "Vercel", "Neon"], en: ["Full-Stack", "Cloudflare", "Vercel", "Neon"] },
  "static-site-blog": { zh: ["静态站点", "Cloudflare", "GitHub Pages", "SEO"], en: ["Static Site", "Cloudflare", "GitHub Pages", "SEO"] },
  "database-selection": { zh: ["PostgreSQL", "数据库", "Neon", "Supabase", "免绑卡"], en: ["PostgreSQL", "Databases", "Neon", "Supabase", "No Card"] },
  "serverless-containers": { zh: ["Serverless", "Docker", "VPS", "Cloudflare"], en: ["Serverless", "Docker", "VPS", "Cloudflare"] },
  "free-image-hosting": { zh: ["图床", "R2", "CDN", "Cloudflare"], en: ["Image Hosting", "R2", "CDN", "Cloudflare"] },
  "auth-and-email": { zh: ["身份认证", "邮件", "Resend", "Clerk"], en: ["Auth", "Email", "Resend", "Clerk"] },
  "messaging-push-rtc": { zh: ["推送通知", "WebSocket", "RTC"], en: ["Push", "WebSocket", "RTC"] },
  "observability-monitoring": { zh: ["可观测性", "日志", "监控", "PostHog"], en: ["Observability", "Logging", "Monitoring", "PostHog"] },
  "automation-cron-workflows": { zh: ["Cron", "工作流", "异步队列"], en: ["Cron", "Workflows", "Queues"] },
  "networking-tunnel-security": { zh: ["内网穿透", "安全", "密钥管理", "CI/CD"], en: ["Tunneling", "Security", "Secrets", "CI/CD"] },
  "free-ai-api-guide": { zh: ["AI", "LLM", "RAG", "GPU"], en: ["AI", "LLM", "RAG", "GPU"] },
  "maps-geo-ip": { zh: ["地图", "LBS", "IP定位"], en: ["Maps", "LBS", "IP Geolocation"] },
};

function buildKeywords(
  locale: Locale,
  kind: DocKind,
  slug: string,
  name: string,
  categoryName: string,
  tags: string[],
  headings: TocHeading[],
): string[] {
  const base =
    locale === "zh"
      ? [name, slug, categoryName, ...tags, kind === "providers" ? "免费额度" : "技术实战"]
      : [name, slug, categoryName, ...tags, kind === "providers" ? "free tier" : "engineering guide"];
  const headingTerms = headings
    .filter((h) => h.depth === 2)
    .slice(0, 4)
    .map((h) => h.text.replace(/^\d+\.\s*/, "").trim());
  return Array.from(new Set([...base, ...headingTerms].filter(Boolean)));
}

function asStringArray(val: unknown): string[] {
  if (Array.isArray(val)) return val.map((v) => String(v).trim()).filter(Boolean);
  if (typeof val === "string" && val.trim()) {
    return val.split(",").map((s) => s.trim()).filter(Boolean);
  }
  return [];
}

export async function getAllDocs(locale: Locale, kind: DocKind): Promise<FullDoc[]> {
  const cacheKey = `${locale}:${kind}`;
  if (USE_MEMORY_CACHE) {
    const cached = docsCache.get(cacheKey);
    if (cached) return cached;
  }

  const promise = (async () => {
    const catalog = getSiteCatalog(locale);
    const dir = path.join(REPO_ROOT, "docs", locale, kind);
    if (!fs.existsSync(dir)) return [];

    interface TopicDirMeta {
      title?: string;
      description?: string;
    }

    const topicDirMetaMap = new Map<string, TopicDirMeta>();
    const diskSlugs: string[] = [];

    if (kind === "topics") {
      const entries = fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
      for (const entry of entries) {
        if (entry.isDirectory()) {
          const topicDir = entry.name;
          const subDirPath = path.join(dir, topicDir);
          const mdFiles = fs
            .readdirSync(subDirPath)
            .filter((f) => f.endsWith(".md"))
            .sort();

          // Optional _index.md or index.md provides series-level title & description
          for (const metaFile of ["_index.md", "index.md"]) {
            if (mdFiles.includes(metaFile)) {
              const rawMeta = fs.readFileSync(path.join(subDirPath, metaFile), "utf-8");
              const { data } = parseFrontmatter(rawMeta);
              topicDirMetaMap.set(topicDir, {
                title:
                  (typeof data.topicTitle === "string" && data.topicTitle.trim()) ||
                  (typeof data.title === "string" && data.title.trim()) ||
                  undefined,
                description:
                  (typeof data.topicDescription === "string" && data.topicDescription.trim()) ||
                  (typeof data.description === "string" && data.description.trim()) ||
                  undefined,
              });
              break;
            }
          }

          for (const f of mdFiles) {
            if (/^_?index\.md$/i.test(f)) continue;
            const chapterSlug = f.replace(/\.md$/, "");
            diskSlugs.push(`${topicDir}/${chapterSlug}`);
          }
        } else if (entry.isFile() && entry.name.endsWith(".md")) {
          // Backwards compatibility for legacy flat topic markdown files
          diskSlugs.push(entry.name.replace(/\.md$/, ""));
        }
      }
    } else {
      for (const f of fs.readdirSync(dir).filter((name) => name.endsWith(".md")).sort()) {
        diskSlugs.push(f.replace(/\.md$/, ""));
      }
    }

    const orderedSlugs: string[] = [];
    if (kind === "dev") {
      for (const g of catalog.devGuides) orderedSlugs.push(g.slug);
    } else if (kind === "providers") {
      for (const cat of catalog.categories) {
        for (const p of cat.providers) orderedSlugs.push(p.slug);
      }
    }
    for (const s of diskSlugs) {
      if (!orderedSlugs.includes(s)) orderedSlugs.push(s);
    }

    const docs: FullDoc[] = [];
    for (const slug of orderedSlugs) {
      const slugParts = slug.split("/");
      const relativeDir = slugParts.length > 1 ? slugParts.slice(0, -1).join("/") : "";
      const baseFileName = slugParts[slugParts.length - 1];
      const filePath = path.join(dir, ...slugParts) + ".md";
      if (!fs.existsSync(filePath)) continue;
      const rawMd = fs.readFileSync(filePath, "utf-8");
      const rendered = await renderDocMarkdown(rawMd, locale, kind, relativeDir);
      const fm = rendered.frontmatter;

      if (fm.draft === true) continue;

      const provMeta = kind === "providers" ? catalog.providersBySlug.get(slug) : undefined;
      const devMeta = kind === "dev" ? catalog.devGuidesBySlug.get(slug) : undefined;

      const displayName =
        (typeof fm.title === "string" && fm.title) ||
        provMeta?.name ||
        devMeta?.name ||
        rendered.title ||
        slug;

      const defaultCatName =
        kind === "posts"
          ? locale === "zh" ? "技术文章" : "Technical Posts"
          : kind === "topics"
            ? locale === "zh" ? "精选专题" : "Topics"
            : kind === "dev"
              ? locale === "zh" ? "方案比对" : "Solution Comparisons"
              : locale === "zh" ? "厂商免费额度" : "Cloud Free Tiers";

      const categoryName =
        (typeof fm.category === "string" && fm.category.trim()) ||
        provMeta?.categoryName ||
        defaultCatName;

      const categoryId = provMeta?.categoryId || slugifyTaxonomy(categoryName);
      const categorySlug = slugifyTaxonomy(categoryName);

      // Build clean tags across all 4 content kinds
      let tags = asStringArray(fm.tags);
      if (tags.length === 0) {
        if (kind === "dev") {
          tags = DEV_GUIDE_TAGS[slug]?.[locale] || [locale === "zh" ? "方案比对" : "Comparison"];
        } else if (kind === "providers") {
          const shortCat = categoryName.replace(/[（(][^）)]*[）)]/g, "").split(/[、,，/]/)[0]?.trim();
          const generated: string[] = [];
          if (shortCat) generated.push(shortCat);
          if (provMeta?.noCardFriendly) {
            generated.push(locale === "zh" ? "免绑卡" : "No Card");
          }
          if (slug === "cloudflare") generated.push("Cloudflare");
          if (slug === "neon" || slug === "supabase" || slug === "aiven") generated.push("PostgreSQL");
          if (slug === "vercel") generated.push("Vercel");
          tags = Array.from(new Set(generated));
        }
      }

      const descRaw =
        (typeof fm.description === "string" && fm.description.trim()) ||
        (provMeta?.highlights
          ? `${displayName}: ${provMeta.highlights}${provMeta.caveats ? ` (${provMeta.caveats})` : ""}`
          : devMeta?.summary || rendered.firstParagraph || stripMarkdownToPlain(rawMd));
      const description = descRaw.replace(/\s+/g, " ").trim().slice(0, 170);

      const pubDate = typeof fm.pubDate === "string" ? fm.pubDate : undefined;
      const updatedDate = typeof fm.updatedDate === "string" ? fm.updatedDate : undefined;
      const featured = fm.featured === true;
      const dirTopicMeta = kind === "topics" && relativeDir ? topicDirMetaMap.get(relativeDir) : undefined;
      const topicSlug =
        (typeof fm.topic === "string" && fm.topic.trim()) ||
        (kind === "topics" && relativeDir ? relativeDir : undefined);
      const topicTitle =
        (typeof fm.topicTitle === "string" && fm.topicTitle.trim()) ||
        dirTopicMeta?.title ||
        topicSlug;
      const topicDescription =
        (typeof fm.topicDescription === "string" && fm.topicDescription.trim()) ||
        dirTopicMeta?.description;
      const inferredOrderMatch = baseFileName.match(/^(\d+)[-_]/);
      const topicOrder =
        typeof fm.topicOrder === "number"
          ? fm.topicOrder
          : inferredOrderMatch
            ? Number(inferredOrderMatch[1])
            : undefined;

      const subPath = `${kind}/${slug}/`;
      const url = localePath(locale, subPath);

      docs.push({
        slug,
        kind,
        locale,
        title: rendered.title || displayName,
        displayName,
        description,
        keywords: buildKeywords(locale, kind, slug, displayName, categoryName, tags, rendered.headings),
        categoryId,
        categoryName,
        categorySlug,
        tags,
        highlights: provMeta?.highlights,
        caveats: provMeta?.caveats,
        noCardFriendly: provMeta?.noCardFriendly,
        pubDate,
        updatedDate,
        readingMinutes: estimateReadingMinutes(rendered.plainText),
        featured,
        topicSlug,
        topicTitle,
        topicDescription,
        topicOrder,
        url,
        subPath,
        sourceRelPath: `docs/${locale}/${kind}/${slug}.md`,
        html: rendered.html,
        headings: rendered.headings,
        hasMermaid: rendered.hasMermaid,
        plainText: rendered.plainText,
      });
    }

    // Sort posts newest-first; sort topics by series + chapter order
    if (kind === "posts") {
      docs.sort((a, b) => (b.pubDate || "").localeCompare(a.pubDate || "") || a.slug.localeCompare(b.slug));
    } else if (kind === "topics") {
      docs.sort(
        (a, b) =>
          (a.topicSlug || "").localeCompare(b.topicSlug || "") ||
          (a.topicOrder ?? 999) - (b.topicOrder ?? 999) ||
          a.slug.localeCompare(b.slug),
      );
    }

    // Wire prev/next links (for topics, stay within same topic series)
    for (let i = 0; i < docs.length; i++) {
      if (i > 0 && (kind !== "topics" || docs[i - 1].topicSlug === docs[i].topicSlug)) {
        docs[i].prev = { title: docs[i - 1].displayName, url: docs[i - 1].url };
      }
      if (i < docs.length - 1 && (kind !== "topics" || docs[i + 1].topicSlug === docs[i].topicSlug)) {
        docs[i].next = { title: docs[i + 1].displayName, url: docs[i + 1].url };
      }
    }

    return docs;
  })();

  if (USE_MEMORY_CACHE) {
    docsCache.set(cacheKey, promise);
  }
  return promise;
}

export async function getAllPublishedDocs(locale: Locale): Promise<FullDoc[]> {
  const [posts, topics, dev, providers] = await Promise.all([
    getAllDocs(locale, "posts"),
    getAllDocs(locale, "topics"),
    getAllDocs(locale, "dev"),
    getAllDocs(locale, "providers"),
  ]);
  return [...posts, ...topics, ...dev, ...providers];
}

export async function getTopics(locale: Locale): Promise<TopicSeries[]> {
  if (USE_MEMORY_CACHE) {
    const cached = topicsCache.get(locale);
    if (cached) return cached;
  }

  const promise = (async () => {
    const topicDocs = await getAllDocs(locale, "topics");
    const map = new Map<string, TopicSeries>();
    for (const doc of topicDocs) {
      const slug = doc.topicSlug || doc.slug;
      let series = map.get(slug);
      if (!series) {
        const subPath = `topics/${slug}/`;
        series = {
          slug,
          title: doc.topicTitle || doc.displayName,
          description: doc.topicDescription || doc.description,
          subPath,
          url: localePath(locale, subPath),
          updatedDate: doc.updatedDate || doc.pubDate,
          chapters: [],
        };
        map.set(slug, series);
      }
      series.chapters.push(doc);
      if (doc.topicTitle && series.title === series.slug) {
        series.title = doc.topicTitle;
      }
      if (doc.topicDescription && !series.description) {
        series.description = doc.topicDescription;
      }
      const docDate = doc.updatedDate || doc.pubDate;
      if (docDate && (!series.updatedDate || docDate > series.updatedDate)) {
        series.updatedDate = docDate;
      }
    }
    return Array.from(map.values()).sort(
      (a, b) => (b.updatedDate || "").localeCompare(a.updatedDate || "") || a.slug.localeCompare(b.slug),
    );
  })();

  if (USE_MEMORY_CACHE) {
    topicsCache.set(locale, promise);
  }
  return promise;
}

export async function getTaxonomy(locale: Locale): Promise<SiteTaxonomy> {
  if (USE_MEMORY_CACHE) {
    const cached = taxonomyCache.get(locale);
    if (cached) return cached;
  }

  const promise = (async () => {
    const allDocs = await getAllPublishedDocs(locale);
    const catMap = new Map<string, TaxonomyGroup>();
    const tagMap = new Map<string, TaxonomyGroup>();

    for (const doc of allDocs) {
      // Category
      const cSlug = doc.categorySlug;
      let cGroup = catMap.get(cSlug);
      if (!cGroup) {
        const subPath = `categories/${cSlug}/`;
        cGroup = {
          slug: cSlug,
          name: doc.categoryName,
          count: 0,
          subPath,
          url: localePath(locale, subPath),
          docs: [],
        };
        catMap.set(cSlug, cGroup);
      }
      cGroup.docs.push(doc);
      cGroup.count = cGroup.docs.length;

      // Tags
      for (const rawTag of doc.tags) {
        const tSlug = slugifyTaxonomy(rawTag);
        let tGroup = tagMap.get(tSlug);
        if (!tGroup) {
          const subPath = `tags/${tSlug}/`;
          tGroup = {
            slug: tSlug,
            name: rawTag,
            count: 0,
            subPath,
            url: localePath(locale, subPath),
            docs: [],
          };
          tagMap.set(tSlug, tGroup);
        }
        tGroup.docs.push(doc);
        tGroup.count = tGroup.docs.length;
      }
    }

    const categories = Array.from(catMap.values()).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
    const tags = Array.from(tagMap.values()).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

    return {
      categories,
      tags,
      categoryBySlug: catMap,
      tagBySlug: tagMap,
    };
  })();

  if (USE_MEMORY_CACHE) {
    taxonomyCache.set(locale, promise);
  }
  return promise;
}

export async function getArchives(locale: Locale): Promise<ArchiveYear[]> {
  const [posts, topics] = await Promise.all([
    getAllDocs(locale, "posts"),
    getAllDocs(locale, "topics"),
  ]);
  const dated = [...posts, ...topics]
    .filter((d) => Boolean(d.pubDate))
    .sort((a, b) => (b.pubDate || "").localeCompare(a.pubDate || ""));

  const byYear = new Map<string, FullDoc[]>();
  for (const doc of dated) {
    const year = (doc.pubDate || "2026").slice(0, 4);
    const list = byYear.get(year) || [];
    list.push(doc);
    byYear.set(year, list);
  }
  return Array.from(byYear.entries())
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([year, docs]) => ({ year, docs }));
}

export async function getRelatedDocs(locale: Locale, current: FullDoc, limit = 4): Promise<FullDoc[]> {
  const allDocs = await getAllPublishedDocs(locale);
  const currentTags = new Set(current.tags.map((t) => slugifyTaxonomy(t)));

  const scored: { doc: FullDoc; score: number }[] = [];
  for (const doc of allDocs) {
    if (doc.kind === current.kind && doc.slug === current.slug) continue;
    let score = 0;
    for (const tg of doc.tags) {
      if (currentTags.has(slugifyTaxonomy(tg))) score += 3;
    }
    if (doc.categorySlug === current.categorySlug) score += 2;
    if (doc.kind === current.kind) score += 0.5;
    if (score >= 2) scored.push({ doc, score });
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.doc);
}
