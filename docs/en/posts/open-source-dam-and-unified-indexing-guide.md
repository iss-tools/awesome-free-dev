---
title: "Open-Source Digital Asset Management, Web Indexing & Unified Knowledge Architecture Guide (with Category-Tags Design)"
description: "A practical guide to open-source local DAMs (TagStudio, Allusion, Immich, ResourceSpace), web indexing & visual bookmarks (Karakeep, Linkwarden, OpenList), unified knowledge/RAG platforms (AFFiNE, Onyx, RAGFlow), plus a Billfish-style 5-layer unified indexing SQL schema and Closure Table Category-Tags architecture."
pubDate: 2026-12-04
category: "Architecture & Engineering"
tags: ["DAM", "Asset Management", "Knowledge Base", "Indexing Model", "Category-Tags", "PostgreSQL", "SQLite", "Meilisearch"]
---

# Open-Source Digital Asset Management, Web Indexing & Unified Knowledge Architecture Guide (with Category-Tags Design)

> [中文](../../zh/posts/open-source-dam-and-unified-indexing-guide.md) | **English**

Whether you are organizing personal design inspiration and technical references, building an internal Digital Asset Management (DAM) hub for a team, or architecting an all-in-one collector like **Eagle / Billfish**, long-term usability depends on far more than file storage. The real challenge lies in unifying **local file indexing, web URL archival, multimodal document parsing**, and—most critically—a resilient **Category-Tags taxonomy**.

This guide surveys existing open-source solutions across local asset management, web indexing, and unified document/article platforms, and then presents a production-ready **5-layer unified indexing data model (with SQL schemas)** and a **Closure Table Category-Tags architecture** for building your own Billfish-style system.

```mermaid
flowchart TD
    START["Asset & Knowledge Management Needs"] --> LOC{"Where Do Resources Live?"}
    LOC -->|"Local disks / private servers"| LOCAL{"Primary Use Case?"}
    LOC -->|"Web URLs / online media / cloud drives"| NET{"Core Focus?"}
    LOC -->|"Mixed documents, links & articles"| MIX{"Target Workflow?"}

    LOCAL -->|"Personal desktop collector (Eagle / Billfish style)"| DESK["TagStudio / Allusion / Civet / digiKam"]
    LOCAL -->|"Self-hosted AI media & photo hub"| NAS["Immich / PhotoPrism / MediaCMS"]
    LOCAL -->|"Enterprise permissions & media workflows"| ENT["ResourceSpace / Phraseanet / Pimcore"]

    NET -->|"Visual bookmarks + AI tagging / anti-link-rot"| BOOK["Karakeep / Linkwarden / Pinry"]
    NET -->|"Unified index over S3 / OSS / cloud drives"| CLOUD["OpenList (AList) / Cloudreve / Damvia"]
    NET -->|"Structured metadata + gallery view + API"| DATA["NocoDB / Teable / Directus"]

    MIX -->|"All-in-one team wiki & docs (Notion style)"| WIKI["AFFiNE / AppFlowy / Docmost / Outline"]
    MIX -->|"Multi-source ingestion + AI search / RAG"| RAG["Onyx / RAGFlow / Khoj"]
    MIX -->|"Custom Billfish-style unified platform"| CUSTOM["Unified Item Schema + Async Workers + Closure Table"]
```

---

## 1. Open-Source Local Asset Management (Desktop & Self-Hosted DAM)

### 1. Personal Desktop & Inspiration Managers (Open-Source Alternatives to Eagle / Billfish)

Popular desktop asset managers such as **Eagle, Billfish, and Pixcall** are **closed-source commercial products** (even when offering free tiers). While no open-source desktop tool currently matches 100% of their native thumbnail support for dozens of proprietary formats (PSD, AI, Sketch, C4D), the following open-source projects come closest in local indexing and visual organization:

