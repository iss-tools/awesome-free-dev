---
title: "Part 4: Chat & Logical Reasoning Small Models Deep Dive (Qwen3/3.5, Gemma 4, Phi-4, Granite 4.0, Ministral 3, SmolLM3)"
description: "Side-by-side multi-dimensional evaluation of the six leading local chat and reasoning SLM families, plus Thinking-mode control code, sampling best practices, and a Prompt vs. LoRA fine-tuning guide."
pubDate: 2026-12-06
category: "AI & Models"
tags: ["AI", "SLM", "Local LLM", "Qwen", "Gemma", "Phi-4", "Granite", "Mistral", "SmolLM"]
topic: "local-small-models"
topicTitle: "Local Small AI Models: From Zero to Production"
topicDescription: "A complete 12-part beginner-to-production handbook for local AI: local vs. official APIs & relays; full-platform runtimes (including mobile MNN & CPU-only deployment), unified quantization, 5-minute MVP demo; a 12-domain small-model catalog & benchmarks; multi-model orchestration, glossary, downloadable benchmark assets, and consumer-GPU LoRA fine-tuning."
topicOrder: 4
---

# Part 4: Chat & Logical Reasoning Small Models Deep Dive

> [中文](../../../zh/topics/local-small-models/04-chat-and-reasoning-models.md) | **English**

General chat and reasoning small language models (SLMs) serve both as offline personal assistants and as the final synthesis layer inside multi-model stacks. For quantization naming and VRAM formulas referenced below, see [Part 2](./02-runtimes-quantization-and-mvp-demo.md).

---

## 1. Six SLM Families Compared Side by Side

