# Modal Free Tier Guide (Starter Plan)

> [中文](../../zh/providers/modal.md) | **English**

[Modal](https://modal.com/) is a **serverless GPU / CPU container platform** built for Python and AI engineers. With just a few lines of Python decorator code, you can run model inference (ComfyUI, vLLM, Whisper), audio/video transcoding, or scheduled scrapers per second on cloud GPUs (T4, L4, A10G, H100, etc.) with ultra-fast cold starts and automatic scale-to-zero when idle.

> **Notes**
> - Official pricing and docs: [Modal Pricing](https://modal.com/pricing) · [Official Developer Docs](https://modal.com/docs)
> - The Starter plan **permanently grants $30/month in free compute credits**, making Modal one of the most attractive platforms for individuals running serverless GPU workloads.

---

## 1. Starter Free Plan Quota Details

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Monthly Free Compute Credits** | **$30/month in free Compute Credits** (refreshed monthly; CPU, memory, and GPU usage billed per second) | [Pricing](https://modal.com/pricing) |
| **Concurrency Limits** | Up to **100** concurrent containers; up to **10** concurrent GPUs | [Scale & Limits Docs](https://modal.com/docs/guide/scale) |
| **Built-in Cloud Features** | Free support for Web Endpoints (FastAPI/ASGI), Cron scheduled jobs, Dict/Queue, and persistent Volumes (model weight caching) | [Official Docs](https://modal.com/docs) |
| **Team Seats** | Up to **3** workspace members | [Pricing](https://modal.com/pricing) |

---

## 2. Important Notes

1. **How far does $30/month go?**: With per-second billing on T4 / L4 GPUs, $30 in credits covers dozens of hours of on-demand GPU inference or hundreds of hours of CPU scrapers and background scripts. Combined with automatic scale-to-zero, low-frequency personal AI tools can run virtually free long-term.
2. **Distinguish compute from hosted model APIs**: The $30 free credit covers compute consumed by self-hosted Python containers; some hosted model APIs billed directly per token may not be eligible for $30 compute credit deduction.
3. **Set a monthly spend limit**: If you link a credit card to avoid service interruption, be sure to configure a Spend Limit and billing alerts on the Billing page.
