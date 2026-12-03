# Serverless Functions, Container Hosting & Free VPS Guide

> [中文](../../zh/dev/serverless-containers.md) | **English**

When choosing a compute platform, the key is distinguishing four execution models: **Edge Serverless (V8 Isolates)**, **Serverless Containers (Scale to Zero)**, **Full-Stack PaaS**, and **Always-On Virtual Private Servers (VPS)**. This guide compares free tiers across **cold starts, max execution timeout, card/overage safety, and runtime limits**.

---

## 1. Compute Model Decision Tree

```mermaid
flowchart TD
    APP["What is your backend architecture?"] --> JS["Lightweight JS/TS APIs, Proxies, SSR"]
    APP --> DOCKER["Any-language Docker Containers (Go/Python/Java/Rust)"]
    APP --> GPU["Python AI Inference / GPU Batch Jobs"]
    APP --> VPS["Always-on + Docker Compose + Full Root"]

    JS --> EDGE["Cloudflare Workers / Deno Deploy"]
    DOCKER --> STABLE["Production-grade Scale-to-Zero → Google Cloud Run / Azure Container Apps"]
    DOCKER --> EASY["Card-free Quick Demos → Zeabur / Render / Fly.io"]
    GPU --> ONLINE["On-demand Online GPU API → Modal ($30/mo) / HF Spaces"]
    GPU --> TRAIN["Offline Training & Fine-tuning → Kaggle (30h T4x2) / Colab"]
    VPS --> OCI["Oracle Cloud ARM (2C12G + 10TB Egress) + Cloudflare Tunnel"]
```

---

## 2. Multi-Dimensional Comparison Across the 4 Models

