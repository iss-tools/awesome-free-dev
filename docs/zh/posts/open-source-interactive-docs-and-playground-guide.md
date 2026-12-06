---
title: "开源交互式文档与组件/API 演练场全景选型指南（前端组件、纯 npm 包、后端接口与多语言包）"
description: "不限框架与语言，系统梳理类 Naive UI / Element Plus 风格的交互式文档与 Storybook 类工作台开源方案：覆盖前端文档站（VitePress、Rspress、Fumadocs、Astro Starlight、dumi、Docusaurus）、浏览器沙盒（LiveCodes、Sandpack、@vue/repl）、后端交互门户（Scalar、Knife4j、tRPC UI、gRPC UI、GraphiQL、AsyncAPI、Gradio、Marimo、Windmill、Piston），附 7 大应用场景拆解、最小接入代码、CI/CD 与 llms.txt 实践及工程避坑清单。"
pubDate: 2026-12-06
category: "架构与工程化"
tags: ["交互文档", "Storybook", "VitePress", "Rspress", "Fumadocs", "Scalar", "OpenAPI", "Playground"]
---

# 开源交互式文档与组件/API 演练场全景选型指南（前端组件、纯 npm 包、后端接口与多语言包）

> **中文** | [English](../../en/posts/open-source-interactive-docs-and-playground-guide.md)

当团队需要为**前端 UI 组件库、纯逻辑 npm 工具包、REST/RPC 后端接口，或者 Python / Go / Rust / Java 后端包**搭建一套「可展示 + 可直接交互试玩」的门户时，选型往往会在「**Storybook 类研发工作台**」与「**Naive UI / Element Plus / Stripe 类交互式官网文档站**」之间摇摆，且前后端的交互运行时机制截然不同。

本文不限制框架与语言，系统梳理当前活跃的免费开源方案、许可证与维护状态边界、前后端独立技术路线、**7 大真实应用场景的适用性与优缺点**，以及落地过程中的核心工程避坑指南，所有推荐项目均附官方仓库或包链接。

```mermaid
flowchart TD
    START["需要构建可展示 + 可交互的开发者门户"] --> TARGET{"展示的核心对象？"}

    TARGET -->|"前端 UI 组件库"| FE_GOAL{"主要用途？"}
    TARGET -->|"纯 npm / 多语言工具库 SDK"| PKG["文档站 + 浏览器端沙盒引擎"]
    TARGET -->|"后端 API / RPC 服务"| BE_PROTO{"接口协议类型？"}
    TARGET -->|"非 HTTP 后端包 / 算法 / 内部脚本"| BE_LIB{"运行环境与算力？"}

    FE_GOAL -->|"对外官网（类 Naive UI / Element Plus）"| FE_DOC["VitePress / Rspress / Fumadocs / Astro Starlight / dumi"]
    FE_GOAL -->|"内部隔离调试 / QA / 视觉回归"| FE_WB["Storybook / Histoire / Ladle / React Cosmos"]

    PKG --> PKG_ENG["LiveCodes (90+语言) / Sandpack (多文件npm) / @vue/repl"]

    BE_PROTO -->|"REST / OpenAPI"| BE_REST["Scalar / fumadocs-openapi / vitepress-openapi / Knife4j (+ Prism Mock)"]
    BE_PROTO -->|"gRPC / GraphQL / tRPC"| BE_RPC["gRPC UI / GraphiQL / tRPC UI"]
    BE_PROTO -->|"WebSocket / Kafka / 事件驱动"| BE_ASYNC["AsyncAPI Studio / AsyncAPI React"]

    BE_LIB -->|"零后端浏览器 WASM 跑"| BE_WASM["Marimo (HTML-WASM) / Gradio Lite / Go & Rust WASM"]
    BE_LIB -->|"需后端容器 / 算力 / 多语言函数"| BE_SRV["Gradio / Streamlit / Windmill / Piston 沙盒"]
```

---

## 一、 本质拆解：交互式文档系统的四层架构

无论面向 Vue/React 组件，还是面向 Go/Java/Python/Node 后端服务，一套高颜值、可交互的现代开发者门户本质上都由 **4 个解耦层**构成：

