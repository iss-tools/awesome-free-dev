<div align="center">
  <img src="./assets/banner.svg" alt="Awesome Free Dev Banner" width="100%" />

  <h1>Awesome Free Dev</h1>

  <p>
    <a href="./README.md">中文</a> | <strong>English</strong> · Live Site: <a href="https://aibyte.me/">https://aibyte.me/</a>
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

A **curated handbook of free tiers from major cloud providers and developer services, paired with zero-cost solution comparisons** for indie developers, open-source maintainers, and small-to-medium projects. Currently covers **91** global and China-region cloud and developer service providers, plus **12** domain-based zero-cost selection and implementation guides.

All provider docs follow a unified structure—explicitly calling out **credit card requirements, idle sleep policies, non-commercial limits, and overage billing risks**—with direct links to official pricing and quota documentation.

---

## Overview and Key Features

- **Complete Bilingual Knowledge Base**: Maintained in Chinese (`docs/zh/`, default) and English (`docs/en/`) across **10 technical categories**, covering global clouds, China edge services, frontend/containers, databases/vector stores, push/RTC, workflows, security/tunneling, observability, AI inference, and geolocation.
- **Scenario-Driven Solution Comparisons**: Beyond listing raw quotas, 12 domain comparisons (`docs/*/dev/`) provide architecture topologies (Mermaid), copy-paste templates, fallback chains, and abuse-prevention checklists.
- **Zero-Backend Astro Static Site (`app/`)**: Automatically parses `README` files and `docs/` at build time to generate a modern documentation web app:
  - Pure client-side bilingual **BM25 full-text search** directly in both the Hero search bar and the expanding top navbar.
  - **Dark / Light theme**, one-click *No Card Required* filtering, full SEO metadata (`JSON-LD`, `hreflang`, `sitemap-index.xml`, bilingual `rss.xml`), and automated GitHub Pages deployment via `.github/workflows/deploy.yml`.

<p align="center">
  <img src="./assets/site-showcase.svg" alt="Documentation to Astro Static Site Pipeline" width="100%" />
</p>

---

## Table of Contents

