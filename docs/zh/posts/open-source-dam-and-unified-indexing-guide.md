---
title: "开源素材管理、网络索引与统一知识架构设计指南（附 Category-Tags 深度设计）"
description: "系统梳理开源本地素材管理（TagStudio、Allusion、Immich、ResourceSpace）、网络资源索引（Karakeep、Linkwarden、OpenList）、多模态文档与 RAG 平台（AFFiNE、Onyx、RAGFlow），并给出类 Billfish 系统的统一索引数据模型 SQL 设计与 Category-Tags 闭包表架构方案。"
pubDate: 2026-12-04
category: "架构与工程化"
tags: ["素材管理", "DAM", "知识库", "索引模型", "Category-Tags", "PostgreSQL", "SQLite", "Meilisearch"]
---

# 开源素材管理、网络索引与统一知识架构设计指南（附 Category-Tags 深度设计）

> **中文** | [English](../../en/posts/open-source-dam-and-unified-indexing-guide.md)

无论是个人整理设计灵感与技术资料、团队搭建内部数字资产库（DAM），还是开发类似 **Eagle / Billfish** 的全能内容收集系统，真正决定体验上限的往往不止“把文件存起来”，而是如何同时驾驭**本地文件索引、网络 URL 归档、多模态文档解析**以及最核心的 **Category-Tags 分类标签体系**。

本文从**现成开源方案选型**出发，覆盖本地素材、网络索引、文档/文章一体化平台三条路线，随后给出自研类 Billfish 系统的**五层统一索引数据模型（含完整 SQL 设计）**与 **Category-Tags 闭包表深度架构方案**。

```mermaid
flowchart TD
    START["素材 / 知识管理需求"] --> LOC{"资源主要存在哪里？"}
    LOC -->|"本地硬盘 / 私有服务器文件"| LOCAL{"主要使用场景？"}
    LOC -->|"网页链接 / 在线图 / 云盘挂载"| NET{"管理重点？"}
    LOC -->|"文档 + 链接 + 文章混合管理"| MIX{"使用方式？"}

    LOCAL -->|"个人桌面整理（类 Eagle / Billfish）"| DESK["TagStudio / Allusion / Civet / digiKam"]
    LOCAL -->|"家庭/小团队 AI 识图与媒体库"| NAS["Immich / PhotoPrism / MediaCMS"]
    LOCAL -->|"企业级权限与多媒体协同"| ENT["ResourceSpace / Phraseanet / Pimcore"]

    NET -->|"视觉书签 + AI 自动打标/防失效"| BOOK["Karakeep / Linkwarden / Pinry"]
    NET -->|"网盘 / S3 / OSS 统一目录索引"| CLOUD["OpenList (AList) / Cloudreve / Damvia"]
    NET -->|"结构化字段 + 画廊视图 + API"| DATA["NocoDB / Teable / Directus"]

    MIX -->|"团队写作与知识库（类 Notion）"| WIKI["AFFiNE / AppFlowy / Docmost / Outline"]
    MIX -->|"多源接入 + AI 搜索问答"| RAG["Onyx / RAGFlow / Khoj"]
    MIX -->|"自研类 Billfish 统一索引系统"| CUSTOM["统一资源表 + 异步解析管线 + Closure Table"]
```

---

## 一、 开源本地素材管理（桌面与自托管 DAM）

### 1. 个人桌面设计 / 灵感素材库（Eagle 与 Billfish 开源替代）

在设计圈流行的 **Eagle、Billfish、Pixcall** 均属于**闭源商业软件**（部分提供基础免费版）。纯开源生态中，目前虽没有 100% 覆盖 PSD、AI、Sketch、C4D 等几十种专有设计格式原生预览的桌面替代品，但以下项目在本地索引与标签体验上最为接近：

