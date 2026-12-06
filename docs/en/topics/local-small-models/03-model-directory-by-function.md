---
title: "Part 3: Local Small Model Function Directory (12-Domain Quick Index)"
description: "Task-first master catalog of local small models across 12 functional domains: chat & reasoning, coding & Text-to-SQL, text NLP & guardrails, GUI agents & tabular/time-series, vision & OCR, CV toolbox (BEN3/LaMa/SigLIP 2/Depth/3D/Safety), image & video gen, RAG (chunking/embed/rerank), translation, speech & audio utilities, Omni-modal AI, and local LoRA fine-tuning."
pubDate: 2026-12-06
category: "AI & Models"
tags: ["AI", "SLM", "Local LLM", "Model Directory", "Omni", "BEN3", "RAG", "OCR", "Image Generation", "Speech", "LoRA"]
topic: "local-small-models"
topicTitle: "Local Small AI Models: From Zero to Production"
topicDescription: "A complete 12-part beginner-to-production handbook for local AI: local vs. official APIs & relays; full-platform runtimes (including mobile MNN & CPU-only deployment), unified quantization, 5-minute MVP demo; a 12-domain small-model catalog & benchmarks; multi-model orchestration, glossary, downloadable benchmark assets, and consumer-GPU LoRA fine-tuning."
topicOrder: 3
---

# Part 3: Local Small Model Function Directory (12-Domain Quick Index)

> [中文](../../../zh/topics/local-small-models/03-model-directory-by-function.md) | **English**

Never force one chat model to do every job. Use this master catalog like a dictionary across **12 practical functional domains**—from chat, Text-to-SQL, text NLP, and tabular ML to CV utilities, audio separation, Omni-modal AI, and local LoRA fine-tuning.

```mermaid
flowchart TD
    INDEX["Local Small Models: 12 Functional Domains"] --> F1["1. Chat & Reasoning\n→ Part 4"]
    INDEX --> F2["2. Coding, Repo Agents & Text-to-SQL\n→ Part 5"]
    INDEX --> F3["3. Text NLP (Classify/Sentiment/NER/Summary) & Guardrails\n→ Part 5"]
    INDEX --> F4["4. GUI Agents, Tabular ML & Time-Series\n→ Part 5"]
    INDEX --> F5["5. Vision Understanding & PDF OCR\n→ Part 6"]
    INDEX --> F6["6. CV Toolbox: BEN3/LaMa/SigLIP 2/YOLO26/Depth/3D\n→ Part 6"]
    INDEX --> F7["7. Local Image Gen, Editing & Light Video\n→ Part 6"]
    INDEX --> F8["8. RAG (Chunking + Embedding + Reranker + Visual RAG)\n→ Part 7"]
    INDEX --> F9["9. Local Translation\n→ Part 7"]
    INDEX --> F10["10. Speech (STT/TTS), Audio Utilities & Music\n→ Part 7"]
    INDEX --> F11["11. End-to-End Omni-Modal Real-Time AI\n→ Part 7"]
    INDEX --> F12["12. Local LoRA Fine-Tuning & GGUF/MNN Export\n→ Part 11"]
```

---

## 1. Master Directory Across 12 Functional Domains

### 1. Chat & Logical Reasoning → [Part 4](./04-chat-and-reasoning-models.md)
* **Qwen3.5 Small / Qwen3** (`4B Q6_K`, `9B Q4_K_M`, `30B-A3B`, Apache 2.0): Best overall multilingual/coding/reasoning all-rounder; Qwen3.5 is natively vision-text.
* **Gemma 4** (`E2B`, `E4B`, `12B`, `26B-A4B`, Apache 2.0): High intelligence-per-parameter; `E2B/E4B` support **native audio + vision + text**.
* **Phi-4-mini / Phi-4** (`3.8B Q6_K`, `14B`, MIT): Compact math and logical deduction leader.
* **IBM Granite 4.0** (`Micro 3B`, `Tiny 7B-A1B`, Apache 2.0 + ISO 42001): Mamba-2 low-memory enterprise reliability.
* **Ministral 3** (`3B / 8B / 14B`, Apache 2.0): Ultra-low latency, strong European languages, built-in vision.
* **SmolLM3 / OLMo** (`3B` / `1B–7B`, Apache 2.0): Fully transparent training data (`OLMo` also opens training code & ablation logs).
* **Liquid LFM2 / LFM2.5** (`1.2B` – `24B-A2B`, LFM Open License free `< $10M` rev): Hybrid liquid architecture built for ultra-fast CPU/phone inference (with audio, vision & JP variants).
* **NVIDIA Nemotron Nano** (`~30B / 3B active MoE`, up to 1M context): High-throughput enterprise edge agentic workflows.
* **DeepSeek-R1-Distill** (`1.5B / 7B / 8B / 14B`, MIT): Compact CoT reasoning distillation champions.
* **Meta Llama 3.2 / MiniCPM4** (`1B / 3B` & `2B–4B`): Ubiquitous edge/mobile support (`MiniCPM4` excels on bilingual ZH/EN mobile efficiency).

