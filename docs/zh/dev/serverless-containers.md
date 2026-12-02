# 无服务器函数、容器托管与免费 VPS 部署方案

> **中文** | [English](../../en/dev/serverless-containers.md)

选择计算平台时，核心要区分四种运行形态：**边缘无服务器（V8 Isolate）**、**无服务器容器（Scale to Zero）**、**全栈 PaaS** 以及 **长期常驻虚拟机（VPS）**。本文按形态梳理免费方案、关键省额度配置与选型边界。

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

## 2. 四大计算形态横向对比

### A. 边缘无服务器函数（零冷启动、适合 API/转发/SSR）
| 平台 | 核心免费额度 | 运行时限制 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **Cloudflare Workers** | **100,000 次请求/天**、10 ms CPU/次、免出站费 | JS/TS/Wasm/Python；不支持长连接重计算 | [cloudflare.md](../providers/cloudflare.md) |
| **Deno Deploy** | **100 万次请求/月**、**10 小时 Active CPU**、20 GiB 带宽 | JS/TS；I/O 等待不耗 CPU，内置 KV 与 Cron | [deno-deploy.md](../providers/deno-deploy.md) |
| **AWS Lambda** | **100 万次请求/月**、40 万 GB-秒（永久免费） | 全语言支持；冷启动略慢，需注意出站流量费 | [aws.md](../providers/aws.md) |
| **阿里云函数计算 FC** | **100 万次调用/月** + 40 万 GB-秒（国内直连） | 全语言/自定义镜像；注意关联公网与日志费用 | [aliyun.md](../providers/aliyun.md) |

### B. 无服务器容器与 GPU（支持任意 Docker / Python、按需计费）
| 平台 | 核心免费额度 | 关键特性与注意 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **Google Cloud Run** | **200 万次请求/月**、36 万 GiB-秒、18 万 vCPU-秒 | 生产级稳定；需绑卡，出站流量限 1 GB/月 | [google.md](../providers/google.md) |
| **Azure Container Apps** | **200 万次请求/月**、36 万 GiB-秒、18 万 vCPU-秒 | 务必设置 `minReplicas: 0` 允许缩容至零 | [azure.md](../providers/azure.md) |
| **Fly.io** | 绑卡每月 **$5 免费弹性额度**（最多 3 台边缘 MicroVM） | 支持全球多地部署与持久化卷；开启自动启停 | [fly-io.md](../providers/fly-io.md) |
| **Modal（Python / GPU）** | 每月 **$30 免费算力**（按秒租用 T4/L4/A10G/H100） | Python AI 推理、音视频转码与爬虫利器 | [modal.md](../providers/modal.md) |
| **Hugging Face Spaces** | 免费 CPU Basic（**2 vCPU / 16 GB RAM**）+ 每日少量 ZeroGPU | 适合快速展示 AI Demo，闲置 48 小时自动休眠 | [huggingface.md](../providers/huggingface.md) |

### C. 开箱即用 PaaS（Git Push 即部署）
| 平台 | 核心免费额度 | 关键限制 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **Render** | 共享 **750 小时/月**（512 MB RAM / 0.1 CPU） | 15 分钟无流量休眠，冷启动约 50 秒；无持久化磁盘 | [render.md](../providers/render.md) |
| **Zeabur** | 免绑卡 Free 区（约 1 vCPU / 512 MB RAM / 1 GB 存储） | 中文体验与模板极佳；部分重型数据库受限 | [zeabur.md](../providers/zeabur.md) |
| **Railway** | 首月 $5 试用；长期 Free 每月 **$1 抵扣金** | 需开启 App Sleeping 省额度；常驻建议 $5/月 Hobby | [railway.md](../providers/railway.md) |

### D. 长期常驻免费 VPS（完整 Linux Root 权限、支持 Docker Compose）
| 平台 | 免费配置 | 关键限制 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **Oracle Cloud（OCI）** | Ampere ARM（约 **2 OCPU / 12 GB RAM**）+ 2 台 AMD Micro + **200 GB 硬盘 + 10 TB/月出站流量** | 注册审核严；限 Home Region；长期极低负载有闲置回收风险 | [oracle.md](../providers/oracle.md) |
| **Google Compute Engine** | 1 台 `e2-micro`（0.25 vCPU 共享 / 1 GB RAM）+ 30 GB 硬盘 | 仅限美国特定 3 个区域；**北美出站仅 1 GB/月**（切勿直出大流量） | [google.md](../providers/google.md) |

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

## 相关专题方案
- [内网穿透、远程组网、密钥管理与代码安全方案](./networking-tunnel-security.md)
- [免费日志、错误追踪、存活监控与可观测性方案](./observability-monitoring.md)
- [免费大模型 API 选型与多源容灾指南](./free-ai-api-guide.md)