| 项目 | 开源协议 | 核心模式 | 优势 | 局限与定位差异 |
| :--- | :--- | :--- | :--- | :--- |
| [**TagStudio**](https://github.com/TagStudioDev/TagStudio) | GPL-3.0 | 索引现有目录（不复制原文件） | 目前最活跃的开源替代；强标签体系、支持父子标签与组合条件检索、跨平台 | 缺少浏览器一键采集扩展，专有设计格式缩略图较弱 |
| [**Allusion**](https://github.com/allusion-app/Allusion) | GPL-3.0 | 监听文件夹（Watched Folder） | 经典三栏式界面、保持磁盘目录不变、支持层级标签与**按主色调搜图** | 主要聚焦纯图片参考素材，对文档与链接支持弱 |
| [**Civet**](https://github.com/webbery/civet) | MIT | 本地库 + 插件扩展 | 明确对标 Eagle（Electron + Vue + C++），三栏布局贴近国内设计习惯 | 社区规模与更新频率相对有限 |
| [**digiKam**](https://github.com/KDE/digikam) | GPL-2.0+ | 本地/数据库图库 | 老牌专业图库，EXIF/IPTC/XMP 元数据、RAW 与人脸识别能力极强 | 偏摄影归档，界面较传统，非 UI/UX 灵感采集向 |
| [**OpenDAM**](https://github.com/LawLaw09/OpenDAM) | 开源自托管 | 本地/3D 资产管理 | 针对 `.max`、`.rvt`、`.skp` 等 3D 与建筑可视化资产设计 | 面向垂直 3D 工作流 |

### 2. 团队与企业级 Web DAM

* [**ResourceSpace**](https://www.resourcespace.com/)：最成熟的老牌开源 Web DAM 之一，支持图片、视频、音频、文档集中存储、自动转码衍生图、细粒度权限管控与复杂元数据检索。
* [**Phraseanet**](https://github.com/alchemy-fr/phrasea)：面向媒体与机构团队的开源 DAM，擅长海量音视频与图片归档、多规格衍生输出与版权工作流。
* [**Pimcore**](https://github.com/pimcore/pimcore)：开源企业级 **PIM（商品信息管理）+ DAM + CMS** 一体化平台，适合品牌方或电商团队将商品 SKU 数据与营销素材打通。
* [**AtroDAM**](https://github.com/atrocore/atrodam)：API 优先的单页应用架构开源 DAM，支持自定义实体模型、自动去重与批量元数据提取，适合与 PIM 深度联动。

### 3. 自托管 NAS 媒体库与垂直文档归档

* **AI 识图与照片/视频库**：[**Immich**](https://github.com/immich-app/immich)（社区极活跃，支持自然语言语义搜图与移动端备份）、[**PhotoPrism**](https://github.com/photoprism/photoprism)（Go 语言编写，支持自动打标与按色调分类）、[**MediaCMS**](https://github.com/mediacms-io/mediacms)（私有化视频素材与流媒体转码平台）。
* **扫描件与 PDF 文档库**：[**Paperless-ngx**](https://github.com/paperless-ngx/paperless-ngx)（轻量高效、内置 OCR 与自动化规则）与 [**Mayan EDMS**](https://github.com/mayan-edms/mayan-edms)（企业级电子文档工作流与版本管理）。

---

## 二、 网络索引：视觉书签、防失效归档与云存储聚合

当素材本身**不在本地**，而是网页 URL、外部站点资源、或存放在对象存储（S3/R2/OSS）和网盘中的远程文件时，管理核心就从“文件存储”转为**元数据抓取、视觉预览、防失效快照与统一目录挂载**。

### 1. 视觉书签与灵感墙（类 Pinterest / Mymind）

* [**Karakeep**](https://github.com/karakeep-app/karakeep)（原名 Hoarder，**AGPL-3.0**）
  * **核心能力**：目前最热门的自托管“万物书签”。支持收藏链接、图片、PDF 和笔记，自动抓取网页标题、封面与截图；内置 **Meilisearch 全文检索**、**图片 OCR** 和 **LLM 自动打标**（支持接入 Ollama 本地模型），并配有浏览器插件与 iOS/Android 客户端。
* [**Linkwarden**](https://github.com/linkwarden/linkwarden)（**AGPL-3.0**）
  * **核心能力**：主打团队协作与**防外链失效（Anti-Link Rot）**。每次保存链接都会自动生成网页截图、PDF 和离线 HTML 快照，支持合集权限分享与公开展示。
* [**Pinry**](https://github.com/pinry/pinry)（**BSD-2-Clause**）
  * **核心能力**：纯粹的自托管 Pinterest 瀑布流图片墙克隆，轻量级 Docker 部署，适合纯视觉参考收集。
* [**Faved**](https://github.com/denho/faved)（**MIT**）
  * **核心能力**：轻量级本地优先书签管理器，突出**多级嵌套标签**和卡片/列表/表格多视图切换。
* [**ArchiveBox**](https://github.com/ArchiveBox/ArchiveBox)（**MIT**）
  * **核心能力**：重度网页归档引擎，可将书签或 URL 列表批量固化为离线 HTML、PDF、截图、WARC 与音视频备份，作为防 404 的底层归档基础设施非常可靠。

### 2. 云存储 / 网盘聚合索引（零本地占用）

如果大体积设计稿、视频素材存放在 S3、Cloudflare R2、阿里云 OSS 或各类网盘中，只需要一层统一目录与在线预览网关：

* [**OpenList**](https://github.com/OpenListTeam/OpenList) / **AList**：将 S3、OSS、R2、WebDAV、Google Drive、OneDrive 及主流网盘聚合为统一的 Web 目录与 WebDAV 服务，支持直接在线预览音视频、图片、PDF 和文本。
* [**Cloudreve**](https://github.com/cloudreve/Cloudreve)：支持将远程对象存储作为底层策略的开源私有云盘，自带目录索引、分享权限、直链与缩略图管线。
* [**Damvia**](https://github.com/damviaHQ/damvia)：原生对接 Dropbox / OneDrive 等外部云存储的开源 DAM，在不搬迁文件的前提下构建视觉集合索引。

### 3. 结构化资源索引底座（自定义字段 + 画廊视图）

如果你管理的网络索引带有大量自定义字段（如 URL、封面图、授权协议、免费额度、来源站点、支持平台），直接用多维表格或 Headless CMS 往往比传统 DAM 更顺手：

* [**NocoDB**](https://github.com/nocodb/nocodb) / [**Teable**](https://github.com/teableio/teable) / [**Baserow**](https://github.com/baserow/baserow)：基于 SQL 数据库的开源 Airtable 替代品，支持一行数据秒切**画廊视图（Gallery View）**、多维筛选、表单投稿与公开只读链接。
* [**Directus**](https://github.com/directus/directus)：开源数据平台与 Headless CMS，适合沉淀统一资源后台并自动暴露 REST/GraphQL API 给门户前端调用。

---

## 三、 多模态文档、链接与文章的一体化方案

当需要同时管理 **PDF/Office/Markdown 文档 + 网页链接 + 长文章剪藏** 时，可以根据团队习惯选择三条路线：

### 路线一：开箱即用一体化知识库（类 Notion / Confluence）
* [**AFFiNE**](https://github.com/toeverything/AFFiNE)：融合“块级文档 + 数据库 + 无限白板”，本地优先且支持自托管，适合富文本、参考链接、附件与脑图混排。
* [**AppFlowy**](https://github.com/AppFlowy-IO/AppFlowy)：Flutter + Rust 开发的开源 Notion 替代品，具备多维数据表、看板和多种视图。
* [**Docmost**](https://github.com/docmost/docmost) / [**Outline**](https://github.com/outline/outline)：偏团队 Wiki 与知识沉淀，支持实时多人协作编辑、空间权限隔离与内嵌图表（Docmost 为 AGPL-3.0 纯开源，Outline 为 BSL 协议）。
* [**思源笔记（SiYuan）**](https://github.com/siyuan-note/siyuan)：本地优先、支持块级双链、PDF 标注、网页剪藏和丰富附件，适合个人深度知识库。

### 路线二：多源聚合 + AI 混合检索平台（RAG）
* [**Onyx**](https://github.com/onyx-dot-app/onyx)（原 Danswer）：企业级统一搜索平台，内置 **50+ 数据源连接器**（网页爬虫、Google Drive、Confluence、GitHub、本地文档等），支持「关键词 + 向量」混合检索与权限透传。
* [**RAGFlow**](https://github.com/infiniflow/ragflow)：强项在于**复杂版面文档解析（DeepDoc）**，面对带复杂表格、多栏排版、公式和扫描件的 PDF 表现尤为突出，且支持引用原文高亮溯源。
* [**Khoj**](https://github.com/khoj-ai/khoj) / [**AnythingLLM**](https://github.com/Mintplex-Labs/anything-llm)：轻量化个人或小团队 AI 第二大脑，直接导入本地文档、笔记与网页 URL 并统一检索问答。

### 路线三：自研系统核心开源组件拼装
如果要构建类似 Billfish 的自主产品或对外资源门户，推荐通过成熟开源组件拼装：
* **文档解析（PDF/Office → Markdown/JSON）**：[**Docling**](https://github.com/docling-project/docling)（IBM 开源）或 [**MinerU**](https://github.com/opendatalab/MinerU)
* **网页/文章采集（URL → 干净正文 + 元数据）**：[**Firecrawl**](https://github.com/mendableai/firecrawl) 或 [**Crawl4AI**](https://github.com/unclecode/crawl4ai)
* **应用后台与模型底座**：[**Directus**](https://github.com/directus/directus) / [**Payload CMS**](https://github.com/payloadcms/payload)
* **极速全文与混合检索引擎**：[**Meilisearch**](https://github.com/meilisearch/meilisearch) / [**Typesense**](https://github.com/typesense/typesense)

---

## 四、 类 Billfish 系统的统一索引模型设计

Billfish 优秀体验的核心可以拆解为：**三栏式界面（目录树 + 瀑布流预览 + 属性面板）+ 浏览器一键采集 + 本地索引不复制原文件 + 全类型缩略图渲染**。

要让一套后端模型同时兼容**本地文件、网络链接、网页文章、PDF/Office 文档、音视频、设计素材**，关键设计原则是：**「核心统一 + 来源解耦 + 异构扩展 + 索引分离」**。绝对不要为每类素材单独建业务表，否则跨类型混排瀑布流、统一打标与全局搜索会极其痛苦。

### 1. 五层模型关系图

```mermaid
erDiagram
    RESOURCES ||--o{ RESOURCE_SOURCES : "1:N 来源定位"
    RESOURCES ||--o{ RESOURCE_DERIVATIVES : "1:N 衍生缩略图/快照"
    RESOURCES ||--o| RESOURCE_CONTENTS : "1:1 大文本分离"
    RESOURCES ||--o{ RESOURCE_COLORS : "1:N CIELAB 主色调"
    RESOURCES }o--o{ TAGS : "M:N 标签(含蕴含闭包)"
    RESOURCES }o--o{ FOLDERS : "M:N 多目录挂载"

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

### 2. 核心表结构设计（PostgreSQL / SQLite 通用）

#### ① 主表：`resources`（高频筛选与瀑布流渲染，保持轻量）
只存放**所有类型共有**且**列表渲染、排序、筛选必需**的字段：

```sql
CREATE TABLE resources (
  id                TEXT PRIMARY KEY,          -- 建议 ULID / UUIDv7（按时间有序，利于游标分页）
  kind              TEXT NOT NULL,             -- image | video | audio | document | link | article | font | archive
  mime_type         TEXT,                      -- 如 application/pdf, text/markdown, image/webp
  title             TEXT NOT NULL,             -- 文件名或网页标题
  summary           TEXT,                      -- 人工备注或简短摘要

  -- 去重与指纹
  dedup_key         TEXT UNIQUE,               -- 本地/云端文件用 sha256；网页链接用规范化 canonical_url
  size_bytes        BIGINT DEFAULT 0,

  -- 通用交互属性
  rating            SMALLINT DEFAULT 0,        -- 0~5 星级评分
  is_starred        BOOLEAN DEFAULT FALSE,
  is_archived       BOOLEAN DEFAULT FALSE,

  -- 异构特有元数据（低频过滤或详情页展示放 JSONB）
  -- image:    { "width": 1920, "height": 1080, "exif": {...} }
  -- video:    { "width": 1920, "height": 1080, "duration_sec": 124, "fps": 60 }
  -- article:  { "site_name": "...", "author": "...", "domain": "...", "published_at": "..." }
  -- document: { "page_count": 42, "word_count": 12500 }
  meta              JSONB DEFAULT '{}',

  -- 异步解析状态机（保证采集瞬间落库响应）
  index_status      TEXT DEFAULT 'pending',    -- pending | processing | ready | failed
  index_error       TEXT,

  source_created_at TIMESTAMP,                 -- 原文件创建时间或文章发布时间
  created_at        TIMESTAMP NOT NULL,
  updated_at        TIMESTAMP NOT NULL,
  deleted_at        TIMESTAMP                  -- 软删除（回收站）
);
```

#### ② 来源表：`resource_sources`（解决本地、网络与防失效混存）
把“资源本身”与“资源物理位置”彻底拆开。同一条资源可以同时拥有多个来源（例如一篇文章既有原始 `web_url`，又有防 404 的 `local_snapshot`）：

```sql
CREATE TABLE resource_sources (
  id             TEXT PRIMARY KEY,
  resource_id    TEXT NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  source_type    TEXT NOT NULL,             -- local_ref(本地索引) | local_managed(托管) | web_url | s3 | webdav
  uri            TEXT NOT NULL,             -- 绝对路径 / URL / s3://bucket/key
  is_primary     BOOLEAN DEFAULT TRUE,      -- 默认主打开地址
  status         TEXT DEFAULT 'active',     -- active | missing(本地文件被移动) | dead(404失效)
  file_mtime     BIGINT,                    -- 本地文件修改时间，配合 size 快速增量扫描
  partial_hash   TEXT,                      -- 文件头尾各 64KB 哈希，用于重命名/移动后自动重连
  last_synced_at TIMESTAMP
);
```

#### ③ 衍生资产表：`resource_derivatives`（统一瀑布流渲染）
无论源文件是 2GB 视频、百页 PDF 还是网页链接，前端瀑布流只消费这张表里的缩略图：

```sql
CREATE TABLE resource_derivatives (
  id          TEXT PRIMARY KEY,
  resource_id TEXT NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  variant     TEXT NOT NULL,             -- thumb_sm | thumb_md | cover | web_screenshot | pdf_archive | monolith_html
  storage_uri TEXT NOT NULL,             -- 缓存路径或对象存储 Key
  width       INT,
  height      INT,                       -- 必须记录宽高，供前端瀑布流预先占位防抖动
  mime_type   TEXT
);
```

#### ④ 文本与检索表：`resource_contents`（大文本与主表隔离）
文章正文、PDF 提取文本、图片 OCR 文本动辄数十 KB，必须单独拆表，避免全表扫描或列表查询时造成严重 I/O 拖累：

```sql
CREATE TABLE resource_contents (
  resource_id   TEXT PRIMARY KEY REFERENCES resources(id) ON DELETE CASCADE,
  plain_text    TEXT,                      -- 供 SQLite FTS5 / Meilisearch 建全文倒排索引
  markdown_text TEXT,                      -- 清洗后的文章/文档 Markdown（供阅读器直接渲染）
  ocr_text      TEXT,                      -- 图片/扫描件 OCR 文本
  ai_summary    TEXT                       -- 可选：LLM 摘要
);
```
> 若需叠加 **AI 语义检索（RAG）**，可额外增加 `resource_chunks(id, resource_id, chunk_index, content, embedding vector)`，按片段存向量，与主表完全解耦。

#### ⑤ 视觉色彩与多目录表
* **色彩特征表 `resource_colors`**：`resource_id, hex, lab_l, lab_a, lab_b, weight`。提取图片/封面的主色调并转为 **CIELAB** 色彩空间，按色搜图时直接计算欧氏距离，视觉还原度远高于 RGB。
* **多对多目录挂载 `resource_folders`**：`(resource_id, folder_id)`，让同一个素材可以同时出现在多个目录中而不产生物理拷贝。

### 3. 工程落地的 4 个关键避坑点

1. **URL 规范化去重（Canonicalization）**：入库前必须剥离 `utm_*` 等追踪参数、去掉 `#fragment` 锚点、统一小写域名与尾部斜杠规则后再计算 `dedup_key`，否则同一篇文章会重复入库。
2. **本地索引模式的“文件失联重连”**：用户常在系统访达/资源管理器中移动或重命名本地文件。通过 `size_bytes + partial_hash`（头尾各 64KB 哈希），当监听器检测到某路径 `missing` 而新路径出现同指纹文件时，自动修正 `resource_sources.uri`，保留用户已打的标签与评分。
3. **瀑布流防抖动**：后台生成缩略图时同步写入 `width` 与 `height`，前端渲染瀑布流时提前按比例撑开卡片占位，彻底消除加载闪烁与滚动跳动。
4. **采集与解析彻底异步化**：浏览器插件点“收藏”或批量拖入数百个文件时，API 只做「写 `resources`（`pending`）+ 写 `resource_sources`」立即返回；缩略图抽取（`libvips` / `FFmpeg` / `MuPDF`）、网页正文抓取（`Readability` / `Crawl4AI`）、OCR 与向量化全部丢进后台队列分级消费。

---

## 五、 真正的架构难点：Category-Tags 体系深度设计

文件存储与格式预览属于工程“体力活”，**真正决定一套素材/知识系统半年后是越用越顺手、还是彻底沦为数字垃圾场的，是 Category-Tags（分类与标签）体系的设计**。

### 1. 为什么它是系统设计的分水岭？

1. **分类树的刚性 vs 标签网的熵增**：纯分类树在跨维度归类时（如一篇文章同时涉及 `架构`、`缓存`、`Node.js`）会陷入无解的选择困难；而纯扁平标签用三个月必然出现 `JS` / `JavaScript` / `前端js` 同义词爆炸和大量“一次性孤儿标签”。
2. **概念重叠导致用户放弃整理**：如果同时存在文件夹、分类、标签、合集四个概念，每次收藏要做四道选择题，最终结果一定是全部堆积在“未分类”。
3. **组合过滤与实时计数（Facet Count）的性能悬崖**：常见查询如“筛选 `工程化` 及其所有子孙分类下、带 `PostgreSQL` **且** `自托管`、**不含** `已归档` 的资源，同时实时更新左侧每个标签的剩余命中数量”。仅靠 `parent_id` 递归 CTE + 多表 `JOIN`，数据过万就会明显卡顿。
4. **AI 自动打标引起的词表污染**：直接让 LLM 自由生成标签，每次都会吐出语义相近但字面微差的词，几天就能把原有的标签体系冲垮。

### 2. 四大成熟工程解法

#### 解法一：明确分工——强收敛 Category + 分面化（Namespace）Tag
* **Category（单选 / 浅树，最多 2~3 层）**：只表达最稳定、互斥的宏观归属（如“业务域”或“内容板块”，类似建筑里的房间）。
* **Tag（多选 / 带命名空间）**：表达横切属性。借鉴 Booru 与现代知识库实践，引入 **Namespace 前缀**（如 `tech:rust`、`topic:cache`、`style:minimal`、`status:toread`）。前端可直接按命名空间分组渲染成多维筛选器，避免数百个标签混成一团。

#### 解法二：同义词归一化（Alias）+ 标签蕴含（DAG Implication）
这是 [**TagStudio**](https://github.com/TagStudioDev/TagStudio) 等专业标签系统最核心的两个机制：
* **别名归一化（Alias）**：将 `js`、`ecmascript`、`javascript` 全部映射到同一个标准标签 `javascript`。无论输入还是搜索别名，底层自动归并，**从源头杜绝重复标签**。
* **标签蕴含（Implication，支持多父节点的有向无环图 DAG）**：
  * 预设规则：`nextjs` → 蕴含 `react`；`react` → 蕴含 `frontend` 与 `javascript`。
  * 整理时只需打最精确的叶子标签 `nextjs`，搜索 `frontend` 或 `javascript` 时系统自动召回所有子孙标签关联的资源，极大降低人工整理心智负担。

#### 解法三：用「闭包表（Closure Table）」替代裸 `parent_id`

为了同时支持多父节点 DAG 和零递归的高速子孙查询，数据库采用标准闭包表设计：

```sql
-- 1. 标准标签表
CREATE TABLE tags (
  id         TEXT PRIMARY KEY,
  namespace  TEXT DEFAULT 'general',   -- 分面分组: tech | topic | style | status
  slug       TEXT NOT NULL,            -- 规范化唯一标识（全小写、去空白）
  name       TEXT NOT NULL,            -- 展示名称
  color      TEXT,
  UNIQUE(namespace, slug)
);

-- 2. 同义词 / 别名表（防止重复造词）
CREATE TABLE tag_aliases (
  alias_slug TEXT PRIMARY KEY,         -- 如 'js', 'ecmascript'
  tag_id     TEXT NOT NULL REFERENCES tags(id) ON DELETE CASCADE
);

-- 3. 闭包表（记录所有 祖先 -> 子孙 路径，支持多父节点 DAG）
CREATE TABLE tag_closure (
  ancestor_id   TEXT NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  descendant_id TEXT NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  depth         INT NOT NULL,          -- 0=自身, 1=直接父子, >1=间接祖先
  PRIMARY KEY (ancestor_id, descendant_id)
);

-- 4. 资源-标签关联表
CREATE TABLE resource_tags (
  resource_id TEXT NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  tag_id      TEXT NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  source      TEXT DEFAULT 'manual',   -- manual(手动) | ai(AI建议) | rule(规则自动)
  confidence  REAL DEFAULT 1.0,        -- AI 置信度
  PRIMARY KEY (resource_id, tag_id)
);
```

查询某个父标签下的所有资源（自动包含全部子孙标签），无需递归 SQL，只需一次扁平 `JOIN`：

```sql
SELECT DISTINCT rt.resource_id
FROM tag_closure tc
JOIN resource_tags rt ON rt.tag_id = tc.descendant_id
WHERE tc.ancestor_id = :target_tag_id;
```

> **性能扩展提示**：如果分类是严格单父树且运行在 PostgreSQL 上，也可以用原生 `ltree` 扩展替代闭包表；当需要**毫秒级多标签交并差 + 实时侧边栏 Facet 计数**时，最佳实践是在写入 [**Meilisearch**](https://github.com/meilisearch/meilisearch) 或 [**Typesense**](https://github.com/typesense/typesense) 时，通过 `tag_closure` 把每条资源命中的所有 `ancestor_id` 拍平写入文档数组，由检索引擎统一算分面计数。

#### 解法四：管住 AI 自动打标（受控词表 + 候选隔离）
* **受控词表优先（Closed Vocabulary）**：调用 LLM 打标时，把系统现有的标准标签列表作为候选上下文传给模型，强制要求优先从已有词表中选择。
* **AI 新词隔离区**：模型提出的新词不直接污染主标签表，而是以低置信度标记 `source = 'ai'` 进入待审核池（或限制在 `ai:*` 命名空间），由人工一键“转正”或“合并为某个已有标签的别名”。

### 3. 渐进式演进路线图

切忌在第一天就把所有复杂度做满，推荐分三个阶段演进：
1. **V1（够用且不乱）**：`单选浅层 Category` + `带 Namespace 的扁平 Tag` + `tag_aliases 同义词归一化`。
2. **V2（体验质变）**：引入 `tag_closure` 实现父子标签蕴含 + 用 `Saved View（保存的查询条件 JSON）` 替代深层嵌套文件夹。
3. **V3（大规模毫秒检索）**：接入 Meilisearch / Typesense，冗余拍平祖先标签 ID，支持全库毫秒级分面计数与语义混合搜索。

---

## 六、 场景选型速查矩阵

| 你的真实需求 | 最省心的现成开源方案 | 自研/二开推荐架构 |
| :--- | :--- | :--- |
| **个人本地整理图片与设计参考** | [**TagStudio**](https://github.com/TagStudioDev/TagStudio) / [**Allusion**](https://github.com/allusion-app/Allusion) | **Tauri + SQLite (FTS5)** + 本地目录监听 |
| **收集网络文章、网页灵感 + AI 自动归类** | [**Karakeep**](https://github.com/karakeep-app/karakeep) / [**Linkwarden**](https://github.com/linkwarden/linkwarden) | **浏览器插件 + PostgreSQL + Meilisearch** |
| **挂载 S3 / 网盘大文件做统一在线预览** | [**OpenList**](https://github.com/OpenListTeam/OpenList) / [**Cloudreve**](https://github.com/cloudreve/Cloudreve) | 对象存储网关 + 异步缩略图 Worker |
| **团队文档写作 + 链接与附件协同** | [**AFFiNE**](https://github.com/toeverything/AFFiNE) / [**Docmost**](https://github.com/docmost/docmost) | [**Directus**](https://github.com/directus/directus) / [**Payload CMS**](https://github.com/payloadcms/payload) |
| **海量 PDF/网页接入 + AI 问答检索** | [**Onyx**](https://github.com/onyx-dot-app/onyx) / [**RAGFlow**](https://github.com/infiniflow/ragflow) | [**Docling**](https://github.com/docling-project/docling) + [**Crawl4AI**](https://github.com/unclecode/crawl4ai) + **pgvector** |
| **自定义一套类 Billfish 全能资源平台** | 无单一现成完美替代 | 本文第 4、5 节：**5 层统一索引模型 + Closure Table + 异步管线** |
