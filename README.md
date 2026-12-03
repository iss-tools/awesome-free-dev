<div align="center">
  <img src="./assets/banner.svg" alt="Awesome Free Dev Banner" width="100%" />

  <h1>Awesome Free Dev</h1>

  <p>
    <strong>中文</strong> | <a href="./README.en.md">English</a> · 在线访问：<a href="https://aibyte.me/">https://aibyte.me/</a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Providers-91-4f46e5?style=flat-square" alt="91 Providers" />
    <img src="https://img.shields.io/badge/Comparisons-12-059669?style=flat-square" alt="12 Comparisons" />
    <img src="https://img.shields.io/badge/Site-Astro%205%20SSG-0284c7?style=flat-square" alt="Astro 5 SSG" />
    <img src="https://img.shields.io/badge/Search-Client%20BM25-7c3aed?style=flat-square" alt="Client BM25 Search" />
    <img src="https://img.shields.io/badge/Docs-ZH%20%2F%20EN-18181b?style=flat-square" alt="Bilingual ZH/EN" />
    <img src="https://img.shields.io/badge/Code-MIT-0969da?style=flat-square" alt="Code: MIT" />
    <img src="https://img.shields.io/badge/Content-CC%20BY--NC--SA%204.0-d97706?style=flat-square" alt="Content: CC BY-NC-SA 4.0" />
    <img src="https://img.shields.io/badge/CI%2FCD-GitHub%20Pages-24292f?style=flat-square" alt="GitHub Pages" />
  </p>
</div>

面向独立开发者、开源作者与中小型项目的**主流云厂商及开发者服务免费额度（Free Tier）整理手册与零成本方案比对指南**。目前已收录 **91 家**国内外高频开发与云服务厂商，以及 **12 篇**按功能领域划分的零成本方案比对与选型文档。

所有厂商文档均按统一结构整理，明确标注**是否需要绑卡、自动休眠策略、商用限制与超额计费风险**，并在对应服务位置附上官方定价与限额文档直链，便于快速查阅与核对最新政策。

---

## 项目简介与核心特性

- **双语全量文档库**：默认提供中文手册（`docs/zh/`）并完整同步英文版本（`docs/en/`），覆盖云平台、国内加速与 AI、前端托管/容器、数据库/向量库、推送/RTC、自动化工作流、安全/穿透、监控、地图等 **10 大技术分类**。
- **场景化方案比对**：不只是罗列额度，更通过 12 篇横向方案比对（`docs/*/dev/`）给出不同业务场景下的架构拓扑图（Mermaid）、配置模板与降级防刷指南。
- **零后端静态文档站（`app/`）**：仓库自带基于 Astro + Tailwind CSS 的现代静态站点生成器，自动解析 `README` 与 `docs/`：
  - 内置纯前端 **BM25 中英文全文检索**（首页居中框与顶部导航栏均可即时检索）。
  - 支持 **Dark / Light 主题切换**、免绑卡一键筛选与全量 SEO（`title`、`description`、`keywords`、`JSON-LD`、`hreflang`、`sitemap-index.xml`、双语 `rss.xml`）。
  - 集成 `.github/workflows/deploy.yml`，推送即通过 GitHub Actions 自动构建并发布至 GitHub Pages。

<p align="center">
  <img src="./assets/site-showcase.svg" alt="Documentation to Astro Static Site Pipeline" width="100%" />
</p>

---

## 目录索引

