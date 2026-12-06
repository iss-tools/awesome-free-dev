---
title: "Part 12: CPU-Only Local AI Deployment Playbook (Laptops, Mini-PCs & GPU-Free Linux VPS)"
description: "Run production-grade local AI with zero GPU: memory-bandwidth physics, AVX-512/AMX/ARM KleidiAI & P-core threading, llama.cpp vs. Microsoft BitNet.cpp (1.58-bit) vs. OpenVINO/ONNX/TEI CPU, RAM-tier golden model lists (8GB/16GB/32GB sparse MoE), speculative decoding, and a zero-GPU Docker Compose stack."
pubDate: 2026-12-06
category: "AI & Models"
tags: ["AI", "SLM", "CPU-Only", "llama.cpp", "BitNet", "OpenVINO", "ONNX", "VPS", "Local LLM"]
topic: "local-small-models"
topicTitle: "Local Small AI Models: From Zero to Production"
topicDescription: "A complete 12-part beginner-to-production handbook for local AI: local vs. official APIs & relays; full-platform runtimes (including mobile MNN & CPU-only deployment), unified quantization, 5-minute MVP demo; a 12-domain small-model catalog & benchmarks; multi-model orchestration, glossary, downloadable benchmark assets, and consumer-GPU LoRA fine-tuning."
topicOrder: 12
---

# Part 12: CPU-Only Local AI Deployment Playbook (Laptops, Mini-PCs & GPU-Free Linux VPS)

> [中文](../../../zh/topics/local-small-models/12-cpu-only-local-deployment-guide.md) | **English**

Most office laptops, cheap 4C8G/8C16G Linux VPS instances, N100 mini-PCs, Raspberry Pi 5 boards, and corporate intranet boxes have **zero discrete GPU**. With the right runtime and model architecture, pure CPU machines can still run sub-50ms NLP/RAG/speech services—and even drive **30B-class sparse MoE LLMs** smoothly on 32GB DDR5 RAM!

---

## 1. The Physics of Pure-CPU Inference (And How to Speed It Up 3×–5×)

Token generation (`Decode`) on pure CPU is almost 100% **memory-bandwidth bound**, not clock-speed bound. Use this thumb rule:

> **Pure-CPU Decode Rule of Thumb**: `Decode tok/s ≈ (Effective RAM Bandwidth GB/s × 0.7) ÷ (Active Model Weights Read per Token in GB)`

| Memory Tier | Practical Bandwidth | `Qwen3.5-4B (Q4_K_M, ~2.8GB)` | `Qwen3-30B-A3B (Q4_K_M, ~2GB active)` |
| :--- | :---: | :---: | :---: |
| **Single-Channel DDR4 / Raspberry Pi 5** | ~15 – 22 GB/s | ~4 – 6 tok/s *(prefer `<= 2B` or `BitNet`)* | Insufficient RAM |
| **Dual-Channel DDR4-3200** | ~35 – 45 GB/s | **~9 – 13 tok/s** *(readable)* | ~7 – 10 tok/s (with 32GB RAM) |
| **Dual-Channel DDR5-5600/6400** | **~60 – 90 GB/s** | **~20 – 40+ tok/s** *(snappy)* | **~10 – 16 tok/s** *(30B MoE, zero GPU!)* |
| **8–12 Channel Server DDR5 (EPYC / Xeon)** | **200 – 400+ GB/s** | **50+ tok/s** | **25 – 45+ tok/s** *(mid-range GPU class)* |

### Four Golden CPU Tuning Levers
1. **Dual-channel RAM doubles LLM speed**: Two 8GB sticks run nearly **2× faster** than one 16GB stick.
2. **Sparse MoE beats Dense on 32GB+ CPU boxes**: `Qwen3-30B-A3B` reads only ~3B active parameters per token, running **faster than an 8B dense model** while delivering much higher intelligence.
3. **SIMD instruction sets matter**: Native **AVX-512 / AVX-VNNI** (Ryzen 7000/9000, Intel Xeon), **Intel AMX**, and **ARMv9 KleidiAI** accelerate prompt prefill and quantized dot products by **2×–4×**.
4. **Never set `-t` to logical hyperthreads**: Always pin `-t` to **physical performance cores (P-Cores)** to prevent L3 cache and memory-controller contention.

