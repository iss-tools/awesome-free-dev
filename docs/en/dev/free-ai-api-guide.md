# Free LLM API Selection, Agent Tools & Multi-Provider Fallback Guide

> [中文](../../zh/dev/free-ai-api-guide.md) | **English**

Multiple cloud providers and AI inference chipmakers now offer generous free-tier LLM APIs, and **the vast majority are natively compatible with the OpenAI Chat Completions format**. This guide summarizes mainstream free AI APIs, Agent tooling, RAG stacks, and provides a ready-to-use multi-provider fallback template.

---

## 1. AI Multi-Provider Fallback & Gateway Routing Architecture

```mermaid
flowchart LR
    APP["AI App / Agent"] --> GW["Unified Gateway / Cloudflare AI Gateway (Free caching + rate limiting + logging)"]
    GW --> P1["Primary: Cerebras (1M Tokens/day) / SiliconFlow (Direct CN access)"]
    GW -.Auto-fallback on 429 or quota exceeded.-> P2["Secondary: Google Gemini Flash / Groq"]
    GW -.Final fallback.-> P3["Fallback: OpenRouter (:free) / Cloudflare Workers AI / Zhipu Flash"]
```

---

## 2. Mainstream Free LLM APIs Quick Reference

| Provider | Free Quota Highlights | Network & Protocol | Best For | Details |
| :--- | :--- | :--- | :--- | :--- |
| **Google Gemini API** | Free tier for Flash / Flash-Lite models; long context & multimodal (image/audio/video) | Global; Native SDK / OpenAI-compatible | Multimodal understanding, long-doc summarization, primary general-purpose model | [google.md](../providers/google.md) |
| **Cerebras** | **1M Tokens/day**, ultra-fast wafer-scale chip inference | Global; OpenAI-compatible | Real-time completion, multi-turn Agent reasoning, high-throughput text | [cerebras.md](../providers/cerebras.md) |
| **Groq** | No-credit-card ultra-fast LPU inference + **free Whisper speech-to-text** | Global; OpenAI-compatible | Audio transcription (Whisper), low-latency short-context chat | [groq.md](../providers/groq.md) |
| **OpenRouter** | Aggregates `:free` models from multiple hosts ($10 cumulative top-up unlocks **1,000 req/day**) | Global; OpenAI-compatible | One-stop benchmarking and switching across the latest open-source/experimental models | [openrouter.md](../providers/openrouter.md) |
| **SiliconFlow** | Direct CN access to always-free open-source models (**1,000 RPM / 50k TPM**) + free BGE Embedding / Reranker | **Direct CN access**; OpenAI-compatible | Chinese RAG knowledge bases (Embedding + Rerank), proxy-free development in mainland China | [siliconflow.md](../providers/siliconflow.md) |
| **Alibaba Cloud Bailian** | **1M free tokens per model across 70+ models** for new users (70M+ total, valid for 90 days) | **Direct CN access**; OpenAI-compatible | Cold-starting CN apps and testing the full Qwen lineup (enable "stop when quota ends") | [aliyun.md](../providers/aliyun.md) |
| **Zhipu Open Platform (BigModel)** | **GLM-4-Flash series permanently free** (unlimited total tokens, 128K context) | **Direct CN access**; OpenAI-compatible | Long-running proxy-free personal scripts, bots, and long-text summarization in CN | [zhipu-bigmodel.md](../providers/zhipu-bigmodel.md) |
| **Volcengine Ark (Doubao)** | 500k free tokens per model + large daily free pool via collaboration program | **Direct CN access**; OpenAI-compatible | Multi-model comparison & high-concurrency testing in CN (review collaboration data terms) | [volcengine-ark.md](../providers/volcengine-ark.md) |
| **Cloudflare Workers AI** | **10,000 Neurons/day**, keyless binding at the edge | Global Edge; REST / Binding | Lightweight text, embedding, and image inference already running on Cloudflare Workers | [cloudflare.md](../providers/cloudflare.md) |
| **Mistral AI** | Free Experiment tier (~2 RPM / 500k TPM) | Global; OpenAI-compatible | Low-frequency personal scripts and Codestral coding experiments | [mistral.md](../providers/mistral.md) |

---

## 3. Free AI Agent Tools, Model Hosting & GPU Compute

