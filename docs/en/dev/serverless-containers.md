# Serverless Functions, Container Hosting & Free VPS Guide

> [中文](../../zh/dev/serverless-containers.md) | **English**

When choosing a compute platform, the key is distinguishing four execution models: **Edge Serverless (V8 Isolates)**, **Serverless Containers (Scale to Zero)**, **Full-Stack PaaS**, and **Always-On Virtual Private Servers (VPS)**. This guide organizes free tiers, quota-saving configs, and selection boundaries by model.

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

## 2. Comparison Across the 4 Compute Models

### A. Edge Serverless Functions (Zero Cold Start, Ideal for APIs/Proxies/SSR)
| Platform | Core Free Quota | Runtime Limits | Details |
| :--- | :--- | :--- | :--- |
| **Cloudflare Workers** | **100,000 requests/day**, 10 ms CPU/req, $0 egress | JS/TS/Wasm/Python; not suited for long-lived heavy compute | [cloudflare.md](../providers/cloudflare.md) |
| **Deno Deploy** | **1M requests/mo**, **10 hrs active CPU**, 20 GiB bandwidth | JS/TS; I/O wait consumes no CPU; built-in KV & Cron | [deno-deploy.md](../providers/deno-deploy.md) |
| **AWS Lambda** | **1M requests/mo**, 400k GB-seconds (Always Free) | All languages; slower cold starts, watch egress fees | [aws.md](../providers/aws.md) |
| **Alibaba Cloud FC** | **1M invocations/mo** + 400k GB-seconds (Mainland China direct) | All languages / custom images; watch public IP & logging charges | [aliyun.md](../providers/aliyun.md) |

### B. Serverless Containers & GPUs (Any Docker / Python, Pay-per-Use)
| Platform | Core Free Quota | Key Features & Caveats | Details |
| :--- | :--- | :--- | :--- |
| **Google Cloud Run** | **2M requests/mo**, 360k GiB-seconds, 180k vCPU-seconds | Production-grade stability; card required, 1 GB/mo egress cap | [google.md](../providers/google.md) |
| **Azure Container Apps** | **2M requests/mo**, 360k GiB-seconds, 180k vCPU-seconds | Be sure to set `minReplicas: 0` to enable scale-to-zero | [azure.md](../providers/azure.md) |
| **Fly.io** | **$5/mo flexible free credit** with card (up to 3 edge MicroVMs) | Multi-region global deployment & persistent volumes; enable auto-stop | [fly-io.md](../providers/fly-io.md) |
| **Modal (Python / GPU)** | **$30/mo free compute** (per-second T4/L4/A10G/H100) | Ideal for Python AI inference, media transcoding & scraping | [modal.md](../providers/modal.md) |
| **Hugging Face Spaces** | Free CPU Basic (**2 vCPU / 16 GB RAM**) + small daily ZeroGPU quota | Great for quick AI demos; auto-sleeps after 48h idle | [huggingface.md](../providers/huggingface.md) |

### C. Ready-to-Use PaaS (`git push` to Deploy)
| Platform | Core Free Quota | Key Limits | Details |
| :--- | :--- | :--- | :--- |
| **Render** | Shared **750 hrs/mo** (512 MB RAM / 0.1 CPU) | Sleeps after 15 min idle (~50s cold start); no persistent disk | [render.md](../providers/render.md) |
| **Zeabur** | Card-free Free tier (~1 vCPU / 512 MB RAM / 1 GB storage) | Great DX & templates; heavy databases restricted | [zeabur.md](../providers/zeabur.md) |
| **Railway** | $5 first-month trial; ongoing Free tier **$1/mo credit** | Enable App Sleeping to stretch credit; $5/mo Hobby for always-on | [railway.md](../providers/railway.md) |

### D. Always-On Free VPS (Full Linux Root, Docker Compose Support)
| Platform | Free Specs | Key Limits | Details |
| :--- | :--- | :--- | :--- |
| **Oracle Cloud (OCI)** | Ampere ARM (~**2 OCPU / 12 GB RAM**) + 2× AMD Micro + **200 GB storage + 10 TB/mo egress** | Strict signup verification; Home Region only; idle reclamation risk | [oracle.md](../providers/oracle.md) |
| **Google Compute Engine** | 1× `e2-micro` (0.25 shared vCPU / 1 GB RAM) + 30 GB disk | Limited to 3 US regions; **1 GB/mo North America egress** (never serve heavy traffic directly) | [google.md](../providers/google.md) |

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

## Related Guides
- [Tunneling, Remote Networking, Secrets Management & Code Security](./networking-tunnel-security.md)
- [Free Logging, Error Tracking, Uptime Monitoring & Observability Guide](./observability-monitoring.md)
- [Free LLM API Selection & Multi-Provider Failover Guide](./free-ai-api-guide.md)