---

## 2. Best Pure-CPU Inference Runtimes

| Pure-CPU Runtime | Repo | License | Best Workload | Key Edge |
| :--- | :--- | :--- | :--- | :--- |
| **`llama.cpp` (`llama-server`)** | [GitHub](https://github.com/ggml-org/llama.cpp) | MIT | General GGUF LLMs, VLMs & sparse MoEs | Native AVX-512/AMX/KleidiAI kernels, KV quantization, **CPU speculative decoding** |
| **`Microsoft BitNet.cpp`** | [GitHub](https://github.com/microsoft/BitNet) | **MIT** | Native 1.58-bit ternary LLMs (**`BitNet-b1.58-2B-4T`**) | Replaces FP multiplications with integer adds: **~0.4GB RAM**, up to **6.17× faster on x86** / **5.07× on ARM**, **~29ms** decode latency, **70%–82% lower energy** |
| **`ONNX Runtime` + `OpenVINO`** | [ONNX](https://github.com/microsoft/onnxruntime) / [OpenVINO](https://github.com/openvinotoolkit/openvino) | MIT / Apache 2.0 | `GLiClass`, `GLiNER`, `mmBERT`, `RapidOCR`, `rembg`, `YOLO26`, `Kokoro-82M` | Graph fusion + INT8 execution delivering **5–50ms** CPU latency for encoders & compact CV |
| **`Model2Vec` (`model2vec-rs`)** | [GitHub](https://github.com/MinishLab/model2vec) | **MIT** | Static distilled embeddings (**`potion-multilingual-128M`**, 101 langs) | Lookup + mean-pooling replaces attention layers: **100×–500× faster** than transformers on CPU (thousands of sentences/sec) |
| **`Hugging Face TEI (CPU)`** | [GitHub](https://github.com/huggingface/text-embeddings-inference) | Apache 2.0 | `BGE-M3`, `Nomic Embed v2`, `ModernBERT Reranker` | High-concurrency Rust embedding & rerank microservices on pure CPU |
| **`sherpa-onnx` & `CTranslate2`** | [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) / [CTranslate2](https://github.com/OpenNMT/CTranslate2) | Apache 2.0 / MIT | `SenseVoice`, `Distil-Whisper`, `Moonshine`, `OPUS-MT` | Fast C++ INT8 speech transcription and pairwise translation on CPU VPS |

---

## 3. Complete Function-by-Function Pure-CPU Model Matrix (All 12 Domains)

> **Feasibility Legend**: 🟢 **CPU-Native Superstar** (5–200ms, GPU unnecessary) · 🟡 **Smooth on Dual-Channel CPU** · 🟠 **Single-item / Offline Batch Only** · 🔴 **Avoid on Pure CPU** (use 8GB+ GPU or cloud API)

| Functional Domain | Best Pure-CPU Models (Quant / Format) | Optimal CPU Runtime | RAM Footprint | Typical CPU Speed | Fit | Practical Notes |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **1. Chat & Reasoning** | **`BitNet-b1.58-2B-4T`** (MIT), `LFM2-1.2B`, `Qwen3.5-2B/4B (Q4_K_M/Q6_K)`, `Phi-4-mini (3.8B)`, `Gemma 4 E2B/E4B`, `Granite 4.0-Micro`; on 32GB+ RAM use **`Qwen3-30B-A3B`** / `Granite 4.0-Tiny` | `BitNet.cpp` / `llama.cpp` / `OpenVINO` | 0.4GB – 4GB *(~20GB for 30B MoE)* | `BitNet` ~30+ tok/s; `4B` ~10–40 tok/s; `30B-A3B` DDR5 ~10–16 tok/s | 🟡 | `BitNet`/2B for 8GB boxes; `4B` for 16GB; low-active MoE for 32GB+ DDR5 |
| **2. Coding & Text-to-SQL** | Inline FIM **`Qwen2.5-Coder-1.5B (Q8_0)`** / `3B`; SQL **`XiYanSQL-QwenCoder-3B`** (Apache 2.0) | `llama-server` (`-ngl 0`, Non-Thinking) | 2GB – 3.5GB | 15–45 tok/s | 🟡 | Avoid dense 24B repo agents on CPU; use `Qwen3-30B-A3B` on 32GB+ DDR5 instead |
| **3. Classification & Multi-Label Tagging** | **`FastText`** (MIT), **`GLiClass Edge (32.7M) / Base (151–187M)`** (Apache 2.0), **`mmBERT (140M/307M, MIT, 1,833 langs 8K)`**, `ModernBERT (149M)`, `SetFit` | `ONNX Runtime (CPU)` / `FastText` | 50MB – 1GB | `FastText` **10,000+ QPS**; `GLiClass` **~11–30ms** | 🟢 | Pure CPU dominates here—zero-shot multi-label with `GLiClass`, few-shot with `SetFit` |
| **4. Sentiment, Emotions & ABSA** | **`FinBERT`** (EN/ZH), **`Erlangshen-110M`** (ZH), **`twitter-xlm-roberta-sentiment`**, **`GoEmotions`** (28 classes), **`DeBERTa-v3 ABSA`** / **`SetFitABSA`** | `ONNX Runtime (CPU)` | 400MB – 1GB | **15–60ms / item** | 🟢 | Effortless real-time review & financial news monitoring on 1–2 CPU cores |
| **5. NER, Relations, Summary & Fact-Checking** | **`GLiNER / GLiNER2`** + **`GLiREL`** + `Presidio`, `NuExtract (0.5B/1.5B)`; short summary **`DistilBART / Flan-T5`**; long summary `Qwen3.5-4B`; topics **`KeyBERT + BERTopic`**; fact-check **`LettuceDetect (149M ModernBERT, MIT)`** / **`Vectara HHEM-2.1`** | `ONNX Runtime` / `llama.cpp` | 0.5GB – 4GB | `GLiNER` **10–50ms**; `LettuceDetect` token-level ms | 🟢 | Discriminative extraction & hallucination checks fly on pure CPU |
| **6. Tool Calling & Guardrails** | **`FunctionGemma (270M)`**, **`Hammer 2.1 (1.5B/3B)`** + `json_schema`; guardrails **`Llama Prompt Guard 2 (22M/86M)`**, **`GLiNER Guard (140M–300M)`** | `ONNX Runtime` / `LiteRT-LM` / `llama.cpp` | 150MB – 2.5GB | Guardrails **< 30ms**; 270M routing **< 50ms** | 🟢 | Run Prompt Guard 2 / GLiNER Guard in your API gateway at zero GPU cost |
| **7. Document OCR & Compact VLM** | Text OCR **`RapidOCR` (`PP-OCRv5` Mobile ONNX, Apache 2.0)**; PDF/tables **`IBM Granite-Docling (258M, Apache 2.0)`**; compact VLM `SmolVLM (256M/500M)`, `Moondream 2`, `LFM2.5-VL (450M)` | `ONNX Runtime (CPU)` / `llama.cpp` | 100MB – 2GB | `RapidOCR` **tens–hundreds ms/img**; `Granite-Docling` ~1–3s/page | 🟢 / 🟡 | Never force a 7B VLM for plain OCR on CPU—`RapidOCR` (~4.8MB det + ~16.5MB rec) is orders of magnitude faster |
| **8. CV Toolbox (Detect/Matting/Upscale/Search/Safety)** | Detection **`YOLO26 Nano (2.4M)`** *(+43% CPU vs YOLO11; AGPL-3.0)*; safety **`NudeNet`**; matting **`rembg` (`u2netp` / `birefnet-general-lite`, MIT)**; upscale **`Real-ESRGAN x4v3 (1.21M, NCNN)`**; image search `SigLIP 2 Base`; inpainting `LaMa (IOPaint)` | `ONNX Runtime` / `OpenVINO` / `NCNN` | 50MB – 4GB | `YOLO26` **10–40ms**; `u2netp` **0.2–0.8s/img** | 🟢 / 🟡 | Real-time detection, safety & lightweight cutouts run great on CPU; heavy `BEN3`/`SAM 3` batches prefer GPU |
| **9. RAG (Chunk + Embed + Rerank)** | Chunking **`SaT (wtpsplit, MIT)`** + **`Chonkie`**; ultra-fast static embed **`Model2Vec` (`potion-multilingual-128M`, MIT)**; neural embed `EmbeddingGemma` / `BGE-M3` / `Nomic v2 MoE`; rerank **`ModernBERT Reranker (149M)`** | `Model2Vec (Rust/Py)` / `TEI (cpu-latest)` | 200MB – 3GB | `Model2Vec` **thousands of sent/sec**; `TEI` tens of ms/batch | 🟢 | Pair `Model2Vec` (**100×–500× faster** on CPU) with `TEI (ModernBERT 149M)` reranking for ultra-cheap VPS RAG |
| **10. Local Translation** | **`OPUS-MT (<1B, CC-BY 4.0)`**, **`HY-MT 1.8B (GGUF)`**, **`NLLB-200-distilled-600M`** *(NC)*, **`MADLAD-400 (Apache 2.0)`** | `CTranslate2 (INT8)` / `llama.cpp` | 0.5GB – 3GB | `OPUS-MT` tens–hundreds ms; `HY-MT 1.8B` ~20–40 tok/s | 🟢 / 🟡 | `OPUS-MT` via CTranslate2 INT8 for bulk pairs; `HY-MT 1.8B` for JSON/subtitle preservation |
| **11. Speech, Denoise & Light Audio** | **`Silero VAD (~2MB)`**, **`DeepFilterNet3`** (MIT/Apache 2.0, 48kHz real-time), STT **`SenseVoice Small`** / **`Moonshine`** / **`Distil-Whisper`**, TTS **`Kokoro-82M`** (RTF ~0.17, Apache 2.0) / **`Piper TTS`**, edge voice `LFM2-Audio-1.5B` | `sherpa-onnx` / `CTranslate2` / `ONNX` | 100MB – 2GB | **Faster than real-time** across the entire speech chain | 🟢 | Almost the entire STT/TTS/VAD/denoise stack flies on pure CPU (`pyannote`/`Demucs` batches remain GPU-preferred) |
| **12. Time-Series / Tabular & Diffusion Boundaries** | **🟢 CPU-Ready**: **`Chronos-2 (~120M, Apache 2.0)`**, small **`TabICL (BSD-3-Clause)`**<br>**🔴 Avoid on CPU**: Image/video/music diffusion (`FLUX`, `Wan 2.2`, `ACE-Step`), 3D (`TRELLIS`), `>=14B` dense LLMs, LoRA training | `PyTorch CPU` / `ONNX` | `< 1–2GB` *(forecast/tabular)* | Seconds for forecasting; minutes+ for diffusion | 🟢 / 🔴 | Numeric forecasting shines on CPU; keep heavy diffusion and fine-tuning on GPUs or cloud APIs |

### Quick RAM-Tier Cheat Sheet
* **8GB RAM (4C8G VPS / N100 / RPi 5)**: `BitNet-b1.58-2B-4T` / `Qwen3.5-2B` + `Model2Vec` + `RapidOCR` + `GLiClass Edge` + `GLiNER` + `SenseVoice` + `Kokoro-82M` / `Piper` + `DeepFilterNet3` + `YOLO26 Nano`.
* **16GB RAM (Office Laptop / 8C16G VPS)**: `Qwen3.5-4B` / `Phi-4-mini` / `Gemma 4 E4B` + `Qwen2.5-Coder-1.5B` + `TEI (BGE-M3 + ModernBERT)` + `Granite-Docling (258M)` + `rembg (u2netp)` + `HY-MT 1.8B`.
* **32GB–64GB RAM (Bare-Metal CPU Box)**: **`Qwen3-30B-A3B`** / `Granite 4.0-Tiny` / `LFM2-24B-A2B` alongside always-on `TEI` + `RapidOCR` + `GLiClass/GLiNER` + `SenseVoice`.

### Three Instant Pure-CPU Power Tools (Copy-Paste Python)
```python
# 1. Model2Vec: 100x–500x faster multilingual embeddings on CPU (pip install model2vec, MIT)
from model2vec import StaticModel
embedder = StaticModel.from_pretrained("minishlab/potion-multilingual-128M")
vecs = embedder.encode(["Local small AI models", "CPU-only embeddings"])

# 2. RapidOCR (PP-OCRv5 ONNX): blazing pure-CPU OCR (pip install rapidocr-onnxruntime, Apache 2.0)
from rapidocr_onnxruntime import RapidOCR
result, elapse = RapidOCR()("invoice.png")

# 3. rembg (u2netp / birefnet-general-lite): offline CPU background removal (pip install "rembg[cpu]", MIT)
from rembg import remove
from PIL import Image
remove(Image.open("product.jpg"), model_name="u2netp").save("cutout.png")
```

---

## 4. Copy-Paste Pure-CPU Commands & Speculative Decoding

### Optimal `llama-server` CPU Flags
```bash
# Example: 8 physical P-cores, 16GB RAM, pure CPU (-ngl 0)
llama-server \
  -m ./Qwen3.5-4B-Q4_K_M.gguf \
  -ngl 0 -t 8 -tb 8 -c 8192 \
  -ctk q8_0 -ctv q8_0 --flash-attn on --mlock \
  --host 0.0.0.0 --port 8080
# Dual-socket Xeon/EPYC servers: add --numa distribute (or launch with numactl --interleave=all)
```

### CPU Speculative Decoding (1.3×–1.6× Boost on Code/JSON/Templates)
```bash
llama-server \
  -m ./Qwen3-30B-A3B-Q4_K_M.gguf \
  -md ./Qwen3-0.6B-Q8_0.gguf \
  --draft-max 4 \
  -ngl 0 -t 16 -c 8192 -ctk q8_0 -ctv q8_0 --flash-attn on
```

### Zero-GPU `docker-compose.yml` Full-Stack RAG + Chat Template (16GB RAM VPS)
```yaml
services:
  llama-cpu:
    image: ghcr.io/ggml-org/llama.cpp:server
    ports: ["8080:8080"]
    volumes: ["./models:/models:ro"]
    command: >
      -m /models/Qwen3.5-4B-Q4_K_M.gguf
      -ngl 0 -t 6 -c 8192 -ctk q8_0 -ctv q8_0 --flash-attn on
      --host 0.0.0.0 --port 8080
    deploy:
      resources: { limits: { memory: 6G } }

  tei-embed-cpu:
    image: ghcr.io/huggingface/text-embeddings-inference:cpu-latest
    ports: ["8081:80"]
    volumes: ["./hf-cache:/data"]
    command: ["--model-id", "BAAI/bge-m3", "--max-client-batch-size", "16"]
    deploy:
      resources: { limits: { memory: 3G } }

  tei-rerank-cpu:
    image: ghcr.io/huggingface/text-embeddings-inference:cpu-latest
    ports: ["8082:80"]
    volumes: ["./hf-cache:/data"]
    command: ["--model-id", "Alibaba-NLP/gte-reranker-modernbert-base"]
    deploy:
      resources: { limits: { memory: 2G } }
```

---

## 5. Four Hard Boundaries (Don't Force These onto Pure CPU)

1. **High-res image & video diffusion (`FLUX`, `Wan 2.2`)**: Takes minutes per output on CPU—use an 8GB+ GPU or cloud API.
2. **`>= 14B` dense LLMs on slow DDR4**: ~3 tok/s feels sluggish—choose `Qwen3.5-4B`, `Phi-4-mini`, or a low-active MoE (`Qwen3-30B-A3B`) on 32GB+ DDR5 instead.
3. **LoRA fine-tuning**: Backpropagation belongs on a consumer GPU ([Part 11](./11-local-finetuning-lora-and-export.md)).
4. **High concurrent chat traffic**: Offload classification, NER, guardrails, RAG, VAD, and denoising to **ONNX/TEI CPU encoders** (hundreds of QPS) and reserve the LLM for final synthesis only.

---

Jump to related chapters: [Part 2: Runtimes & Quantization](./02-runtimes-quantization-and-mvp-demo.md) · [Part 3: 12-Domain Directory](./03-model-directory-by-function.md) · [Part 8: Multi-Model Pipelines](./08-multi-model-pipelines-and-production.md) · [Part 10: Benchmark Test Suite](./10-benchmark-test-suite.md).