| Family | Official Hub | Multilingual | Math & Logic | Native Multimodality | Native Context | License & Governance | Sweet-Spot Picks |
| :--- | :--- | :---: | :---: | :--- | :---: | :--- | :--- |
| [**Qwen3 / Qwen3.5**](https://huggingface.co/Qwen) | [GitHub](https://github.com/QwenLM) | ★★★★★ (200+ langs) | ★★★★★ | Qwen3.5 Vision-Text | 128K / 256K (1M YaRN) | **Apache 2.0** | `Qwen3.5-4B` / `9B`, `Qwen3-30B-A3B` |
| [**Gemma 4**](https://huggingface.co/google) | [ai.google.dev](https://ai.google.dev/gemma) | ★★★★★ | ★★★★☆ | **Vision + Native Audio** (E2B/E4B) | 128K / 256K | **Apache 2.0** | `E4B`, `12B Unified`, `26B-A4B` |
| [**Phi-4**](https://huggingface.co/microsoft) | Hugging Face | ★★★★☆ | ★★★★★ (class leader) | Text-first | 128K (LongRoPE) | **MIT** | `Phi-4-mini (3.8B)`, `Phi-4 (14B)` |
| [**IBM Granite 4.0**](https://huggingface.co/ibm-granite) | Hugging Face | ★★★★☆ | ★★★★☆ | Text-first | 128K (Mamba-2) | **Apache 2.0 + ISO 42001** | `H-Micro (3B)`, `H-Tiny (7B-A1B)` |
| [**Ministral 3**](https://huggingface.co/mistralai) | Hugging Face | ★★★★★ (EU langs) | ★★★★☆ | **Built-in Vision** | 256K (Instruct) | **Apache 2.0** | `Ministral 3 3B` / `8B` |
| [**SmolLM3**](https://huggingface.co/HuggingFaceTB) | Hugging Face | ★★★★☆ | ★★★☆☆ | Text-only | 64K (128K YaRN) | **Apache 2.0 (Open Data)** | `SmolLM3-3B` |

### Standardized Benchmark Summary (Approximate Ranges)

Aggregated across technical reports and standardized evaluations (scores vary with CoT rollouts, harness prompts, and quantization; focus on relative standing within each parameter bracket):
* **MMLU-Pro**: Hard multi-domain reasoning; **MATH-500**: competition math; **GPQA**: graduate-level science; **LiveCodeBench**: contamination-free coding; **BFCL**: Berkeley Function Calling Leaderboard.

| Model | Scale | MMLU-Pro (CoT) | MATH-500 | GPQA | LiveCodeBench | BFCL (Tool Use) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Qwen3.5 4B / Qwen3 4B** | 4B Dense | ~55 – 60% | ~60 – 65% | ~30 – 35% | ~40 – 48% | ~65 – 70% |
| **Qwen3.5 9B / Qwen3 9B** | 9B Dense | ~68 – 73% | ~74 – 78% | ~42 – 48% | ~55 – 62% | ~75 – 80% |
| **Gemma 4 E4B** | ~8B total (4.5B eff.) | ~58 – 63% | ~62 – 68% | ~35 – 40% | ~45 – 52% | ~70 – 75% |
| **Gemma 4 26B A4B** | 25.2B (3.8B active MoE) | **~72 – 77%** | **~78 – 83%** | **~48 – 54%** | **~60 – 68%** | **~81 – 85%** |
| **Phi-4-mini** | 3.8B Dense | ~54 – 59% | ~64% *(up to ~94% Reasoning)* | ~32 – 38% *(~52% Reasoning)* | ~45 – 52% | ~60 – 68% |
| **Ministral 3 (Small tier)** | 8B / 14B class | ~60 – 65% | ~65 – 70% | ~38 – 42% | ~50 – 56% | ~75 – 82% |
| **IBM Granite 4.0** | Mid-dense Mamba-2 | ~62 – 68% | ~68 – 74% | ~40 – 45% | ~52 – 58% | **~78 – 85%** |
| **SmolLM3** | 3B Dense | ~48 – 54% | ~52 – 58% | ~25 – 30% | ~35 – 42% | ~58 – 65% |

---

## 2. Detailed Profiles

* **Qwen3 & Qwen3.5 Small**: Best overall balance across reasoning, coding, Chinese, and 200+ languages. `Qwen3.5-4B (Q6_K)` fits 8GB laptops; `9B (Q4_K_M)` anchors 12–16GB rigs; `Qwen3-30B-A3B` (3B active MoE) shines on 24GB GPUs, 32GB Macs, or `Strata`. Always disable Thinking on simple formatting tasks.
* **Google Gemma 4**: Fully **Apache 2.0**. `E2B / E4B` combine Per-Layer Embeddings (PLE) with **native audio + vision + text input**—unmatched for offline voice notes and mobile `LiteRT-LM` apps. Size RAM by total parameter footprint (including PLE tables).
* **Microsoft Phi-4-mini (`3.8B`) & Phi-4 (`14B`)**: **MIT License**; top-in-class mathematical and symbolic deduction in ~3.5–4.5GB (`Q6_K/Q8_0`). Pair with local RAG rather than relying on parametric trivia.
* **IBM Granite 4.0**: Mamba-2 + Transformer hybrid (`-H-`) trims long-context memory ~70% and doubles throughput; ISO 42001 certified and cryptographically signed for enterprise compliance.
* **Mistral Ministral 3 (`3B / 8B / 14B`)**: Ultra-low latency, 256K Instruct window, built-in ~0.4B vision encoder, and rock-solid JSON/tool calling.
* **Hugging Face SmolLM3 (`3B`)**: 11T-token fully transparent data recipe under Apache 2.0—top base for auditable custom CPT/LoRA fine-tuning.

### Notable Additional Edge & Reasoning SLMs

| Family | Origin / Hub | Core Sizes | Standout Niche | License Notes |
| :--- | :--- | :---: | :--- | :--- |
| [**Liquid LFM2 / LFM2.5**](https://huggingface.co/LiquidAI) | Liquid AI | `1.2B` – `24B-A2B` (+ Audio/Vision/JP) | Hybrid liquid layers delivering extreme speed on low-power CPUs & smartphones | LFM Open License v1.0 (free commercial `< $10M` revenue) |
| [**NVIDIA Nemotron Nano**](https://huggingface.co/nvidia) | NVIDIA | `~30B (3B active MoE)` | Enterprise edge agents & function calling; up to **1M** context setups | NVIDIA Open Model License |
| [**DeepSeek-R1-Distill**](https://huggingface.co/deepseek-ai) | DeepSeek | `1.5B / 7B / 8B / 14B` | Compact CoT math & logic reasoning distilled from DeepSeek-R1 | **MIT** (Qwen-based distills) |
| [**Meta Llama 3.2**](https://huggingface.co/meta-llama) | Meta | `1B / 3B` (128K) | Ubiquitous on-device/mobile baseline across ExecuTorch, MNN & Ollama | Meta Community License (< 700M MAU) |
| [**OpenBMB MiniCPM4**](https://huggingface.co/openbmb) | OpenBMB | `~2B – 4B` | High-density bilingual ZH/EN mobile efficiency | Permissive / MiniCPM Model License |
| [**AI2 OLMo**](https://huggingface.co/allenai) | AllenAI | `1B / 7B` | **100% open science** (weights + training data + code + ablation logs) | **Apache 2.0** |

---

## 3. Thinking-Mode Toggle & Sampling Guardrails

```typescript
import OpenAI from "openai";

const client = new OpenAI({ baseURL: "http://127.0.0.1:8080/v1", apiKey: "local" });

// Fast path: disable Thinking
const fast = await client.chat.completions.create({
  model: "qwen3.5-4b",
  temperature: 0.1,
  messages: [{ role: "user", content: "Summarize these notes into 3 bullet actions: ..." }],
  ...({ chat_template_kwargs: { enable_thinking: false } } as Record<string, unknown>),
});

// Deep path: enable Thinking with non-zero temperature + bounded budget
const deep = await client.chat.completions.create({
  model: "qwen3.5-9b",
  temperature: 0.6,
  top_p: 0.95,
  max_tokens: 4096,
  messages: [{ role: "user", content: "Diagnose this concurrency deadlock trace..." }],
  ...({ chat_template_kwargs: { enable_thinking: true } } as Record<string, unknown>),
});
```

* **Sampling Rules**: Never use `temperature = 0` with Qwen3/3.5 Thinking enabled (use `0.6 / top_p 0.95` to avoid reasoning loops). For deterministic **IBM Granite 4.0** pipelines, use `temperature = 0.0, top_p = 1.0, top_k = 0`.
* **Prompt/RAG vs. LoRA**: Use **RAG** for dynamic facts; use **LoRA** ([`Unsloth`](https://github.com/unslothai/unsloth) / [`TRL`](https://github.com/huggingface/trl)) on 500–2,000 curated traces when a 3B–4B model plateaus at 70–85% on a fixed domain schema.

---

Continue to [**Part 5: Coding, Tool Calling, Structured Extraction & Guardrail Models**](./05-coding-tools-and-extraction-models.md).
