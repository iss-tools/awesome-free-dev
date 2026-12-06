---
title: "Open-Source Interactive Documentation & Playground Guide (Frontend UI, Pure npm Packages, Backend APIs & Multi-Language Libraries)"
description: "A framework- and language-agnostic guide to open-source interactive developer portals and Storybook alternatives: covering Naive UI / Element Plus–style doc sites (VitePress, Rspress, Fumadocs, Astro Starlight, dumi, Docusaurus), browser sandboxes (LiveCodes, Sandpack, @vue/repl), and backend interactive portals (Scalar, Knife4j, tRPC UI, gRPC UI, GraphiQL, AsyncAPI, Gradio, Marimo, Windmill, Piston)—with 7 scenarios, minimal integration configs, CI/CD & llms.txt practices, and engineering checklists."
pubDate: 2026-12-06
category: "Architecture & Engineering"
tags: ["Interactive Docs", "Storybook", "VitePress", "Rspress", "Fumadocs", "Scalar", "OpenAPI", "Playground"]
---

# Open-Source Interactive Documentation & Playground Guide (Frontend UI, Pure npm Packages, Backend APIs & Multi-Language Libraries)

> [中文](../../zh/posts/open-source-interactive-docs-and-playground-guide.md) | **English**

When building a showcase and interactive portal for a **frontend UI library, headless npm package, REST/RPC backend service, or Python/Go/Rust/Java library**, teams often oscillate between **Storybook-style developer workbenches** and **Naive UI / Element Plus / Stripe-style consumer-facing interactive documentation sites**—while frontend and backend interactive runtimes follow fundamentally different execution models.

This guide is framework- and language-agnostic. It surveys active open-source solutions, licensing and maintenance boundaries, separate frontend and backend architectures, **7 real-world application scenarios with applicability, pros/cons, and pitfalls**, and a cross-scenario engineering checklist—with direct links to every project and package.

```mermaid
flowchart TD
    START["Build an interactive developer portal"] --> TARGET{"What are you showcasing?"}

    TARGET -->|"Frontend UI component library"| FE_GOAL{"Primary purpose?"}
    TARGET -->|"Pure npm / multi-language SDK"| PKG["Docs site + browser sandbox engine"]
    TARGET -->|"Backend API / RPC service"| BE_PROTO{"Protocol type?"}
    TARGET -->|"Non-HTTP backend library / algorithm / scripts"| BE_LIB{"Runtime & compute needs?"}

    FE_GOAL -->|"Public portal (Naive UI / Element Plus style)"| FE_DOC["VitePress / Rspress / Fumadocs / Astro Starlight / dumi"]
    FE_GOAL -->|"Internal isolation / QA / visual regression"| FE_WB["Storybook / Histoire / Ladle / React Cosmos"]

    PKG --> PKG_ENG["LiveCodes (90+ langs) / Sandpack (multi-file npm) / @vue/repl"]

    BE_PROTO -->|"REST / OpenAPI"| BE_REST["Scalar / fumadocs-openapi / vitepress-openapi / Knife4j (+ Prism Mock)"]
    BE_PROTO -->|"gRPC / GraphQL / tRPC"| BE_RPC["gRPC UI / GraphiQL / tRPC UI"]
    BE_PROTO -->|"WebSocket / Kafka / Event-Driven"| BE_ASYNC["AsyncAPI Studio / AsyncAPI React"]

    BE_LIB -->|"Zero-backend browser WASM"| BE_WASM["Marimo (HTML-WASM) / Gradio Lite / Go & Rust WASM"]
    BE_LIB -->|"Backend container / compute / multi-lang functions"| BE_SRV["Gradio / Streamlit / Windmill / Piston sandbox"]
```

---

## 1. Architectural Breakdown: The 4 Layers of an Interactive Docs Portal

Whether you are documenting Vue/React components or Go/Java/Python/Node services, modern interactive portals share **4 decoupled layers**:

