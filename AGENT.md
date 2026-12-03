# AGENT.md

> Guidelines for AI coding agents working in **awesome-free-dev** (`aibyte.me`).

---

## 1. Repository Overview & Licensing

- **What this repo is**: A bilingual (`zh` default + `en` mirror) developer knowledge base of free-tier cloud/dev services, zero-cost architecture comparisons, and technical blog posts, paired with an Astro 5 static site generator in `app/`.
- **Dual License**:
  - **Code & Deployment Configs** (`app/`, `.github/`, `vercel.json`, `wrangler.jsonc`): [MIT](./LICENSE)
  - **Content & Assets** (`docs/`, `README*.md`, `assets/`): [CC BY-NC-SA 4.0](./LICENSE-CONTENT)
- **Runtime**: Node.js `20+` / `22` (see `app/package.json`).

---

## 2. Directory Layout & Content Architecture

```text
.
├── README.md                  # Authoritative ZH catalog (parsed by app/ at build time)
├── README.en.md               # Authoritative EN catalog (parsed by app/ at build time)
├── CONTRIBUTING.md            # Human contributor & PR rules
├── vercel.json                # Vercel deployment config (root build -> app/dist)
├── wrangler.jsonc             # Cloudflare Workers Static Assets config (./app/dist)
├── .github/workflows/         # GitHub Pages CI/CD (deploy.yml)
├── docs/
│   ├── zh/{posts,topics,dev,providers}/
│   └── en/{posts,topics,dev,providers}/
└── app/                       # Astro 5 + Tailwind CSS v4 + Shiki + Mermaid + BM25 search
    ├── astro.config.mjs       # output: "static", build.format: "file", trailingSlash: "never"
    ├── public/_headers        # Cloudflare security & cache headers (copied to app/dist/_headers)
    └── src/
        ├── lib/content.ts     # Reads ../README*.md and ../docs/** via fs.readFileSync
        ├── lib/markdown.ts    # Custom Remark/Rehype pipeline + relative .md -> .html rewriter
        ├── lib/i18n.ts        # Route helpers (zh at /, en at /en/, all ending in .html)
        ├── components/DocView.astro
        └── styles/global.css  # .doc-prose typography, tables, code blocks, dark/light tokens
```

### Critical Parsing Rules (`app/src/lib/content.ts`)

1. **`REPO_ROOT` Assumption**: `content.ts` resolves `path.resolve(process.cwd(), "..")`. Commands (`dev`, `check`, `build`) **must** run with `app/` as the working directory (`cd app && ...`), and platform deployments **must** keep Root Directory at `/` so `docs/` and `README*.md` remain accessible.
2. **README Parsing**: `getSiteCatalog()` parses `README.md` and `README.en.md`:
   - `## 1.` through `## 10.` define the 10 provider categories (4-column tables).
   - The `dev` comparisons section defines `docs/*/dev/*.md` (3-column tables).
   - **Never** renumber `## 1.`–`## 10.` or add numeric prefixes (`## 11. ...`, `## 1. ...`) to non-category `##` headings—doing so corrupts category parsing.
3. **Posts & Topics**: Files in `docs/{zh,en}/posts/*.md` and `docs/{zh,en}/topics/*.md` are auto-discovered from disk without editing `README*.md`. Include YAML frontmatter:
   - Posts: `title`, `description`, `pubDate`, `category`, `tags`
   - Topics: additionally include `topic`, `topicTitle`, `topicDescription`, `topicOrder`
4. **Dev Mode Cache Behavior**: `content.ts` uses `USE_MEMORY_CACHE = !import.meta.env.DEV` so `astro dev` picks up edits to `../docs/**` on browser refresh while `astro build` retains full in-memory caching.

---

## 3. Documentation Authoring Standards

1. **Bilingual Symmetry**: Always keep `docs/zh/...` and `docs/en/...` in sync with identical slugs (`kebab-case.md`). `BaseLayout.astro` emits `hreflang` alternates between `zh` and `en`; missing mirrors create broken language-switch links.
2. **Verify All Facts & Links**:
   - Never guess quotas, credit card rules, auto-sleep thresholds, open-source licenses, npm package names, or URLs from memory. Verify against official documentation or package registries first.
   - Attach direct Markdown links (`[Project](url)`) to referenced tools, npm packages, and official pricing pages.
   - Use relative links for intra-repo docs (e.g., `../providers/cloudflare.md`, `../dev/observability-monitoring.md`); `markdown.ts` automatically rewrites them to `.html` site URLs.
3. **Language Switcher Header**: Include the GitHub-friendly switcher right below `# H1` (e.g., `> **中文** | [English](../../en/posts/<slug>.md)`). `markdown.ts` strips the top H1 and switcher blockquote automatically when rendering web pages.
4. **URL & Trailing-Slash Alignment**: All generated routes use `.html` (`build.format: "file"`, `trailingSlash: "never"`). Keep `cleanUrls: false` and `trailingSlash: false` in `vercel.json` to avoid 308 redirect loops or mismatches with canonical/sitemap URLs.

---

## 4. UI & Typography Guidelines (`app/`)

- **Prose Styling (`.doc-prose` in `app/src/styles/global.css`)**:
  - Maintain clean link styling: no default underline on `.doc-prose a` (underline on `:hover` only), and keep `.doc-prose a strong { color: inherit; }` so bold links render in `--accent-text` rather than overriding to body text color.
  - Keep compact editorial sizing (`0.875rem` / `0.90625rem` body, `line-height: 1.72`) and clear heading steps (`h1` ~`1.5rem`, `h2` `1.175rem`, `h3` `1.0125rem`).
  - Support both light (default) and dark (`.dark`) themes via CSS custom properties (`--bg`, `--text`, `--accent-text`, `--bg-subtle`, etc.).
- **Header Layout (`app/src/components/DocView.astro`)**:
  - Order: Breadcrumb (truncated) → `h1` title → compact single-row metadata (category badge, dates, reading time) → `#tag` pills.

---

## 5. Development, Verification & Git Workflow

### Local Commands

```bash
cd app
npm install        # First-time setup
npm run dev        # Local server at http://localhost:4321
npm run check      # Astro + TypeScript check (must pass with 0 errors / 0 warnings)
npm run build      # Static build -> app/dist/ (HTML, BM25 indexes, sitemap, RSS, _headers)
```

### Pre-Commit Checklist

1. Confirm both `docs/zh/...` and `docs/en/...` are updated when editing documentation.
2. Run `cd app && npm run check && npm run build` after the final edit and confirm:
   - `astro check`: `0 errors`, `0 warnings`, `0 hints`
   - `astro build`: completes cleanly and emits expected pages + `app/dist/_headers`
3. If modifying `vercel.json` or `wrangler.jsonc`, validate JSON syntax and verify `outputDirectory` / `assets.directory` still points to `app/dist`.
4. Use **Conventional Commits** (`docs(...)`, `feat(...)`, `fix(...)`, `style(...)`, `chore(...)`, `ci(...)`).
5. Never commit build outputs or caches (`app/dist/`, `app/.astro/`, `node_modules/`, `.vercel`, `.wrangler/`), and never push to a remote unless explicitly asked.