### 2. Coding & Agents → [Part 5](./05-coding-tools-and-extraction-models.md)
* **Inline FIM Autocomplete**: `Qwen2.5-Coder-1.5B / 7B`, `Seed-Coder`, `Mellum` (Non-Thinking, `< 150ms` TTFT).
* **Repo-Level Coding Agents**: `Devstral Small (~24B)`, `Qwen3-30B-A3B` (24GB VRAM, 32GB Mac, or 12–16GB GPU via `Strata`).
* **Dedicated Text-to-SQL**: `XiYanSQL-QwenCoder (3B/7B, Apache 2.0)`, `Arctic-Text2SQL-R1-7B (Apache 2.0)`.

### 3. Text NLP (Classification/Tagging/Sentiment/Extraction/Summary), Tools & Guardrails → [Part 5](./05-coding-tools-and-extraction-models.md)
* **Zero-Shot / Few-Shot Classification & Tagging**: `GLiClass (32.7M–439M, Apache 2.0, 10–50× faster than NLI)`, `mmBERT (140M/307M, MIT, 1,833 languages, 8K)`, `ModernBERT (149M/395M, Apache 2.0)`, `SetFit` (8–16 samples/class), `FastText` (10K+ CPU QPS), `mDeBERTa-v3-mnli-xnli`.
* **Sentiment, Emotions & ABSA**: `FinBERT` (EN/ZH financial), `Erlangshen-Roberta-Sentiment` (ZH), `twitter-xlm-roberta-sentiment`, `GoEmotions (28 emotions)`, `DeBERTa-v3 ABSA` & `SetFitABSA` (aspect-level polarity).
* **NER, Relation Extraction & Nested JSON**: `GLiNER / GLiNER2 (50M–450M, CPU 10–50ms)`, `GLiREL` (zero-shot relation triples), `NuExtract (0.5B–3.8B, MIT)`, `Microsoft Presidio`.
* **Summarization, Topics & Hallucination Checking**: `DistilBART / Flan-T5` (short CPU summaries), `Qwen3.5-4B / Gemma 4 E4B / Granite 4.0-Micro` (long structured briefs), `KeyBERT + BERTopic` (zero-LLM keyword & topic clustering), `LettuceDetect (ModernBERT 8K, MIT, token-level hallucination spans)`, `Vectara HHEM-2.1-Open`.
* **Tool Calling & Guardrails**: `FunctionGemma (270M)`, `Hammer 2.1`, `xLAM-2`, `Ministral 3`, `Granite 4.0-H-Micro` + `json_schema`; `Llama Prompt Guard 2 (22M/86M)`, `GLiNER Guard`, `IBM Granite Guardian`, `ShieldGemma` / `Llama Guard`.

### 4. GUI Computer-Use Agents & Time-Series Forecasting → [Part 5](./05-coding-tools-and-extraction-models.md)
* **GUI Computer-Use Agents**: `UI-TARS (2B / 7B, Apache 2.0)` & `ShowUI-2B` (direct screen-to-action OS/web/mobile grounding and clicking on 2–8GB VRAM).
* **Universal Zero-Shot Time-Series Forecasting**: `Chronos-2 (~120M, Apache 2.0)` (multivariate + covariates on CPU/GPU) & `TimesFM (2.5 Apache 2.0 / 3.0 ~500M — note 3.0 self-hosted weights are non-commercial)`.
* **Tabular Foundation Models (CSV/DB)**: `TabICL / TabICLv2 (BSD-3-Clause, commercial-friendly)` & `TabPFN v2` *(check v2.5+ non-commercial weight terms)*.

### 5. Vision Understanding & Document OCR → [Part 6](./06-vision-ocr-and-image-generation-models.md)
* **Document OCR (Sub-2B to 7B)**: `IBM Granite-Docling (258M, TEDS ~0.97)`, `PaddleOCR-VL (0.9B)`, `MiniCPM-OCR (1.3B)`, `dots.ocr (1.7B, multilingual layout)`, `MinerU 2.5`, `GLM-OCR (charts/figures)`, `DeepSeek-OCR (3B MoE)`, `olmOCR 2 (7B, RLVR academic PDFs)`, `GOT-OCR2.0 (580M)`.
* **Compact VLMs**: `Qwen3.5 Small (2B–9B)`, `InternVL3 / 3.5 (1B–8B)`, `MiniCPM-V / MiniCPM-o (1B–8B)`, `Moondream 2/3 (0.5B–9B MoE, bounding boxes/pointing)`, `Apple FastVLM (0.5B–7B)`, `Liquid LFM2.5-VL (450M–2B)`, `SmolVLM (256M/500M)`.