1. **Documentation Shell (SSG/SSR)**: Sidebar navigation, full-text search, dark mode, i18n, version snapshots, and SEO.
2. **Metadata & Schema Extraction**: The key to preventing documentation drift.
   * **Frontend**: `TypeScript AST`, `vue-component-meta`, `react-docgen`, Web Components [`@custom-elements-manifest/analyzer`](https://github.com/open-wc/custom-elements-manifest) (MIT).
   * **Backend**: `OpenAPI 3.0/3.1`, `AsyncAPI`, `Protobuf`, `GraphQL SDL`, `JSON Schema`, `Zod` / `Pydantic` / Rust `utoipa`.
3. **Code Presentation Layer**: Shiki syntax highlighting, collapsible source panels, copy buttons, inline type hover hints ([Twoslash](https://github.com/twoslashes/twoslash)), and multi-language request tabs (curl / JS / Python / Go).
4. **Interactive Runtime Layer** — **where frontend and backend diverge**:
   * **Frontend UI / pure JS packages**: Compiled and executed directly **in the browser** (Vite, `@vue/repl`, Sandpack, LiveCodes).
   * **Backend APIs / RPC**: Schema-driven forms in the browser send live requests to a **Mock Server (e.g., Prism) or sandbox backend** and render responses.
   * **Pure backend libraries (Python / Go / Rust / Java)**: Either compiled to **WASM to run client-side**, or sent to an **isolated remote sandbox container**.

---

## 2. Open-Source Licenses & Maintenance Status (First Red Line)

### 1. License & Distribution Tiers

| Tier / License | Representative Projects | Commercial & Self-Hosting Notes |
| :--- | :--- | :--- |
| **Permissive Open Source**<br>(MIT / Apache-2.0) | [Storybook](https://github.com/storybookjs/storybook), [Ladle](https://github.com/tajo/ladle), [Histoire](https://github.com/histoire-dev/histoire), [React Cosmos](https://github.com/react-cosmos/react-cosmos), [dumi](https://github.com/umijs/dumi), [VitePress](https://github.com/vuejs/vitepress), [Rspress](https://github.com/web-infra-dev/rspress), [Fumadocs](https://github.com/fuma-nama/fumadocs), [Astro Starlight](https://github.com/withastro/starlight), [Docusaurus](https://github.com/facebook/docusaurus), [LiveCodes](https://github.com/live-codes/livecodes), [Sandpack](https://github.com/codesandbox/sandpack), [Scalar](https://github.com/scalar/scalar), [Knife4j](https://github.com/xiaoymin/knife4j), [Stoplight Elements](https://github.com/stoplightio/elements), [Prism](https://github.com/stoplightio/prism), [tRPC UI](https://github.com/Aeolun/trpc-ui), [gRPC UI](https://github.com/fullstorydev/grpcui), [GraphiQL](https://github.com/graphql/graphiql), [Gradio](https://github.com/gradio-app/gradio), [Marimo](https://github.com/marimo-team/marimo), [Piston](https://github.com/engineer-man/piston) | Freely usable for commercial, modified, and air-gapped self-hosted deployments |
| **Weak / Strong Copyleft**<br>(MPL-2.0 / GPL-3.0 / AGPL-3.0) | [Encore](https://github.com/encoredev/encore) *(MPL-2.0)*, [Judge0](https://github.com/judge0/judge0) *(GPL-3.0)*, [Windmill](https://github.com/windmill-labs/windmill) *(AGPL-3.0 core + commercial image terms)* | Generally fine for internal use; modifying AGPL code and exposing it as a network service triggers copyleft disclosure obligations |
| **Open-Core (OSS Local + Commercial Cloud)** | [Storybook](https://github.com/storybookjs/storybook) + Chromatic, [Widgetbook](https://github.com/widgetbook/widgetbook) *(MIT core)*, [Bit](https://github.com/teambit/bit) *(Apache-2.0 CLI)* | Local toolchain and static exports are free; hosted visual review or team cloud platforms are paid |
| **Proprietary SaaS / Closed Engine (Excluded)** | Zeroheight, Supernova, Backlight.dev, Mintlify, Redocly Commercial, StackBlitz WebContainers engine | Exclude if you require full open-source autonomy or offline intranet hosting |

### 2. Archived, Unmaintained, or Gated Pitfalls
* [**Preview.js**](https://github.com/fwouts/previewjs): Marked unmaintained by its author; avoid adopting for new projects.
* [**Pattern Lab**](https://github.com/pattern-lab/patternlab-node) / [**Fractal**](https://github.com/frctl/fractal) / **Docz** / [**`trpc-panel`**](https://github.com/iway1/trpc-panel): Core repos are archived or stagnant (for tRPC, use the maintained [**`trpc-ui`**](https://github.com/Aeolun/trpc-ui) instead).
* **Redoc Open Source**: Clean visual layout, but **the open-source edition is read-only and does not include interactive "Try it out" execution** (gated to commercial Redocly). If you want open-source + modern aesthetics + live testing, choose [**Scalar**](https://github.com/scalar/scalar).

---

## 3. Frontend Open-Source Interactive Ecosystem (Framework-Agnostic)

### 1. Docs-First Portals (Naive UI / Element Plus / Ant Design Style)

* [**Astro Starlight**](https://github.com/withastro/starlight) (**MIT**): **Best cross-framework choice**. Powered by Astro Islands, it lets you render interactive React, Vue, Svelte, Solid, and Web Components side-by-side on the same page with zero unnecessary client JS.
* [**VitePress**](https://github.com/vuejs/vitepress) (**MIT**): **The exact foundation behind Element Plus**. Pair it with [`@vitepress-demo-preview/plugin`](https://www.npmjs.com/package/@vitepress-demo-preview/plugin) (or [`vitepress-demo-plugin`](https://www.npmjs.com/package/vitepress-demo-plugin)) for collapsible demo cards and Vue's official [**`@vue/repl`**](https://github.com/vuejs/repl) (MIT) for one-click "Open in Playground."
* [**Rspress**](https://github.com/web-infra-dev/rspress) (**MIT**): Built on Rust/Rsbuild by ByteDance's Web Infra team with blazing-fast builds. Ships official **`@rspress/plugin-preview`** (inline/iframe interactive cards) and **`@rspress/plugin-playground`** (live split-pane editor) out of the box.
* [**Fumadocs**](https://github.com/fuma-nama/fumadocs) (**MIT**): Currently the **visual benchmark** among open-source docs frameworks (shadcn/ui and Stripe aesthetics), built on React/MDX (Next.js / Vite / TanStack Start) with first-class `fumadocs-openapi` integration.
* [**dumi**](https://github.com/umijs/dumi) (**MIT**): **Powers Ant Design**. Purpose-built for React component libraries with built-in demo cards, collapsible source, automatic TypeScript Props tables, and mobile preview frames.
* [**Docusaurus**](https://github.com/facebook/docusaurus) (**MIT**): Meta's battle-tested portal generator with the **most mature multi-version snapshot (`v1`/`v2`/`v3`) and i18n workflow**, plus `@docusaurus/theme-live-codeblock`.

### 2. Isolated Component Workbenches (Development, Edge States & QA)

* [**Storybook**](https://github.com/storybookjs/storybook) (**MIT**): Cross-framework industry standard (React, Vue, Angular, Svelte, Web Components, React Native) with the deepest addon ecosystem (interaction testing, a11y, mocking, design tokens).
* [**Ladle**](https://github.com/tajo/ladle) (**MIT**): Uber's Vite-based lightweight React alternative; compatible with Storybook's CSF format with dramatically faster startup and builds.
* [**Histoire**](https://github.com/histoire-dev/histoire) (**MIT**): Created by a Vue core team member on top of Vite; native Vue SFC ergonomics (and Svelte support) without Storybook's weight.
* [**React Cosmos**](https://github.com/react-cosmos/react-cosmos) (**MIT**): Focused on fixture-driven component isolation and state debugging for React and React Native.
* [**Playroom**](https://github.com/seek-oss/playroom) (**MIT**): Seek's open-source multi-viewport live JSX composition playground—preview component layouts simultaneously across mobile, tablet, desktop widths, and themes, ideal for design-system reviews.
* **Cross-platform & server-template equivalents**: [**Widgetbook**](https://github.com/widgetbook/widgetbook) (MIT) for Flutter; [**Lookbook**](https://github.com/lookbook-hq/lookbook) (MIT) for Ruby on Rails ViewComponent.

### 3. Embeddable Browser Code Sandboxes (Headless npm Packages & Multi-Language SDKs)

* [**LiveCodes**](https://github.com/live-codes/livecodes) (**MIT**): **Best multi-language client-side playground**. Zero backend required, supports 90+ languages (JS/TS, React/Vue/Svelte, Python via Pyodide, Go/Rust/WASM, SQL, etc.) and direct npm imports via iframe or SDK embed.
* [**Sandpack**](https://github.com/codesandbox/sandpack) (**Apache-2.0**): CodeSandbox's open-source virtual filesystem runtime in the browser, supporting multi-file editing, real npm dependencies, and an integrated console panel.
* [**Vitest UI**](https://github.com/vitest-dev/vitest) (**MIT**): For **local dev-time debugging** of headless npm packages—gives you an interactive test tree, module graph, and hot-reloading output view.

---

## 4. Backend Open-Source Interactive Ecosystem (Language-Agnostic)

### 1. HTTP / REST APIs (Contract Standard: OpenAPI 3.0 / 3.1)

| Tool | License | Highlights & Multi-Language Integration |
| :--- | :--- | :--- |
| [**Scalar**](https://github.com/scalar/scalar) | MIT | **Best overall aesthetics and interactive UX today**. Grouped navigation, schema explorer, multi-language SDK snippets (curl/JS/Python/Go/Java/Rust), and one-click **Test Request**. Works across every backend stack:<br>• **Python**: FastAPI OpenAPI + Scalar<br>• **Go**: [**Huma**](https://github.com/danielgtaylor/huma) (MIT, built-in Scalar/Stoplight) or Swaggo + Scalar<br>• **Rust**: [**`utoipa`**](https://github.com/juhaku/utoipa) (MIT/Apache-2.0) + `utoipa-scalar`<br>• **Node/TS**: Hono (`@hono/zod-openapi`), Elysia, NestJS + Scalar middleware<br>• **Java**: SpringDoc + Scalar |
| [**`fumadocs-openapi`**](https://github.com/fuma-nama/fumadocs) / [**`vitepress-openapi`**](https://github.com/enzonotario/vitepress-openapi) / [**`docusaurus-openapi-docs`**](https://github.com/PaloAltoNetworks/docusaurus-openapi-docs) | MIT | **Native docs-site integration**. Renders OpenAPI specs directly inside your documentation shell so guides, UI demos, and API testing share one sidebar, theme, and search index. |
| [**Stoplight Elements**](https://github.com/stoplightio/elements) | Apache-2.0 | Embeddable Web Component / React interactive API docs for existing sites. |
| [**Knife4j**](https://github.com/xiaoymin/knife4j) | Apache-2.0 | **Popular Java / Spring Boot intranet UI**. Enhances Swagger/OpenAPI with offline export, dynamic parameters, and developer-friendly request tooling. |
| [**Swagger UI**](https://github.com/swagger-api/swagger-ui) | Apache-2.0 | Universal baseline with broadest compatibility, though visually dated for external portals. |
| [**Prism**](https://github.com/stoplightio/prism) *(Companion Mock)* | Apache-2.0 | **Zero-backend interactivity**: feeds on an OpenAPI file to spin up a dynamic mock server so users can execute real HTTP requests without a live database. |

### 2. RPC, GraphQL & Event-Driven APIs (gRPC / GraphQL / tRPC / AsyncAPI)

* **gRPC (Go / Java / Rust / C++)**: [**gRPC UI**](https://github.com/fullstorydev/grpcui) (MIT) generates an interactive web form from Server Reflection or `.proto` files. For greenfield architectures, consider [ConnectRPC](https://connectrpc.com/) (Apache-2.0), which speaks both gRPC and standard HTTP/JSON from the same Protobuf schema.
* **GraphQL**: [**GraphiQL**](https://github.com/graphql/graphiql) (MIT) or [**GraphQL Yoga**](https://github.com/graphql-hive/graphql-yoga) (MIT, includes a polished built-in explorer) with schema browsing and autocomplete.
* **Node / TS Full-Stack RPC**: [**tRPC UI**](https://github.com/Aeolun/trpc-ui) (MIT) reads tRPC Routers + Zod schemas to render a sidebar of procedures and validated input forms—the closest thing to "Storybook for TypeScript backend functions."
* **Event-Driven / Async Messaging (WebSocket / Kafka / MQTT / Webhooks)**: [**AsyncAPI Studio**](https://github.com/asyncapi/studio) (Apache-2.0) and the AsyncAPI React component visually document channels, message payloads, and bidirectional event contracts where OpenAPI falls short.
* **Backend Dev Dashboard**: [**Encore**](https://github.com/encoredev/encore) (MPL-2.0) ships a local Dev Dashboard (API Explorer + live distributed traces + architecture diagram) for Go and TypeScript backends.

### 3. Non-HTTP Backend Packages, Algorithms & Internal Scripts

When your deliverable is a **PyPI package, Go module, Rust crate, Maven library, or CLI tool**, there are 3 open-source interactive approaches:

1. **Client-Side WASM (Zero Server Cost, Zero Security Risk)**
   * Python libraries: [**Marimo**](https://github.com/marimo-team/marimo) (Apache-2.0) exports pure static HTML-WASM apps (`marimo export html-wasm`) running Python in-browser via Pyodide; Gradio Lite offers a similar browser-only path.
   * Rust / Go / C++ libraries: Compile demo entrypoints to WebAssembly and invoke them from frontend interactive cards or [**LiveCodes**](https://github.com/live-codes/livecodes).
2. **Function-to-UI Frameworks (Container-Backed, Heavy Compute / DB / ML)**
   * Python: [**Gradio**](https://github.com/gradio-app/gradio) (Apache-2.0—wraps any Python function into an embeddable interactive web card in a few lines), [**Streamlit**](https://github.com/streamlit/streamlit) (Apache-2.0), [**NiceGUI**](https://github.com/zauberzeug/nicegui) (MIT).
   * Multi-language (TS / Python / Go / Rust / Bash): [**Windmill**](https://github.com/windmill-labs/windmill) (AGPL-3.0 core)—self-hosted workbench that parses function signatures to auto-generate validated web forms and execution logs.
3. **Multi-Language Remote Code Sandboxes (Go / Rust Playground Style)**
   * [**Piston**](https://github.com/engineer-man/piston) (MIT) or [**Judge0**](https://github.com/judge0/judge0) (GPL-3.0): Open-source isolated code execution engines supporting dozens of backend languages. Pair with a browser editor (Monaco/CodeMirror) to run arbitrary backend snippets safely.

---

## 5. Deep Dive into 7 Real-World Scenarios (Applicability, Pros/Cons & Pitfalls)

### Scenario 1: Public Open-Source UI Library Portal (Naive UI / Element Plus / Ant Design Style)
* **Recommended Stack**: Vue → **VitePress + demo preview plugin + `@vue/repl`**; React → **Rspress / dumi / Fumadocs**; Multi-framework → **Astro Starlight**.
* **Applicability**: External developer adoption, guides, SEO, and zero-cost static hosting (Cloudflare Pages / Vercel / GitHub Pages).
* **Pros**: Natural reading flow, strong SEO, static deployment with zero server ops, Markdown and live demos maintained together.
* **Cons**: Weak at exhaustive edge-case state matrices and automated visual regression diffing.
* **Pitfalls to Watch**:
  1. **CSS Leakage**: Global typography resets (like Tailwind Preflight) can break component demo styles—isolate demos with scoped CSS or iframe preview mode.
  2. **SSG/SSR Crashes**: Components accessing `window`/`document`/`ResizeObserver` at import/render time fail static builds unless wrapped in client-only boundaries (`<ClientOnly>`).
  3. **Playground Package Sync**: `@vue/repl` defaults to fetching published versions from public CDNs; map local build artifacts when previewing unreleased branches.

### Scenario 2: Public Headless npm Package / Multi-Language SDK Portal
* **Recommended Stack**: Any docs framework + [**LiveCodes**](https://github.com/live-codes/livecodes) (multi-language / single-file) or [**Sandpack**](https://github.com/codesandbox/sandpack) (multi-file npm projects); add [**Twoslash**](https://github.com/twoslashes/twoslash) for hoverable TypeScript types.
* **Applicability**: Validators, formatters, crypto/parsers, state machines, and headless SDKs.
* **Pros**: Zero-install tryout boosts adoption and lets users share minimal bug reproductions as links.
* **Cons**: Browser sandboxes have cold-start overhead and cannot execute native C++ addons or real local filesystem calls.
* **Pitfalls to Watch**:
  1. **Lazy-Load Sandboxes**: Never mount 5+ Sandpack/LiveCodes instances eagerly on one page—initialize them only on viewport intersection or explicit "Try it" click.
  2. **Infinite Loop Protection**: Avoid auto-executing on every keystroke; debounce or require an explicit Run button.

### Scenario 3: Enterprise Internal Design System & Dev/Design QA Platform
* **Recommended Stack**: Cross-framework → [**Storybook**](https://github.com/storybookjs/storybook); Lightweight → [**Histoire**](https://github.com/histoire-dev/histoire) (Vue) or [**Ladle**](https://github.com/tajo/ladle) / [**React Cosmos**](https://github.com/react-cosmos/react-cosmos) (React); Open-source visual regression → Playwright snapshot diffs or [**Lost Pixel**](https://github.com/lost-pixel/lost-pixel) (MIT).
* **Applicability**: Mid-to-large teams with 30+ components, design token reviews, a11y checks, and CI visual gates.
* **Pros**: Complete isolation from app routing and backend APIs; Controls panels let designers and QA verify edge cases without touching code.
* **Cons**: Looks like an engineering workbench rather than a polished public portal; Storybook upgrades and addon conflicts carry maintenance overhead.
* **Pitfalls to Watch**:
  1. **Shared Context Decorators**: Business components depend on routers, stores, auth, and i18n providers—centralize them in shared decorators so stories stay concise.
  2. **Single Demo Source**: If running both a workbench and a public docs site, import shared demo files from one folder instead of duplicating them.

### Scenario 4: Public Open Platform / SaaS OpenAPI Developer Portal (Stripe Docs Style)
* **Recommended Stack**: Standalone API reference → [**Scalar**](https://github.com/scalar/scalar); Unified guides + API → **Fumadocs + `fumadocs-openapi`** or **Docusaurus + `docusaurus-openapi-docs`**; Zero-backend tryout → [**Prism**](https://github.com/stoplightio/prism).
* **Applicability**: SaaS APIs, payment/cloud platforms, and open-source backend services.
* **Pros**: Single OpenAPI contract drives interactive testing and multi-language code samples, slashing integration friction.
* **Cons**: UX quality is strictly capped by OpenAPI completeness—missing descriptions, realistic `example` payloads, and error schemas lead to poor generated portals.
* **Pitfalls to Watch**:
  1. **CORS & Credential Safety**: Handle CORS via allowlists or a trusted same-origin proxy; keep user-entered API keys strictly in memory/`sessionStorage` and never route them through untrusted third-party proxies.
  2. **Protect Production Data**: Point "Try it out" to **Prism Mock** or a dedicated **Sandbox environment** by default, with an explicit environment switcher.

### Scenario 5: Internal Microservice API / RPC Hub & Integration Center
* **Recommended Stack**: REST → [**Scalar**](https://github.com/scalar/scalar) or [**Knife4j**](https://github.com/xiaoymin/knife4j) (Java/Spring); gRPC → [**gRPC UI**](https://github.com/fullstorydev/grpcui); GraphQL → [**GraphiQL**](https://github.com/graphql/graphiql); TS RPC → [**tRPC UI**](https://github.com/Aeolun/trpc-ui).
* **Applicability**: Internal microservices, polyglot protocols, high-frequency frontend/backend integration.
* **Pros**: Co-located with service code so documentation updates automatically on every build, eliminating stale wiki pages.
* **Cons**: Fragmented per service by default—cross-service search, unified navigation, and shared SSO/cookie forwarding require an aggregation layer or gateway.
* **Pitfalls to Watch**:
  1. **Disable in Production**: Always gate `/openapi.json`, Scalar/Swagger UI, gRPC Reflection, and GraphQL Introspection behind environment flags or internal auth in production.
  2. **Air-Gapped Intranet Support**: Test offline! Many UI bundles load JS/CSS/fonts from unpkg, jsDelivr, or Google Fonts by default—use self-contained bundled assets.

### Scenario 6: AI / Data Science / Algorithm / Non-HTTP Backend Toolkits
* **Recommended Stack**: Static lightweight compute → [**Marimo (HTML-WASM)**](https://github.com/marimo-team/marimo) or **Rust/Go WASM**; Heavy Python compute → [**Gradio**](https://github.com/gradio-app/gradio) / [**Streamlit**](https://github.com/streamlit/streamlit); Multi-language internal function hub → [**Windmill**](https://github.com/windmill-labs/windmill); Arbitrary backend code execution → [**Piston**](https://github.com/engineer-man/piston).
* **Applicability**: ML/algorithm demos, reproducible research, and exposing internal backend scripts safely to ops/product teams.
* **Pros**: Backend and ML engineers deliver file uploads, sliders, charts, and log viewers without writing frontend code.
* **Cons**: WASM hits browser memory/threading ceilings; container-hosted demos require compute capacity, queues, and rate limits.
* **Pitfalls to Watch**:
  1. **RCE Isolation Baseline**: Prefer client-side WASM whenever possible. If executing user code server-side, enforce container isolation, no outbound network, read-only filesystems, and strict CPU/RAM/timeout caps via Piston/Judge0—never roll raw `eval`/`subprocess`.
  2. **Abuse & Cost Caps**: Gate expensive GPU or LLM-backed demos with rate limits, queues, or Bring-Your-Own-Key (BYOK).

### Scenario 7: Full-Stack / Monorepo Unified Developer Portal
* **Recommended Stack**:
  * Modern high-polish: **Fumadocs** (guides + React MDX demos) + **LiveCodes/Sandpack** (SDK playgrounds) + **`fumadocs-openapi` / Scalar** (backend API)
  * Vue / multi-framework: **VitePress** or **Astro Starlight** + **demo preview plugin** + **LiveCodes** + **`vitepress-openapi` / Scalar**
* **Applicability**: Large full-stack OSS ecosystems and internal platform-engineering Developer Hubs.
* **Pros**: Single domain, unified navigation, consistent design language, and unified local search (Pagefind / Orama / built-in BM25).
* **Cons**: Higher build coupling—one broken dependency in a sub-package can block the whole portal build without clean monorepo orchestration.
* **Pitfalls to Watch**:
  1. **Decouple Heavy Builds**: Deploy heavy standalone playgrounds as separate sub-apps or subdomains so text-only doc edits stay fast.
  2. **Search Ranking**: Auto-generated OpenAPI pages can drown out hand-written guides in search results; boost guides and component pages over raw endpoint schemas.

---

## 6. Minimal Drop-In Integration Examples (Frontend, Backend, Mock & WASM)

Below are 4 copy-pasteable starting snippets to validate these stacks in minutes:

### 1. Frontend (React): Rspress Interactive Preview & Split-Pane Playground
```ts
// rspress.config.ts
import { defineConfig } from 'rspress/config';
import { pluginPreview } from '@rspress/plugin-preview';
import { pluginPlayground } from '@rspress/plugin-playground';

export default defineConfig({
  root: 'docs',
  title: 'My UI & SDK Docs',
  plugins: [
    // Supports inline or iframe isolation to prevent docs CSS from leaking into components
    pluginPreview({ iframeOptions: { position: 'follow' } }),
    pluginPlayground(),
  ],
});
```

### 2. Backend REST (Node / TypeScript): Mount Scalar on Hono
```ts
// server.ts — install hono and @scalar/hono-api-reference
import { Hono } from 'hono';
import { Scalar } from '@scalar/hono-api-reference';

const app = new Hono();

// 1. Serve your schema-generated OpenAPI 3.1 JSON
app.get('/openapi.json', (c) => c.json(openApiSpec));

// 2. Expose Scalar interactive reference outside production (or behind intranet auth)
if (process.env.NODE_ENV !== 'production') {
  app.get('/docs', Scalar({ url: '/openapi.json', theme: 'kepler' }));
}
```

### 3. Backend REST (Python): Replace FastAPI Default Swagger with Scalar
```python
# main.py — install fastapi and scalar-fastapi
import os
from fastapi import FastAPI
from scalar_fastapi import get_scalar_api_reference

is_prod = os.getenv("ENV") == "production"
app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None if is_prod else "/openapi.json")

if not is_prod:
    @app.get("/docs", include_in_schema=False)
    async def scalar_docs():
        return get_scalar_api_reference(openapi_url=app.openapi_url, title=app.title)
```

### 4. Zero-Backend API Mock & Static Python WASM Playground
```bash
# Launch a dynamic OpenAPI mock server so Scalar / Fumadocs work interactively with no DB
npx -y @stoplight/prism-cli mock ./openapi.yaml --port 4010

# Export an interactive Python algorithm/demo as a pure static WASM web app (zero backend)
marimo export html-wasm ./demo.py -o ./dist/playground --mode run
```

---

## 7. CI/CD Automation Topology & AI / Agent-Ready Portals

### 1. Single-Source-of-Truth Deployment Pipeline

To prevent documentation and demos from drifting out of sync with source code, production teams wire frontend and backend artifacts into a unified CI pipeline:

```mermaid
flowchart LR
    FE_SRC["Frontend Components / npm Source"] -->|"Direct Demo import + AST Props"| CI["CI Build Pipeline"]
    BE_SRC["Backend Code (Zod / Pydantic / Go / Rust)"] -->|"Auto-export OpenAPI / Proto / AsyncAPI"| CI

    CI -->|"SSG + Pagefind / BM25 Index"| CDN["Static Docs Portal (Cloudflare Pages / Vercel / Intranet Nginx)"]
    CI -->|"Emit llms.txt & llms-full.txt"| AI["AI Coding Agents / IDE MCP"]
    CI -->|"Sync OpenAPI Spec"| MOCK["Prism Mock / Isolated Sandbox Backend"]

    CDN -.->|"Browser Try-it-out Requests"| MOCK
```

> For zero-cost static portal hosting and offline full-text search internals, see our companion guides: [Static Site & Free Hosting Guide](../dev/static-site-blog.md) and [Astro + BM25 Static Blog Architecture](./astro-bm25-static-blog.md); for running backend sandboxes or containers on free tiers, see [Serverless & Container Hosting](../dev/serverless-containers.md).

### 2. Dual-Audience Portals for Humans & AI Coding Agents (`llms.txt` + MCP)

Modern developer portals serve both **human developers clicking interactive demos** and **AI coding agents fetching accurate versioned context**. Consider enabling two low-effort additions from day one:

* **Auto-generate `llms.txt` / `llms-full.txt`**:
  * Rspress ships the official `@rspress/plugin-llms`;
  * VitePress offers [`vitepress-plugin-llms`](https://www.npmjs.com/package/vitepress-plugin-llms);
  * Fumadocs natively exposes clean Markdown / LLM-ready routes per MDX page;
  * Scalar and OpenAPI specs already provide structured, token-efficient API contracts.
* **Expose Docs & OpenAPI as a Read-Only MCP Server**: For public platforms or large component libraries, wrapping the same OpenAPI JSON and Markdown index into a read-only Docs MCP server lets IDE agents query exact component Props and generate up-to-date integration code directly.

---

## 8. Cross-Tool Pros & Cons Comparison Table

| Category | Tool | License | Best Fit | Key Strengths | Key Limitations |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Frontend Docs** | [**VitePress**](https://github.com/vuejs/vitepress) | MIT | Vue libraries / general docs | Element Plus foundation, ultra-fast, mature demo plugins | Non-Vue interactive demos require extra glue |
| **Frontend Docs** | [**Rspress**](https://github.com/web-infra-dev/rspress) | MIT | React libraries / modern docs | Rust/Rsbuild speed, official preview & playground plugins | Smaller third-party ecosystem than VitePress / Docusaurus |
| **Frontend Docs** | [**Fumadocs**](https://github.com/fuma-nama/fumadocs) | MIT | High-polish full-stack portals | Top-tier UI polish, unified MDX + OpenAPI support | Opinionated modern React/Tailwind stack |
| **Frontend Docs** | [**Astro Starlight**](https://github.com/withastro/starlight) | MIT | Multi-framework libraries | Mix React/Vue/Svelte on one page with zero JS bloat | Needs minor custom wrapper or plugin for collapsible demo cards |
| **Frontend Docs** | [**dumi**](https://github.com/umijs/dumi) | MIT | React component libraries | Ant Design foundation, strongest auto TS API tables | Tightly coupled to React/Umi, heavier footprint |
| **Frontend Docs** | [**Docusaurus**](https://github.com/facebook/docusaurus) | MIT | Enterprise versioned portals | Best-in-class version snapshots & i18n | Older default aesthetics, slower builds than Vite/Rust |
| **Workbench** | [**Storybook**](https://github.com/storybookjs/storybook) | MIT | Cross-framework dev & QA | Unmatched addon, testing, a11y & design ecosystem | Heavy dependencies, upgrade friction, non-marketing look |
| **Workbench** | [**Histoire**](https://github.com/histoire-dev/histoire) / [**Ladle**](https://github.com/tajo/ladle) | MIT | Fast Vue / React workbenches | Instant Vite startup, minimal mental overhead | Much smaller addon ecosystem than Storybook |
| **Sandbox** | [**LiveCodes**](https://github.com/live-codes/livecodes) | MIT | Multi-language playgrounds | 90+ languages fully client-side, zero backend, MIT | Less suited for complex multi-file projects than Sandpack |
| **Sandbox** | [**Sandpack**](https://github.com/codesandbox/sandpack) | Apache-2.0 | Complex JS/TS npm demos | Full virtual FS with real npm package installation | Frontend-only, heavier initial bundle |
| **Backend API** | [**Scalar**](https://github.com/scalar/scalar) | MIT | Modern REST OpenAPI portals | Best UX/design today, language-agnostic, built-in proxy | OpenAPI only (no gRPC/GraphQL) |
| **Backend API** | [**Knife4j**](https://github.com/xiaoymin/knife4j) | Apache-2.0 | Java / Spring Boot intranets | Rich offline export and Spring developer ergonomics | Java-specific, traditional admin visual style |
| **Backend API** | [**Stoplight Elements**](https://github.com/stoplightio/elements) | Apache-2.0 | Embedding into existing portals | Easy Web Component / React drop-in | Less flexible theming than Scalar / Fumadocs |
| **Backend RPC / Async** | [**tRPC UI**](https://github.com/Aeolun/trpc-ui) / [**gRPC UI**](https://github.com/fullstorydev/grpcui) / [**GraphiQL**](https://github.com/graphql/graphiql) / [**AsyncAPI Studio**](https://github.com/asyncapi/studio) | MIT / Apache-2.0 | Non-REST & event-driven APIs | Native type-driven forms & async channel contracts, zero boilerplate | Single-protocol each; polyglot teams run them side by side |
| **Backend Libs** | [**Gradio**](https://github.com/gradio-app/gradio) / [**Marimo**](https://github.com/marimo-team/marimo) | Apache-2.0 | Python ML / data / algorithms | Minimal code to UI; Marimo exports static WASM | Python ecosystem only |
| **Backend Libs** | [**Windmill**](https://github.com/windmill-labs/windmill) | AGPL-3.0 | Internal multi-lang tool hubs | Auto-generates forms from TS/Python/Go/Rust/Bash signatures | Requires DB + containers; mind AGPL terms for SaaS resale |
| **Code Sandbox** | [**Piston**](https://github.com/engineer-man/piston) | MIT | Multi-language remote runner | MIT license, dozens of backend languages, strong isolation | Requires self-hosted compute and a separate frontend editor |

---

## 9. Cross-Scenario Engineering Checklist

Before launching your portal, verify these 6 engineering fundamentals:

1. **Single Source of Truth**: Import live frontend demo source directly and extract Props via AST; generate OpenAPI/Proto/AsyncAPI schemas from code or schema definitions in CI so docs never drift.
2. **License Compliance**: Prefer **MIT / Apache-2.0**; if adopting **AGPL-3.0** (e.g., Windmill) or **GPL-3.0** (e.g., Judge0), review disclosure obligations before modifying source for external hosted services.
3. **Offline / Intranet Readiness**: Disconnect external internet access and verify zero broken calls to Google Fonts, unpkg, jsDelivr, or external search SaaS; prefer local static indexes ([**Pagefind**](https://github.com/CloudCannon/pagefind) *(MIT)*, [**Orama**](https://github.com/oramasearch/orama) *(Apache-2.0)*, VitePress built-in search; or self-hosted [**Meilisearch**](https://github.com/meilisearch/meilisearch) *(MIT)* when server-side search is needed).
4. **Security Boundaries**:
   * Isolate interactive backend testing from production write databases (default to **Prism Mock** or dedicated sandbox environments).
   * Disable or SSO-gate internal API/RPC explorers and metadata reflection in production.
   * For arbitrary code execution, prefer **client-side WASM**; when server-side execution is unavoidable, enforce container isolation, disabled egress, and strict timeouts/quotas.
5. **Performance & Mobile Ergonomics**: Lazy-load interactive demos on long pages and verify narrow-screen stacking so code panes and preview panels never overflow horizontally.
6. **Multi-Version Lifecycle**: If maintaining parallel major versions (`v1` / `v2`), plan early for native version snapshots (Docusaurus) or CI-deployed tag subpaths (`/v1/`, `/v2/`).

---

## 10. Decoupled Frontend + Backend Pairing Matrix

| Goal | Frontend Choice | Backend Choice |
| :--- | :--- | :--- |
| **Top-tier modern developer portal** | [**Fumadocs**](https://github.com/fuma-nama/fumadocs) (or [**Astro Starlight**](https://github.com/withastro/starlight)) | [**Scalar**](https://github.com/scalar/scalar) (or unified **`fumadocs-openapi`**) |
| **Element Plus / Naive UI feel (Vue)** | [**VitePress**](https://github.com/vuejs/vitepress) + demo plugin + [**`@vue/repl`**](https://github.com/vuejs/repl) | [**Scalar**](https://github.com/scalar/scalar) or [**`vitepress-openapi`**](https://github.com/enzonotario/vitepress-openapi) |
| **Fastest batteries-included React setup** | [**Rspress**](https://github.com/web-infra-dev/rspress) (or [**dumi**](https://github.com/umijs/dumi)) | [**Scalar**](https://github.com/scalar/scalar) / [**tRPC UI**](https://github.com/Aeolun/trpc-ui) / [**Knife4j**](https://github.com/xiaoymin/knife4j) |
| **Multi-framework UI + headless npm SDK** | [**Astro Starlight**](https://github.com/withastro/starlight) + [**LiveCodes**](https://github.com/live-codes/livecodes) / [**Sandpack**](https://github.com/codesandbox/sandpack) | [**Scalar**](https://github.com/scalar/scalar) (HTTP) + [**gRPC UI**](https://github.com/fullstorydev/grpcui) (gRPC) |
| **Dev-time isolation + visual QA** | [**Storybook**](https://github.com/storybookjs/storybook) / [**Histoire**](https://github.com/histoire-dev/histoire) / [**Ladle**](https://github.com/tajo/ladle) + [**Lost Pixel**](https://github.com/lost-pixel/lost-pixel) | [**Prism**](https://github.com/stoplightio/prism) Mock + [**Scalar**](https://github.com/scalar/scalar) |
| **Non-HTTP algorithms / internal functions** | Docs site embedding [**LiveCodes**](https://github.com/live-codes/livecodes) / WASM cards | Python → [**Marimo**](https://github.com/marimo-team/marimo) / [**Gradio**](https://github.com/gradio-app/gradio); Multi-lang → [**Windmill**](https://github.com/windmill-labs/windmill) or [**Piston**](https://github.com/engineer-man/piston) |