1. **文档壳层（Shell / SSG）**：负责侧边栏导航、全文检索、暗黑模式、国际化、多版本快照与 SEO。
2. **元数据提取层（Metadata / Schema）**：避免手写文档与代码漂移的核心。
   * **前端**：`TypeScript AST`、`vue-component-meta`、`react-docgen`、Web Components [`@custom-elements-manifest/analyzer`](https://github.com/open-wc/custom-elements-manifest)（MIT）。
   * **后端**：`OpenAPI 3.0/3.1`、`AsyncAPI`、`Protobuf`、`GraphQL SDL`、`JSON Schema`、`Zod` / `Pydantic` / Rust `utoipa`。
3. **代码展示层（Code Block）**：语法高亮（Shiki）、源码折叠展开、一键复制、类型悬停提示（[Twoslash](https://github.com/twoslashes/twoslash)）以及多语言调用片段 Tab（curl / JS / Python / Go）。
4. **交互执行层（Interactive Runtime）** —— **前后端真正分叉的地方**：
   * **前端 UI / 纯 JS 包**：直接在**浏览器端**编译并运行（Vite、`@vue/repl`、Sandpack、LiveCodes）。
   * **后端 API / RPC**：浏览器根据 Schema 自动生成参数表单，将请求发往 **Mock Server（如 Prism）或沙盒后端**并渲染真实响应。
   * **纯后端包（Python / Go / Rust / Java）**：要么通过 **WASM 在浏览器本地执行**，要么转发给**强隔离的远程沙盒容器**执行。

---

## 二、 开源许可证与项目状态速查（选型第一道红线）

### 1. 许可证与开放形态分类

| 协议 / 形态 | 代表项目 | 商业与自托管注意点 |
| :--- | :--- | :--- |
| **Permissive 宽松开源**<br>（MIT / Apache-2.0） | [Storybook](https://github.com/storybookjs/storybook)、[Ladle](https://github.com/tajo/ladle)、[Histoire](https://github.com/histoire-dev/histoire)、[React Cosmos](https://github.com/react-cosmos/react-cosmos)、[dumi](https://github.com/umijs/dumi)、[VitePress](https://github.com/vuejs/vitepress)、[Rspress](https://github.com/web-infra-dev/rspress)、[Fumadocs](https://github.com/fuma-nama/fumadocs)、[Astro Starlight](https://github.com/withastro/starlight)、[Docusaurus](https://github.com/facebook/docusaurus)、[LiveCodes](https://github.com/live-codes/livecodes)、[Sandpack](https://github.com/codesandbox/sandpack)、[Scalar](https://github.com/scalar/scalar)、[Knife4j](https://github.com/xiaoymin/knife4j)、[Stoplight Elements](https://github.com/stoplightio/elements)、[Prism](https://github.com/stoplightio/prism)、[tRPC UI](https://github.com/Aeolun/trpc-ui)、[gRPC UI](https://github.com/fullstorydev/grpcui)、[GraphiQL](https://github.com/graphql/graphiql)、[Gradio](https://github.com/gradio-app/gradio)、[Marimo](https://github.com/marimo-team/marimo)、[Piston](https://github.com/engineer-man/piston) | 可自由商用、修改与内网自托管，法务零负担 |
| **弱传染 / 强传染 Copyleft**<br>（MPL-2.0 / GPL-3.0 / AGPL-3.0） | [Encore](https://github.com/encoredev/encore) *(MPL-2.0)*、[Judge0](https://github.com/judge0/judge0) *(GPL-3.0)*、[Windmill](https://github.com/windmill-labs/windmill) *(AGPL-3.0 核心 + 商业镜像限制)* | 内部自用通常无碍；修改 AGPL 源码并对外提供网络服务时需遵守开源传染条款 |
| **Open-Core（本地核心开源 + 商业云）** | [Storybook](https://github.com/storybookjs/storybook) + Chromatic、[Widgetbook](https://github.com/widgetbook/widgetbook) *(MIT 核心)*、[Bit](https://github.com/teambit/bit) *(Apache-2.0 CLI)* | 本地工具与静态导出完全免费，云端托管/视觉审查/企业协作平台收费 |
| **纯商业 SaaS / 闭源引擎（区分排除）** | Zeroheight、Supernova、Backlight.dev、Mintlify、Redocly 商业版、StackBlitz WebContainers 引擎 | 如要求完全自主可控与内网离线自托管，需排除此类方案 |

### 2. 已归档 / 停更 / 功能阉割避坑提醒
* [**Preview.js**](https://github.com/fwouts/previewjs)：作者已标注停止维护（unmaintained），新项目不再建议重度绑定。
* [**Pattern Lab**](https://github.com/pattern-lab/patternlab-node) / [**Fractal**](https://github.com/frctl/fractal) / **Docz** / [**`trpc-panel`**](https://github.com/iway1/trpc-panel)：核心仓库已归档或长期停滞（tRPC 场景请改用社区维护分支 [**`trpc-ui`**](https://github.com/Aeolun/trpc-ui)）。
* **Redoc 开源版**：界面虽美观，但**开源版只支持静态阅读，不支持在线 Try it out 交互**（交互功能在商业版 Redocly 中）。既要免费开源又要高颜值交互，直接选 [**Scalar**](https://github.com/scalar/scalar)。

---

## 三、 前端开源交互方案全览（不限框架）

### 1. 文档站主导型（最贴近 Naive UI / Element Plus / Ant Design 官网）

* [**Astro Starlight**](https://github.com/withastro/starlight)（**MIT**）：**跨框架最优解**。依托 Astro 孤岛架构（Islands），允许在同一页面内同时混用 React、Vue、Svelte、Solid、Web Components 交互组件且零多余前端 JS 体积，特别适合多框架组件库或技术栈混杂的团队。
* [**VitePress**](https://github.com/vuejs/vitepress)（**MIT**）：**Element Plus 官网同款底座**。搭配 [`@vitepress-demo-preview/plugin`](https://www.npmjs.com/package/@vitepress-demo-preview/plugin)（或 [`vitepress-demo-plugin`](https://www.npmjs.com/package/vitepress-demo-plugin)）渲染可折叠源码卡片，再配合 Vue 官方的 [**`@vue/repl`**](https://github.com/vuejs/repl)（MIT）实现「一键在 Playground 打开编辑」，Vue 生态体验无出其右。
* [**Rspress**](https://github.com/web-infra-dev/rspress)（**MIT**）：字节 Web Infra 团队基于 Rust/Rsbuild 打造的文档框架，构建速度极快。最大亮点是官方直接提供 **`@rspress/plugin-preview`**（内联/iframe 交互预览卡片）和 **`@rspress/plugin-playground`**（左侧编辑代码、右侧实时渲染），React 团队开箱即用。
* [**Fumadocs**](https://github.com/fuma-nama/fumadocs)（**MIT**）：当前开源文档站里的**颜值标杆**（类 shadcn/ui、Stripe 风格），基于 React/MDX，支持 Next.js / Vite / TanStack Start，且官方直接打通了前端 MDX 与后端 `fumadocs-openapi`。
* [**dumi**](https://github.com/umijs/dumi)（**MIT**）：**Ant Design 官方同款**。专为 React 组件研发而生，自带 Demo 卡片、源码展开、TypeScript Props API 表格自动提取和移动端预览壳。
* [**Docusaurus**](https://github.com/facebook/docusaurus)（**MIT**）：Meta 开源的企业级成熟框架，**多版本文档快照（v1/v2/v3）与国际化流程最完善**，内置 `@docusaurus/theme-live-codeblock` 支持实时编辑代码块。

### 2. 组件隔离工作台型（偏研发调试、边界状态与 QA 验收）

* [**Storybook**](https://github.com/storybookjs/storybook)（**MIT**）：跨框架王者（React / Vue / Angular / Svelte / Web Components / React Native），插件生态最全（交互测试、无障碍 a11y、Mock、Design Tokens）。
* [**Ladle**](https://github.com/tajo/ladle)（**MIT**）：Uber 开源的 React 轻量替代品，基于 Vite 且兼容 Storybook 的 CSF 语法，启动与打包速度提升一个数量级。
* [**Histoire**](https://github.com/histoire-dev/histoire)（**MIT**）：Vue 核心团队成员出品，基于 Vite，写法原生贴合 Vue SFC（同时支持 Svelte），Vue 团队嫌 Storybook 太重时的首选。
* [**React Cosmos**](https://github.com/react-cosmos/react-cosmos)（**MIT**）：专注组件沙盒（Fixture）与状态隔离调试，支持 React 与 React Native。
* [**Playroom**](https://github.com/seek-oss/playroom)（**MIT**）：Seek 开源的多视口实时 JSX 组合演练场，写一段组件组合代码即可同屏预览手机/平板/桌面多种宽度和主题，非常适合设计系统验收。
* **跨端与服务端模板补充**：Flutter 生态用 [**Widgetbook**](https://github.com/widgetbook/widgetbook)（MIT）；Ruby on Rails ViewComponent 生态用 [**Lookbook**](https://github.com/lookbook-hq/lookbook)（MIT）。

### 3. 可嵌入文档站的浏览器端代码沙盒（纯 npm 包 / 多语言 SDK 交互）

* [**LiveCodes**](https://github.com/live-codes/livecodes)（**MIT**）：**跨语言首选**。纯客户端运行、无需后端，支持 90+ 语言（JS/TS、React/Vue/Svelte、Python via Pyodide、Go/Rust/WASM、SQL 等），支持直接导入 npm 包并以 iframe/SDK 方式嵌入任意文档站。
* [**Sandpack**](https://github.com/codesandbox/sandpack)（**Apache-2.0**）：CodeSandbox 开源的浏览器端完整虚拟文件系统沙盒，支持安装真实 npm 依赖、多文件联动编辑与 Console 输出，适合演示复杂工程级 JS/TS npm 包。
* [**Vitest UI**](https://github.com/vitest-dev/vitest)（**MIT**）：面向**开发期本地调试**纯 npm 逻辑包的可视化控制台，提供用例树、模块依赖图与热更新结果面板。

---

## 四、 后端开源交互方案全览（不限语言）

### 1. HTTP / REST API（契约标准：OpenAPI 3.0 / 3.1）

| 方案 | 协议 | 特点与多语言接入方式 |
| :--- | :--- | :--- |
| [**Scalar**](https://github.com/scalar/scalar) | MIT | **当前颜值与交互体验第一**。自带左侧分组、参数 Schema 说明、多语言调用代码生成（curl/JS/Python/Go/Java/Rust 等）及一键 **Test Request** 在线发请求；可零改造挂载到几乎所有语言生态：<br>• **Python**：FastAPI 原生 OpenAPI + Scalar<br>• **Go**：[**Huma**](https://github.com/danielgtaylor/huma)（MIT，内置 Scalar/Stoplight）或 Swaggo + Scalar<br>• **Rust**：[**`utoipa`**](https://github.com/juhaku/utoipa)（MIT/Apache-2.0）+ `utoipa-scalar`<br>• **Node/TS**：Hono (`@hono/zod-openapi`) / Elysia / NestJS + Scalar 中间件<br>• **Java**：SpringDoc + Scalar |
| [**`fumadocs-openapi`**](https://github.com/fuma-nama/fumadocs) / [**`vitepress-openapi`**](https://github.com/enzonotario/vitepress-openapi) / [**`docusaurus-openapi-docs`**](https://github.com/PaloAltoNetworks/docusaurus-openapi-docs) | MIT | **文档站原生融合路线**。直接把 OpenAPI 规范渲染成与主文档站完全统一风格的交互页面，实现「指南 + 组件 + API 调试」共用一套侧边栏、主题与全局搜索。 |
| [**Stoplight Elements**](https://github.com/stoplightio/elements) | Apache-2.0 | 以 Web Component / React 组件形态提供现代 OpenAPI 文档与调试器，适合直接嵌进已有门户。 |
| [**Knife4j**](https://github.com/xiaoymin/knife4j) | Apache-2.0 | **Java / Spring Boot 国内内网首选**。在 Swagger/OpenAPI 基础上做了大量面向国内研发习惯的增强（离线文档导出、动态参数、接口分组搜索、个性化配置）。 |
| [**Swagger UI**](https://github.com/swagger-api/swagger-ui) | Apache-2.0 | 最经典、兼容性最广的标准件，但默认视觉偏传统，更适合内部联调而非对外官网。 |
| [**Prism**](https://github.com/stoplightio/prism) *(辅助 Mock)* | Apache-2.0 | **零后端交互利器**：只需喂入一份 OpenAPI JSON/YAML 即可启动动态 Mock Server，让前端交互文档在不部署真实业务数据库的情况下也能发请求、拿符合 Schema 的响应。 |

### 2. RPC、GraphQL 与事件驱动接口（gRPC / GraphQL / tRPC / AsyncAPI）

* **gRPC（Go / Java / Rust / C++）**：[**gRPC UI**](https://github.com/fullstorydev/grpcui)（MIT）基于 Server Reflection 或 `.proto` 文件自动生成交互式 Web 表单。若在架构设计初期，也可考虑 [ConnectRPC](https://connectrpc.com/)（Apache-2.0），一份 Protobuf 同时兼容 gRPC 与标准 HTTP/JSON，网页直接调试门槛更低。
* **GraphQL**：[**GraphiQL**](https://github.com/graphql/graphiql)（MIT）或 [**GraphQL Yoga**](https://github.com/graphql-hive/graphql-yoga)（MIT，内置交互式探索器），自带 Schema 文档树与查询自动补全。
* **Node / TS 全栈 RPC**：[**tRPC UI**](https://github.com/Aeolun/trpc-ui)（MIT）直接解析 tRPC Router 与 Zod Schema，自动长出「左侧函数目录 + 右侧校验表单」，调用后端函数体验最像「后端版 Storybook」。
* **事件驱动 / 异步消息（WebSocket / Kafka / MQTT / Webhook）**：[**AsyncAPI Studio**](https://github.com/asyncapi/studio)（Apache-2.0）与 AsyncAPI React 组件，用于可视化展示订阅频道（Channels）、消息载荷 Schema 与双向事件契约，补齐 OpenAPI 在异步推送场景下的盲区。
* **全栈后端开发台**：[**Encore**](https://github.com/encoredev/encore)（MPL-2.0）为 Go / TypeScript 后端内置本地 Dev Dashboard（API Explorer + 实时 Trace + 服务拓扑图）。

### 3. 非 HTTP 的纯后端包 / 算法库 / 内部工具脚本

如果交付物不是 HTTP 接口，而是 **PyPI 包、Go Module、Rust Crate、Maven 包或运维脚本**，有 3 条开源交互路径：

1. **浏览器 WASM 化（零服务器、零安全风险）**
   * Python 库：[**Marimo**](https://github.com/marimo-team/marimo)（Apache-2.0）支持 `marimo export html-wasm` 导出纯静态网页，浏览器借助 Pyodide 本地跑 Python；也可用 Gradio Lite。
   * Rust / Go / C++ 库：将核心演示函数编译为 WebAssembly，嵌入前端文档站卡片或 [**LiveCodes**](https://github.com/live-codes/livecodes) 直接调用。
2. **Function-to-UI 框架（有后端容器，适合重计算/访问 DB/模型推理）**
   * Python 生态：[**Gradio**](https://github.com/gradio-app/gradio)（Apache-2.0，几行代码把任意 Python 函数包装成带控件、文件上传与 JSON/图像对比的交互页，可 iframe 嵌入任意文档站）、[**Streamlit**](https://github.com/streamlit/streamlit)（Apache-2.0）、[**NiceGUI**](https://github.com/zauberzeug/nicegui)（MIT）。
   * 多语言生态（TS / Python / Go / Rust / Bash）：[**Windmill**](https://github.com/windmill-labs/windmill)（AGPL-3.0 核心），自托管工作台，自动解析函数入参签名生成交互表单与日志面板，适合做企业内部后端工具门户。
3. **通用多语言在线代码沙盒（类 Go/Rust Playground）**
   * [**Piston**](https://github.com/engineer-man/piston)（MIT）或 [**Judge0**](https://github.com/judge0/judge0)（GPL-3.0）：开源多语言远程执行引擎，容器/资源硬隔离；前端文档站放一个编辑器点击 Run 即可在线跑几十种后端语言并回显终端输出。

---

## 五、 七大应用场景深度拆解（适用性、优缺点与避坑点）

### 场景 1：对外开源 UI 组件库官网（对标 Naive UI / Element Plus / Ant Design）
* **推荐组合**：Vue 选 **VitePress + Demo 预览插件 + `@vue/repl`**；React 选 **Rspress / dumi / Fumadocs**；多框架选 **Astro Starlight**。
* **适用性**：对外获客、开发者查阅文档与上手试用，极度适合纯静态托管（Cloudflare Pages / Vercel / GitHub Pages）。
* **优点**：阅读动线流畅、SEO 极佳、纯静态零运维成本、Markdown 与 Demo 一体化维护。
* **缺点**：不适合做上百个边界 Props 的自动化穷举测试与视觉回归拦截。
* **专属注意事项**：
  1. **CSS 样式污染**：文档站全局排版样式（如 Tailwind Preflight）极易冲乱组件 Demo，需启用 CSS 隔离或 iframe 预览模式。
  2. **SSG/SSR 报错**：组件内部直接访问 `window`/`document`/`ResizeObserver` 会在静态构建期崩溃，必须包裹客户端渲染边界（如 `<ClientOnly>`）。
  3. **Playground 版本映射**：`@vue/repl` 等在线演练场默认拉取已发布的公网包版本，开发分支预览需配置好本地产物映射。

### 场景 2：对外开源纯 npm 包 / 多语言 SDK 官网（无 UI）
* **推荐组合**：任意文档站 + [**LiveCodes**](https://github.com/live-codes/livecodes)（多语言/轻单文件）或 [**Sandpack**](https://github.com/codesandbox/sandpack)（多文件 npm 工程）；TS 库额外搭配 [**Twoslash**](https://github.com/twoslashes/twoslash) 悬停类型展示。
* **适用性**：校验库、加密/编解码库、日期/格式化库、解析器、状态机、无头逻辑库。
* **优点**：用户免安装即可在浏览器改代码验证输入输出，还能通过分享链接极大简化 Issue 最小复现。
* **缺点**：浏览器沙盒初始化有加载耗时；无法直接跑依赖本地原生 C++ Addon 或操作本地磁盘的 Node 包。
* **专属注意事项**：
  1. **懒加载沙盒**：严禁在单个长页面里默认同时挂载多个 Sandpack/LiveCodes 实例，会导致浏览器内存暴涨；务必改为进入视口或点击「在线试玩」后再初始化。
  2. **死循环防护**：关闭「每输入一个字符立即执行」，改为防抖或手动点击 Run，防止用户写错循环卡死主线程。

### 场景 3：企业内部前端设计系统 & 研发/设计协同平台
* **推荐组合**：跨框架生态选 [**Storybook**](https://github.com/storybookjs/storybook)；追求极速选 [**Histoire**](https://github.com/histoire-dev/histoire)（Vue）或 [**Ladle**](https://github.com/tajo/ladle) / [**React Cosmos**](https://github.com/react-cosmos/react-cosmos)（React）；开源视觉回归搭配 Playwright 截图对比或 [**Lost Pixel**](https://github.com/lost-pixel/lost-pixel)（MIT）。
* **适用性**：中大型研发团队、组件数 > 30、有设计规范走查与 CI 视觉回归刚需。
* **优点**：完全脱离业务路由和后端接口隔离开发；Controls 面板让设计师/QA 直接调参验证空态、超长文本、暗黑模式和无障碍（a11y）。
* **缺点**：偏向内部工程画布，对外当产品官网显得生硬；Storybook 升级与插件冲突治理成本较高。
* **专属注意事项**：
  1. **全局上下文封装**：业务组件常依赖 Router、Store、权限、国际化 Provider，必须抽离统一 Decorator，避免每个 Story 写几十行重复样板代码。
  2. **双轨源码复用**：若同时维护工作台与对外文档站，Demo 源码应独立存放并被两边共同 `import`，杜绝两处同步。

### 场景 4：对外开放平台 / SaaS OpenAPI 开发者门户（对标 Stripe Docs）
* **推荐组合**：独立高颜值 API 门户选 [**Scalar**](https://github.com/scalar/scalar)；指南 + API 一体化选 **Fumadocs + `fumadocs-openapi`** 或 **Docusaurus + `docusaurus-openapi-docs`**；零后端演示搭配 [**Prism**](https://github.com/stoplightio/prism)。
* **适用性**：SaaS 开放 API、支付/云服务平台、对外提供 HTTP 服务的开源项目。
* **优点**：严格基于 OpenAPI 单一契约生成，覆盖多语言调用代码与在线请求，显著降低外部集成门槛。
* **缺点**：交互体验完全取决于后端 OpenAPI 规范的质量——若缺少字段注释、`example` 示例值和错误响应定义，生成出的交互页依然难用。
* **专属注意事项**：
  1. **CORS 与密钥边界**：在线调试线上接口需要处理跨域白名单或同域代理；用户填写的 API Key 只能存内存/`sessionStorage`，绝不能经过不可信第三方代理。
  2. **防误操作生产数据**：Try it out 默认应指向 **Prism Mock Server** 或**只读沙盒环境（Sandbox）**，并用显眼的切换栏区分测试/生产环境。

### 场景 5：公司内部微服务 API / RPC 联调与接口资产中心
* **推荐组合**：REST 选 [**Scalar**](https://github.com/scalar/scalar) 或 [**Knife4j**](https://github.com/xiaoymin/knife4j)（Java/Spring）；gRPC 选 [**gRPC UI**](https://github.com/fullstorydev/grpcui)；GraphQL 选 [**GraphiQL**](https://github.com/graphql/graphiql)；Node/TS RPC 选 [**tRPC UI**](https://github.com/Aeolun/trpc-ui)。
* **适用性**：微服务前后端高频联调、多协议混合架构、企业内网研发环境。
* **优点**：与后端代码同生命周期，改完代码刷新即见最新字段，彻底根治「手写 Wiki 永远过时」。
* **缺点**：天然分散在各个微服务进程上，跨服务的全局搜索、聚合导航与统一登录态透传需要额外建设网关或文档聚合层。
* **专属注意事项**：
  1. **生产环境强制禁用**：`/openapi.json`、Scalar/Swagger 调试页、gRPC Reflection、GraphiQL 内省（Introspection）在生产环境**必须关闭或严格收口到内网鉴权后**，避免泄露系统内部接口拓扑。
  2. **内网完全离线可用**：断网验证一遍，确保 UI 静态资源本地打包内置，不依赖 unpkg / jsDelivr / Google Fonts 等公网 CDN。

### 场景 6：AI / 算法模型 / 数据科学 / 非 HTTP 后端工具包展示
* **推荐组合**：纯静态轻计算选 [**Marimo (HTML-WASM)**](https://github.com/marimo-team/marimo) / **Rust & Go WASM**；重算力 Python 包选 [**Gradio**](https://github.com/gradio-app/gradio) / [**Streamlit**](https://github.com/streamlit/streamlit)；多语言内部函数门户选 [**Windmill**](https://github.com/windmill-labs/windmill)；通用多语言在线跑代码选 [**Piston**](https://github.com/engineer-man/piston)。
* **适用性**：开源 AI/算法效果演示、科研复现、把内部运维/数据脚本安全开放给产品或运营自助触发。
* **优点**：后端/算法工程师零前端成本即可交付带文件上传、滑块、图表和日志回显的交互页面。
* **缺点**：WASM 方案受限于浏览器内存与算力；容器方案需要运维服务器、GPU/CPU 队列及并发限流。
* **专属注意事项**：
  1. **RCE 沙盒安全底线**：允许用户自由输入后端代码并执行时，**能用 WASM 在浏览器跑就绝不上服务端**；必须上服务端执行时，务必通过 Piston/Judge0 + 断网容器 + 只读文件系统 + CPU/内存/超时硬限额隔离，严禁手写裸 `eval`/`subprocess`。
  2. **算力防刷与成本封顶**：背后调用昂贵推理或大模型 API 时，必须做排队限流或支持用户自带 Key（BYOK）。

### 场景 7：全栈 / Monorepo 统一开发者门户（前端组件 + npm SDK + 后端 API 一站集成）
* **推荐组合**：
  * 现代化高颜值：**Fumadocs**（主站 + React 组件 MDX）+ **LiveCodes/Sandpack**（SDK 试玩）+ **`fumadocs-openapi` / Scalar**（后端 API）
  * Vue / 多框架通吃：**VitePress** 或 **Astro Starlight** + **Demo 预览插件** + **LiveCodes** + **`vitepress-openapi` / Scalar**
* **适用性**：大型全栈开源项目、企业基础架构部统一开发者中心（Developer Hub）。
* **优点**：统一域名、统一导航、统一视觉品牌和统一本地全文检索（如 Pagefind / Orama / 内置 BM25）。
* **缺点**：耦合度升高，任意子模块依赖冲突都可能卡住整站构建，对 Monorepo 编排和 CI 缓存要求更高。
* **专属注意事项**：
  1. **构建拆分与增量缓存**：重型在线 Playground 建议独立子包或独立子域名部署，避免每次改一行文字就重新打包全量沙盒。
  2. **搜索结果权重控制**：自动生成的几百个 OpenAPI 接口页容易在站内搜索中淹没核心教程文章，需为文档类别配置检索权重（指南 > 组件 > 底层接口 Schema）。

---

## 六、 最小可落地接入示例（前端 + 后端 + 零后端 Mock + WASM）

以下给出 4 段真实项目中可直接复用的最小配置，帮助快速验证选型：

### 1. 前端（React）：Rspress 几行配置开启交互预览与在线编辑
```ts
// rspress.config.ts
import { defineConfig } from 'rspress/config';
import { pluginPreview } from '@rspress/plugin-preview';
import { pluginPlayground } from '@rspress/plugin-playground';

export default defineConfig({
  root: 'docs',
  title: 'My UI & SDK Docs',
  plugins: [
    // 支持内联或 iframe 隔离渲染，防止文档样式污染组件
    pluginPreview({ iframeOptions: { position: 'follow' } }),
    pluginPlayground(),
  ],
});
```

### 2. 后端 REST（Node / TypeScript）：Hono 零改动挂载 Scalar 交互文档
```ts
// server.ts — 需安装 hono、@scalar/hono-api-reference
import { Hono } from 'hono';
import { Scalar } from '@scalar/hono-api-reference';

const app = new Hono();

// 1. 暴露由 Zod / 代码自动生成的 OpenAPI 3.1 JSON
app.get('/openapi.json', (c) => c.json(openApiSpec));

// 2. 仅在非生产环境或内网鉴权后暴露 Scalar 交互式门户
if (process.env.NODE_ENV !== 'production') {
  app.get('/docs', Scalar({ url: '/openapi.json', theme: 'kepler' }));
}
```

### 3. 后端 REST（Python）：FastAPI 替换默认 Swagger 为 Scalar
```python
# main.py — 需安装 fastapi、scalar-fastapi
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

### 4. 零后端 API Mock 与纯静态 Python WASM 演示
```bash
# 仅凭一份 openapi.yaml 启动动态 Mock Server，让 Scalar / Fumadocs 无需数据库即可交互
npx -y @stoplight/prism-cli mock ./openapi.yaml --port 4010

# 将 Python 交互脚本 / 算法包直接导出为纯静态 WASM 网页（浏览器本地跑 Python，零后端成本）
marimo export html-wasm ./demo.py -o ./dist/playground --mode run
```

---

## 七、 CI/CD 自动化流水线与 AI / Agent 友好演进

### 1. 单一数据源（Single Source of Truth）部署拓扑

为了彻底避免「代码改了、文档和 Demo 没同步」，生产级团队通常按如下 CI/CD 流水线打通前后端：

```mermaid
flowchart LR
    FE_SRC["前端组件 / npm 包源码"] -->|"Demo 直接 import + AST 提取 Props"| CI["CI 自动构建"]
    BE_SRC["后端代码 (Zod / Pydantic / Go / Rust)"] -->|"自动导出 OpenAPI / Proto / AsyncAPI"| CI

    CI -->|"SSG + Pagefind / BM25 索引"| CDN["静态文档门户 (Cloudflare Pages / Vercel / 内网 Nginx)"]
    CI -->|"输出 llms.txt & llms-full.txt"| AI["AI Coding Agents / IDE MCP"]
    CI -->|"OpenAPI 同步"| MOCK["Prism Mock / 独立 Sandbox 后端"]

    CDN -.->|"浏览器端 Try it out 请求"| MOCK
```

> 静态文档站的免费托管与本地零后端搜索构建细节，可参考同站指南：[静态站点与免费托管选型](../dev/static-site-blog.md) 与 [Astro + BM25 静态博客实践](./astro-bm25-static-blog.md)；若后端沙盒或容器需要免费运行环境，可参考 [Serverless 与容器托管选型](../dev/serverless-containers.md)。

### 2. 面向 AI Coding Agent 的双栖门户（`llms.txt` + MCP）

现代开发者门户的服务对象已经从「纯人类阅读」扩展到「**人类交互试玩 + AI Agent 自动检索与调用**」。建议在选型时同步开启以下两项低成本能力：

* **自动生成 `llms.txt` / `llms-full.txt`**：
  * Rspress 使用官方 `@rspress/plugin-llms`；
  * VitePress 使用社区 [`vitepress-plugin-llms`](https://www.npmjs.com/package/vitepress-plugin-llms)；
  * Fumadocs 原生支持为每个 MDX 页面提供纯 Markdown / LLMs 文本路由；
  * Scalar 与 OpenAPI 契约天然结构化，可直接向 LLM 提供精简的接口上下文。
* **将文档与 API 暴露为 MCP Server**：对开放平台或中大型组件库，可基于同一份 OpenAPI JSON 与 Markdown 索引顺手封装一个只读 Docs MCP Server，让开发者在 IDE 里直接让 Agent 查询组件 Props、生成符合当前版本的调用代码。

---

## 八、 主流开源方案横向优缺点总表

| 类别 | 工具 | 协议 | 最适合什么场景 | 核心优点 | 主要短板 / 限制 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **前端文档站** | [**VitePress**](https://github.com/vuejs/vitepress) | MIT | Vue 组件库 / 通用文档 | Element Plus 同款、极速轻量、Demo 插件成熟 | 非 Vue 框架组件集成不如 Vue 原生顺滑 |
| **前端文档站** | [**Rspress**](https://github.com/web-infra-dev/rspress) | MIT | React 组件库 / 现代文档 | Rust 构建极快，官方内置 preview & playground | 第三方生态体量小于 VitePress / Docusaurus |
| **前端文档站** | [**Fumadocs**](https://github.com/fuma-nama/fumadocs) | MIT | 高颜值全栈开发者门户 | 视觉顶尖，原生打通前端 MDX 与后端 OpenAPI | 偏现代 React/Tailwind 技术栈，定制有学习成本 |
| **前端文档站** | [**Astro Starlight**](https://github.com/withastro/starlight) | MIT | 多框架组件库 / 跨技术栈 | 原生同页混跑 React/Vue/Svelte，零冗余 JS | 组件 Demo 卡片需少量自封装或引入社区插件 |
| **前端文档站** | [**dumi**](https://github.com/umijs/dumi) | MIT | React 组件库专精 | Ant Design 同款，TS API 表格自动提取最强 | 深度绑定 Umi/React 体系，偏重 |
| **前端文档站** | [**Docusaurus**](https://github.com/facebook/docusaurus) | MIT | 企业级多版本文档站 | 版本快照与 i18n 体系最稳健 | 默认 UI 偏传统，构建速度逊于 Vite/Rust 系 |
| **组件工作台** | [**Storybook**](https://github.com/storybookjs/storybook) | MIT | 跨框架组件开发与 QA | 插件、测试、a11y、设计协同生态无敌 | 依赖重、升级成本高、视觉不像对外官网 |
| **组件工作台** | [**Histoire**](https://github.com/histoire-dev/histoire) / [**Ladle**](https://github.com/tajo/ladle) | MIT | Vue / React 轻量工作台 | Vite 驱动秒开，心智负担极低 | 插件生态规模远小于 Storybook |
| **浏览器沙盒** | [**LiveCodes**](https://github.com/live-codes/livecodes) | MIT | 多语言工具库在线试玩 | 纯前端跑 90+ 语言、零后端、MIT 协议 | 复杂多文件工程管理不如 Sandpack |
| **浏览器沙盒** | [**Sandpack**](https://github.com/codesandbox/sandpack) | Apache-2.0 | 工程级 JS/TS npm 包试玩 | 完整虚拟文件系统，支持安装真实 npm 依赖 | 仅限前端生态，初始加载体积偏大 |
| **后端 API** | [**Scalar**](https://github.com/scalar/scalar) | MIT | 现代 REST OpenAPI 门户 | 当前颜值与交互最佳、全语言通吃、内置代理 | 仅面向 OpenAPI（不覆盖 gRPC/GraphQL） |
| **后端 API** | [**Knife4j**](https://github.com/xiaoymin/knife4j) | Apache-2.0 | Java / Spring Boot 内网 | 贴合国内 Java 团队习惯，增强调试与离线导出强 | 强绑定 Java 生态，视觉风格偏传统后台 |
| **后端 API** | [**Stoplight Elements**](https://github.com/stoplightio/elements) | Apache-2.0 | 老站点嵌入式 API 文档 | Web Component 形态，易嵌进任意已有页面 | 主题深度定制灵活度不如 Scalar / Fumadocs |
| **后端 RPC / 异步** | [**tRPC UI**](https://github.com/Aeolun/trpc-ui) / [**gRPC UI**](https://github.com/fullstorydev/grpcui) / [**GraphiQL**](https://github.com/graphql/graphiql) / [**AsyncAPI Studio**](https://github.com/asyncapi/studio) | MIT / Apache-2.0 | 非 REST 与事件驱动协议 | 贴合协议原生类型系统与异步频道契约，零手写表单 | 各自只服务单一协议，多协议需并行部署 |
| **后端函数** | [**Gradio**](https://github.com/gradio-app/gradio) / [**Marimo**](https://github.com/marimo-team/marimo) | Apache-2.0 | Python 算法 / 数据 / AI 包 | 极低代码出交互页，Marimo 可导出纯静态 WASM | 强绑定 Python 生态 |
| **后端函数** | [**Windmill**](https://github.com/windmill-labs/windmill) | AGPL-3.0 | 多语言企业内部工具门户 | TS/Python/Go/Rust/Bash 函数签名自动生成表单 | 需部署数据库与容器平台；对外商业服务注意 AGPL 条款 |
| **通用沙盒** | [**Piston**](https://github.com/engineer-man/piston) | MIT | 多语言在线代码运行后端 | MIT 协议、支持几十种语言、隔离机制完善 | 需自维算力服务器并自行搭配前端编辑器 UI |

---

## 九、 跨场景工程落地检查清单

上线前建议逐条核对以下 6 项通用工程底线：

1. **单一数据源（Single Source of Truth）**：前端 Demo 直接读取真实源码文件、Props 由 AST 提取；后端 OpenAPI/Proto/AsyncAPI 从代码注解或 Schema 自动导出，CI 阶段校验 Schema 变更并自动触发文档构建，杜绝手动复制代码导致文档腐化。
2. **协议合规审查**：优先选择 **MIT / Apache-2.0**；引入 **AGPL-3.0**（如 Windmill）或 **GPL-3.0**（如 Judge0）前，确认是否会修改源码并对外提供商业网络服务。
3. **内网与离线可用性**：面向内网部署前务必断网验证，排查是否存在写死的 Google Fonts、unpkg、jsDelivr、Algolia 等外部服务依赖；站内检索优先采用零外部依赖的本地静态索引（如 [**Pagefind**](https://github.com/CloudCannon/pagefind) *(MIT)*、[**Orama**](https://github.com/oramasearch/orama) *(Apache-2.0)*、VitePress 内置搜索；需要自托管服务端搜索时可选 [**Meilisearch**](https://github.com/meilisearch/meilisearch) *(MIT)*）。
4. **安全隔离红线**：
   * 后端在线调试默认隔离生产写库（优先 **Prism Mock** 或独立沙盒环境）。
   * 生产环境禁用内部 API/RPC 调试入口与元数据反射，或置于内网 SSO 鉴权之后。
   * 任意代码执行遵循「**客户端 WASM 优先，必须服务端则容器强隔离 + 断网 + 超时限流**」。
5. **性能与移动端体验**：长页面多个交互 Demo 务必懒加载；验证窄屏移动端下代码区与预览区的上下折行布局，避免横向溢出。
6. **多版本生命周期**：如果项目需要同时维护 `v1` / `v2` 多个大版本，选型初期就要确认文档站是否支持多版本快照（如 Docusaurus 原生多版本，或通过 CI 将不同 Git Tag 构建产物部署至 `/v1/`、`/v2/` 子路径）。

---

## 十、 前后端独立搭配速查矩阵

| 核心诉求 | 前端独立选型 | 后端独立选型 |
| :--- | :--- | :--- |
| **极致颜值 + 现代化开发者门户** | [**Fumadocs**](https://github.com/fuma-nama/fumadocs)（或 [**Astro Starlight**](https://github.com/withastro/starlight)） | [**Scalar**](https://github.com/scalar/scalar)（或 **`fumadocs-openapi`** 融为一体） |
| **最像 Element Plus / Naive UI（Vue 栈）** | [**VitePress**](https://github.com/vuejs/vitepress) + Demo 插件 + [**`@vue/repl`**](https://github.com/vuejs/repl) | [**Scalar**](https://github.com/scalar/scalar) 或 [**`vitepress-openapi`**](https://github.com/enzonotario/vitepress-openapi) |
| **React 组件库最省事开箱即用** | [**Rspress**](https://github.com/web-infra-dev/rspress)（或 [**dumi**](https://github.com/umijs/dumi)） | [**Scalar**](https://github.com/scalar/scalar) / [**tRPC UI**](https://github.com/Aeolun/trpc-ui) / [**Knife4j**](https://github.com/xiaoymin/knife4j) |
| **多框架组件 + 纯 npm SDK 混展** | [**Astro Starlight**](https://github.com/withastro/starlight) + [**LiveCodes**](https://github.com/live-codes/livecodes) / [**Sandpack**](https://github.com/codesandbox/sandpack) | [**Scalar**](https://github.com/scalar/scalar)（HTTP）+ [**gRPC UI**](https://github.com/fullstorydev/grpcui)（gRPC） |
| **研发期深度调试 + 视觉回归 QA** | [**Storybook**](https://github.com/storybookjs/storybook) / [**Histoire**](https://github.com/histoire-dev/histoire) / [**Ladle**](https://github.com/tajo/ladle) + [**Lost Pixel**](https://github.com/lost-pixel/lost-pixel) | [**Prism**](https://github.com/stoplightio/prism) Mock + [**Scalar**](https://github.com/scalar/scalar) |
| **非 HTTP 算法库 / 内部后端函数** | 文档站嵌 [**LiveCodes**](https://github.com/live-codes/livecodes) / WASM 卡片 | Python 用 [**Marimo**](https://github.com/marimo-team/marimo) / [**Gradio**](https://github.com/gradio-app/gradio)；多语言用 [**Windmill**](https://github.com/windmill-labs/windmill) 或 [**Piston**](https://github.com/engineer-man/piston) |