### 6. CV Specialists: Background Removal, Detection, Segmentation & Super-Resolution → [Part 6](./06-vision-ocr-and-image-generation-models.md)
* **Background Removal / Matting**: `BEN3` (DINOv3 + MHFNet, ~167M, ~1.7 GiB VRAM, MIT), `BEN2` (Confidence Guided Matting hair/edge refiner), `BiRefNet` (MIT baseline), `RMBG-2.0` *(non-commercial without Bria license)*.
* **Detection, Segmentation & Upscaling**: `Florence-2 (232M/777M, MIT)`, `RF-DETR (~30M+, Apache 2.0 NMS-free)`, `YOLO26 / YOLO11 (Nano 2.4M, +43% faster CPU — AGPL-3.0)`, `SAM 2 / SAM 3 (~848M, Custom SAM License)`, `Real-ESRGAN (1.2M–15.9M, BSD 3-Clause, NCNN/Vulkan)`.
* **Retrieval, Inpainting, Depth, 3D & Safety**: `SigLIP 2 / OpenCLIP / Chinese-CLIP` (local image search), `LaMa / IOPaint (Apache 2.0)` (watermark/object removal), `Depth Anything V2 (Apache 2.0)`, `TripoSR (MIT, 6–8GB)` / `TRELLIS` / `Hunyuan3D-2.1`, `InsightFace / CodeFormer` *(non-commercial research weights)*, `ShieldGemma 2 (Image) / NudeNet`.

### 7. Local Image Generation, Editing & Lightweight Video → [Part 6](./06-vision-ocr-and-image-generation-models.md)
* **Fast 4GB–8GB T2I**: `FLUX.2 Klein (4B/9B, Apache 2.0)`, `FLUX.1 Schnell (GGUF, Apache 2.0)`, `Z-Image-Turbo (Apache 2.0, bilingual text)`, `SANA-Sprint (0.6B/1.6B, MIT)`, `Lumina-Image 2.0 (2.6B, Apache 2.0)`, `Chroma (8.9B, Apache 2.0)`, `SD3.5 Medium`, `SDXL-Turbo (1–4 steps)`.
* **Unified T2I + Instruction Editing**: `OmniGen2 (7B, Apache 2.0)`, `HiDream O1 (8B, MIT)`, `Qwen-Image (7B, native RGBA transparency — note non-commercial research license)`.
* **8GB-Friendly Local Video Gen**: `Wan 2.2 TI2V-5B (Apache 2.0, T2V+I2V sweet spot)`, `Wan 2.1 T2V-1.3B (Apache 2.0)`, `LTX-Video / LTX-2 (GGUF/FP8 in ComfyUI --lowvram)`.

### 8. RAG Retrieval, Reranking & Visual RAG → [Part 7](./07-rag-translation-and-speech-models.md)
* **Embeddings**: `Qwen3-Embedding (0.6B–8B, 32K + MRL)`, `BGE-M3 (568M, hybrid)`, `Nomic Embed v2 MoE (475M/305M active, Apache 2.0)`, `Snowflake Arctic Embed 2.0 (305M/568M, Apache 2.0)`, `Jina Embeddings v3–v5 (CC BY-NC)`, `EmbeddingGemma (300M)`.
* **Rerankers**: `Qwen3-Reranker`, `mxbai-rerank-v2 (0.5B/1.5B, Apache 2.0 RL ProRank)`, `BGE-Reranker-v2-M3 (568M)`, `ModernBERT Reranker (149M, CPU millisecond speed)`.
* **OCR-Free Visual PDF RAG**: `ColQwen2 / ColQwen2.5 (2B)` & `ColPali (3B)` (late-interaction page-image retrieval).
* **RAG Chunking Pre-Processors**: `SaT / wtpsplit (12M–180M, MIT, 85+ langs)` & `Chonkie (MIT)`.

### 9. Local Translation → [Part 7](./07-rag-translation-and-speech-models.md)
* `HY-MT (1.8B/7B)`, `Seed-X 7B` (ByteDance CoT+PPO, 28 langs), `TranslateGemma (4B/12B, 55 langs)`, `MADLAD-400 (Apache 2.0, 400+ langs!)`, `OPUS-MT (CC-BY 4.0, <1B instant CPU)`, `NLLB-200`, `TowerInstruct`, `Aya Expanse 8B` *(last three CC-BY-NC)*.