| Capability | Recommended Free Provider | Free Quota Highlights | Details |
| :--- | :--- | :--- | :--- |
| **AI Web Search** | **Tavily** | **1,000 Credits/mo** (100 RPM, no credit card required) | [tavily.md](../providers/tavily.md) |
| **Dynamic Web to Markdown** | **Jina AI Reader** / **Firecrawl** | Jina free API key includes **10M Tokens**; Firecrawl **1,000 Credits/mo** | [jina-ai.md](../providers/jina-ai.md) · [firecrawl.md](../providers/firecrawl.md) |
| **TTS & Real-Time Voice** | **ElevenLabs** + **LiveKit Cloud** | ElevenLabs: 10,000 chars/mo (non-commercial); LiveKit: 1,000 Agent mins/mo | [elevenlabs.md](../providers/elevenlabs.md) · [livekit.md](../providers/livekit.md) |
| **Open Weights Hosting & Demos** | **Hugging Face** | Free hosting for open models & datasets + Spaces CPU Basic (2 vCPU / 16 GB) + daily ZeroGPU | [huggingface.md](../providers/huggingface.md) |
| **Serverless GPU Inference** | **Modal** | **$30/mo free compute credits**, per-second billing on T4/L4/A10G | [modal.md](../providers/modal.md) |
| **Offline Training & Fine-Tuning** | **Kaggle Notebooks** / **Colab** | Kaggle provides a steady **30 hrs/wk dual T4 GPU + 20 hrs/wk TPU** | [kaggle.md](../providers/kaggle.md) · [google.md](../providers/google.md) |

---

## 4. Recommended Zero-Cost RAG Stacks

- **Direct Mainland China Stack**: [SiliconFlow](../providers/siliconflow.md) (free `BAAI/bge-m3` Embedding + `bge-reranker-v2-m3` + free Qwen chat) or [Zhipu BigModel](../providers/zhipu-bigmodel.md) + [Neon (`pgvector`)](../providers/neon.md) or [Qdrant Cloud](../providers/qdrant-cloud.md).
- **Global Edge Stack**: [Google Gemini API](../providers/google.md) / [Cerebras](../providers/cerebras.md) (generation) + [Cloudflare Workers AI](../providers/cloudflare.md) (embedding) + [Cloudflare Vectorize](../providers/cloudflare.md) / [Pinecone Starter](../providers/pinecone.md) (vector store).

---

## 5. Production Code: OpenAI SDK Multi-Provider Fallback (Auto-Skip 429s)

Because all major providers expose OpenAI-compatible endpoints, you can implement automatic fallback in under 30 lines of TypeScript:

```ts
import OpenAI from "openai";

const PROVIDERS = [
  { name: "cerebras", baseURL: "https://api.cerebras.ai/v1", apiKey: process.env.CEREBRAS_API_KEY, model: "llama-3.3-70b" },
  { name: "groq", baseURL: "https://api.groq.com/openai/v1", apiKey: process.env.GROQ_API_KEY, model: "llama-3.3-70b-versatile" },
  { name: "openrouter", baseURL: "https://openrouter.ai/api/v1", apiKey: process.env.OPENROUTER_API_KEY, model: "meta-llama/llama-3.3-70b-instruct:free" },
];

export async function chatWithFallback(prompt: string) {
  let lastError: unknown;
  for (const p of PROVIDERS) {
    if (!p.apiKey) continue;
    try {
      const client = new OpenAI({ baseURL: p.baseURL, apiKey: p.apiKey });
      const res = await client.chat.completions.create({
        model: p.model,
        messages: [{ role: "user", content: prompt }],
      });
      return { provider: p.name, content: res.choices[0]?.message?.content ?? "" };
    } catch (err) {
      lastError = err; // Auto-switch to next provider on 429 rate limit or 5xx error
    }
  }
  throw lastError;
}
```

> **Tip**: For high-frequency repetitive queries like translation, classification, or FAQs, put [Cloudflare AI Gateway](../providers/cloudflare.md) or [Upstash Redis](../providers/upstash.md) in front as a response cache to cut free-tier API usage by over 50%.

---

## 6. Data Privacy & Compliance Red Lines

> **Important Notice**: [Google Gemini API Free Tier](../providers/google.md), [Mistral Experiment](../providers/mistral.md), [Volcengine Ark Collaboration Program](../providers/volcengine-ark.md), and some `:free` upstream hosts on [OpenRouter](../providers/openrouter.md) **permit using request data for model evaluation or training** under their free-tier terms.
>
> **Never** send customer PII, financial data, API keys/secrets, or NDA-protected proprietary source code through free-tier APIs. Always switch to a paid tier with Zero Data Retention commitments or local/self-hosted inference for sensitive workloads.

---

## Related Guides
- [Free Cloud Databases & Caching Selection Guide](./database-selection.md)
- [Serverless Functions, Container Hosting & Free VPS Deployment Guide](./serverless-containers.md)
- [Zero-Cost Messaging, Push Notifications & Real-Time Audio/Video (RTC) Guide](./messaging-push-rtc.md)