- [项目简介与核心特性](#项目简介与核心特性)
- [方案比对（docs/zh/dev）](#方案比对docszhdev)
- [1. 云平台与基础设施（国际）](#1-云平台与基础设施国际)
- [2. 国内云平台与边缘加速](#2-国内云平台与边缘加速)
- [3. 前端托管、容器、代码与 CI/镜像](#3-前端托管容器代码与-ci镜像)
- [4. 数据库、实时后端、向量库与文件/媒体存储](#4-数据库实时后端向量库与文件媒体存储)
- [5. 消息、实时通信、音视频与推送通知](#5-消息实时通信音视频与推送通知)
- [6. 搜索、Headless CMS、自动化工作流与定时任务](#6-搜索headless-cms自动化工作流与定时任务)
- [7. 认证、邮件、日志监控与内网穿透](#7-认证邮件日志监控与内网穿透)
- [8. AI 推理、算力、Agent 工具与模型托管](#8-ai-推理算力agent-工具与模型托管)
- [9. 地图、地理位置与 IP 归属](#9-地图地理位置与-ip-归属)
- [10. 密钥管理、代码安全与静态站点配套](#10-密钥管理代码安全与静态站点配套)
- [目录结构与本地开发](#目录结构与本地开发)
- [贡献指南与提交 PR 规范](#贡献指南与提交-pr-规范)
- [免责声明](#免责声明)

---

## 方案比对（`docs/zh/dev/`）

按功能类型整理的横向方案比对、组合架构与避坑清单（共 **12 篇**）：

| 功能领域 | 核心选型与方案内容 | 文档链接 |
| :--- | :--- | :--- |
| **全栈 Web 应用架构** | 非商用 MVP、可商用边缘 SaaS、国内访问友好、传统容器自托管 4 套完整蓝图与避坑清单 | [zero-cost-fullstack.md](./docs/zh/dev/zero-cost-fullstack.md) |
| **静态网站、博客与文档站** | Cloudflare Pages / Vercel / GitHub Pages / EdgeOne 托管 + Sanity CMS + Algolia 搜索 + Giscus 评论 + 零后端表单 | [static-site-blog.md](./docs/zh/dev/static-site-blog.md) |
| **数据库、缓存与向量库** | PostgreSQL（Neon/Supabase/Aiven）、MySQL（TiDB）、SQLite（Turso/D1）、NoSQL、Redis 与向量库选型及休眠避坑 | [database-selection.md](./docs/zh/dev/database-selection.md) |
| **无服务器、容器与免费 VPS** | 边缘 Isolate（Workers/Deno）、Serverless 容器（Cloud Run/Fly.io/Modal）、PaaS（Render/Zeabur）与 Oracle ARM VPS | [serverless-containers.md](./docs/zh/dev/serverless-containers.md) |
| **图床、对象存储与媒体加速** | Cloudflare R2、Backblaze B2 + CDN、Cloudinary、Sanity 四大方案对比与缓存防刷配置 | [free-image-hosting.md](./docs/zh/dev/free-image-hosting.md) |
| **用户认证与事务性邮件** | Clerk / Auth0 / Supabase / Appwrite 认证对比 + Resend / Brevo / Cloudflare Email Routing 域名邮箱收发方案 | [auth-and-email.md](./docs/zh/dev/auth-and-email.md) |
| **消息推送、实时通信与 RTC** | FCM / OneSignal / 极光推送、Novu / Knock 站内信、Ably / Pusher 实时通信、个人告警与 LiveKit / Agora / Mux 音视频 | [messaging-push-rtc.md](./docs/zh/dev/messaging-push-rtc.md) |
| **日志、报错与可观测性监控** | PostHog / Sentry 报错追踪、Axiom 500 GB 日志、Grafana Cloud 指标链路、UptimeRobot / Better Stack 探活与 Healthchecks | [observability-monitoring.md](./docs/zh/dev/observability-monitoring.md) |
| **定时任务、队列与自动化工作流** | cron-job.org / QStash 高频 Cron、Trigger.dev / Inngest 持久长任务、SQS / Queues 队列与 Make / Pipedream 编排 | [automation-cron-workflows.md](./docs/zh/dev/automation-cron-workflows.md) |
| **内网穿透、密钥与代码安全** | Cloudflare Tunnel / Tailscale / ngrok 穿透组网、Infisical / Doppler 密钥同步与 SonarQube / Snyk / Codecov CI 门禁 | [networking-tunnel-security.md](./docs/zh/dev/networking-tunnel-security.md) |
| **AI 大模型、算力与 Agent 工具** | 国际高速与国内直连免费 LLM / RAG 选型、GPU 算力、联网抓取、AI Gateway 三级降级与数据隐私红线 | [free-ai-api-guide.md](./docs/zh/dev/free-ai-api-guide.md) |
| **地图渲染、LBS 定位与 IP 归属** | Mapbox / 高德 / 腾讯位置服务选型、IPinfo Lite 无限查询与边缘请求头零成本定位、白名单防盗刷 | [maps-geo-ip.md](./docs/zh/dev/maps-geo-ip.md) |

---

## 1. 云平台与基础设施（国际）

| 厂商 | 核心免费亮点 | 关键限制 / 注意事项 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **Cloudflare** | CDN/DNS 不限流量、Pages 静态不限流、Workers 10 万次/天、R2 10 GB（免出站费）、D1 5 GB、Realtime 1 TB、Zero Trust 50 用户、Tunnel 免费 | R2 / Zero Trust 需绑卡；R2 超额按量计费 | [cloudflare.md](./docs/zh/providers/cloudflare.md) |
| **Google（GCP / Firebase / Gemini）** | Cloud Run 200 万次/月、Compute Engine `e2-micro`、BigQuery 1 TiB/月、Firebase Auth 5 万 MAU、FCM 免费推送、Gemini API、Colab | GCP 需绑卡且部分服务限美国特定区域；Gemini 免费层数据可能用于训练 | [google.md](./docs/zh/providers/google.md) |
| **AWS** | Lambda 100 万次/月、DynamoDB 25 GB、CloudFront 50 GB/月、SQS/SNS 100 万次/月、Cognito 1 万 MAU；新账号最高 $200 赠金 | 需绑卡；升级付费计划后超额自动计费，建议配置 Budgets 告警 | [aws.md](./docs/zh/providers/aws.md) |
| **Microsoft Azure** | Static Web Apps 100 GB/月、Container Apps 18 万 vCPU-秒/月、Functions 100 万次/月、SQL Database 10 库/32 GB、Cosmos DB、DevOps 5 用户 | 需绑卡；Container Apps 需设缩容至 0 避免超额；学生可免卡领 $100 | [azure.md](./docs/zh/providers/azure.md) |
| **Oracle Cloud（OCI）** | Ampere ARM 虚拟机（1,500 OCPU 时 + 9,000 GB 时/月）、2 台 AMD Micro VM、200 GB 块存储、2 个自治数据库、**10 TB/月出站流量** | 需绑卡审核较严；仅限 Home Region；长期极低负载存在闲置回收风险 | [oracle.md](./docs/zh/providers/oracle.md) |

---

## 2. 国内云平台与边缘加速

| 厂商 | 核心免费亮点 | 关键限制 / 注意事项 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **腾讯云（Tencent Cloud）** | EdgeOne 免费版不限流量/请求（含 CDN/DDoS/WAF/Pages）、DNSPod 免费解析、CloudBase 免费体验、免费产品体验馆 | 需实名认证；中国内地节点加速需域名已完成 ICP 备案 | [tencent-cloud.md](./docs/zh/providers/tencent-cloud.md) |
| **阿里云（Alibaba Cloud）** | 函数计算 FC 常态化免费（100 万次 + 40 万 GB-秒/月）、百炼 70+ 模型各 100 万免费 Token、ESA 免费版、高校学生 ¥300/年券 | 需实名认证；百炼免费 Token 90 天有效，务必开启「用完即停」 | [aliyun.md](./docs/zh/providers/aliyun.md) |

---

## 3. 前端托管、容器、代码与 CI/镜像

| 厂商 | 核心免费亮点 | 关键限制 / 注意事项 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **Vercel** | Hobby 计划 100 GB 带宽/月、Functions 100 万次/月（Fluid Compute 4 Active CPU 小时）、Blob 1 GB、5,000 次图像优化 | **严格禁止商用**；硬限额不扣费但超额会暂停 | [vercel.md](./docs/zh/providers/vercel.md) |
| **Netlify** | 统一月度积分制 **300 Credits/月**；预览部署、分支部署、构建分钟数与 Forms 表单提交均免费 | 生产部署每次消耗 15 Credits、带宽 20 Credits/GB，需留意发布频率 | [netlify.md](./docs/zh/providers/netlify.md) |
| **Render** | 静态站点 100 GB 带宽/月；动态 Web Service / Docker 共享 750 小时/月（512 MB RAM） | Web Service 闲置 15 分钟休眠（冷启动约 50 秒）；免费 Postgres 30 天过期 | [render.md](./docs/zh/providers/render.md) |
| **Railway** | 前 30 天免绑卡 $5 试用额度；长期 Free 计划每月 **$1 用量抵扣金**（按秒计费） | 需开启 App Sleeping 才能撑满低频使用；常驻服务建议升级 $5/月 Hobby | [railway.md](./docs/zh/providers/railway.md) |
| **Fly.io** | 未绑卡 $1 起步额度；绑卡 Free 计划每月 **$5 免费用量**（覆盖最多 3 台边缘 MicroVM 等资源） | 开启自动启停最省额度；避免误开收费专用 IPv4 | [fly-io.md](./docs/zh/providers/fly-io.md) |
| **Zeabur** | 免绑卡 Free 计划（约 1 vCPU / 512 MB RAM / 1 GB 存储 / 100 GB 带宽），中文体验友好、模板丰富 | 免费区部分重型服务与数据库受限；Developer 计划 $5/月起 | [zeabur.md](./docs/zh/providers/zeabur.md) |
| **Deno Deploy** | 全球 V8 边缘运行时：100 万请求/月、10 小时 Active CPU、150 GiB-小时内存、20 GiB 带宽、内置 KV 与 Cron | 单请求执行时长受限，适合边缘 API、SSR 与轻量转发 | [deno-deploy.md](./docs/zh/providers/deno-deploy.md) |
| **GitHub** | 无限公私仓库、公开仓库 Actions 与 Pages 免费、私有仓库 Actions 2,000 分钟/月、Codespaces 120 核小时/月、Copilot Free | 私有仓库 Pages 需 Pro；Codespaces 闲置磁盘占用 15 GB 额度 | [github.md](./docs/zh/providers/github.md) |
| **GitLab** | 无限公私仓库、10 GiB/项目、托管 CI 400 分钟/月（**自建 Runner 无限免费**）、Pages 与镜像库 | 私有群组限 5 名成员；托管 Runner 首次需防滥用验证 | [gitlab.md](./docs/zh/providers/gitlab.md) |
| **Docker Hub** | 无限公开镜像仓库、1 个私有仓库；登录后每 6 小时 **200 次拉取** | 未登录匿名 IP 仅约 10 次/小时，CI 环境务必先 `docker login` | [docker-hub.md](./docs/zh/providers/docker-hub.md) |

---

## 4. 数据库、实时后端、向量库与文件/媒体存储

| 厂商 | 核心免费亮点 | 关键限制 / 注意事项 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **Supabase** | 2 个活跃项目、PostgreSQL 500 MB、Auth 50,000 MAU、Storage 1 GB、Edge Functions 50 万次/月 | 连续 **7 天无活动自动暂停**，需手动恢复；无每日自动备份 | [supabase.md](./docs/zh/providers/supabase.md) |
| **Neon** | 100 个项目、每项目 1 GB 存储（共 20 GB）、100 CU-小时/月、自动缩容至零、支持数据库分支与 `pgvector` | 闲置 5 分钟挂起（新请求自动唤醒）；历史恢复保留 6 小时 | [neon.md](./docs/zh/providers/neon.md) |
| **TiDB Cloud** | 兼容 MySQL 的 Starter 免费层：最多 **5 个实例**，单实例 **5 GiB 行存 + 5 GiB 列存 + 5,000 万 RU/月** | 公共连接约 340 秒空闲超时，建议用 Serverless HTTP 驱动或连接池 | [tidb-cloud.md](./docs/zh/providers/tidb-cloud.md) |
| **Turso** | Serverless libSQL/SQLite：100 个库、5 GB 存储、**5 亿行读/月**、1,000 万行写/月、**无休眠无冷启动** | 按扫描行数计费，务必为查询建好索引避免全表扫描 | [turso.md](./docs/zh/providers/turso.md) |
| **Convex** | TypeScript 实时响应式后端/数据库：100 万次函数调用/月、20 GB-小时 Action、0.5 GB 存储、6 开发者 | 注意 1 GB/月 数据库带宽，高频实时订阅表建议精简返回字段 | [convex.md](./docs/zh/providers/convex.md) |
| **Appwrite Cloud** | 开源全栈 BaaS：2 个项目、**75,000 MAU**、2 GB 存储、50 万次读 + 25 万次写/月、75 万次云函数执行/月 | 连续 **7 天无活动自动暂停**；每项目免费限 2 个函数 | [appwrite.md](./docs/zh/providers/appwrite.md) |
| **Aiven** | 免绑卡永久免费托管开源中间件：**PostgreSQL / MySQL（5 GB）、Valkey、OpenSearch（20 GB）、Kafka** | 单节点实例、不支持自定义 VPC，长期无连接可能休眠 | [aiven.md](./docs/zh/providers/aiven.md) |
| **MongoDB Atlas** | 永久免费 M0 集群（512 MB 存储、3 节点副本集）、支持最多 3 个全文/向量检索索引 | 共享资源无自动云端备份；连续 60 天无连接自动暂停 | [mongodb.md](./docs/zh/providers/mongodb.md) |
| **Upstash** | Serverless Redis 50 万次命令/月（256 MB、支持 REST API）、QStash 500 条消息/天、Vector 1 万次/天 | 免费 Redis 长期无读写可能被归档；非常适合边缘限流与定时任务 | [upstash.md](./docs/zh/providers/upstash.md) |
| **Pinecone** | Starter Serverless 向量库：2 GB 存储、100 万读单位 + 200 万写单位/月、500 万 Embedding Tokens/月 | 免费索引限定 AWS `us-east-1` 区域（最多 5 个索引） | [pinecone.md](./docs/zh/providers/pinecone.md) |
| **Qdrant Cloud** | Rust 高性能向量库永久免费单节点集群：**0.5 vCPU / 1 GB RAM / 4 GB 磁盘**（免绑卡） | 连续 **1 周无活动挂起、4 周未激活删除**；善用量化省内存 | [qdrant-cloud.md](./docs/zh/providers/qdrant-cloud.md) |
| **Backblaze B2** | **10 GB 永久免费** S3 兼容存储（免绑卡）、3 倍存储量免费下载、搭配 Cloudflare 带宽联盟**免出站费** | 适合搭零成本图床与备份盘；绑卡后建议在控制台设消费硬上限 | [backblaze.md](./docs/zh/providers/backblaze.md) |
| **UploadThing** | Next.js / TS 类型安全文件上传：**2 GB 存储**、不限上传下载、7 天审计日志（免绑卡） | 免费版文件默认公开 URL，私有权限文件需升级付费版 | [uploadthing.md](./docs/zh/providers/uploadthing.md) |
| **Cloudinary** | 每月 **25 通用积分**（1 积分 = 1,000 次媒体转换 / 1 GB 存储 / 1 GB 带宽自由组合），3 席位 | 建议启用 Strict Transformations 防止恶意参数刷爆转换额度 | [cloudinary.md](./docs/zh/providers/cloudinary.md) |

---

## 5. 消息、实时通信、音视频与推送通知

> 注：云原生消息队列（SQS / SNS、Cloud Pub/Sub、Cloudflare Queues、Upstash QStash）与免费 Firebase Cloud Messaging（FCM）额度分别收录在对应云厂商文档中。

| 厂商 / 平台 | 核心免费亮点 | 关键限制 / 注意事项 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **OneSignal** | 跨平台推送：Web Push 单次 **10,000 订阅**、邮件 **10,000 封/月**、Mobile Push / In-App、3 条自动化旅程 | 移动端推送与 In-App 限 **1,000 MAU 以内**（超限暂停） | [onesignal.md](./docs/zh/providers/onesignal.md) |
| **极光推送（JPush）** | 国内主流移动 App 推送：免费版支持每日 **10 条**广播、**600 次/分钟** API 频率 | 公共共享通道高峰偶有延迟；不含 Android 厂商系统离线通道直连 | [jpush.md](./docs/zh/providers/jpush.md) |
| **Pusher** | Channels 实时 WebSocket **20 万条消息/天**、100 并发连接；Beams 移动/Web 推送 **1,000 订阅设备** | 广播消息按「发布 + 接收人数」叠加计条 | [pusher.md](./docs/zh/providers/pusher.md) |
| **Ably** | 全球边缘实时 Pub/Sub：**600 万条消息/月**、500 MAU、200 并发连接、500 频道，支持 WebSocket / SSE / **MQTT** | 超额限速保护不扣费；支持 IoT MQTT 双向通信 | [ably.md](./docs/zh/providers/ably.md) |
| **Novu** | 开源全渠道通知中心：**10,000 次工作流触发/月**、预制 `<Inbox />` 站内信组件、支持多渠道统一编排 | 云端免费版限 **5 条工作流**与 24 小时日志；支持完整自托管 | [novu.md](./docs/zh/providers/novu.md) |
| **Knock** | SaaS 通知编排与站内信 Feed：每月 **10,000 条消息**（按通道×用户计）、500 引导接收者 | 付费 Starter 起步门槛较高（$250/月起），善用批处理合并省额度 | [knock.md](./docs/zh/providers/knock.md) |
| **LiveKit Cloud** | 开源 WebRTC 与语音 AI Agent：每月 **5,000 WebRTC 分钟 + 1,000 Agent 分钟 + 50 GB 流量 + $2.50 推理抵扣金** | 硬限额不扣费（100 并发连接）；核心服务器开源可自托管 | [livekit.md](./docs/zh/providers/livekit.md) |
| **Agora（声网）** | 全球 RTC 实时音视频：**每月 10,000 分钟永久免费**、100 万条信令消息、500 Chat MAU | 按「参与人数 × 时长」累计分钟；绑卡超额转按量付费 | [agora.md](./docs/zh/providers/agora.md) |
| **Mux** | 开发者视频转码与 HLS 点播流：免费存 **10 个点播视频** + **100,000 分钟/月** 1080p 播放分发（免绑卡） | 免费版仅限点播（不含直播推流） | [mux.md](./docs/zh/providers/mux.md) |
| **Bark** | 开源 **iOS 专属** APNs 推送神器：一行 HTTP 请求秒达 iPhone/Mac，官方公共服务免费且支持 Docker 自托管 | 仅限苹果生态；单条载荷上限 4 KB，敏感内容建议开启端到端加密 | [bark.md](./docs/zh/providers/bark.md) |
| **ntfy** | 极简跨平台 HTTP Pub-Sub 推送（Android / iOS / Web），免注册发通知，支持自托管零限额 | 官方托管 `ntfy.sh` 按来源 IP 限额，云函数共享 IP 易遇 429 | [ntfy.md](./docs/zh/providers/ntfy.md) |
| **Telegram Bot API** | **完全免费不限月总量**、免审核、支持富文本/文件与交互按钮；全局 30 条/秒、单群 20 条/分钟 | 国内直连受限，可通过 Cloudflare Workers 搭建反代转发 | [telegram-bot.md](./docs/zh/providers/telegram-bot.md) |
| **飞书 / 钉钉 / 企业微信机器人** | 国内直连零延迟免费群 Webhook 告警：飞书 **100 次/分钟**、钉钉 **20 次/分钟**、企业微信 **20 条/分钟** | **钉钉超限直接禁发 10 分钟**，务必做好告警合并降噪与限流 | [feishu-dingtalk.md](./docs/zh/providers/feishu-dingtalk.md) |

---

## 6. 搜索、Headless CMS、自动化工作流与定时任务

| 厂商 | 核心免费亮点 | 关键限制 / 注意事项 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **Algolia** | Build 免费层：10,000 次搜索/月、50,000 条记录（1 GB）、5,000 次爬虫；开源文档可申请免费 **DocSearch** | 建议前端加输入防抖省请求；需保留 "Search by Algolia" 标识 | [algolia.md](./docs/zh/providers/algolia.md) |
| **Sanity** | 20 名成员、10,000 篇文档、**100 万次 API CDN 请求/月**、**100 GB 存储 + 100 GB 带宽/月** | 客户端务必开启 `useCdn: true`；免费数据集公开可读勿存密文 | [sanity.md](./docs/zh/providers/sanity.md) |
| **Contentful** | 100,000 次 API 调用/月、50 GB 带宽/月、1 个 Starter Space（25 模型 / 2 语言 / 10 成员） | 仅限非商用测试；付费档起步门槛较高（约 $300/月） | [contentful.md](./docs/zh/providers/contentful.md) |
| **Inngest** | Serverless 事件驱动工作流与队列：**50,000 次执行/月**、50 万事件/月、5 并发步骤、5 席位 | 函数触发与每个 `step.run` 均计入执行次数，注意合并批处理粒度 | [inngest.md](./docs/zh/providers/inngest.md) |
| **Trigger.dev** | 开源持久化长任务与 AI Agent 工作流：每月 **$5 免费算力**、20 并发、10 定时任务、**无单次超时上限** | 免费运行日志仅保留 1 天；支持完整开源自托管 | [trigger-dev.md](./docs/zh/providers/trigger-dev.md) |
| **cron-job.org** | **100% 完全免费**云端 HTTP 定时触发器，支持**每分钟执行 1 次**、自定义 Header/Body | 单次超时 30 秒；调用自有 API 务必加密钥鉴权 | [cron-job-org.md](./docs/zh/providers/cron-job-org.md) |
| **Make** | 可视化无代码自动化编排：每月 **1,000 次操作**、2 条活跃场景、串联 2,000+ SaaS 应用 | 定时轮询最短 15 分钟，优先使用即时 Webhook 触发省操作数 | [make.md](./docs/zh/providers/make.md) |
| **Pipedream** | 代码优先 API 集成自动化（Node/Python）与 Pipedream Connect 托管 OAuth，提供每日免费积分 | 平台重心正转向 AI 工具授权层 Connect，长远自控可考虑自建 n8n | [pipedream.md](./docs/zh/providers/pipedream.md) |

---

## 7. 认证、邮件、日志监控与内网穿透

| 厂商 | 核心免费亮点 | 关键限制 / 注意事项 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **Clerk** | 无限应用、每应用 **50,000 MRU**（月留存用户）、开箱即用登录组件、3 个后台席位 | 不可移除 "Secured by Clerk" 标识；不含 MFA / Passkeys / 企业 SSO | [clerk.md](./docs/zh/providers/clerk.md) |
| **Auth0** | **25,000 MAU**、无限社交登录、免费含 **1 个企业级 SSO 连接**与 5 个 Organizations | Management API 限速 2 req/s；M2M Token 有月度上限需缓存 | [auth0.md](./docs/zh/providers/auth0.md) |
| **Resend** | 每月 **3,000 封邮件**、最多 3 个自定义发件域名、1,000 营销联系人、原生兼容 React Email | 每日 **100 封硬上限**（超额直接报错不排队） | [resend.md](./docs/zh/providers/resend.md) |
| **Brevo** | **每天 300 封邮件**（约 9,000 封/月）、100,000 联系人、支持 SMTP 中继与 REST API | 营销邮件含 "Sent with Brevo" 底部标识；仅 1 个后台席位 | [brevo.md](./docs/zh/providers/brevo.md) |
| **Sentry** | Developer 计划 5,000 错误事件/月、500 万 Spans、5 GB 日志、50 次会话回放、1 个 Cron + 1 个 Uptime 监控 | **严格限 1 名成员**；建议合理控制 Tracing 与 Replay 采样率 | [sentry.md](./docs/zh/providers/sentry.md) |
| **PostHog** | 100 万分析事件/月、5,000 次会话回放、100 万次功能开关、10 万条错误追踪、不限团队人数 | 免费版限 1 个项目、1 年数据保留；建议配反代防止广告拦截器屏蔽 | [posthog.md](./docs/zh/providers/posthog.md) |
| **Grafana Cloud** | Forever Free：10,000 活跃指标序列、50 GB 日志、50 GB 链路追踪、50 GB 性能剖析、500 VUh k6 压测 | 数据保留 14 天、3 名用户；注意控制 Prometheus 标签基数 | [grafana-cloud.md](./docs/zh/providers/grafana-cloud.md) |
| **Axiom** | Personal 永久免费日志平台：**500 GB/月数据摄取**、30 天保留、25 GB 存储、10 GB-小时查询算力 | 限 3 个 Datasets、单 Dataset 最多 256 个字段，极配 Vercel/CF 日志 | [axiom.md](./docs/zh/providers/axiom.md) |
| **Better Stack** | 10 个存活监控（3 分钟间隔）、1 个公开状态页、3 GB 日志 + 3 GB 追踪（3 天）、10 万异常追踪 | 免费日志保留 3 天；适合作为独立项目的状态页与探活监控 | [better-stack.md](./docs/zh/providers/better-stack.md) |
| **UptimeRobot** | 老牌免费站点探活：**50 个监控点**（5 分钟间隔）、1 个状态页、3 个月历史、**允许商用** | 免费版仅支持邮件告警（Slack/Webhook 需付费） | [uptimerobot.md](./docs/zh/providers/uptimerobot.md) |
| **Healthchecks.io** | 开源 Cron/脚本心跳死信监控：**20 个监控项**、3 成员、免费支持 Slack/Telegram/ntfy/Webhook 告警 | 仅做被动心跳监听，不做外部主动 HTTP 探活；支持开源自托管 | [healthchecks.md](./docs/zh/providers/healthchecks.md) |
| **Tailscale** | Personal 免费组网：最多 **6 用户**、**无限个人设备**、50 个标签资源、支持 MagicDNS 与 Funnel | 限非商用个人使用；无法直连时走中继带宽受限 | [tailscale.md](./docs/zh/providers/tailscale.md) |
| **ngrok** | 1 个免费固定静态开发域名、3 个并发端点、20,000 HTTP 请求/月、1 GB 出站流量/月 | 浏览器访问 HTML 显示警告页；适合 Webhook 调试而非长期建站 | [ngrok.md](./docs/zh/providers/ngrok.md) |

---

## 8. AI 推理、算力、Agent 工具与模型托管

| 厂商 | 核心免费亮点 | 关键限制 / 注意事项 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **Hugging Face** | 免费托管开源模型与数据集、Spaces CPU Basic（2 vCPU / 16 GB RAM）、每日少量 ZeroGPU 共享体验额度 | 免费 Spaces 闲置 48 小时休眠；通用无服务器推理 API 免费额度已收紧 | [huggingface.md](./docs/zh/providers/huggingface.md) |
| **Groq** | 极速开源大模型 API（Llama / Qwen / GPT-OSS / Whisper），OpenAI SDK 兼容、免绑卡 | 账号级严格限流（留意每分钟 TPM 上限，长上下文易触发 `429`） | [groq.md](./docs/zh/providers/groq.md) |
| **Cerebras** | 晶圆级超高速推理 API：**1,000,000 Tokens/天** 免费（免绑卡、OpenAI 兼容） | 免费层部分模型单次上下文窗口受限；受 RPM/TPM 限流保护 | [cerebras.md](./docs/zh/providers/cerebras.md) |
| **OpenRouter** | 聚合多家 `:free` 免费大模型，免绑卡 50 次/天（历史累计充值 ≥ $10 可解锁 **1,000 次/天**） | 部分免费上游需开启隐私日志授权，勿发送敏感业务数据 | [openrouter.md](./docs/zh/providers/openrouter.md) |
| **Mistral AI** | Experiment 免绑卡免费实验层（约 2 RPM / 500k TPM），支持多款主流中小模型与 Codestral | 并发极低仅适合个人实验；默认同意对话数据用于训练 | [mistral.md](./docs/zh/providers/mistral.md) |
| **硅基流动（SiliconFlow）** | 国内直连永久免费开源对话模型（**1,000 RPM / 50k TPM**）与免费 BGE Embedding / Reranker | 批量嵌入注意控制并发防触发 TPM 限流；认准非 `Pro/` 免费模型 ID | [siliconflow.md](./docs/zh/providers/siliconflow.md) |
| **智谱开放平台（BigModel）** | 国内直连长期免费 **GLM-4-Flash 系列**（不限总 Token、128K 上下文、工具调用），OpenAI 兼容 | 免费模型受账号级并发限速；调用 Plus/Pro 旗舰版需留意计费 | [zhipu-bigmodel.md](./docs/zh/providers/zhipu-bigmodel.md) |
| **火山方舟（豆包）** | 字节火山引擎模型平台：单模型 **50 万免费 Token**，参与协作奖励计划享每日高额免费 Token | 协作奖励计划需同意数据用于模型优化，勿发敏感隐私数据 | [volcengine-ark.md](./docs/zh/providers/volcengine-ark.md) |
| **Modal** | Python Serverless GPU/CPU 容器：**每月赠送 $30 免费算力额度**、按秒计费、最多 10 并发 GPU | 适合按需 GPU 推理与定时脚本；绑卡建议设消费上限 | [modal.md](./docs/zh/providers/modal.md) |
| **Kaggle Notebooks** | 稳定免费云端算力：每周 **30 小时双卡 `T4 x2` GPU**（32 GB 显存）+ **20 小时 TPU**，单次最长 12 小时 | 需验证手机号；严禁挖矿或代理穿透，支持后台离线运行 | [kaggle.md](./docs/zh/providers/kaggle.md) |
| **Tavily** | AI Agent 专用实时联网搜索与正文提取 API：每月 **1,000 免费 Credits**（免绑卡、100 RPM） | 基础搜索耗 1 Credit，深度搜索耗 2 Credits，按需选用省额度 | [tavily.md](./docs/zh/providers/tavily.md) |
| **Firecrawl** | 开源动态网页转 Markdown & 结构化提取 API：每月 **1,000 Credits**、2 并发（免绑卡） | 调用整站 `crawl` 务必设 `limit` 上限防止瞬间耗尽积分 | [firecrawl.md](./docs/zh/providers/firecrawl.md) |
| **Jina AI** | `r.jina.ai/{URL}` 一键网页转 Markdown + Search/Embeddings/Reranker：免费 Key 赠 **1,000 万 Tokens** | 免费 Token 池限非商用（CC-BY-NC）；免 Key 限速 20 RPM，带 Key 500 RPM | [jina-ai.md](./docs/zh/providers/jina-ai.md) |
| **ElevenLabs** | 顶级拟真 AI 语音合成（TTS）：每月 **10,000 字符**免费额度（约 10–12 分钟音频） | **免费层禁止商用且需署名**；音色克隆需升级 $5/月 Starter | [elevenlabs.md](./docs/zh/providers/elevenlabs.md) |

---

## 9. 地图、地理位置与 IP 归属

| 厂商 | 核心免费亮点 | 关键限制 / 注意事项 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **Mapbox** | 全球矢量地图：每月 **50,000 次 Web 加载**、25,000 移动 MAU、100,000 次地理编码与路径规划 | 需绑卡防中断；前端 Token 务必配置 URL 域名白名单防盗刷 | [mapbox.md](./docs/zh/providers/mapbox.md) |
| **高德开放平台（AMap）** | 国内个人认证免费配额：**150 万次/月**地图定位、**15 万次/月**基础 LBS、5,000 次/月 POI 搜索 | **严格限定非商用**；商用需另购商业授权 | [amap.md](./docs/zh/providers/amap.md) |
| **腾讯位置服务** | 国内个人开发免费配额：逆地址/地址解析/输入提示 **6,000 次/日**（5 QPS）、POI 搜索 200 次/日 | **仅限非商用**；POI 搜索额度较紧，商业小程序需办理授权 | [tencent-lbs.md](./docs/zh/providers/tencent-lbs.md) |
| **IPinfo** | IPinfo Lite：注册携带 Token 享**不限次数免费查询**（国家/大洲/ASN）与每日更新免费离线库 | 城市级定位、经纬度与 VPN/代理检测需付费版 | [ipinfo.md](./docs/zh/providers/ipinfo.md) |

---

## 10. 密钥管理、代码安全与静态站点配套

| 厂商 | 核心免费亮点 | 关键限制 / 注意事项 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **Infisical** | 开源云端 `.env` 与密钥同步：免费 **5 个身份**、**无限项目**、100+ 集成，MIT 核心支持无限自托管 | 云端免费 5 个身份含人类用户与 CI 机器账号 | [infisical.md](./docs/zh/providers/infisical.md) |
| **Doppler** | 统一云端密钥管理：Developer 免费 **5 用户**、10 项目、每项目 4 环境、5 个平台自动同步 | 审计日志保留 3 天；CLI 与 Vercel/GitHub 同步体验极佳 | [doppler.md](./docs/zh/providers/doppler.md) |
| **SonarQube Cloud** | 云端静态代码质量与安全扫描（30+ 语言）：公开库**不限行数**、私有库免费 **50,000 行代码** | 支持自动 PR 质量门禁评论与 SAST 漏洞扫描 | [sonarcloud.md](./docs/zh/providers/sonarcloud.md) |
| **Codecov** | 代码测试覆盖率报告与 PR 反馈：**无限公开与私有仓库**，开源无限成员、私有库 **≤ 5 人免费** | 配合 GitHub Actions 几行配置即可自动上报覆盖率徽章 | [codecov.md](./docs/zh/providers/codecov.md) |
| **Snyk** | 开发者安全扫描（不限人数）：每月 200 次依赖漏洞 + 100 次代码 SAST + 100 次容器 + 300 次 IaC | 免费活跃监控项目受限；超过 60 天无活动存在清理风险 | [snyk.md](./docs/zh/providers/snyk.md) |
| **Formspree** | 静态站点免后端 HTML 表单转发：每月 **50 次提交**、无限表单、30 天历史记录 | 不支持附件上传与自定义跳转页；开启 Honeypot 防机器人刷量 | [formspree.md](./docs/zh/providers/formspree.md) |
| **Web3Forms** | 免注册领 Key 静态表单转发：**250 次提交/月**、无限域名、免费支持 hCaptcha 与自定义跳转页 | 文件附件、Webhook 与自动回复邮件需升级 Pro | [web3forms.md](./docs/zh/providers/web3forms.md) |
| **Giscus** | 基于 GitHub Discussions 的 **100% 永久免费开源博客评论系统**，无广告零数据库 | 关联仓库须设为 Public；访客留言需登录 GitHub 账号 | [giscus.md](./docs/zh/providers/giscus.md) |

---

## 目录结构与本地开发

```text
.
├── README.md                         # 默认中文总览与目录索引（共 91 家厂商）
├── README.en.md                      # English overview & directory index
├── CONTRIBUTING.md                   # 贡献指南与 PR 规范详述
├── assets/                           # README 封面与站点架构配图
│   ├── banner.svg
│   └── site-showcase.svg
├── .github/
│   ├── PULL_REQUEST_TEMPLATE.md      # Pull Request 标准检查清单模板
│   └── workflows/deploy.yml          # GitHub Actions 自动构建与发布至 GitHub Pages
├── app/                              # Astro 静态双语文档站（Dark/Light、BM25 搜索、SEO、Sitemap、RSS）
└── docs/
    ├── zh/                           # 中文文档（默认）
    │   ├── dev/                      # 零成本方案比对与选型指南（12 篇）
    │   │   ├── auth-and-email.md
    │   │   ├── automation-cron-workflows.md
    │   │   ├── database-selection.md
    │   │   ├── free-ai-api-guide.md
    │   │   ├── free-image-hosting.md
    │   │   ├── maps-geo-ip.md
    │   │   ├── messaging-push-rtc.md
    │   │   ├── networking-tunnel-security.md
    │   │   ├── observability-monitoring.md
    │   │   ├── serverless-containers.md
    │   │   ├── static-site-blog.md
    │   │   └── zero-cost-fullstack.md
    │   └── providers/                # 91 家云厂商与开发服务免费额度文档（按字母排序）
    └── en/                           # English documentation mirror
        ├── dev/                      # 12 zero-cost solution comparisons
        └── providers/                # 91 provider free-tier docs (alphabetical)
```

### 本地运行文档站（Node.js 20+ / 22）

```bash
cd app
npm install
npm run dev     # 本地预览 http://localhost:4321
npm run check   # 执行 Astro / TypeScript 类型检查
npm run build   # 生成纯静态产物（含 BM25 索引、Sitemap、双语 RSS）
```

### 一键部署至 Cloudflare / Vercel

仓库根目录已内置对应配置文件（`app/` 构建时会自动读取上一级目录的 `docs/` 与 `README*.md`，请保持平台 Root Directory 为仓库根目录 `/`）：

- **Vercel**：已配置 [vercel.json](./vercel.json)（自动执行 `cd app && npm ci` 与 `cd app && npm run build`，产物目录 `app/dist`），关联 Git 仓库即可部署；如需自定义域名可配置环境变量 `SITE_URL`。
- **Cloudflare Workers Static Assets**：已配置 [wrangler.jsonc](./wrangler.jsonc) 与 [app/public/_headers](./app/public/_headers)（静态资源缓存与安全响应头），可执行 `npx wrangler deploy` 或在 Cloudflare Dashboard 关联仓库自动构建部署。
- **Cloudflare Pages**：若使用 Pages Git 集成，构建命令填写 `cd app && npm ci && npm run build`，构建输出目录填写 `app/dist`（同样会自动应用 `app/dist/_headers`）。

---

## 贡献指南与提交 PR 规范

欢迎提交 Issue 或 Pull Request 补充新的免费云服务、更新过期额度或优化文档站体验！完整细节请查阅 [CONTRIBUTING.md](./CONTRIBUTING.md)，核心规范如下：

1. **分支与 Commit 规范**
   - 功能/文档分支命名建议：`docs/add-<provider>`、`docs/update-<provider>`、`docs/dev-<topic>`、`feat/<name>`、`fix/<issue>`。
   - Commit Message 遵循 **Conventional Commits**：
     - `docs(provider): add <name>` / `docs(provider): update <name> free quota`
     - `docs(dev): improve <topic> comparison`
     - `feat(app): ...` / `fix(app): ...` / `style(app): ...`
2. **文档撰写与双语同步要求**
   - **官方来源可核验**：所有免费配额、有效期、地域限制、商用条款及是否需要绑卡，均须对照最新官方文档并附上直链，禁止未经核实的主观推测。
   - **中英同步更新**：新增或调整厂商/方案比对文档时，请同步维护 `docs/zh/` 与 `docs/en/`，并在 `README.md` 与 `README.en.md` 对应分类表格中更新条目。
   - **保持标题解析结构**：文件统一采用小写 `kebab-case.md`；切勿修改 `## 1.` 至 `## 10.` 的数字分类格式，也不要在其他非分类二级标题前添加数字编号，避免影响 `app/` 的自动目录解析。
3. **提交 PR 前自检**
   - 请先在本地执行 `cd app && npm run check && npm run build`，确认静态生成、BM25 索引与外链无报错。
   - 提交 PR 时按照 [.github/PULL_REQUEST_TEMPLATE.md](./.github/PULL_REQUEST_TEMPLATE.md) 填写变更说明与官方核对链接，并逐项勾选检查清单。

---

## 免责声明

- 本仓库及站点（`https://aibyte.me`）所有内容均由 AI 整理生成，不对正确性、完整性或时效性负责。
- 各云厂商与开发服务的免费额度、免绑卡政策、休眠回收规则及商业用途限制均可能随时调整，请以文档中附带的官方定价/配额页面为准。
- 对于需要绑定信用卡的服务，**强烈建议**在控制台启用预算告警（Budgets Alert）或硬限额（Hard Cap），避免因异常流量或误操作产生高额账单。

---

## 开源协议

本仓库采用**代码与内容双协议**授权：

- **站点代码与构建脚本**（`app/`、`.github/`）：采用 [MIT License](./LICENSE)，可自由用于搭建、修改或商业化自己的站点模板。
- **博客文章、专题、方案比对与厂商文档**（`docs/`、`README*.md`、`assets/`）：采用 [CC BY-NC-SA 4.0](./LICENSE-CONTENT)（署名-非商业性使用-相同方式共享 4.0 国际），转载或衍生分享需保留 `aibyte.me` 署名与来源链接，禁止商业售卖，且衍生作品须沿用相同协议。
