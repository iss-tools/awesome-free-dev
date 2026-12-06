import path from "node:path";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeShiki from "@shikijs/rehype";
import rehypeStringify from "rehype-stringify";
import GithubSlugger from "github-slugger";
import { visit } from "unist-util-visit";
import { localePath, withBase, type Locale } from "./i18n";

export type DocKind = "posts" | "topics" | "dev" | "providers";

export interface TocHeading {
  depth: number;
  slug: string;
  text: string;
}

export interface RenderedMarkdown {
  html: string;
  title: string;
  headings: TocHeading[];
  hasMermaid: boolean;
  firstParagraph: string;
  plainText: string;
  frontmatter: Record<string, unknown>;
}

/** Zero-dependency YAML frontmatter parser (strings, dates, booleans, numbers, arrays) */
export function parseFrontmatter(raw: string): { data: Record<string, unknown>; content: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { data: {}, content: raw };

  const yamlBlock = match[1];
  const content = raw.slice(match[0].length);
  const data: Record<string, unknown> = {};
  const lines = yamlBlock.split(/\r?\n/);

  const unquote = (v: string): string => {
    const s = v.trim();
    if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
      return s.slice(1, -1);
    }
    return s;
  };

  let currentArrayKey: string | null = null;
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    if (currentArrayKey && trimmed.startsWith("- ")) {
      const arr = (data[currentArrayKey] as string[]) || [];
      arr.push(unquote(trimmed.slice(2)));
      data[currentArrayKey] = arr;
      continue;
    }

    currentArrayKey = null;
    const kv = line.match(/^([a-zA-Z0-9_-]+)\s*:\s*(.*)$/);
    if (!kv) continue;
    const key = kv[1];
    const rawVal = kv[2].trim();

    if (!rawVal) {
      currentArrayKey = key;
      data[key] = [];
      continue;
    }

    if (rawVal.startsWith("[") && rawVal.endsWith("]")) {
      const inner = rawVal.slice(1, -1).trim();
      data[key] = inner
        ? inner.split(",").map((item) => unquote(item)).filter(Boolean)
        : [];
    } else if (rawVal === "true") {
      data[key] = true;
    } else if (rawVal === "false") {
      data[key] = false;
    } else if (/^\d+(\.\d+)?$/.test(rawVal)) {
      data[key] = Number(rawVal);
    } else {
      data[key] = unquote(rawVal);
    }
  }

  return { data, content };
}

