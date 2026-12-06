---
title: "Part 8: Multi-Model Orchestration, Benchmarking & Turnkey Blueprints"
description: "Combine runtimes and vertical small models into one OOM-free local system: 4 hardware resident topologies, copy-paste llama-swap + TEI stack, Compound AI + sanitized cloud fallback, 6-point benchmark checklist, and 5 turnkey blueprints."
pubDate: 2026-12-06
category: "AI & Models"
tags: ["AI", "SLM", "Architecture", "RAG", "Strata", "Ollama", "vLLM", "llama-swap", "Local LLM"]
topic: "local-small-models"
topicTitle: "Local Small AI Models: From Zero to Production"
topicDescription: "A complete 12-part beginner-to-production handbook for local AI: local vs. official APIs & relays; full-platform runtimes (including mobile MNN & CPU-only deployment), unified quantization, 5-minute MVP demo; a 12-domain small-model catalog & benchmarks; multi-model orchestration, glossary, downloadable benchmark assets, and consumer-GPU LoRA fine-tuning."
topicOrder: 8
---

# Part 8: Multi-Model Orchestration, Benchmarking & Turnkey Blueprints

> [中文](../../../zh/topics/local-small-models/08-multi-model-pipelines-and-production.md) | **English**

Running 5–6 specialist models on a single consumer machine without OOM crashes or sluggish cold swaps comes down to separating **CPU-resident encoders** from **GPU hot-swapped generative models**.

---

## 1. Copy-Paste Single-Node Stack: `llama-swap` (GPU) + `TEI` (CPU)

```yaml
# llama-swap.yaml — automatic on-demand GPU swapping with idle eviction
healthCheckTimeout: 120
models:
  "qwen3.5-9b":
    ttl: 300
    cmd: >
      llama-server -m /models/Qwen3.5-9B-Q4_K_M.gguf
      --port ${PORT} --ctx-size 32768 --jinja --flash-attn on
      -ctk q8_0 -ctv q8_0 -ngl 99
  "ministral-3-8b":
    ttl: 300
    cmd: >
      llama-server -m /models/Ministral-3-8B-Instruct-Q4_K_M.gguf
      --port ${PORT} --ctx-size 32768 --jinja --flash-attn on
      -ctk q8_0 -ctv q8_0 -ngl 99
  "paddleocr-vl":
    ttl: 120
    cmd: >
      llama-server -m /models/PaddleOCR-VL-0.9B-Q8_0.gguf
      --port ${PORT} --mmproj /models/PaddleOCR-VL-mmproj-f16.gguf -ngl 99
```

```yaml
# docker-compose.yml — always-on CPU retrieval & reranking
services:
  tei-embed:
    image: ghcr.io/huggingface/text-embeddings-inference:cpu-latest
    ports: ["8081:80"]
    volumes: ["./hf-cache:/data"]
    command: ["--model-id", "BAAI/bge-m3", "--max-client-batch-size", "32"]
  tei-rerank:
    image: ghcr.io/huggingface/text-embeddings-inference:cpu-latest
    ports: ["8082:80"]
    volumes: ["./hf-cache:/data"]
    command: ["--model-id", "Alibaba-NLP/gte-reranker-modernbert-base"]
```

---

## 2. Local-First Compound AI + Sanitized Cloud Fallback

```mermaid
flowchart LR
    U["User Input (Text / PDF / Audio)"] --> PRE{"Entry"}
    PRE -->|"PDF / Scan"| OCR["PaddleOCR-VL / MiniCPM-OCR"]
    PRE -->|"Audio"| ASR["SenseVoice Small / Parakeet (CPU)"]
    PRE -->|"Text"| G["Inbound Guardrail\nGLiNER Guard (140M, CPU)"]

    OCR --> EMB["BGE-M3 / Qwen3-Embedding (TEI CPU)"]
    ASR --> G
    G -->|"PII Masked / Safe"| ROUTE["ModernBERT / GLiNER Routing (CPU)"]
    ROUTE -->|"Knowledge QA"| RET["BGE-M3 + ModernBERT Reranker"]
    ROUTE -->|"API Action"| FC["Ministral 3 / Granite 4.0 (JSON Schema)"]
    ROUTE -->|"Translation"| MT["HY-MT 1.8B"]
    ROUTE -->|"Image Gen"| IMG["FLUX.2 Klein / Z-Image-Turbo"]
    ROUTE -->|"Repo Coding"| CODE["Devstral Small 24B / Strata MoE"]

    RET & FC --> SLM["Qwen3.5-9B / Gemma 4 E4B / Phi-4-mini"]
    SLM -->|"Optional Voice"| TTS["Kokoro-82M / CosyVoice"]
    SLM --> OUT["Response (90%+ Local Privacy Loop)"]
```

