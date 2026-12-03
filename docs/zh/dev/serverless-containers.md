# 无服务器函数、容器托管与免费 VPS 部署方案

> **中文** | [English](../../en/dev/serverless-containers.md)

选择计算平台时，核心要区分四种运行形态：**边缘无服务器（V8 Isolate）**、**无服务器容器（Scale to Zero）**、**全栈 PaaS** 以及 **长期常驻虚拟机（VPS）**。本文从**冷启动、最长执行超时、绑卡与防误扣费、免费配额**四大核心维度梳理选型边界与实战配置。

---

## 1. 计算形态选型决策图

```mermaid
flowchart TD
    APP["你的后端是什么形态？"] --> JS["轻量 JS/TS API、代理、SSR"]
    APP --> DOCKER["任意语言 Docker 容器 (Go/Python/Java/Rust)"]
    APP --> GPU["Python AI 推理 / GPU 批处理"]
    APP --> VPS["长期常驻 + Docker Compose + 完整 Root"]

    JS --> EDGE["Cloudflare Workers / Deno Deploy"]
    DOCKER --> STABLE["生产稳定缩容至零 → Google Cloud Run / Azure Container Apps"]
    DOCKER --> EASY["免绑卡快速 Demo → Zeabur / Render / Fly.io"]
    GPU --> ONLINE["线上按需 GPU API → Modal ($30/月) / HF Spaces"]
    GPU --> TRAIN["离线训练微调 → Kaggle (30h T4x2) / Colab"]
    VPS --> OCI["Oracle Cloud ARM (2C12G + 10TB流量) + Cloudflare Tunnel"]
```

---

## 2. 四大计算形态多维对比