### 10. Speech (STT/ASR, TTS) & Music/SFX Generation → [Part 7](./07-rag-translation-and-speech-models.md)
* **STT/ASR**: `SenseVoice Small (230M)`, `NVIDIA Parakeet TDT (0.6B)`, `Whisper large-v3-turbo (809M)`, `Distil-Whisper (MIT, 6× faster)`, `Qwen3-ASR (Apache 2.0)`, `FireRedASR`, `Moonshine (27M/61M)`.
* **TTS**: `Kokoro-82M (Apache 2.0)`, `Piper TTS (<100MB, Raspberry Pi CPU)`, `CosyVoice (Apache 2.0)`, `Chatterbox (MIT, expressive cloning)`, `F5-TTS (MIT, flow matching)`, `IndexTTS2 (0.6B, timbre cloning)`, `Orpheus TTS (3B, Apache 2.0)`.
* **Local Music & SFX (8GB VRAM)**: `ACE-Step (v1/v1.5, MIT/Apache 2.0, Suno-style full vocal songs)`, `Stable Audio Open (44.1kHz instrumentals, loops & SFX)`.
* **Audio Utilities**: `DeepFilterNet3 (MIT/Apache 2.0, real-time CPU 48kHz denoiser)`, `3D-Speaker (Apache 2.0)` & `pyannote-audio` (speaker diarization), `Demucs htdemucs (MIT, vocal/stem separation)`.

### 11. End-to-End Omni-Modal Real-Time Models → [Part 7](./07-rag-translation-and-speech-models.md)
* `Qwen2.5-Omni / Qwen3-Omni-30B-A3B` (Apache 2.0, Thinker-Talker + TMRoPE, ~234ms audio latency), `Microsoft Phi-4-multimodal-instruct` (5.6B, 128K, MIT, Mixture of LoRAs), `Kyutai Moshi` (7B + Mimi codec, 160–200ms full-duplex S2S, CC-BY 4.0 / Apache 2.0), `OpenBMB MiniCPM-o (2.6/4.5, ~8–9B, Apache 2.0 full-duplex video+audio)`, `Liquid LFM2-Audio-1.5B` (32K edge S2S/ASR/TTS, LFM Open `< $10M`).

### 12. Local LoRA Fine-Tuning & GGUF/MNN Export → [Part 11](./11-local-finetuning-lora-and-export.md)
* **Unsloth** (custom CUDA QLoRA cutting VRAM by ~70%: 4B in ~6–9GB, 8B in ~10–14GB, 1-line `save_pretrained_gguf`), **LLaMA-Factory** (Apache 2.0 zero-code WebUI for 100+ models), and **MNN `llmexport`** (Apache 2.0 mobile quantization).

---

## 2. Pick by Your Device (Quick Cheat Sheet)

* **Mobile (MNN / LiteRT-LM / PocketPal)**: `Qwen3.5-0.8B/2B`, `Gemma 4 E2B`, `LFM2-Audio-1.5B`, `FunctionGemma (270M)`, `SenseVoice Small`, `Moonshine`, `EmbeddingGemma`, `Real-ESRGAN (NCNN)`.
* **Browser WebGPU (WebLLM / Transformers.js)**: `Qwen2.5-1.5B (q4f16)`, `SmolLM2`, `SmolVLM (256M)`, `Moonshine`.
* **8GB–32GB CPU-Only Laptop / Linux VPS (see [Part 12: CPU-Only Deployment Playbook](./12-cpu-only-local-deployment-guide.md))**: `BitNet-b1.58-2B-4T (0.4GB)`, `Qwen3.5-4B`, `Phi-4-mini`, `Qwen3-30B-A3B` (32GB DDR5), `HY-MT 1.8B`, `GLiClass`, `GLiNER / GLiREL`, `mmBERT`, `FinBERT / Erlangshen`, `LettuceDetect`, `Chronos-2`, `YOLO26 Nano`, `BGE-M3`, `SenseVoice`, `Kokoro-82M`, `DeepFilterNet3`.
* **8GB VRAM Gaming Laptop**: `Qwen3.5-9B (Q4_K_M)`, `Phi-4-multimodal (5.6B)`, `UI-TARS 7B`, `BEN3 / BEN2`, `PaddleOCR-VL (0.9B)`, `FLUX.2 Klein` / `Z-Image-Turbo`, `Wan 2.2 5B`, `ACE-Step` + CPU encoders.
* **16–32GB Mac or 12–24GB GPU Rig**: `Qwen3-30B-A3B`, `Qwen3-Omni-30B-A3B`, `MiniCPM-o`, `Kyutai Moshi (7B)`, `Devstral Small (24B)`, `Gemma 4 26B-A4B` (via `Strata` on 12–16GB cards), `SAM 3`, `MiniCPM-OCR`, `DeepSeek-OCR`, `CosyVoice`.

---

Jump into the first deep-dive evaluation: [**Part 4: Chat & Logical Reasoning Small Models Deep Dive**](./04-chat-and-reasoning-models.md).