### A. Edge Serverless Functions (Zero Cold Start, Ideal for APIs/Proxies/SSR)
| Platform | Core Free Quota | Cold Start & Timeout Limits | Runtime & Egress Caps | Card Required | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Cloudflare Workers** | **100,000 requests/day**, 10 ms CPU/req | **< 5 ms zero cold start**; subrequests pause clock | JS/TS/Wasm/Python; **$0 egress fees** | No card | [Guide](../providers/cloudflare.md) · [Plans](https://www.cloudflare.com/plans/developer-platform/) |
| **Deno Deploy** | **1M requests/mo**, **10 hrs active CPU** | **Millisecond cold starts**; I/O wait free | JS/TS; **20 GiB egress/mo**, built-in KV & Cron | No card | [Guide](../providers/deno-deploy.md) · [Pricing](https://deno.com/deploy/pricing) |
| **AWS Lambda** | **1M requests/mo**, 400k GB-seconds (Always Free) | Hundreds of ms–2s cold start; **15 min max/req** | All languages; watch public egress billing | Card required | [Guide](../providers/aws.md) · [Pricing](https://aws.amazon.com/lambda/pricing/) |
| **Alibaba Cloud FC** | **1M invocations/mo** + 400k GB-seconds (CN direct) | ms-to-second cold start; async execution supported | All languages / Docker images; egress billed separately | KYC (Mainland CN) | [Guide](../providers/aliyun.md) · [Free Center](https://free.aliyun.com/) |

### B. Serverless Containers & GPUs (Any Docker / Python, Pay-per-Use)
| Platform | Core Free Quota | Cold Start & Scaling | Card & Overage Safety | Key Features & Caveats | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Google Cloud Run** | **2M requests/mo**, 360k GiB-sec, 180k vCPU-sec | ~1–3s cold start; **60 min max timeout** | **Card required**; 1 GB/mo egress cap | Production stable; set `--min-instances 0` | [Guide](../providers/google.md) · [Free Tier](https://cloud.google.com/free) |
| **Azure Container Apps** | **2M requests/mo**, 360k GiB-sec, 180k vCPU-sec | Seconds to wake from 0; WebSocket OK | **Card required** (Students card-free) | Always configure `minReplicas: 0` | [Guide](../providers/azure.md) · [Free Services](https://azure.microsoft.com/en-us/pricing/free-services) |
| **Fly.io** | **$5/mo flexible free credit** (up to 3 MicroVMs) | Auto-wakes in **~0.3–1s**; persistent volumes | Card for $5/mo; $1 trial without card | Enable `auto_stop`; avoid paid dedicated IPv4 | [Guide](../providers/fly-io.md) · [Pricing](https://fly.io/pricing) |
| **Modal (Python / GPU)** | **$30/mo free compute** (per-sec T4/L4/A10G/H100) | Container cold start typically **1–5s** | Card-free limited; budget controls available | Ideal for Python AI inference, media & scraping | [Guide](../providers/modal.md) · [Pricing](https://modal.com/pricing) |
| **Hugging Face Spaces** | Free CPU Basic (**2 vCPU / 16 GB RAM**) + ZeroGPU | **Auto-sleeps after 48h idle** | **No card**; hard-capped $0 risk | Best for AI demos, not core prod APIs | [Guide](../providers/huggingface.md) · [Spaces Docs](https://huggingface.co/docs/hub/spaces-overview) |

### C. Ready-to-Use PaaS (`git push` to Deploy)
| Platform | Core Free Quota | Sleep / Cold Start | Card Required | Key Limits | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Render** | Shared **750 hrs/mo** (512 MB RAM / 0.1 CPU) | **Sleeps after 15m idle (~50s cold start)** | **No card** | No persistent disk; unsuitable for webhooks | [Guide](../providers/render.md) · [Pricing](https://render.com/pricing) |
| **Zeabur** | Card-free Free tier (~1 vCPU / 512 MB / 1 GB disk) | Always-on / quota throttled | **No card** | Great DX & templates; heavy DBs restricted | [Guide](../providers/zeabur.md) · [Pricing](https://zeabur.com/pricing) |
| **Railway** | $5 first-month trial; ongoing **$1/mo credit** | App Sleeping saves usage credit | Card-free trial | Always-on services need $5/mo Hobby | [Guide](../providers/railway.md) · [Pricing](https://railway.com/pricing) |

### D. Always-On Free VPS (Full Linux Root, Docker Compose Support)
| Platform | Free Specs | Network & Egress | Card & Verification | Key Limits | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Oracle Cloud (OCI)** | Ampere ARM (~**2 OCPU / 12 GB RAM**) + 2× AMD Micro + **200 GB storage** | **10 TB/mo egress** (best in class) | Strict card verification | Home Region only; idle reclamation risk | [Guide](../providers/oracle.md) · [Always Free](https://www.oracle.com/cloud/free/) |
| **Google Compute Engine** | 1× `e2-micro` (0.25 shared vCPU / 1 GB RAM) + 30 GB disk | **1 GB/mo NA egress** (never serve heavy traffic) | **Card required** | 3 US regions only (`us-west1/central1/east1`) | [Guide](../providers/google.md) · [Free Tier](https://cloud.google.com/free) |

---

## 3. Essential Anti-Overage Config Snippets

### A. Enable Auto-Stop on Fly.io (Protect Your $5/mo Credit)
Enable `auto_stop_machines = "stop"` in your project root `fly.toml`, and avoid allocating a paid dedicated IPv4 address:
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

### B. Cap Max Instances & Scale to Zero on Google Cloud Run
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

## 4. Practical Pitfalls Checklist

1. **Never Serve Large Static Assets Directly From Containers**: Free public egress on Cloud Run, GCP `e2-micro`, and AWS Lambda is heavily capped (~1 GB). Always put [Cloudflare CDN / R2](../providers/cloudflare.md) in front to offload static traffic.
2. **Watch Cold-Start Timeouts on Webhooks**: [Render Free](../providers/render.md) takes ~50 seconds to wake from sleep, far exceeding the 3–5 second webhook timeout of Stripe, Feishu, or WeChat. Host webhook endpoints on [Cloudflare Workers](../providers/cloudflare.md) or [Deno Deploy](../providers/deno-deploy.md) instead.
3. **Mind the ARM64 Architecture on Oracle Cloud**: Ampere A1 instances use **ARM64 (`linux/arm64`)**. Ensure your Docker images support `arm64` or build multi-arch images using `docker buildx`.

---

## 5. Referenced Providers & Official Links

| Provider | Handbook Doc | Official Site & Pricing | Official Docs |
| :--- | :--- | :--- | :--- |
| **Cloudflare Workers** | [cloudflare.md](../providers/cloudflare.md) | [Developer Plans](https://www.cloudflare.com/plans/developer-platform/) | [Plans](https://www.cloudflare.com/plans/) |
| **Deno Deploy** | [deno-deploy.md](../providers/deno-deploy.md) | [Pricing](https://deno.com/deploy/pricing) | [Deno Deploy Docs](https://docs.deno.com/deploy/) |
| **AWS Lambda** | [aws.md](../providers/aws.md) | [Lambda Pricing](https://aws.amazon.com/lambda/pricing/) | [AWS Free Tier](https://aws.amazon.com/free/) |
| **Alibaba Cloud FC** | [aliyun.md](../providers/aliyun.md) | [Free Tier](https://free.aliyun.com/) | [Alibaba Cloud](https://www.alibabacloud.com/) |
| **Google Cloud Run / GCE** | [google.md](../providers/google.md) | [GCP Free Tier](https://cloud.google.com/free) | [Firebase Pricing](https://firebase.google.com/pricing) |
| **Azure Container Apps** | [azure.md](../providers/azure.md) | [Free Services](https://azure.microsoft.com/en-us/pricing/free-services) | [Azure Account](https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account) |
| **Fly.io / Modal / HF** | [fly-io.md](../providers/fly-io.md) · [modal.md](../providers/modal.md) · [huggingface.md](../providers/huggingface.md) | [Fly](https://fly.io/pricing) · [Modal](https://modal.com/pricing) · [HF](https://huggingface.co/pricing) | [Fly Docs](https://fly.io/docs/about/pricing/) · [Modal Docs](https://modal.com/docs) · [Spaces](https://huggingface.co/docs/hub/spaces-overview) |
| **Render / Zeabur / Railway** | [render.md](../providers/render.md) · [zeabur.md](../providers/zeabur.md) · [railway.md](../providers/railway.md) | [Render](https://render.com/pricing) · [Zeabur](https://zeabur.com/pricing) · [Railway](https://railway.com/pricing) | [Render Free](https://render.com/docs/free) · [Zeabur Plans](https://zeabur.com/docs/billing/plans) · [Railway Docs](https://docs.railway.com/reference/pricing/plans) |
| **Oracle Cloud** | [oracle.md](../providers/oracle.md) | [OCI Free Tier](https://www.oracle.com/cloud/free/) | [Always Free Docs](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) |

---

## Related Guides
- [Tunneling, Remote Networking, Secrets Management & Code Security](./networking-tunnel-security.md)
- [Free Logging, Error Tracking, Uptime Monitoring & Observability Guide](./observability-monitoring.md)
- [Free LLM API Selection & Multi-Provider Failover Guide](./free-ai-api-guide.md)
