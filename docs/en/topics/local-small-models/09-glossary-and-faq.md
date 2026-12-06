---
title: "Part 9: Beginner's Local AI Glossary & High-Frequency Pitfall FAQ"
description: "Plain-English dictionary of local AI and LLM terms (Token, Parameters, Dense/MoE, VRAM/Unified Memory, KV Cache, Quantization/GGUF/QAT, TTFT/TPS, Temperature, Thinking Mode, FIM, RAG/Embedding/Rerank, LoRA, VAD/STT/TTS, DiT/CFG) plus 8 common troubleshooting FAQs."
pubDate: 2026-12-06
category: "AI & Models"
tags: ["AI", "SLM", "Glossary", "Beginner Guide", "FAQ", "Local LLM"]
topic: "local-small-models"
topicTitle: "Local Small AI Models: From Zero to Production"
topicDescription: "A complete 12-part beginner-to-production handbook for local AI: local vs. official APIs & relays; full-platform runtimes (including mobile MNN & CPU-only deployment), unified quantization, 5-minute MVP demo; a 12-domain small-model catalog & benchmarks; multi-model orchestration, glossary, downloadable benchmark assets, and consumer-GPU LoRA fine-tuning."
topicOrder: 9
---

# Part 9: Beginner's Local AI Glossary & High-Frequency Pitfall FAQ

> [中文](../../../zh/topics/local-small-models/09-glossary-and-faq.md) | **English**

Overwhelmed by `MoE`, `Q4_K_M`, `KV Cache`, `TTFT`, `RAG`, and `LoRA`? Bookmark this plain-English glossary and troubleshooting cheat sheet.

---

## 1. Core Model & Architecture Terms

* **Parameters (`M` / `B`)**: Million (`149M`) or Billion (`4B`) learned numeric weights. More parameters generally mean broader knowledge and reasoning, at higher memory cost.
* **Dense vs. MoE (Mixture of Experts) & Active Parameters**: A Dense model activates 100% of weights per token. An MoE model (like `Qwen3-30B-A3B`) holds 30B total parameters across specialist sub-networks ("experts") but activates only **3B** per token—combining big-model knowledge with small-model speed.
* **Token**: Sub-word text unit (~0.75 English words or ~1 Chinese character per token).
* **Context Window**: Working memory capacity (prompt + attached docs + chat history + reply). `128K` tokens roughly equals a full 300-page book.
* **SLM (Small Language Model)**: Compact models (typically `<= 14B` dense or low-active MoE) practical on laptops, consumer GPUs, or phones.

---

## 2. Hardware, Memory & Speed Terms

* **VRAM vs. RAM vs. Unified Memory**: Dedicated GPU **VRAM** has massive bandwidth (fast); system **RAM** is abundant but much slower. **Apple Silicon Unified Memory** lets CPU and GPU share one high-bandwidth pool, making Macs uniquely capable for local LLMs.
* **KV Cache**: Cached attention states of previous tokens so the model doesn't re-read your whole conversation every word. Grows with context length and concurrency; quantizing it to `q8_0` halves KV memory.
* **Prefill vs. Decode**: Reading your input prompt all at once is **Prefill** (compute-bound); generating tokens one by one is **Decode** (memory-bandwidth-bound).
* **TTFT & TPS**: **TTFT** (Time To First Token) is responsiveness (`< 150ms` for IDE autocomplete, `< 1s` for chat); **TPS** (tokens/sec) is reading speed (`20+ tok/s` feels fluid).
* **OOM & Offloading**: **OOM** = Out Of Memory crash when weights + KV cache exceed VRAM. **Offloading** spills layers/experts to RAM or NVMe (as in `llama.cpp -ngl` or `Strata`).

---

## 3. Quantization, Decoding & Pipeline Terms