- [Overview and Key Features](#overview-and-key-features)
- [Zero-Cost Solution Comparisons (`docs/en/dev/`)](#zero-cost-solution-comparisons-docsendev)
- [1. Cloud Platforms and Infrastructure (Global)](#1-cloud-platforms-and-infrastructure-global)
- [2. Domestic Cloud Platforms and Edge Acceleration (China)](#2-domestic-cloud-platforms-and-edge-acceleration-china)
- [3. Frontend Hosting, Containers, Git, and CI/Registries](#3-frontend-hosting-containers-git-and-ciregistries)
- [4. Databases, Realtime Backends, Vector Stores, and Object/Media Storage](#4-databases-realtime-backends-vector-stores-and-objectmedia-storage)
- [5. Messaging, Realtime Communication, Audio/Video, and Push Notifications](#5-messaging-realtime-communication-audiovideo-and-push-notifications)
- [6. Search, Headless CMS, Workflow Automation, and Cron Jobs](#6-search-headless-cms-workflow-automation-and-cron-jobs)
- [7. Authentication, Email, Logging/Monitoring, and Tunneling](#7-authentication-email-loggingmonitoring-and-tunneling)
- [8. AI Inference, Compute, Agent Tools, and Model Hosting](#8-ai-inference-compute-agent-tools-and-model-hosting)
- [9. Maps, Geolocation, and IP Intelligence](#9-maps-geolocation-and-ip-intelligence)
- [10. Secrets Management, Code Security, and Static Site Utilities](#10-secrets-management-code-security-and-static-site-utilities)
- [Directory Structure and Local Development](#directory-structure-and-local-development)
- [Contributing and Pull Request Guidelines](#contributing-and-pull-request-guidelines)
- [Disclaimer](#disclaimer)

---

## Zero-Cost Solution Comparisons (`docs/en/dev/`)

Side-by-side comparisons, composable architectures, and gotcha checklists organized by functional area (**12 guides** total):

| Domain | Core Stack & Guide Coverage | Documentation |
| :--- | :--- | :--- |
| **Full-Stack Web App Architectures** | 4 complete blueprints (non-commercial MVP, commercial-ready edge SaaS, China-accessible stack, self-hosted container stack) & pitfalls checklist | [zero-cost-fullstack.md](./docs/en/dev/zero-cost-fullstack.md) |
| **Static Sites, Blogs & Docs** | Cloudflare Pages / Vercel / GitHub Pages / EdgeOne hosting + Sanity CMS + Algolia search + Giscus comments + backendless forms | [static-site-blog.md](./docs/en/dev/static-site-blog.md) |
| **Databases, Caches & Vector Stores** | PostgreSQL (Neon/Supabase/Aiven), MySQL (TiDB), SQLite (Turso/D1), NoSQL, Redis & vector DB selection, plus sleep/pause pitfalls | [database-selection.md](./docs/en/dev/database-selection.md) |
| **Serverless, Containers & Free VPS** | Edge isolates (Workers/Deno), serverless containers (Cloud Run/Fly.io/Modal), PaaS (Render/Zeabur), and Oracle ARM VPS | [serverless-containers.md](./docs/en/dev/serverless-containers.md) |
| **Image Hosting, Object Storage & Media CDN** | Comparison of Cloudflare R2, Backblaze B2 + CDN, Cloudinary, and Sanity, plus caching & abuse-prevention configs | [free-image-hosting.md](./docs/en/dev/free-image-hosting.md) |
| **Authentication & Transactional Email** | Clerk / Auth0 / Supabase / Appwrite auth comparison + Resend / Brevo / Cloudflare Email Routing custom-domain send & receive setup | [auth-and-email.md](./docs/en/dev/auth-and-email.md) |
| **Push Notifications, Realtime & RTC** | FCM / OneSignal / JPush, Novu / Knock in-app inbox, Ably / Pusher realtime, personal alerts, and LiveKit / Agora / Mux audio & video | [messaging-push-rtc.md](./docs/en/dev/messaging-push-rtc.md) |
| **Logging, Error Tracking & Observability** | PostHog / Sentry error tracking, Axiom 500 GB logs, Grafana Cloud metrics/traces, UptimeRobot / Better Stack uptime & Healthchecks | [observability-monitoring.md](./docs/en/dev/observability-monitoring.md) |
| **Cron Jobs, Queues & Workflow Automation** | High-frequency cron via cron-job.org / QStash, durable long tasks with Trigger.dev / Inngest, SQS / Queues, and Make / Pipedream orchestration | [automation-cron-workflows.md](./docs/en/dev/automation-cron-workflows.md) |
| **Tunneling, Secrets & Code Security** | Cloudflare Tunnel / Tailscale / ngrok networking, Infisical / Doppler secret sync, and SonarQube / Snyk / Codecov CI gates | [networking-tunnel-security.md](./docs/en/dev/networking-tunnel-security.md) |
| **LLMs, GPU Compute & Agent Tools** | Global high-speed & China-direct free LLMs / RAG selection, GPU compute, web scraping, 3-tier AI Gateway fallback, and data privacy rules | [free-ai-api-guide.md](./docs/en/dev/free-ai-api-guide.md) |
| **Maps, LBS & IP Geolocation** | Mapbox / AMap / Tencent LBS selection, IPinfo Lite unlimited queries, zero-cost edge header geolocation, and domain allowlist anti-abuse | [maps-geo-ip.md](./docs/en/dev/maps-geo-ip.md) |

---

## 1. Cloud Platforms and Infrastructure (Global)

| Provider | Core Free Tier Highlights | Key Limits & Caveats | Details |
| :--- | :--- | :--- | :--- |
| **Cloudflare** | Unlimited CDN/DNS bandwidth, unlimited static Pages, Workers 100K req/day, R2 10 GB (zero egress fees), D1 5 GB, Realtime 1 TB, Zero Trust 50 users, free Tunnel | Card required for R2 / Zero Trust; R2 bills pay-as-you-go beyond free tier | [cloudflare.md](./docs/en/providers/cloudflare.md) |
| **Google (GCP / Firebase / Gemini)** | Cloud Run 2M req/mo, Compute Engine `e2-micro`, BigQuery 1 TiB/mo, Firebase Auth 50K MAU, free FCM push, Gemini API, Colab | GCP requires a card and some services are restricted to specific US regions; Gemini free-tier data may be used for training | [google.md](./docs/en/providers/google.md) |
| **AWS** | Lambda 1M req/mo, DynamoDB 25 GB, CloudFront 50 GB/mo, SQS/SNS 1M req/mo, Cognito 10K MAU; up to $200 credits for new accounts | Card required; upgrading to paid plans auto-bills overages — set up AWS Budgets alerts | [aws.md](./docs/en/providers/aws.md) |
| **Microsoft Azure** | Static Web Apps 100 GB/mo, Container Apps 180K vCPU-sec/mo, Functions 1M req/mo, SQL Database 10 DBs/32 GB, Cosmos DB, DevOps 5 users | Card required; configure Container Apps to scale to 0 to avoid overages; students get $100 without a card | [azure.md](./docs/en/providers/azure.md) |
| **Oracle Cloud (OCI)** | Ampere ARM VMs (1,500 OCPU-hrs + 9,000 GB-hrs/mo), 2 AMD Micro VMs, 200 GB block storage, 2 Autonomous DBs, **10 TB/mo outbound data** | Strict card verification; limited to Home Region; idle instances with prolonged ultra-low load may be reclaimed | [oracle.md](./docs/en/providers/oracle.md) |

---

## 2. Domestic Cloud Platforms and Edge Acceleration (China)

| Provider | Core Free Tier Highlights | Key Limits & Caveats | Details |
| :--- | :--- | :--- | :--- |
| **Tencent Cloud** | EdgeOne Free plan with unlimited traffic/requests (CDN/DDoS/WAF/Pages), free DNSPod DNS, CloudBase free trial, Free Product Experience Center | Real-name verification required; Mainland China edge nodes require an ICP-filed domain | [tencent-cloud.md](./docs/en/providers/tencent-cloud.md) |
| **Alibaba Cloud** | Function Compute FC always-free tier (1M invocations + 400K GB-sec/mo), Bailian 70+ models with 1M free tokens each, ESA Free plan, ¥300/yr student voucher | Real-name verification required; Bailian free tokens expire in 90 days — enable "Stop on Exhaustion" | [aliyun.md](./docs/en/providers/aliyun.md) |

---

## 3. Frontend Hosting, Containers, Git, and CI/Registries

| Provider | Core Free Tier Highlights | Key Limits & Caveats | Details |
| :--- | :--- | :--- | :--- |
| **Vercel** | Hobby plan: 100 GB bandwidth/mo, Functions 1M invocations/mo (Fluid Compute 4 Active CPU hrs), Blob 1 GB, 5,000 image optimizations | **Strictly non-commercial**; hard limits prevent surprise charges but pause the site when exceeded | [vercel.md](./docs/en/providers/vercel.md) |
| **Netlify** | Unified **300 Credits/mo** system; preview deploys, branch deploys, build minutes, and Forms submissions are free | Production deploys cost 15 Credits each and bandwidth costs 20 Credits/GB — watch deploy frequency | [netlify.md](./docs/en/providers/netlify.md) |
| **Render** | Static sites 100 GB bandwidth/mo; dynamic Web Services / Docker share 750 hrs/mo (512 MB RAM) | Web Services spin down after 15 min idle (~50s cold start); free Postgres expires after 30 days | [render.md](./docs/en/providers/render.md) |
| **Railway** | $5 no-card trial for first 30 days; ongoing Free plan includes **$1/mo usage credit** (per-second billing) | Enable App Sleeping to stretch low-traffic usage; always-on services need $5/mo Hobby plan | [railway.md](./docs/en/providers/railway.md) |
| **Fly.io** | $1 starter credit without a card; card-verified Free plan grants **$5/mo free usage** (covers up to 3 edge MicroVMs, etc.) | Enable auto-start/stop to save credits; avoid accidentally provisioning paid dedicated IPv4 addresses | [fly-io.md](./docs/en/providers/fly-io.md) |
| **Zeabur** | No-card Free plan (~1 vCPU / 512 MB RAM / 1 GB storage / 100 GB bandwidth), Chinese-friendly UX, rich template library | Some heavy services and databases are restricted on Free tier; Developer plan starts at $5/mo | [zeabur.md](./docs/en/providers/zeabur.md) |
| **Deno Deploy** | Global V8 edge runtime: 1M req/mo, 10 hrs Active CPU, 150 GiB-hrs memory, 20 GiB bandwidth, built-in KV & Cron | Per-request execution time limits apply; ideal for edge APIs, SSR, and lightweight proxies | [deno-deploy.md](./docs/en/providers/deno-deploy.md) |
| **GitHub** | Unlimited public/private repos, free Actions & Pages for public repos, private repo Actions 2,000 min/mo, Codespaces 120 core-hrs/mo, Copilot Free | Private repo Pages requires Pro; idle Codespaces disk counts toward the 15 GB storage quota | [github.md](./docs/en/providers/github.md) |
| **GitLab** | Unlimited public/private repos, 10 GiB/project, hosted CI 400 min/mo (**unlimited free self-hosted Runners**), Pages & container registry | Private groups limited to 5 members; hosted Runners require initial anti-abuse verification | [gitlab.md](./docs/en/providers/gitlab.md) |
| **Docker Hub** | Unlimited public repos, 1 private repo; authenticated pulls allow **200 pulls per 6 hours** | Unauthenticated anonymous IPs get only ~10 pulls/hr — always run `docker login` in CI | [docker-hub.md](./docs/en/providers/docker-hub.md) |

---

## 4. Databases, Realtime Backends, Vector Stores, and Object/Media Storage

| Provider | Core Free Tier Highlights | Key Limits & Caveats | Details |
| :--- | :--- | :--- | :--- |
| **Supabase** | 2 active projects, 500 MB PostgreSQL, 50,000 MAU Auth, 1 GB Storage, 500K Edge Function invocations/mo | **Auto-pauses after 7 days of inactivity** (manual resume required); no automatic daily backups | [supabase.md](./docs/en/providers/supabase.md) |
| **Neon** | 100 projects, 1 GB storage/project (20 GB total), 100 CU-hrs/mo, scale-to-zero, database branching & `pgvector` support | Suspends after 5 min idle (auto-wakes on new request); 6-hour point-in-time restore history | [neon.md](./docs/en/providers/neon.md) |
| **TiDB Cloud** | MySQL-compatible Starter tier: up to **5 clusters**, each with **5 GiB row + 5 GiB columnar storage + 50M RUs/mo** | Public connections idle-timeout around 340s; use the Serverless HTTP driver or connection pooling | [tidb-cloud.md](./docs/en/providers/tidb-cloud.md) |
| **Turso** | Serverless libSQL/SQLite: 100 DBs, 5 GB storage, **500M row reads/mo**, 10M row writes/mo, **no sleep, no cold starts** | Billed by rows scanned — index your queries carefully to avoid full-table scans | [turso.md](./docs/en/providers/turso.md) |
| **Convex** | TypeScript reactive backend/DB: 1M function calls/mo, 20 GB-hr Actions, 0.5 GB storage, 6 developers | Watch the 1 GB/mo database bandwidth cap; trim returned fields on high-frequency realtime subscriptions | [convex.md](./docs/en/providers/convex.md) |
| **Appwrite Cloud** | Open-source full-stack BaaS: 2 projects, **75,000 MAU**, 2 GB storage, 500K reads + 250K writes/mo, 750K function executions/mo | **Auto-pauses after 7 days of inactivity**; limited to 2 functions per project on Free tier | [appwrite.md](./docs/en/providers/appwrite.md) |
| **Aiven** | Card-free always-free managed open-source middleware: **PostgreSQL / MySQL (5 GB), Valkey, OpenSearch (20 GB), Kafka** | Single-node instances without custom VPC; prolonged inactivity may trigger hibernation | [aiven.md](./docs/en/providers/aiven.md) |
| **MongoDB Atlas** | Always-free M0 cluster (512 MB storage, 3-node replica set), up to 3 full-text/vector search indexes | Shared resources with no automatic cloud backups; auto-pauses after 60 days with no connections | [mongodb.md](./docs/en/providers/mongodb.md) |
| **Upstash** | Serverless Redis 500K commands/mo (256 MB, REST API), QStash 500 messages/day, Vector 10K queries/day | Free Redis with prolonged zero read/write activity may be archived; ideal for edge rate-limiting & cron | [upstash.md](./docs/en/providers/upstash.md) |
| **Pinecone** | Starter Serverless vector DB: 2 GB storage, 1M read units + 2M write units/mo, 5M Embedding tokens/mo | Free indexes restricted to AWS `us-east-1` (up to 5 indexes) | [pinecone.md](./docs/en/providers/pinecone.md) |
| **Qdrant Cloud** | High-performance Rust vector DB always-free single node: **0.5 vCPU / 1 GB RAM / 4 GB disk** (no card required) | **Suspends after 1 week of inactivity, deleted after 4 weeks**; use quantization to save RAM | [qdrant-cloud.md](./docs/en/providers/qdrant-cloud.md) |
| **Backblaze B2** | **10 GB always-free** S3-compatible storage (no card), free downloads up to 3x stored data, **zero egress** via Cloudflare Bandwidth Alliance | Great for zero-cost image hosting & backups; set a hard spending cap in console if you add a card | [backblaze.md](./docs/en/providers/backblaze.md) |
| **UploadThing** | Type-safe file uploads for Next.js / TS: **2 GB storage**, unlimited uploads/downloads, 7-day audit logs (no card) | Free-tier files have public URLs by default; private/authenticated files require a paid plan | [uploadthing.md](./docs/en/providers/uploadthing.md) |
| **Cloudinary** | **25 monthly credits** (1 credit = 1,000 transformations / 1 GB storage / 1 GB bandwidth, mix & match), 3 seats | Enable Strict Transformations to prevent malicious URL parameters from draining your quota | [cloudinary.md](./docs/en/providers/cloudinary.md) |

---

## 5. Messaging, Realtime Communication, Audio/Video, and Push Notifications

> Note: Cloud-native message queues (SQS / SNS, Cloud Pub/Sub, Cloudflare Queues, Upstash QStash) and free Firebase Cloud Messaging (FCM) quotas are documented under their respective cloud provider pages.

| Provider / Platform | Core Free Tier Highlights | Key Limits & Caveats | Details |
| :--- | :--- | :--- | :--- |
| **OneSignal** | Cross-platform push: **10,000 Web Push subscribers/send**, **10,000 emails/mo**, Mobile Push / In-App, 3 Journeys | Mobile Push & In-App capped at **1,000 MAU** (pauses if exceeded) | [onesignal.md](./docs/en/providers/onesignal.md) |
| **JPush (Aurora Mobile)** | Popular China mobile app push: Free tier includes **10 broadcasts/day** and **600 API calls/min** | Shared public channels can experience peak-hour latency; excludes direct Android OEM offline push channels | [jpush.md](./docs/en/providers/jpush.md) |
| **Pusher** | Channels realtime WebSockets: **200K messages/day**, 100 concurrent connections; Beams mobile/web push: **1,000 devices** | Broadcasts count both published and delivered messages (senders + recipients) | [pusher.md](./docs/en/providers/pusher.md) |
| **Ably** | Global edge realtime Pub/Sub: **6M messages/mo**, 500 MAU, 200 concurrent connections, 500 channels; WebSocket / SSE / **MQTT** | Hard rate-limit protection prevents surprise bills; supports bidirectional IoT MQTT | [ably.md](./docs/en/providers/ably.md) |
| **Novu** | Open-source omnichannel notification center: **10,000 workflow runs/mo**, prebuilt `<Inbox />` component, multi-channel orchestration | Cloud Free tier caps at **5 workflows** and 24-hour logs; full self-hosting supported | [novu.md](./docs/en/providers/novu.md) |
| **Knock** | SaaS notification orchestration & in-app Feed: **10,000 messages/mo** (counted per channel × user), 500 guided onboarding recipients | Paid Starter jumps to $250/mo; use batching to consolidate notifications and save quota | [knock.md](./docs/en/providers/knock.md) |
| **LiveKit Cloud** | Open-source WebRTC & Voice AI Agents: **5,000 WebRTC min + 1,000 Agent min + 50 GB bandwidth + $2.50 inference credit/mo** | Hard limits with zero overage billing (100 concurrent connections); core server is open-source & self-hostable | [livekit.md](./docs/en/providers/livekit.md) |
| **Agora** | Global RTC audio/video: **10,000 minutes/mo always free**, 1M signaling messages, 500 Chat MAU | Minutes billed per participant × duration; adding a card enables pay-as-you-go overages | [agora.md](./docs/en/providers/agora.md) |
| **Mux** | Developer video transcoding & HLS VOD: store **10 on-demand videos** + **100,000 min/mo** 1080p playback (no card required) | Free tier supports VOD only (no live streaming ingest) | [mux.md](./docs/en/providers/mux.md) |
| **Bark** | Open-source **iOS-only** APNs push tool: single HTTP request delivers to iPhone/Mac; free public server + Docker self-hosting | Apple ecosystem only; 4 KB payload limit — enable end-to-end encryption for sensitive content | [bark.md](./docs/en/providers/bark.md) |
| **ntfy** | Minimalist cross-platform HTTP Pub-Sub push (Android / iOS / Web), no signup required, unlimited when self-hosted | Official `ntfy.sh` rate-limits by source IP; shared serverless IPs frequently hit HTTP 429 | [ntfy.md](./docs/en/providers/ntfy.md) |
| **Telegram Bot API** | **100% free with no monthly cap**, no approval needed, supports rich text/files/inline buttons; 30 msg/s global, 20 msg/min per group | Direct access blocked in Mainland China; easily proxied via Cloudflare Workers | [telegram-bot.md](./docs/en/providers/telegram-bot.md) |
| **Feishu / DingTalk / WeCom Bots** | Zero-latency China-direct free group webhook alerts: Feishu **100 req/min**, DingTalk **20 req/min**, WeCom **20 msg/min** | **DingTalk locks out the bot for 10 min on rate-limit breach** — aggregate alerts and throttle calls | [feishu-dingtalk.md](./docs/en/providers/feishu-dingtalk.md) |

---

## 6. Search, Headless CMS, Workflow Automation, and Cron Jobs

| Provider | Core Free Tier Highlights | Key Limits & Caveats | Details |
| :--- | :--- | :--- | :--- |
| **Algolia** | Build free tier: 10,000 searches/mo, 50,000 records (1 GB), 5,000 crawler runs; open-source docs qualify for free **DocSearch** | Debounce search inputs on the frontend to save quota; must keep the "Search by Algolia" logo | [algolia.md](./docs/en/providers/algolia.md) |
| **Sanity** | 20 seats, 10,000 documents, **1M API CDN requests/mo**, **100 GB storage + 100 GB bandwidth/mo** | Set `useCdn: true` on the client; free datasets are publicly readable so never store secrets | [sanity.md](./docs/en/providers/sanity.md) |
| **Contentful** | 100,000 API calls/mo, 50 GB bandwidth/mo, 1 Starter Space (25 content types / 2 locales / 10 users) | Non-commercial testing only; paid tiers jump steeply (starting ~$300/mo) | [contentful.md](./docs/en/providers/contentful.md) |
| **Inngest** | Serverless event-driven workflows & queues: **50,000 executions/mo**, 500K events/mo, 5 concurrent steps, 5 seats | Both function triggers and each `step.run` count as executions — batch work judiciously | [inngest.md](./docs/en/providers/inngest.md) |
| **Trigger.dev** | Open-source durable background jobs & AI Agent workflows: **$5 free compute/mo**, 20 concurrency, 10 schedules, **no execution timeout** | Free-tier run logs retained for 1 day only; full open-source self-hosting supported | [trigger-dev.md](./docs/en/providers/trigger-dev.md) |
| **cron-job.org** | **100% free** cloud HTTP cron scheduler, supports **every-minute execution** and custom headers/bodies | 30s per-request timeout; always protect your target API endpoints with secret token auth | [cron-job-org.md](./docs/en/providers/cron-job-org.md) |
| **Make** | Visual no-code automation: **1,000 operations/mo**, 2 active scenarios, connects 2,000+ SaaS apps | Minimum polling interval is 15 min; prefer instant webhooks to conserve operations | [make.md](./docs/en/providers/make.md) |
| **Pipedream** | Code-first API workflow automation (Node/Python) + Pipedream Connect managed OAuth with daily free credits | Platform focus is shifting toward Connect (AI tool auth); consider self-hosted n8n for long-term control | [pipedream.md](./docs/en/providers/pipedream.md) |

---

## 7. Authentication, Email, Logging/Monitoring, and Tunneling

| Provider | Core Free Tier Highlights | Key Limits & Caveats | Details |
| :--- | :--- | :--- | :--- |
| **Clerk** | Unlimited apps, **50,000 MRU** (Monthly Retained Users) per app, drop-in UI components, 3 dashboard seats | "Secured by Clerk" badge cannot be removed; excludes MFA, Passkeys, and Enterprise SSO | [clerk.md](./docs/en/providers/clerk.md) |
| **Auth0** | **25,000 MAU**, unlimited social logins, includes **1 Enterprise SSO connection** and 5 Organizations for free | Management API capped at 2 req/s; M2M tokens have a monthly cap so cache them | [auth0.md](./docs/en/providers/auth0.md) |
| **Resend** | **3,000 emails/mo**, up to 3 custom sending domains, 1,000 marketing contacts, native React Email support | **Hard daily cap of 100 emails** (excess requests fail immediately without queuing) | [resend.md](./docs/en/providers/resend.md) |
| **Brevo** | **300 emails/day** (~9,000/mo), 100,000 contacts, supports both SMTP relay and REST API | Marketing emails include a "Sent with Brevo" footer; limited to 1 dashboard seat | [brevo.md](./docs/en/providers/brevo.md) |
| **Sentry** | Developer plan: 5,000 errors/mo, 5M spans, 5 GB logs, 50 session replays, 1 Cron + 1 Uptime monitor | **Strictly limited to 1 member**; tune Tracing and Replay sample rates carefully | [sentry.md](./docs/en/providers/sentry.md) |
| **PostHog** | 1M analytics events/mo, 5,000 session replays, 1M feature flag requests, 100K error tracking events, unlimited team members | Free tier limited to 1 project and 1-year data retention; set up a reverse proxy to bypass ad blockers | [posthog.md](./docs/en/providers/posthog.md) |
| **Grafana Cloud** | Forever Free: 10,000 active metrics series, 50 GB logs, 50 GB traces, 50 GB profiles, 500 VUh k6 load testing | 14-day retention, 3 users; watch Prometheus label cardinality to stay within 10K series | [grafana-cloud.md](./docs/en/providers/grafana-cloud.md) |
| **Axiom** | Personal forever-free log platform: **500 GB/mo ingest**, 30-day retention, 25 GB storage, 10 GB-hr query compute | Max 3 Datasets and 256 fields per Dataset; pairs well with Vercel & Cloudflare logs | [axiom.md](./docs/en/providers/axiom.md) |
| **Better Stack** | 10 uptime monitors (3-min interval), 1 public status page, 3 GB logs + 3 GB traces (3-day retention), 100K error events | Free logs kept for 3 days; great for indie project status pages and uptime checks | [better-stack.md](./docs/en/providers/better-stack.md) |
| **UptimeRobot** | Veteran free uptime monitoring: **50 monitors** (5-min interval), 1 status page, 3-month history, **commercial use allowed** | Free tier supports email alerts only (Slack/Webhook alerts require a paid plan) | [uptimerobot.md](./docs/en/providers/uptimerobot.md) |
| **Healthchecks.io** | Open-source cron/script dead-man's switch: **20 checks**, 3 team members, free Slack/Telegram/ntfy/Webhook alerts | Passive heartbeat monitoring only (no active external HTTP probing); open-source & self-hostable | [healthchecks.md](./docs/en/providers/healthchecks.md) |
| **Tailscale** | Personal free mesh VPN: up to **6 users**, **unlimited personal devices**, 50 tagged resources, MagicDNS & Funnel included | Personal non-commercial use only; DERP relay traffic is bandwidth-limited when direct P2P fails | [tailscale.md](./docs/en/providers/tailscale.md) |
| **ngrok** | 1 free fixed static dev domain, 3 concurrent endpoints, 20,000 HTTP req/mo, 1 GB outbound data/mo | Displays an interstitial warning page on HTML browser visits; meant for webhook debugging, not hosting | [ngrok.md](./docs/en/providers/ngrok.md) |

---

## 8. AI Inference, Compute, Agent Tools, and Model Hosting

| Provider | Core Free Tier Highlights | Key Limits & Caveats | Details |
| :--- | :--- | :--- | :--- |
| **Hugging Face** | Free open-source model & dataset hosting, Spaces CPU Basic (2 vCPU / 16 GB RAM), small daily shared ZeroGPU quota | Free Spaces sleep after 48 hrs idle; general Serverless Inference API free credits have tightened | [huggingface.md](./docs/en/providers/huggingface.md) |
| **Groq** | Ultra-fast open-source LLM API (Llama / Qwen / GPT-OSS / Whisper), OpenAI SDK-compatible, no card required | Strict account-level rate limits (watch per-minute TPM caps; long contexts easily trigger `429`) | [groq.md](./docs/en/providers/groq.md) |
| **Cerebras** | Wafer-scale ultra-fast inference API: **1,000,000 Tokens/day** free (no card, OpenAI-compatible) | Some free-tier models have restricted context windows; protected by RPM/TPM rate limits | [cerebras.md](./docs/en/providers/cerebras.md) |
| **OpenRouter** | Aggregates multiple `:free` models; 50 req/day without a card (**1,000 req/day** unlocked with ≥ $10 lifetime top-up) | Some free upstreams require enabling prompt logging — never send sensitive business data | [openrouter.md](./docs/en/providers/openrouter.md) |
| **Mistral AI** | Card-free Experiment tier (~2 RPM / 500K TPM) covering mainstream small/mid models and Codestral | Very low concurrency, suited only for personal experiments; conversations are used for training by default | [mistral.md](./docs/en/providers/mistral.md) |
| **SiliconFlow** | China-direct always-free open-source chat models (**1,000 RPM / 50K TPM**) + free BGE Embedding & Reranker models | Throttle concurrency on batch embeddings to avoid TPM limits; stick to non-`Pro/` free model IDs | [siliconflow.md](./docs/en/providers/siliconflow.md) |
| **Zhipu Open Platform (BigModel)** | China-direct always-free **GLM-4-Flash series** (unlimited total tokens, 128K context, tool calling), OpenAI-compatible | Free models have account-level concurrency caps; watch billing if calling flagship Plus/Pro models | [zhipu-bigmodel.md](./docs/en/providers/zhipu-bigmodel.md) |
| **Volcengine Ark (Doubao)** | ByteDance Volcengine AI platform: **500K free tokens** per model, plus high daily free tokens via the Collaboration Rewards Program | Collaboration Rewards Program requires opting into data sharing for model improvement — avoid sensitive data | [volcengine-ark.md](./docs/en/providers/volcengine-ark.md) |
| **Modal** | Python serverless GPU/CPU containers: **$30/mo free compute credits**, per-second billing, up to 10 concurrent GPUs | Ideal for on-demand GPU inference & scheduled jobs; set a spend limit if you attach a card | [modal.md](./docs/en/providers/modal.md) |
| **Kaggle Notebooks** | Reliable free cloud compute: **30 hrs/week dual `T4 x2` GPU** (32 GB VRAM) + **20 hrs/week TPU**, up to 12 hrs per session | Phone verification required; crypto mining and proxy tunneling strictly banned; supports background runs | [kaggle.md](./docs/en/providers/kaggle.md) |
| **Tavily** | Real-time web search & content extraction API for AI Agents: **1,000 free Credits/mo** (no card, 100 RPM) | Basic search costs 1 Credit, deep search costs 2 Credits — choose per query to save credits | [tavily.md](./docs/en/providers/tavily.md) |
| **Firecrawl** | Open-source dynamic web-to-Markdown & structured extraction API: **1,000 Credits/mo**, 2 concurrent requests (no card) | Always set a `limit` when running full-site `crawl` to avoid burning all credits at once | [firecrawl.md](./docs/en/providers/firecrawl.md) |
| **Jina AI** | `r.jina.ai/{URL}` one-click web-to-Markdown + Search/Embeddings/Reranker: **10M free tokens** with a free Key | Free token pool is non-commercial (CC-BY-NC); 20 RPM without a Key, 500 RPM with a Key | [jina-ai.md](./docs/en/providers/jina-ai.md) |
| **ElevenLabs** | Best-in-class realistic AI TTS: **10,000 characters/mo** free (~10–12 min of audio) | **Non-commercial use only on Free tier and requires attribution**; voice cloning requires $5/mo Starter | [elevenlabs.md](./docs/en/providers/elevenlabs.md) |

---

## 9. Maps, Geolocation, and IP Intelligence

| Provider | Core Free Tier Highlights | Key Limits & Caveats | Details |
| :--- | :--- | :--- | :--- |
| **Mapbox** | Global vector maps: **50,000 web map loads/mo**, 25,000 mobile MAU, 100,000 geocoding & routing requests | Card required to prevent service interruption; lock frontend tokens with URL domain allowlists | [mapbox.md](./docs/en/providers/mapbox.md) |
| **AMap Open Platform** | China individual-verified free tier: **1.5M map/location calls/mo**, **150K basic LBS calls/mo**, 5,000 POI searches/mo | **Strictly non-commercial**; commercial apps must purchase a commercial license | [amap.md](./docs/en/providers/amap.md) |
| **Tencent Location Service** | China individual-developer free tier: geocoding/reverse-geocoding/autocomplete **6,000 req/day** (5 QPS), POI search 200 req/day | **Non-commercial only**; tight POI search quota — commercial mini-programs require licensing | [tencent-lbs.md](./docs/en/providers/tencent-lbs.md) |
| **IPinfo** | IPinfo Lite: **unlimited free queries** with a registered token (Country/Continent/ASN) + daily-updated free offline DB | City-level geolocation, lat/long, and VPN/proxy detection require paid plans | [ipinfo.md](./docs/en/providers/ipinfo.md) |

---

## 10. Secrets Management, Code Security, and Static Site Utilities

| Provider | Core Free Tier Highlights | Key Limits & Caveats | Details |
| :--- | :--- | :--- | :--- |
| **Infisical** | Open-source cloud `.env` & secrets sync: **5 free identities**, **unlimited projects**, 100+ integrations; MIT core for unlimited self-hosting | Cloud Free tier's 5 identities count both human users and CI machine identities | [infisical.md](./docs/en/providers/infisical.md) |
| **Doppler** | Unified cloud secrets manager: Developer tier includes **5 users**, 10 projects, 4 configs/project, 5 automatic integrations | 3-day audit log retention; excellent CLI and Vercel/GitHub sync experience | [doppler.md](./docs/en/providers/doppler.md) |
| **SonarQube Cloud** | Cloud static code quality & security scanning (30+ languages): **unlimited lines** for public repos, **50,000 LOC** free for private repos | Supports automated PR quality gate comments and SAST vulnerability scanning | [sonarcloud.md](./docs/en/providers/sonarcloud.md) |
| **Codecov** | Test coverage reports & PR feedback: **unlimited public & private repos**, unlimited users for OSS, **≤ 5 users free** for private repos | Integrates with GitHub Actions in a few lines to report coverage badges automatically | [codecov.md](./docs/en/providers/codecov.md) |
| **Snyk** | Developer security scanning (unlimited users): 200 dependency + 100 SAST + 100 container + 300 IaC tests/mo | Active monitored projects are capped on Free tier; inactive projects (> 60 days) risk cleanup | [snyk.md](./docs/en/providers/snyk.md) |
| **Formspree** | Backendless HTML form forwarding for static sites: **50 submissions/mo**, unlimited forms, 30-day history | No file uploads or custom redirect URLs on Free tier; enable Honeypot to block spam bots | [formspree.md](./docs/en/providers/formspree.md) |
| **Web3Forms** | No-signup access-key form forwarding: **250 submissions/mo**, unlimited domains, free hCaptcha & custom redirects | File uploads, webhooks, and auto-responder emails require upgrading to Pro | [web3forms.md](./docs/en/providers/web3forms.md) |
| **Giscus** | **100% forever-free open-source blog comment system** powered by GitHub Discussions, zero ads, no database | Linked repository must be Public; visitors need a GitHub account to leave comments | [giscus.md](./docs/en/providers/giscus.md) |

---

## Directory Structure and Local Development

```text
.
├── README.md                         # Overview & index in Chinese (default, 91 providers)
├── README.en.md                      # Overview & index in English (91 providers)
├── CONTRIBUTING.md                   # Detailed contribution & PR guidelines
├── assets/                           # README banner & architecture showcase graphics
│   ├── banner.svg
│   └── site-showcase.svg
├── .github/
│   ├── PULL_REQUEST_TEMPLATE.md      # Standard Pull Request checklist template
│   └── workflows/deploy.yml          # GitHub Actions CI/CD workflow for GitHub Pages
├── app/                              # Astro bilingual static site (Dark/Light, BM25 search, SEO, Sitemap, RSS)
└── docs/
    ├── zh/                           # Chinese documentation (default)
    │   ├── dev/                      # 12 zero-cost solution comparisons
    │   └── providers/                # 91 provider free-tier docs (alphabetical)
    └── en/                           # English documentation
        ├── dev/                      # 12 zero-cost solution comparisons
        │   ├── auth-and-email.md
        │   ├── automation-cron-workflows.md
        │   ├── database-selection.md
        │   ├── free-ai-api-guide.md
        │   ├── free-image-hosting.md
        │   ├── maps-geo-ip.md
        │   ├── messaging-push-rtc.md
        │   ├── networking-tunnel-security.md
        │   ├── observability-monitoring.md
        │   ├── serverless-containers.md
        │   ├── static-site-blog.md
        │   └── zero-cost-fullstack.md
        └── providers/                # 91 provider free-tier docs (alphabetical)
```

### Run the Astro Site Locally (Node.js 20+ / 22)

```bash
cd app
npm install
npm run dev     # Local preview at http://localhost:4321
npm run check   # Run Astro / TypeScript diagnostics
npm run build   # Build static output (with BM25 indexes, Sitemap, bilingual RSS)
```

### Deploy to Cloudflare / Vercel

Deployment configurations are included at the repository root (keep the platform Root Directory as `/` because `app/` reads `docs/` and `README*.md` from the parent directory during build):

- **Vercel**: Configured via [vercel.json](./vercel.json) (`cd app && npm ci`, `cd app && npm run build`, output directory `app/dist`). Import the repository in Vercel to deploy, and optionally set `SITE_URL` for your custom domain.
- **Cloudflare Workers Static Assets**: Configured via [wrangler.jsonc](./wrangler.jsonc) and [app/public/_headers](./app/public/_headers) (security & cache headers). Run `npx wrangler deploy` or connect the repo in the Cloudflare Dashboard.
- **Cloudflare Pages**: If using Pages Git integration, set the build command to `cd app && npm ci && npm run build` and output directory to `app/dist` (`app/dist/_headers` is copied automatically).

---

## Contributing and Pull Request Guidelines

Contributions are welcome! Whether you are adding a newly discovered free tier, updating changed limits, or polishing the Astro site, please see [CONTRIBUTING.md](./CONTRIBUTING.md) and follow these rules:

1. **Branches and Commit Conventions**
   - Use descriptive branches such as `docs/add-<provider>`, `docs/update-<provider>`, `docs/dev-<topic>`, `feat/<name>`, or `fix/<issue>`.
   - Follow **Conventional Commits**:
     - `docs(provider): add <name>` / `docs(provider): update <name> free quota`
     - `docs(dev): improve <topic> comparison`
     - `feat(app): ...` / `fix(app): ...` / `style(app): ...`
2. **Documentation and Bilingual Sync Standards**
   - **Verify against official docs**: Every quota, expiration window, regional limitation, commercial restriction, and credit-card requirement must be backed by direct official pricing/quota URLs.
   - **Sync ZH and EN**: Update both `docs/zh/` and `docs/en/` along with the summary tables in `README.md` and `README.en.md`.
   - **Preserve heading structure**: Use lowercase `kebab-case.md` filenames. Keep `## 1.` through `## 10.` strictly for the 10 provider categories and do not add leading numbers to other `##` headings so `app/` catalog parsing remains intact.
3. **Pre-PR Verification**
   - Run `cd app && npm run check && npm run build` locally to confirm zero type errors and clean static generation.
   - Fill out the checklist in [.github/PULL_REQUEST_TEMPLATE.md](./.github/PULL_REQUEST_TEMPLATE.md) with official reference links when opening your PR.

---

## Disclaimer

- All content in this repository and on `https://aibyte.me` is curated and generated by AI; no responsibility or warranty is assumed for its accuracy, completeness, or timeliness.
- Free-tier quotas, card verification rules, idle suspension windows, and commercial usage policies change periodically—always verify against the official pricing links inside each guide before deploying production workloads.
- For services requiring a payment method on file, **configure billing budgets, alerts, or hard spending caps** right away to avoid unexpected overage charges.

---

## License

This repository uses a **dual-license** structure separating code from written content:

- **Source code & tooling** (`app/`, `.github/`): Licensed under the [MIT License](./LICENSE).
- **Articles, topic series, comparisons, docs & visual assets** (`docs/`, `README*.md`, `assets/`): Licensed under [CC BY-NC-SA 4.0](./LICENSE-CONTENT) (Attribution-NonCommercial-ShareAlike 4.0 International). You may share and adapt the content with proper attribution to `aibyte.me` for non-commercial purposes under the same license.