function extractNodeText(node: any): string {
  if (!node) return "";
  if (typeof node.value === "string") return node.value;
  if (Array.isArray(node.children)) {
    return node.children.map(extractNodeText).join("");
  }
  return "";
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/**
 * Resolve a Markdown relative link (from docs/{locale}/{kind}/{relativeDir?}/{slug}.md)
 * into a site URL (e.g. /providers/neon.html or /topics/zero-cost-saas/01-edge-foundation.html).
 */
function rewriteRelativeUrl(
  url: string,
  currentLocale: Locale,
  currentKind: DocKind,
  relativeDir = "",
): string {
  if (!url || /^(https?:|mailto:|tel:|#)/i.test(url)) return url;

  const [rawPath, hash] = url.split("#");
  const hashSuffix = hash ? `#${hash}` : "";

  // Normalize against virtual path `/docs/{locale}/{kind}/{relativeDir}`
  const virtualDir = relativeDir
    ? path.posix.join(`/docs/${currentLocale}/${currentKind}`, relativeDir)
    : `/docs/${currentLocale}/${currentKind}`;
  const resolved = path.posix.normalize(path.posix.join(virtualDir, rawPath));

  // Match /docs/{zh|en}/{posts|topics|dev|providers}/{slug...}.md
  const fileMatch = resolved.match(/^\/docs\/(zh|en)\/(posts|topics|dev|providers)\/(.+)\.md$/);
  if (fileMatch) {
    const targetLocale = fileMatch[1] as Locale;
    const targetKind = fileMatch[2];
    let targetSlug = fileMatch[3];
    if (targetKind === "topics" && /(^|\/)_?index$/i.test(targetSlug)) {
      targetSlug = targetSlug.replace(/(^|\/)_?index$/i, "");
      return `${localePath(targetLocale, targetSlug ? `${targetKind}/${targetSlug}/` : `${targetKind}/`)}${hashSuffix}`;
    }
    return `${localePath(targetLocale, `${targetKind}/${targetSlug}/`)}${hashSuffix}`;
  }

  // Match directory links like ../providers/, ../dev/, or ../zero-cost-saas/
  const dirMatch = resolved.match(/^\/docs\/(zh|en)\/(posts|topics|dev|providers)(?:\/(.+?))?\/?$/);
  if (dirMatch) {
    const targetLocale = dirMatch[1] as Locale;
    const targetKind = dirMatch[2];
    const targetSub = dirMatch[3];
    return `${localePath(targetLocale, targetSub ? `${targetKind}/${targetSub}/` : `${targetKind}/`)}${hashSuffix}`;
  }

  // Match root README links
  if (resolved === "/README.md") return `${localePath("zh", "")}${hashSuffix}`;
  if (resolved === "/README.en.md") return `${localePath("en", "")}${hashSuffix}`;

  return url;
}

export function stripMarkdownToPlain(md: string): string {
  const { content } = parseFrontmatter(md);
  return content
    .replace(/```mermaid[\s\S]*?```/g, " ")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^>\s*\*\*中文\*\*.*$/gm, " ")
    .replace(/^>\s*\[中文\].*$/gm, " ")
    .replace(/^#{1,6}\s+/gm, " ")
    .replace(/[*_~>|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export async function renderDocMarkdown(
  rawMd: string,
  locale: Locale,
  kind: DocKind,
  relativeDir = "",
): Promise<RenderedMarkdown> {
  const { data: frontmatter, content: bodyMd } = parseFrontmatter(rawMd);
  let title = typeof frontmatter.title === "string" ? frontmatter.title : "";
  let firstParagraph = "";
  let hasMermaid = false;
  const headings: TocHeading[] = [];
  const slugger = new GithubSlugger();

  const remarkCustom = () => (tree: any) => {
    // 1. Strip the first H1 and the GitHub language switcher blockquote at top
    if (Array.isArray(tree.children)) {
      let removedH1 = false;
      tree.children = tree.children.filter((node: any) => {
        if (!removedH1 && node.type === "heading" && node.depth === 1) {
          title = extractNodeText(node).trim();
          removedH1 = true;
          return false;
        }
        if (node.type === "blockquote") {
          const text = extractNodeText(node).trim();
          if (
            (text.includes("中文") && text.includes("English") && text.includes("|"))
          ) {
            return false;
          }
        }
        return true;
      });
    }

    // 2. Capture first narrative paragraph for meta description
    for (const node of tree.children || []) {
      if (node.type === "paragraph") {
        const text = extractNodeText(node).replace(/\s+/g, " ").trim();
        if (text.length > 20) {
          firstParagraph = text;
          break;
        }
      }
    }

    // 3. Process headings, links, and mermaid code fences
    visit(tree, (node: any, index: number | undefined, parent: any) => {
      if (node.type === "heading" && (node.depth === 2 || node.depth === 3)) {
        const text = extractNodeText(node).trim();
        const slug = slugger.slug(text);
        headings.push({ depth: node.depth, slug, text });
        node.data = node.data || {};
        node.data.hProperties = { ...(node.data.hProperties || {}), id: slug };
      } else if (node.type === "link" && typeof node.url === "string") {
        node.url = rewriteRelativeUrl(node.url, locale, kind, relativeDir);
      } else if (node.type === "code" && node.lang === "mermaid" && parent && typeof index === "number") {
        hasMermaid = true;
        const code = String(node.value || "").trim();
        parent.children[index] = {
          type: "html",
          value: `<div class="mermaid-container"><pre class="mermaid">${escapeHtml(code)}</pre></div>`,
        };
      }
    });
  };

  const rehypeEnhancements = () => (tree: any) => {
    visit(tree, "element", (node: any, index: number | undefined, parent: any) => {
      // Prefix root-relative static assets (e.g. /test-assets/...) with Astro BASE_URL
      if (node.tagName === "a" && typeof node.properties?.href === "string") {
        if (/^\/test-assets\//i.test(node.properties.href)) {
          node.properties.href = withBase(node.properties.href);
        } else if (/^https?:\/\//i.test(node.properties.href)) {
          node.properties.target = "_blank";
          node.properties.rel = "noopener noreferrer";
        }
      }
      if (
        (node.tagName === "img" || node.tagName === "audio" || node.tagName === "source") &&
        typeof node.properties?.src === "string" &&
        /^\/test-assets\//i.test(node.properties.src)
      ) {
        node.properties.src = withBase(node.properties.src);
      }
      // Wrap tables in a horizontally scrollable container
      if (node.tagName === "table" && parent && typeof index === "number" && parent.tagName !== "div") {
        parent.children[index] = {
          type: "element",
          tagName: "div",
          properties: { className: ["table-scroll"] },
          children: [node],
        };
      }
    });
  };

  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkCustom)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeShiki, {
      themes: {
        light: "github-light",
        dark: "github-dark-dimmed",
      },
      defaultColor: false,
    })
    .use(rehypeEnhancements)
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(bodyMd);

  return {
    html: String(file),
    title,
    headings,
    hasMermaid,
    firstParagraph,
    plainText: stripMarkdownToPlain(bodyMd),
    frontmatter,
  };
}
