# Free LLM API Selection, Agent Tools & Multi-Provider Fallback Guide

> [中文](../../zh/dev/free-ai-api-guide.md) | **English**

Multiple cloud providers and AI inference chipmakers offer generous free-tier LLM APIs, and **the vast majority support the OpenAI Chat Completions format natively**. This guide evaluates options across **rate limits, network accessibility, training-data privacy policies, and card/KYC gates**, complete with fallback code.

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

## 2. Mainstream Free LLM APIs Multi-Dimensional Reference

| Provider | Free Quota & Rate Limits | Network & Protocol | Training Privacy Policy (Free Tier) | Card / KYC & Best Fit | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Google Gemini API** | Flash / Flash-Lite free tiers (model-dependent RPM/TPM) | Global; Native SDK / OpenAI-compat | **Data may be used to train models** | No card; multimodal & long-doc summarization | [Guide](../providers/google.md) · [ai.google.dev](https://ai.google.dev/) |
| **Cerebras** | **1M Tokens/day**, ultra-fast wafer-scale inference | Global; OpenAI-compat | Developer-friendly privacy terms | No card; fast multi-turn Agent loops | [Guide](../providers/cerebras.md) · [Pricing](https://www.cerebras.ai/pricing) |
| **Groq** | Fast LPU inference + **free Whisper transcription** | Global; OpenAI-compat | Review console data retention toggle | No card; audio transcription & low-latency chat | [Guide](../providers/groq.md) · [Rate Limits](https://console.groq.com/docs/rate-limits) |
| **OpenRouter** | `:free` models ($10 total top-up unlocks **1,000 req/day**) | Global; OpenAI-compat | **Some `:free` upstreams train on prompts** | No card to start; benchmarking OSS models | [Guide](../providers/openrouter.md) · [Free Models](https://openrouter.ai/models?max_price=0) |
| **SiliconFlow** | Always-free OSS models (**1,000 RPM / 50k TPM**) + BGE Embedding/Rerank | **Direct CN access**; OpenAI-compat | Standard commercial CN API policy | CN phone signup; #1 for Chinese RAG | [Guide](../providers/siliconflow.md) · [Console](https://cloud.siliconflow.cn/) |
| **Alibaba Cloud Bailian** | **1M free tokens per model across 70+ models** (90-day expiry) | **Direct CN access**; OpenAI-compat | Standard Alibaba Cloud data terms | **KYC required**; enable "stop when quota ends" | [Guide](../providers/aliyun.md) · [Console](https://bailian.console.aliyun.com/) |
| **Zhipu BigModel** | **GLM-4-Flash permanently free** (unlimited tokens, 128K ctx) | **Direct CN access**; OpenAI-compat | Standard platform policy | **CN KYC required**; proxy-free CN scripts | [Guide](../providers/zhipu-bigmodel.md) · [Site](https://open.bigmodel.cn/) |
| **Volcengine Ark** | 500k free tokens/model + large daily collaboration pool | **Direct CN access**; OpenAI-compat | **Collaboration pool shares data for training** | **CN KYC required**; high-concurrency testing | [Guide](../providers/volcengine-ark.md) · [Site](https://www.volcengine.com/product/ark) |
| **Cloudflare Workers AI** | **10,000 Neurons/day**, keyless Workers Binding | Global Edge; REST / Binding | Does not train on customer inference inputs | No card; edge text/embedding inference | [Guide](../providers/cloudflare.md) · [Plans](https://www.cloudflare.com/plans/developer-platform/) |
| **Mistral AI** | Free Experiment tier (~2 RPM / 500k TPM) | Global; OpenAI-compat | **Data used for training by default** | No card (phone verify); personal testing | [Guide](../providers/mistral.md) · [Pricing](https://mistral.ai/pricing) |

---

## 3. Free AI Agent Tools, Model Hosting & GPU Compute

| Capability | Recommended Free Provider | Core Free Quota | Card & Commercial Boundaries | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- |
| **AI Web Search** | **Tavily** | **1,000 Credits/mo** (100 RPM) | **No card**; commercial prototypes OK | [Guide](../providers/tavily.md) · [Pricing](https://tavily.com/#pricing) |
| **Web to Markdown** | **Jina AI Reader** / **Firecrawl** | Jina key: **10M Tokens**; Firecrawl: **1,000 Credits/mo** | **Both card-free** | [Jina](../providers/jina-ai.md) ([Reader](https://jina.ai/reader/)) · [Firecrawl](../providers/firecrawl.md) ([Pricing](https://www.firecrawl.dev/pricing)) |
| **TTS & Voice AI Agents** | **ElevenLabs** + **LiveKit Cloud** | ElevenLabs 10k chars/mo; LiveKit 1,000 Agent min/mo | ElevenLabs **free tier non-commercial** | [ElevenLabs](../providers/elevenlabs.md) ([Pricing](https://elevenlabs.io/pricing)) · [LiveKit](../providers/livekit.md) |
| **Weights Hosting & Demos** | **Hugging Face** | Unlimited open models + Spaces 2C16G + ZeroGPU | **No card**; Spaces sleep after 48h idle | [Guide](../providers/huggingface.md) · [Pricing](https://huggingface.co/pricing) |
| **Serverless GPU Inference** | **Modal** | **$30/mo free compute credits** (T4/L4/A10G/H100) | Card-free limited; budget controls supported | [Guide](../providers/modal.md) · [Pricing](https://modal.com/pricing) |
| **Offline Training** | **Kaggle Notebooks** / **Colab** | Kaggle steady **30 hrs/wk dual T4 GPU + 20 hrs/wk TPU** | **Both card-free**; no crypto/abuse | [Kaggle](../providers/kaggle.md) ([Docs](https://www.kaggle.com/docs/notebooks)) · [Colab](https://colab.research.google.com/) |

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

## 7. Referenced Providers & Official Links

| Provider | Handbook Doc | Official Site & Console | Limits & Docs |
| :--- | :--- | :--- | :--- |
| **Google Gemini / Colab** | [google.md](../providers/google.md) | [ai.google.dev](https://ai.google.dev/) | [Google Colab](https://colab.research.google.com/) |
| **Cerebras / Groq** | [cerebras.md](../providers/cerebras.md) · [groq.md](../providers/groq.md) | [Cerebras](https://www.cerebras.ai/pricing) · [Groq](https://groq.com/pricing) | [Cerebras Docs](https://inference-docs.cerebras.ai/) · [Groq Limits](https://console.groq.com/docs/rate-limits) |
| **OpenRouter / Mistral** | [openrouter.md](../providers/openrouter.md) · [mistral.md](../providers/mistral.md) | [OpenRouter Free](https://openrouter.ai/models?max_price=0) · [Mistral](https://mistral.ai/pricing) | [OpenRouter Limits](https://openrouter.ai/docs/api-reference/limits) · [Mistral Docs](https://docs.mistral.ai/) |
| **SiliconFlow / Zhipu / Bailian / Ark** | [siliconflow.md](../providers/siliconflow.md) · [zhipu-bigmodel.md](../providers/zhipu-bigmodel.md) · [aliyun.md](../providers/aliyun.md) · [volcengine-ark.md](../providers/volcengine-ark.md) | [SiliconFlow](https://cloud.siliconflow.cn/) · [Zhipu](https://open.bigmodel.cn/) · [Bailian](https://bailian.console.aliyun.com/) · [Ark](https://www.volcengine.com/product/ark) | [SiliconFlow Docs](https://docs.siliconflow.cn/docs/userguide/introduction) · [Zhipu Docs](https://docs.bigmodel.cn/) · [Ark Docs](https://www.volcengine.com/docs/82379) |
| **Tavily / Jina / Firecrawl** | [tavily.md](../providers/tavily.md) · [jina-ai.md](../providers/jina-ai.md) · [firecrawl.md](../providers/firecrawl.md) | [Tavily](https://tavily.com/#pricing) · [Jina Reader](https://jina.ai/reader/) · [Firecrawl](https://www.firecrawl.dev/pricing) | [Tavily Credits](https://docs.tavily.com/documentation/api-credits) · [Firecrawl Docs](https://docs.firecrawl.dev/) |
| **Modal / HF / Kaggle / ElevenLabs** | [modal.md](../providers/modal.md) · [huggingface.md](../providers/huggingface.md) · [kaggle.md](../providers/kaggle.md) · [elevenlabs.md](../providers/elevenlabs.md) | [Modal](https://modal.com/pricing) · [HF](https://huggingface.co/pricing) · [Kaggle](https://www.kaggle.com/code) · [ElevenLabs](https://elevenlabs.io/pricing) | [Modal Docs](https://modal.com/docs) · [Spaces Docs](https://huggingface.co/docs/hub/spaces-overview) · [ElevenLabs Docs](https://elevenlabs.io/docs) |

---

## Related Guides
- [Free Cloud Databases & Caching Selection Guide](./database-selection.md)
- [Serverless Functions, Container Hosting & Free VPS Deployment Guide](./serverless-containers.md)
- [Zero-Cost Messaging, Push Notifications & Real-Time Audio/Video (RTC) Guide](./messaging-push-rtc.md)