### A. 边缘无服务器函数（零冷启动、适合 API/转发/SSR）
| 平台 | 核心免费额度 | 冷启动与超时上限 | 运行时与出站限制 | 绑卡要求 | 详评与官方直链 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Cloudflare Workers** | **100,000 次请求/天**、10 ms CPU/次 | **< 5 ms 零冷启动**；HTTP 子请求可挂起 | JS/TS/Wasm/Python；**免出站流量费** | 免绑卡 | [详评](../providers/cloudflare.md) · [官方方案](https://www.cloudflare.com/plans/developer-platform/) |
| **Deno Deploy** | **100 万次请求/月**、**10 小时 Active CPU** | **毫秒级冷启动**；I/O 等待不耗 CPU | JS/TS；**20 GiB 出站/月**，内置 KV 与 Cron | 免绑卡 | [详评](../providers/deno-deploy.md) · [官方定价](https://deno.com/deploy/pricing) |
| **AWS Lambda** | **100 万次请求/月**、40 万 GB-秒（永久免费） | 数百 ms – 2s 冷启动；最长 **15 分钟/次** | 全语言支持；超额按量且公网出站需关注费用 | 需绑卡 | [详评](../providers/aws.md) · [官方定价](https://aws.amazon.com/lambda/pricing/) |
| **阿里云函数计算 FC** | **100 万次调用/月** + 40 万 GB-秒（国内直连） | 毫秒至秒级冷启动；支持异步长执行 | 全语言/自定义镜像；公网出站与 SLS 另计费 | 实名认证（国内） | [详评](../providers/aliyun.md) · [免费中心](https://free.aliyun.com/) |

### B. 无服务器容器与 GPU（支持任意 Docker / Python、按需计费）
| 平台 | 核心免费额度 | 冷启动与伸缩特性 | 绑卡与超额防扣费 | 关键特性与注意 | 详评与官方直链 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Google Cloud Run** | **200 万次请求/月**、36 万 GiB-秒、18 万 vCPU-秒 | 约 1–3 秒冷启动；最长请求 **60 分钟** | **需绑卡**；出站限 1 GB/月 | 生产级稳定，务必设 `--min-instances 0` | [详评](../providers/google.md) · [免费套餐](https://cloud.google.com/free) |
| **Azure Container Apps** | **200 万次请求/月**、36 万 GiB-秒、18 万 vCPU-秒 | 缩容至 0 后约数秒唤醒；支持 WebSocket | **需绑卡**（学生免卡） | 务必配置 `minReplicas: 0` | [详评](../providers/azure.md) · [官方免费层](https://azure.microsoft.com/en-us/pricing/free-services) |
| **Fly.io** | 每月 **$5 免费弹性额度**（最多 3 台边缘 MicroVM） | 自动唤醒约 **0.3–1 秒**；支持持久化卷 | 绑卡享 $5/月；免卡 $1 起步 | 开启 `auto_stop`；避免误开收费专用 IPv4 | [详评](../providers/fly-io.md) · [官方定价](https://fly.io/pricing) |
| **Modal（Python / GPU）** | 每月 **$30 免费算力**（按秒租用 T4/L4/A10G/H100） | 容器冷启动通常 **1–5 秒** | 绑卡前部分限额；无硬扣费可设预算 | Python AI 推理、音视频转码与爬虫利器 | [详评](../providers/modal.md) · [官方定价](https://modal.com/pricing) |
| **Hugging Face Spaces** | Free CPU Basic（**2 vCPU / 16 GB RAM**）+ 每日 ZeroGPU | 闲置 **48 小时自动休眠**；访问唤醒需重构/加载 | **免绑卡**；硬限额零风险 | 适合展示 AI Demo，不建议跑生产核心接口 | [详评](../providers/huggingface.md) · [Spaces 文档](https://huggingface.co/docs/hub/spaces-overview) |

### C. 开箱即用 PaaS（Git Push 即部署）
| 平台 | 核心免费额度 | 休眠 / 冷启动 | 绑卡要求 | 关键限制 | 详评与官方直链 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Render** | 共享 **750 小时/月**（512 MB RAM / 0.1 CPU） | **15 分钟无流量休眠，冷启动约 50 秒** | **免绑卡** | 无持久化磁盘；不适合 Webhook | [详评](../providers/render.md) · [官方定价](https://render.com/pricing) |
| **Zeabur** | 免绑卡 Free 区（约 1 vCPU / 512 MB / 1 GB 盘） | 稳定常驻 / 按配额限流 | **免绑卡** | 中文体验极佳；部分重型数据库受限 | [详评](../providers/zeabur.md) · [官方定价](https://zeabur.com/pricing) |
| **Railway** | 首月 $5 试用；长期 Free 每月 **$1 抵扣金** | 可开启 App Sleeping 休眠省额度 | 试用期免卡 | 常驻后端建议升级 $5/月 Hobby | [详评](../providers/railway.md) · [官方定价](https://railway.com/pricing) |

### D. 长期常驻免费 VPS（完整 Linux Root 权限、支持 Docker Compose）
| 平台 | 免费配置 | 网络带宽与出站 | 绑卡与审核要求 | 关键限制 | 详评与官方直链 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Oracle Cloud（OCI）** | Ampere ARM（约 **2 OCPU / 12 GB RAM**）+ 2 台 AMD Micro + **200 GB 硬盘** | **10 TB/月出站流量**（业界最高） | 需绑卡，注册审核较严 | 限 Home Region；长期极低负载有闲置回收风险 | [详评](../providers/oracle.md) · [Always Free](https://www.oracle.com/cloud/free/) |
| **Google Compute Engine** | 1 台 `e2-micro`（0.25 vCPU 共享 / 1 GB RAM）+ 30 GB 硬盘 | **北美出站仅 1 GB/月**（严禁直出大流量） | **需绑卡** | 仅限美国 3 个区域（`us-west1/central1/east1`） | [详评](../providers/google.md) · [Free Tier](https://cloud.google.com/free) |

---

## 3. 核心防超额配置片段

### A. Fly.io 开启自动启停（守住 $5/月免费额度）
在项目根目录 `fly.toml` 中启用 `auto_stop_machines = "stop"`，并避免申请收费的独立专用 IPv4：
```toml
[http_service]
  internal_port = 8080
  force_https = true
  auto_stop_machines = "stop"
  auto_start_machines = true
  min_machines_running = 0

[[vm]]
  size = "shared-cpu-1x"
  memory = "256mb"
```

### B. Google Cloud Run 严控实例数与最小实例为 0
```bash
gcloud run deploy my-api \
  --image gcr.io/PROJECT_ID/my-api \
  --region us-central1 \
  --min-instances 0 \
  --max-instances 3 \
  --cpu 1 \
  --memory 512Mi \
  --allow-unauthenticated
```

---

## 4. 实战避坑清单

1. **不要把大静态文件放进容器出站**：Cloud Run、GCP `e2-micro` 与 AWS Lambda 的免费公网出站流量非常有限（1 GB 左右），静态资源务必前置 [Cloudflare CDN / R2](../providers/cloudflare.md) 分担出站流量。
2. **注意冷启动对 Webhook 的影响**：[Render Free](../providers/render.md) 休眠唤醒约需 50 秒，远超 Stripe / 飞书 / 微信 Webhook 的 3–5 秒超时阈值；Webhook 接收端应优先部署在 [Cloudflare Workers](../providers/cloudflare.md) 或 [Deno Deploy](../providers/deno-deploy.md)。
3. **Oracle Cloud 镜像架构提醒**：Ampere A1 是 **ARM64（`linux/arm64`）** 架构，部署 Docker 镜像时务必确认目标镜像支持 `arm64` 或使用 `docker buildx` 构建多架构镜像。

---

## 5. 涉及厂商官方文档速查

| 厂商 | 站内详评 | 官方网站 / 定价 | 官方文档 |
| :--- | :--- | :--- | :--- |
| **Cloudflare Workers** | [cloudflare.md](../providers/cloudflare.md) | [官网与方案](https://www.cloudflare.com/plans/developer-platform/) | [Plans](https://www.cloudflare.com/plans/) |
| **Deno Deploy** | [deno-deploy.md](../providers/deno-deploy.md) | [官网与定价](https://deno.com/deploy/pricing) | [官方文档](https://docs.deno.com/deploy/) |
| **AWS Lambda** | [aws.md](../providers/aws.md) | [Lambda 定价](https://aws.amazon.com/lambda/pricing/) | [AWS Free Tier](https://aws.amazon.com/free/) |
| **阿里云函数计算 FC** | [aliyun.md](../providers/aliyun.md) | [阿里云免费中心](https://free.aliyun.com/) | [官网](https://www.aliyun.com/) |
| **Google Cloud Run / GCE** | [google.md](../providers/google.md) | [GCP Free Tier](https://cloud.google.com/free) | [Firebase/GCP](https://firebase.google.com/pricing) |
| **Azure Container Apps** | [azure.md](../providers/azure.md) | [Azure 免费服务](https://azure.microsoft.com/en-us/pricing/free-services) | [账号说明](https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account) |
| **Fly.io / Modal / HF** | [fly-io.md](../providers/fly-io.md) · [modal.md](../providers/modal.md) · [huggingface.md](../providers/huggingface.md) | [Fly](https://fly.io/pricing) · [Modal](https://modal.com/pricing) · [HF](https://huggingface.co/pricing) | [Fly 文档](https://fly.io/docs/about/pricing/) · [Modal 文档](https://modal.com/docs) · [Spaces](https://huggingface.co/docs/hub/spaces-overview) |
| **Render / Zeabur / Railway** | [render.md](../providers/render.md) · [zeabur.md](../providers/zeabur.md) · [railway.md](../providers/railway.md) | [Render](https://render.com/pricing) · [Zeabur](https://zeabur.com/pricing) · [Railway](https://railway.com/pricing) | [Render Free](https://render.com/docs/free) · [Zeabur Plans](https://zeabur.com/docs/billing/plans) · [Railway Docs](https://docs.railway.com/reference/pricing/plans) |
| **Oracle Cloud** | [oracle.md](../providers/oracle.md) | [OCI Free Tier](https://www.oracle.com/cloud/free/) | [Always Free 文档](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) |

---

## 相关专题方案
- [内网穿透、远程组网、密钥管理与代码安全方案](./networking-tunnel-security.md)
- [免费日志、错误追踪、存活监控与可观测性方案](./observability-monitoring.md)
- [免费大模型 API 选型与多源容灾指南](./free-ai-api-guide.md)