| Project | License | Indexing Model | Strengths | Trade-offs / Scope |
| :--- | :--- | :--- | :--- | :--- |
| [**TagStudio**](https://github.com/TagStudioDev/TagStudio) | GPL-3.0 | Indexes existing directories in place | Most active Eagle/Tagging alternative; rich parent-child tags, combined queries, cross-platform | No built-in browser web clipper; limited proprietary design format previews |
| [**Allusion**](https://github.com/allusion-app/Allusion) | GPL-3.0 | Watched Folders | Classic 3-pane layout, keeps disk structure intact, hierarchical tags, **search by dominant color** | Focused primarily on images rather than documents or web links |
| [**Civet**](https://github.com/webbery/civet) | MIT | Local library + plugin system | Explicitly modeled after Eagle (Electron + Vue + C++) with familiar 3-pane UI | Smaller community and slower release cadence |
| [**digiKam**](https://github.com/KDE/digikam) | GPL-2.0+ | Local / DB photo library | Industrial-grade EXIF/IPTC/XMP metadata, RAW handling, and face recognition | Geared toward photography archives rather than UI/UX snippets |
| [**OpenDAM**](https://github.com/LawLaw09/OpenDAM) | Open Source | Local / 3D asset library | Tailored for `.max`, `.rvt`, `.skp` 3D and archviz assets | Specialized for 3D workflows |

### 2. Team & Enterprise Web DAM Platforms

* [**ResourceSpace**](https://www.resourcespace.com/): One of the most mature open-source web DAMs, covering centralized storage, automatic renditions/transcoding, granular RBAC permissions, and rich metadata search.
* [**Phraseanet**](https://github.com/alchemy-fr/phrasea): Built for media teams and organizations managing high-volume audio, video, and image workflows with rights management and multi-rendition publishing.
* [**Pimcore**](https://github.com/pimcore/pimcore): Enterprise open-core **PIM + DAM + CMS** suite, ideal when product SKUs and marketing media assets must stay tightly linked.
* [**AtroDAM**](https://github.com/atrocore/atrodam): Modern API-first SPA DAM with flexible custom entities, deduplication, and bulk metadata extraction, built to pair cleanly with PIM pipelines.

### 3. Self-Hosted NAS Media & Document Archives

* **AI Media Libraries**: [**Immich**](https://github.com/immich-app/immich) (fast-growing, natural-language semantic image search and mobile sync), [**PhotoPrism**](https://github.com/photoprism/photoprism) (Go-based, auto-tagging and color search), and [**MediaCMS**](https://github.com/mediacms-io/mediacms) (self-hosted video/audio streaming and transcoding portal).
* **Scanned & PDF Document Archives**: [**Paperless-ngx**](https://github.com/paperless-ngx/paperless-ngx) (lightweight, built-in OCR and automated matching rules) and [**Mayan EDMS**](https://github.com/mayan-edms/mayan-edms) (enterprise document workflows and versioning).

---

## 2. Web Indexing: Visual Bookmarks, Anti-Link-Rot & Cloud Storage Aggregation

When assets **do not live on local disk**—instead consisting of web URLs, external sites, or files stored across S3/R2/OSS and cloud drives—the primary challenge shifts from file storage to **metadata extraction, visual previews, offline archival snapshots, and unified remote mounting**.

### 1. Visual Bookmarks & Inspiration Boards (Pinterest / Mymind Style)

* [**Karakeep**](https://github.com/karakeep-app/karakeep) (formerly Hoarder, **AGPL-3.0**)
  * **Highlights**: The go-to self-hosted "bookmark-everything" platform for links, images, PDFs, and notes. Automatically fetches previews and screenshots, embeds **Meilisearch full-text search**, **image OCR**, and **LLM auto-tagging** (supports local Ollama), with browser extensions and mobile apps.
* [**Linkwarden**](https://github.com/linkwarden/linkwarden) (**AGPL-3.0**)
  * **Highlights**: Collaborative bookmarking focused on **preventing link rot**. Every saved URL automatically captures a screenshot, PDF, and offline copy, organized in shareable collections.
* [**Pinry**](https://github.com/pinry/pinry) (**BSD-2-Clause**)
  * **Highlights**: Lightweight self-hosted Pinterest masonry board clone for visual image and video links.
* [**Faved**](https://github.com/denho/faved) (**MIT**)
  * **Highlights**: Fast, local-first bookmark organizer featuring **nested hierarchical tags** and card/list/table views.
* [**ArchiveBox**](https://github.com/ArchiveBox/ArchiveBox) (**MIT**)
  * **Highlights**: Dedicated web archival engine that converts URLs into permanent offline HTML, PDF, screenshot, WARC, and media snapshots.

### 2. Cloud Storage & Object Storage Indexers (Zero Local Footprint)

* [**OpenList**](https://github.com/OpenListTeam/OpenList) / **AList**: Aggregates S3, Cloudflare R2, OSS, WebDAV, Google Drive, OneDrive, and other cloud drives into a single web file index with online previews for media and PDFs.
* [**Cloudreve**](https://github.com/cloudreve/Cloudreve): Self-hosted cloud drive supporting remote object storage backends, permissions, share links, and thumbnail generation.
* [**Damvia**](https://github.com/damviaHQ/damvia): Cloud-native open-source DAM connecting directly to external cloud storage (Dropbox, OneDrive) for visual collections and metadata indexing without file migration.

### 3. Structured Resource Indexes (Custom Schemas + Gallery Views)

When your web index tracks structured attributes (URL, cover image, license, free tier, platform support), an open-source smart spreadsheet or headless CMS is often superior to a traditional DAM:

* [**NocoDB**](https://github.com/nocodb/nocodb) / [**Teable**](https://github.com/teableio/teable) / [**Baserow**](https://github.com/baserow/baserow): Open-source Airtable alternatives backed by SQL, offering instant **Gallery Views**, multi-filter facets, submission forms, and public share links.
* [**Directus**](https://github.com/directus/directus): Data platform and headless CMS that wraps any SQL database with instant REST/GraphQL APIs and a customizable Admin Studio.

---

## 3. Unified Platforms for Documents, Links & Articles

If you need to manage **PDF/Office/Markdown documents alongside web links and clipped articles**, choose from three architectural paths:

### Path 1: All-in-One Knowledge Workspaces (Notion / Confluence Style)
* [**AFFiNE**](https://github.com/toeverything/AFFiNE): Merges block documents, databases, and infinite whiteboards in a local-first, self-hostable workspace.
* [**AppFlowy**](https://github.com/AppFlowy-IO/AppFlowy): Flutter + Rust open-source Notion alternative with relational databases, kanban boards, and rich documents.
* [**Docmost**](https://github.com/docmost/docmost) / [**Outline**](https://github.com/outline/outline): Polished team wikis with real-time collaboration, space permissions, and embedded diagrams (Docmost is AGPL-3.0; Outline uses BSL).
* [**SiYuan**](https://github.com/siyuan-note/siyuan): Local-first PKM with block references, bidirectional links, PDF annotations, and web clipping.

### Path 2: Multi-Source Unified Search & AI RAG Platforms
* [**Onyx**](https://github.com/onyx-dot-app/onyx) (formerly Danswer): Enterprise workplace search with **50+ connectors** (web crawlers, Google Drive, Confluence, GitHub, local docs), hybrid lexical+vector retrieval, and access control awareness.
* [**RAGFlow**](https://github.com/infiniflow/ragflow): Excels at **layout-aware deep document parsing (DeepDoc)** for dense PDFs, complex tables, charts, and scanned documents with visual citation grounding.
* [**Khoj**](https://github.com/khoj-ai/khoj) / [**AnythingLLM**](https://github.com/Mintplex-Labs/anything-llm): Lightweight personal/team AI second brains indexing local notes, PDFs, and live web links.

### Path 3: Composable Open-Source Stack for Custom Systems
When building a bespoke resource platform or public directory portal:
* **Document Parsing (PDF/Office → Markdown/JSON)**: [**Docling**](https://github.com/docling-project/docling) or [**MinerU**](https://github.com/opendatalab/MinerU)
* **Web Extraction (URL → Clean Markdown & Metadata)**: [**Firecrawl**](https://github.com/mendableai/firecrawl) or [**Crawl4AI**](https://github.com/unclecode/crawl4ai)
* **Backend & Schema Studio**: [**Directus**](https://github.com/directus/directus) or [**Payload CMS**](https://github.com/payloadcms/payload)
* **Instant & Hybrid Search**: [**Meilisearch**](https://github.com/meilisearch/meilisearch) or [**Typesense**](https://github.com/typesense/typesense)

---

## 4. Designing a Billfish-Style Unified Indexing Model

Billfish's ergonomics come down to four pillars: a **3-pane desktop/web UI (tree + masonry grid + inspector)**, **one-click browser clipping**, **in-place local indexing without duplicating files**, and **universal thumbnail previews**.

To support **local files, web URLs, clipped articles, PDF/Office docs, audio/video, and design files** in a single backend, follow one core principle: **"Unified Core + Decoupled Sources + Heterogeneous Extensions + Separated Full-Text."** Never create separate primary tables per asset type—that breaks cross-type masonry feeds, unified tagging, and global search.

### 1. Five-Layer Entity Relationship Diagram

```mermaid
erDiagram
    RESOURCES ||--o{ RESOURCE_SOURCES : "1:N source locations"
    RESOURCES ||--o{ RESOURCE_DERIVATIVES : "1:N thumbnails & snapshots"
    RESOURCES ||--o| RESOURCE_CONTENTS : "1:1 heavy text separation"
    RESOURCES ||--o{ RESOURCE_COLORS : "1:N CIELAB palette"
    RESOURCES }o--o{ TAGS : "M:N tags via closure"
    RESOURCES }o--o{ FOLDERS : "M:N multi-folder mount"

    RESOURCES {
        text id PK
        text kind
        text title
        text dedup_key UK
        jsonb meta
        text index_status
    }
    RESOURCE_SOURCES {
        text id PK
        text resource_id FK
        text source_type
        text uri
        text status
    }
    RESOURCE_DERIVATIVES {
        text id PK
        text resource_id FK
        text variant
        text storage_uri
        int width
        int height
    }
```

### 2. Core Database Schema (PostgreSQL / SQLite Compatible)

#### 1) Primary Table: `resources` (Fast Filtering & Feed Rendering)
Keep only fields shared across **every resource kind** and required for list queries, sorting, and filtering:

```sql
CREATE TABLE resources (
  id                TEXT PRIMARY KEY,          -- ULID / UUIDv7 (time-ordered for cursor pagination)
  kind              TEXT NOT NULL,             -- image | video | audio | document | link | article | font | archive
  mime_type         TEXT,                      -- e.g., application/pdf, text/markdown, image/webp
  title             TEXT NOT NULL,             -- Filename or webpage title
  summary           TEXT,                      -- User notes or brief description

  -- Deduplication & fingerprint
  dedup_key         TEXT UNIQUE,               -- sha256 for files; canonicalized URL for web links
  size_bytes        BIGINT DEFAULT 0,

  -- Universal interaction attributes
  rating            SMALLINT DEFAULT 0,        -- 0-5 stars
  is_starred        BOOLEAN DEFAULT FALSE,
  is_archived       BOOLEAN DEFAULT FALSE,

  -- Type-specific metadata (low-frequency filters & inspector details)
  -- image:    { "width": 1920, "height": 1080, "exif": {...} }
  -- video:    { "width": 1920, "height": 1080, "duration_sec": 124, "fps": 60 }
  -- article:  { "site_name": "...", "author": "...", "domain": "...", "published_at": "..." }
  -- document: { "page_count": 42, "word_count": 12500 }
  meta              JSONB DEFAULT '{}',

  -- Async ingestion state machine (ensures instant capture UX)
  index_status      TEXT DEFAULT 'pending',    -- pending | processing | ready | failed
  index_error       TEXT,

  source_created_at TIMESTAMP,                 -- Original file mtime or article publish date
  created_at        TIMESTAMP NOT NULL,
  updated_at        TIMESTAMP NOT NULL,
  deleted_at        TIMESTAMP                  -- Soft delete (trash)
);
```

#### 2) Source Location Table: `resource_sources`
Decouple *what the item is* from *where it lives*. One resource can hold multiple sources simultaneously (e.g., an article with both its live `web_url` and an anti-404 `local_snapshot`):

```sql
CREATE TABLE resource_sources (
  id             TEXT PRIMARY KEY,
  resource_id    TEXT NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  source_type    TEXT NOT NULL,             -- local_ref | local_managed | web_url | s3 | webdav
  uri            TEXT NOT NULL,             -- Absolute file path / URL / s3://bucket/key
  is_primary     BOOLEAN DEFAULT TRUE,
  status         TEXT DEFAULT 'active',     -- active | missing (moved locally) | dead (HTTP 404)
  file_mtime     BIGINT,                    -- Fast incremental scan alongside size_bytes
  partial_hash   TEXT,                      -- Head+tail 64KB hash to relink moved/renamed local files
  last_synced_at TIMESTAMP
);
```

#### 3) Derivatives Table: `resource_derivatives`
Whether the source is a 2GB video, a 100-page PDF, or a bookmark URL, the masonry grid reads exclusively from this table:

```sql
CREATE TABLE resource_derivatives (
  id          TEXT PRIMARY KEY,
  resource_id TEXT NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  variant     TEXT NOT NULL,             -- thumb_sm | thumb_md | cover | web_screenshot | pdf_archive | monolith_html
  storage_uri TEXT NOT NULL,             -- Local cache path or object storage key
  width       INT,
  height      INT,                       -- Stored upfront so masonry layouts reserve aspect ratio without jitter
  mime_type   TEXT
);
```

#### 4) Full-Text & Content Table: `resource_contents`
Extracted article Markdown, PDF text, and OCR output can easily reach tens of kilobytes per row; isolating them keeps `resources` scans fast:

```sql
CREATE TABLE resource_contents (
  resource_id   TEXT PRIMARY KEY REFERENCES resources(id) ON DELETE CASCADE,
  plain_text    TEXT,                      -- Fed into SQLite FTS5 or Meilisearch
  markdown_text TEXT,                      -- Cleaned article/doc Markdown for built-in reader
  ocr_text      TEXT,                      -- Image / scanned PDF OCR text
  ai_summary    TEXT                       -- Optional LLM-generated summary
);
```
> For **AI semantic search (RAG)**, add a separate `resource_chunks(id, resource_id, chunk_index, content, embedding vector)` table so chunk embeddings stay decoupled from primary records.

#### 5) Color & Multi-Folder Tables
* **Color Palette (`resource_colors`)**: `(resource_id, hex, lab_l, lab_a, lab_b, weight)`. Storing **CIELAB** coordinates enables perceptual Euclidean-distance color search far superior to RGB.
* **Multi-Folder Mounting (`resource_folders`)**: Many-to-many `(resource_id, folder_id)` lets one asset appear in multiple folders without duplicating bytes.

### 3. Four Critical Implementation Pitfalls

1. **URL Canonicalization**: Strip tracking parameters (`utm_*`, `fbclid`), remove `#fragment` anchors, normalize scheme/host casing, and standardize trailing slashes before hashing `dedup_key`.
2. **Relinking Moved Local Files**: When indexing folders in place, users frequently rename or move files in Finder/Explorer. Store `size_bytes + partial_hash` (first and last 64KB); when a watcher marks an old path `missing` and sees a matching fingerprint elsewhere, relink `resource_sources.uri` automatically without losing tags or ratings.
3. **Zero-Jitter Masonry Layouts**: Persist thumbnail `width` and `height` during generation so the UI can pre-allocate aspect-ratio boxes before images load.
4. **Fully Asynchronous Ingestion**: Browser clippers and bulk drag-and-drop must write `resources` (`pending`) and `resource_sources` in milliseconds, delegating thumbnail extraction (`libvips` / `FFmpeg` / `MuPDF`), article scraping (`Readability` / `Crawl4AI`), OCR, and embeddings to background workers.

---

## 5. The Real Architectural Bottleneck: Category-Tags System Design

Storage and thumbnail workers are largely straightforward engineering. **What determines whether an asset/knowledge platform stays clean after six months—or collapses into an unsearchable swamp—is the Category-Tags taxonomy.**

### 1. Why Taxonomy Design Breaks Most Systems

1. **Rigid Trees (Categories) vs. Entropic Graphs (Tags)**: Strict folder trees cause decision paralysis when an item spans multiple concepts (`Architecture` + `Caching` + `Node.js`). Flat free-form tags inevitably degrade into synonym sprawl (`JS`, `JavaScript`, `frontend-js`) and single-use orphan tags.
2. **Conceptual Overlap**: Giving users Folders, Categories, Tags, and Collections forces four classification decisions per capture—pushing users to dump everything into "Uncategorized."
3. **Faceted Query & Count Performance**: Real queries look like *"Find items under `Engineering` (including all subcategories) tagged `PostgreSQL` AND `Self-Hosted`, NOT `Archived`, and compute live remaining counts for every sidebar tag."* Recursive CTEs + multi-table joins stall quickly past tens of thousands of rows.
4. **AI Vocabulary Pollution**: Letting an LLM freely invent tags floods the canonical vocabulary with near-duplicate phrases within days.

### 2. Four Proven Architectural Solutions

#### 1) Strict Role Separation: Convergent Category + Namespaced Tags
* **Category (Single-select, shallow tree of 2–3 levels max)**: Represents stable, mutually exclusive top-level domains (like rooms in a building).
* **Tags (Multi-select with Namespaces)**: Represents cross-cutting attributes using **Namespace prefixes** (e.g., `tech:rust`, `topic:cache`, `style:minimal`, `status:toread`). The UI can group filters cleanly by namespace instead of dumping hundreds of flat pills.

#### 2) Tag Aliases (Normalization) + Tag Implications (DAG Hierarchy)
Borrowed from [**TagStudio**](https://github.com/TagStudioDev/TagStudio) and Booru-style engines:
* **Aliases**: Map `js`, `ecmascript`, and `javascript` to one canonical `javascript` tag. Any input or query using an alias resolves transparently, preventing duplicate tags at the root.
* **Implications (Multi-parent DAG)**:
  * Define rules such as `nextjs` → implies `react`; `react` → implies `frontend` and `javascript`.
  * Users only apply the most specific leaf tag (`nextjs`), while searching for `frontend` or `javascript` automatically surfaces it—cutting manual tagging effort dramatically.

#### 3) Closure Table Instead of Naive `parent_id`

To support multi-parent DAG implications and zero-recursion descendant lookups, store a precomputed Closure Table:

```sql
-- 1. Canonical Tags
CREATE TABLE tags (
  id         TEXT PRIMARY KEY,
  namespace  TEXT DEFAULT 'general',   -- Facet group: tech | topic | style | status
  slug       TEXT NOT NULL,            -- Normalized unique slug
  name       TEXT NOT NULL,            -- Display label
  color      TEXT,
  UNIQUE(namespace, slug)
);

-- 2. Synonym / Alias Mapping
CREATE TABLE tag_aliases (
  alias_slug TEXT PRIMARY KEY,         -- e.g., 'js', 'ecmascript'
  tag_id     TEXT NOT NULL REFERENCES tags(id) ON DELETE CASCADE
);

-- 3. Closure Table (precomputed ancestor -> descendant paths for multi-parent DAGs)
CREATE TABLE tag_closure (
  ancestor_id   TEXT NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  descendant_id TEXT NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  depth         INT NOT NULL,          -- 0 = self, 1 = direct child, >1 = transitive descendant
  PRIMARY KEY (ancestor_id, descendant_id)
);

-- 4. Resource-Tag Associations
CREATE TABLE resource_tags (
  resource_id TEXT NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  tag_id      TEXT NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  source      TEXT DEFAULT 'manual',   -- manual | ai | rule
  confidence  REAL DEFAULT 1.0,
  PRIMARY KEY (resource_id, tag_id)
);
```

Querying every resource under a parent tag (and all transitive child tags) requires zero recursion—just one indexed join:

```sql
SELECT DISTINCT rt.resource_id
FROM tag_closure tc
JOIN resource_tags rt ON rt.tag_id = tc.descendant_id
WHERE tc.ancestor_id = :target_tag_id;
```

> **Scaling Tip**: For strict single-parent trees on PostgreSQL, native `ltree` is a simpler alternative. When you need **sub-10ms multi-tag intersections with live sidebar facet counts**, flatten each item's resolved `ancestor_id` list via `tag_closure` when indexing documents into [**Meilisearch**](https://github.com/meilisearch/meilisearch) or [**Typesense**](https://github.com/typesense/typesense).

#### 4) Guardrails for AI Auto-Tagging
* **Closed Vocabulary Prompting**: Supply existing high-frequency canonical tags in the LLM prompt and instruct it to select from them first.
* **Quarantine New Suggestions**: Write AI-proposed new tags with `source = 'ai'` into a review queue (or an isolated `ai:*` namespace) until a user promotes them to canonical tags or merges them as aliases.

### 3. Pragmatic Rollout Roadmap (V1 → V3)

Avoid over-engineering on day one; evolve in three stages:
1. **V1 (Clean Baseline)**: `Single shallow Category` + `Namespaced flat Tags` + `tag_aliases` normalization.
2. **V2 (Smart Organization)**: Add `tag_closure` for tag implications + `Saved Views` (stored filter JSON queries) instead of deep nested folders.
3. **V3 (Instant Faceted Search)**: Sync flattened ancestor tag arrays into Meilisearch / Typesense for sub-second faceted counts and hybrid vector/keyword retrieval.

---

## 6. Scenario-Based Selection Matrix

| Primary Goal | Best Off-the-Shelf Open-Source Pick | Recommended Custom Architecture |
| :--- | :--- | :--- |
| **Personal local image & design library** | [**TagStudio**](https://github.com/TagStudioDev/TagStudio) / [**Allusion**](https://github.com/allusion-app/Allusion) | **Tauri + SQLite (FTS5)** + local folder watcher |
| **Web articles, bookmarks & AI auto-tagging** | [**Karakeep**](https://github.com/karakeep-app/karakeep) / [**Linkwarden**](https://github.com/linkwarden/linkwarden) | **Browser Extension + PostgreSQL + Meilisearch** |
| **Unified preview over S3 / cloud drives** | [**OpenList**](https://github.com/OpenListTeam/OpenList) / [**Cloudreve**](https://github.com/cloudreve/Cloudreve) | Object storage gateway + async thumbnail workers |
| **Team docs, links & collaborative wiki** | [**AFFiNE**](https://github.com/toeverything/AFFiNE) / [**Docmost**](https://github.com/docmost/docmost) | [**Directus**](https://github.com/directus/directus) / [**Payload CMS**](https://github.com/payloadcms/payload) |
| **Heavy PDF/web ingestion + AI Q&A** | [**Onyx**](https://github.com/onyx-dot-app/onyx) / [**RAGFlow**](https://github.com/infiniflow/ragflow) | [**Docling**](https://github.com/docling-project/docling) + [**Crawl4AI**](https://github.com/unclecode/crawl4ai) + **pgvector** |
| **Custom Billfish-style all-in-one collector** | No single drop-in replacement | Sections 4 & 5: **5-layer unified schema + Closure Table + async pipeline** |