* **Quantization / GGUF / `Q4_K_M` / `QAT`**: Compressing 16-bit weights to 8-bit or 4-bit to shrink memory and speed up memory reads (details in [Part 2](./02-runtimes-quantization-and-mvp-demo.md)).
* **Temperature & Top-P**: Controls randomness (`0` = deterministic JSON/code; `0.6–0.8` = creative writing).
* **Thinking Mode**: Internal `<think>...</think>` scratchpad for hard math/debugging; disable it for fast formatting, routing, or translation.
* **FIM (Fill-In-the-Middle)**: Predicting missing code using both prefix and suffix around your editor cursor.
* **Function Calling / MCP / Constrained Decoding (GBNF)**: Calling structured external tools and forcing the sampler to emit 100% valid JSON matching your schema.
* **RAG / Embedding / Reranker**: Open-book QA—**Embeddings** retrieve Top-50 vector matches, and a **Reranker** scores them precisely down to Top-5.
* **LoRA / QLoRA / Distillation / Catastrophic Forgetting**: Adapter fine-tuning (`LoRA`), 4-bit consumer-GPU training (`QLoRA`), transferring frontier outputs into a compact model (`Distillation`), and mixing 5–10% general data to avoid forgetting general abilities ([Part 11](./11-local-finetuning-lora-and-export.md)).
* **VAD / STT (ASR) / TTS / Diarization**: Voice Activity Detection, Speech-to-Text, Text-to-Speech, and **Speaker Diarization** ("who spoke when" via `3D-Speaker` / `pyannote`).
* **Omni-Modal & Full-Duplex**: **Omni** models ingest and output audio, vision, video, and text natively inside one network; **Full-Duplex** (e.g., `Moshi`, `Qwen3-Omni`, `MiniCPM-o`) listens and speaks simultaneously so you can interrupt naturally like a phone call.
* **Matting & Alpha Mask**: Computing per-pixel transparency (not just a crude cutout box) to preserve fine hair strands and semi-transparent edges (e.g., `BEN3`, `BEN2`).
* **NMS-Free & Open-Vocabulary Detection**: Modern detectors (`YOLO26`, `RF-DETR`) eliminate post-processing Non-Maximum Suppression for faster end-to-end CPU/GPU boxes; **open-vocabulary** (`SAM 3`) segments arbitrary text concepts instead of fixed class lists.
* **VLA & GUI Grounding**: Vision-Language-Action models (`UI-TARS`, `ShowUI`) that read raw screenshots and map instructions directly to exact `(x, y)` click coordinates and keystrokes.
* **Zero-Shot / Multi-Label Classification & ABSA**: Classifying text into unseen label sets without retraining (`GLiClass`), assigning multiple labels simultaneously, and splitting mixed reviews by target attribute (`ABSA`, e.g., *screen → positive, battery → negative*).
* **Topic Modeling & Hallucination Verification (NLI)**: Unsupervised clustering of large text corpora into topics (`BERTopic` + local embeddings) and encoder-based groundedness verification (`LettuceDetect`, `Vectara HHEM`) that flags unsupported spans in summaries or RAG outputs.
* **Inpainting & Tabular ICL**: Seamless object/watermark erasure (`LaMa` / `IOPaint`) and zero-shot tabular prediction over CSV/DB tables (`TabICL`, `TabPFN`) without manual tree-model hyperparameter sweeps.
* **BitNet (1.58-bit) & Speculative Decoding**: Native ternary weights (`{-1, 0, +1}`) replacing FP multiplications with integer adds for tiny, power-saving CPU inference; **Speculative Decoding** pairs a fast draft model with a larger verifier to boost pure-CPU/single-GPU tok/s ([Part 12](./12-cpu-only-local-deployment-guide.md)).
* **DiT / Steps / CFG (Image & Video Gen)**: Diffusion Transformer architecture (`FLUX`, `Z-Image`, `SANA`, `Wan 2.2`), denoising step count (4–8 for Turbo/Schnell), and prompt guidance scale (`CFG = 1.0` for FLUX Schnell).

---

## 4. Eight High-Frequency Troubleshooting FAQs

1. **Why did a 5GB `Q4_K_M` model OOM on my 8GB GPU?** Desktop apps use 1–1.5GB VRAM and a 32K FP16 KV cache adds 3–4GB. Lower `--ctx-size` to 8K–16K and turn on `q8_0` KV-cache quantization.
2. **Why does chat slow down drastically after 20 turns?** Growing KV cache spilled out of VRAM or triggered full prefill recomputation. Start a fresh thread or use prefix caching (`SGLang` / `vLLM`).
3. **Why does my 4B model hallucinate trivia?** Small models excel at reasoning, summarizing, and extracting—not memorizing Wikipedia. Supply facts via local RAG.
4. **Why did `Q2_K` turn my small model into a repetitive mess?** Never use Q2/Q3 on `<= 9B` models. Use `Q6_K / Q8_0` for `<= 4B` and `Q4_K_M` for `7B–14B`.
5. **Should Mac users choose Ollama or MLX?** Ollama/LM Studio for fastest ecosystem setup; **MLX** (`mlx-lm` or MLX backend in LM Studio) for peak Apple Silicon tokens/sec.
6. **Why does `JSON.parse` occasionally fail on local SLMs?** Never rely on prompting alone—pass `response_format: { type: "json_schema", ... }` to enforce constrained decoding ([Part 5](./05-coding-tools-and-extraction-models.md)).
7. **What works great on a CPU-only laptop or GPU-free Linux VPS?** `GLiClass`, `GLiNER`, `mmBERT`, `BGE-M3`, `SenseVoice Small`, `Kokoro-82M`, `DeepFilterNet3`, `BitNet-b1.58-2B-4T`, `Qwen3.5-4B`, and even `Qwen3-30B-A3B` on 32GB DDR5—see the dedicated [**Part 12: CPU-Only Local AI Deployment Playbook**](./12-cpu-only-local-deployment-guide.md).
8. **Recommended reading order (12 parts)?** Beginners: [Part 1](./01-local-vs-api-and-llm-landscape.md) → [Part 2 (MVP)](./02-runtimes-quantization-and-mvp-demo.md) → [Part 3 (12-Domain Index)](./03-model-directory-by-function.md) → [Part 10 (Hands-On Test Suite)](./10-benchmark-test-suite.md) (plus [Part 12](./12-cpu-only-local-deployment-guide.md) if you have no GPU). Builders: jump from [Part 3](./03-model-directory-by-function.md) to Parts 4–7, wire up [Part 8](./08-multi-model-pipelines-and-production.md), benchmark with [Part 10](./10-benchmark-test-suite.md), and fine-tune in [Part 11](./11-local-finetuning-lora-and-export.md).