Keep 90% of workloads strictly local; redact PII via `GLiNER Guard` before escalating the hardest 10% to free cloud APIs ([Free AI APIs Guide](../../dev/free-ai-api-guide.md)), and trace latency locally ([Open-Source Observability Guide](../../posts/open-source-observability-guide.md)).

---

## 3. Six-Point Pre-Production Checklist & Turnkey Blueprints

Automate checks with [`promptfoo`](https://github.com/promptfoo/promptfoo) or [`DeepEval`](https://github.com/confident-ai/deepeval): (1) TTFT (`< 150ms` FIM, `< 800ms` chat, `< 50ms` encoders), (2) `>= 20 tok/s` interactive speed, (3) `>= 10%` free VRAM at peak concurrency, (4) **100% parseable JSON** via constrained decoding, (5) `>= 90%` long-context NIAH recall, and (6) `< 2%` guardrail false positives.

| Scenario & Hardware | Runtime Stack | Recommended Models |
| :--- | :--- | :--- |
| **1. MacBook Pro (16–32GB)** | `MLX` + `Ollama` + `sherpa-onnx` | `Qwen3.5-9B` + `Qwen2.5-Coder-7B` + `BGE-M3` + `SenseVoice Small` |
| **2. 8GB VRAM Laptop** | `llama-server` + `llama-swap` + CPU `ONNX` + `ComfyUI` | `Qwen3.5-4B (Q6_K)` + `PaddleOCR-VL` + `FLUX.2 Klein (4B)` + CPU `GLiNER`/`BGE-M3` |
| **3. 12–16GB GPU + 64GB RAM Coding Rig** | **`Strata`** + `Ollama` | `Strata` tiered MoE for Claude Code + `Qwen2.5-Coder-1.5B` FIM |
| **4. Team 24GB GPU Server** | `vLLM` / `SGLang` + CPU `TEI` | `Qwen3-30B-A3B` / `Ministral 3 14B` + `MiniCPM-OCR` + `TEI` + `GLiNER Guard` |
| **5. Mobile / Zero-Server Web App** | **`MNN` / `LiteRT-LM`** or **`WebLLM`** | `Qwen3.5-0.8B/2B` / `Gemma 4 E2B` / `FunctionGemma (270M)` + `Moonshine` + `SmolVLM` |
| **6. Offline Meeting Minutes Pipeline (8GB GPU)** | `ONNX` (CPU) + `llama-server` | `Silero VAD` → `DeepFilterNet3` → `3D-Speaker` diarization → `SenseVoice` → `Qwen3.5-4B` JSON summary → `LettuceDetect` hallucination audit |
| **7. E-Commerce Visual Batch Pipeline (8GB GPU)** | `ComfyUI (--lowvram)` + `IOPaint` | `BEN3` matting → `LaMa` watermark removal → `Real-ESRGAN` 4× upscale → `Z-Image-Turbo` scene/poster generation |

```mermaid
flowchart LR
    subgraph MEET["Blueprint 6: Offline Meeting Minutes (100% Private)"]
        A1["Recording"] --> A2["Silero VAD +\nDeepFilterNet3"]
        A2 --> A3["3D-Speaker\nDiarization"]
        A3 --> A4["SenseVoice\nASR"]
        A4 --> A5["Qwen3.5-4B\nAction JSON"]
        A5 --> A6["LettuceDetect\nFact Audit"]
    end

    subgraph ECOM["Blueprint 7: E-Commerce Visual Batch (8GB GPU)"]
        B1["Raw Photo"] --> B2["BEN3\nAlpha Matting"]
        B2 --> B3["LaMa\nInpainting"]
        B3 --> B4["Real-ESRGAN\n4x Upscale"]
        B4 --> B5["Z-Image-Turbo\nScene & Copy"]
    end
```

---

Continue with [**Part 9: Glossary & Pitfall FAQ**](./09-glossary-and-faq.md), test models hands-on in [**Part 10: Benchmark Test Suite**](./10-benchmark-test-suite.md), or train your own domain specialist in [**Part 11: Local LoRA Fine-Tuning & GGUF/MNN Export**](./11-local-finetuning-lora-and-export.md).
