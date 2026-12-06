---
title: "Part 1: Choosing Your Path — Local Deployment vs. Official APIs, Relays & Major AI Providers"
description: "Lesson one before installing anything: compare web subscriptions, official APIs, legitimate aggregators vs. gray-market relays, and local deployment across cost, privacy, and reliability, plus a map of global AI model providers."
pubDate: 2026-12-06
category: "AI & Models"
tags: ["AI", "LLM", "Local LLM", "API", "Providers", "Decision Guide"]
topic: "local-small-models"
topicTitle: "Local Small AI Models: From Zero to Production"
topicDescription: "A complete 12-part beginner-to-production handbook for local AI: local vs. official APIs & relays; full-platform runtimes (including mobile MNN & CPU-only deployment), unified quantization, 5-minute MVP demo; a 12-domain small-model catalog & benchmarks; multi-model orchestration, glossary, downloadable benchmark assets, and consumer-GPU LoRA fine-tuning."
topicOrder: 1
---

# Part 1: Choosing Your Path — Local Deployment vs. Official APIs, Relays & Major AI Providers

> [中文](../../../zh/topics/local-small-models/01-local-vs-api-and-llm-landscape.md) | **English**

Before downloading 20GB of model weights and spinning up your laptop fans, step one for beginners and engineers alike is understanding the **four ways to access AI models**—so you know exactly when local deployment beats the cloud, and when cloud APIs are the smarter pick.

---

## 1. Four Ways to Use AI Models Compared

| Dimension | 1. Consumer Subscriptions | 2. Official Provider APIs | 3. Aggregators / Third-Party Relays | 4. Local Deployment |
| :--- | :--- | :--- | :--- | :--- |
| **Examples** | ChatGPT, Claude, Gemini, DeepSeek web/apps | OpenAI, Anthropic, Google AI Studio, DeepSeek, Alibaba Cloud | **Legitimate**: OpenRouter, SiliconFlow, Together, Groq<br>**Gray-market**: Cheap unofficial resellers | Ollama, LM Studio, llama.cpp, MLX, Strata, MNN |
| **Setup Friction** | Minimal (open browser) | Low (API key + SDK) | Low (one key for dozens of models) | Medium (pick runtime + model for your hardware) |
| **Intelligence Ceiling** | **Highest** (frontier closed models) | **Highest** | High (depends on provider catalog) | Medium (constrained by local RAM/VRAM; `0.5B–35B`) |
| **Privacy** | Low (cloud-hosted) | Medium (enterprise ZDR terms, still leaves network) | Legitimate platforms clear; **gray relays carry severe logging/leak risk** | **Maximum (100% offline on device)** |
| **Long-Term Cost** | Fixed monthly fee (~$20/mo, no batch automation) | Pay-per-token; spikes on bulk jobs | Official pricing or small markup; gray relays risk exit scams | **Zero marginal token cost** |
| **Reliability** | High | High | Legitimate high; gray relays suffer rate limits & silent model downgrades | **100% self-controlled, zero bans or price hikes** |

---

## 2. Official APIs vs. Legitimate Aggregators vs. Gray-Market Relays

* **Official APIs**: Guaranteed authentic weights, day-one frontier launches, and contractual Zero Data Retention options—but require managing separate billing, SDK formats, and regional payment restrictions.
* **Legitimate Aggregators & Serverless Hosts** ([OpenRouter](https://openrouter.ai/), [Groq](https://groq.com/), [Cerebras](https://cerebras.ai/), [Together AI](https://www.together.ai/), [SiliconFlow](https://siliconflow.cn/)): Unify dozens of open and frontier models behind one OpenAI-compatible endpoint with automatic fallback and generous free tiers (see our [Free AI APIs & GPU Compute Guide](../../dev/free-ai-api-guide.md)).
* **Gray-Market Cheap Relays**: Beware unofficial resellers advertising 70–80% off official rates. They frequently log plaintext prompts, silently substitute weaker models behind frontier model names, and disappear without notice. Never send work documents, keys, or private data through them.

---

## 3. Global AI Provider Landscape (Closed vs. Open-Weight)

* **Closed Frontier Labs**: OpenAI (GPT/o-series), Anthropic (Claude — industry-leading agentic coding and writing), Google DeepMind (Gemini), plus domestic cloud leaders (ByteDance Doubao, Zhipu GLM, Moonshot Kimi, MiniMax).
* **Open-Weight Champions (The Foundation of Local AI)**:
  * **Alibaba Qwen** (`Qwen3 / Qwen3.5`, `CosyVoice`, `SenseVoice`, `Z-Image` — Apache 2.0 full-stack leader);
  * **Google Gemma 4** (Apache 2.0, native audio + vision edge models);
  * **DeepSeek** (MIT reasoning & high-throughput `DeepSeek-OCR`);
  * **Mistral AI** (Apache 2.0 `Ministral 3` & `Devstral Small` coding agent);
  * **Microsoft Phi-4** (MIT math & logic powerhouse);
  * **IBM Granite 4.0** (Apache 2.0 + ISO 42001 Mamba-2 enterprise efficiency);
  * **Hugging Face** (`SmolLM3`, `SmolVLM` — fully transparent training data);
  * **Vertical Specialists**: Tencent `HY-MT` (translation), Baidu `PaddleOCR-VL`, OpenBMB `MiniCPM-OCR`, BAAI `BGE-M3`.

---

## 4. Quick Decision Tree

```mermaid
flowchart TD
    Q1{"Does your data contain confidential contracts,\nsource code, health/finance, or private records?"} -->|Yes| LOCAL["Deploy Locally (Zero Data Exfiltration)"]
    Q1 -->|No| Q2{"Do you need offline execution or high-volume\nbatch jobs without recurring token bills?"}
    Q2 -->|Yes| LOCAL
    Q2 -->|No| Q3{"Is the job a focused task (OCR/NER/translation/\nspeech/RAG/FIM) or frontier open-ended reasoning?"}
    Q3 -->|"Frontier reasoning / complex strategy"| CLOUD{"Single lab or multi-model?"}
    Q3 -->|"Focused repeatable task"| LOCAL
    CLOUD -->|"Single frontier lab"| OFFICIAL["Official API or Subscription"]
    CLOUD -->|"Multi-model & fallbacks"| AGG["Legitimate Aggregator\n(OpenRouter / Groq / SiliconFlow)"]
```

**Rule of Thumb**: Do not force an 8GB laptop to beat Claude/GPT on frontier strategy—use cloud APIs there. **Do** deploy locally for privacy-sensitive docs, offline RAG, bulk PDF OCR, zero-cost translation, real-time speech (STT/TTS), IDE autocomplete, NER/guardrails, and 8GB image generation.

---

Ready to build locally? Next up: [**Part 2: Local Runtimes (incl. Mobile MNN), Unified Quantization Guide & 5-Minute MVP Demo**](./02-runtimes-quantization-and-mvp-demo.md).
