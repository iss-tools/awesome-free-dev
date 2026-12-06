---
title: "Part 7: RAG (Embedding & Rerank), Local Translation & Speech (STT/TTS) Models"
description: "Deep comparison of two-stage local RAG (Qwen3-Embedding/Reranker, BGE-M3, EmbeddingGemma, ModernBERT), translation (HY-MT, TranslateGemma, NLLB-200), and speech STT/TTS (SenseVoice, Parakeet, Whisper-turbo, Moonshine, Kokoro-82M, CosyVoice), plus CPU TEI commands."
pubDate: 2026-12-06
category: "AI & Models"
tags: ["AI", "SLM", "RAG", "Embedding", "Rerank", "Translation", "STT", "ASR", "TTS"]
topic: "local-small-models"
topicTitle: "Local Small AI Models: From Zero to Production"
topicDescription: "A complete 12-part beginner-to-production handbook for local AI: local vs. official APIs & relays; full-platform runtimes (including mobile MNN & CPU-only deployment), unified quantization, 5-minute MVP demo; a 12-domain small-model catalog & benchmarks; multi-model orchestration, glossary, downloadable benchmark assets, and consumer-GPU LoRA fine-tuning."
topicOrder: 7
---

# Part 7: RAG (Embedding & Rerank), Local Translation & Speech (STT/TTS) Models

> [中文](../../../zh/topics/local-small-models/07-rag-translation-and-speech-models.md) | **English**

Knowledge-base RAG, batch translation, and offline speech (STT/TTS) are where `82M–600M` specialist models decisively beat general LLMs—delivering commercial-grade quality on pure CPU or modest GPUs.

---

## 1. Two-Stage Local RAG: Embedding + Reranker

* **[Qwen3-Embedding & Reranker](https://huggingface.co/Qwen)** (`0.6B / 4B / 8B`, **32K context**, Apache 2.0): **`Qwen3-Embedding-8B`** hit **No. 1 on MMTEB Multilingual (70.58)** at launch; **`0.6B`** scores **~64.33** on MMTEB v2. Supports native **Matryoshka (MRL)** truncation (truncate to 512–1024 dims + L2 normalize to cut vector DB RAM/disk **75%** with < 1% recall drop).
* **[BGE-M3](https://huggingface.co/BAAI/bge-m3) & [BGE-Reranker-v2-M3](https://huggingface.co/BAAI/bge-reranker-v2-m3)** (`~568M`, 8K, MIT): Single-pass **Dense + Sparse (BM25-like) + ColBERT** hybrid retrieval across 100+ languages.
* **[Nomic Embed v2 (MoE)](https://huggingface.co/nomic-ai)** (`475M` total / `305M` active, Apache 2.0, 768→256 MRL): First general-purpose sparse MoE embedding model delivering blazing CPU throughput.
* **[Snowflake Arctic Embed 2.0](https://huggingface.co/Snowflake)** (`Medium 305M` / `Large 568M`, 8K, 1024→256 MRL, Apache 2.0) & **[Jina Embeddings v3–v5](https://huggingface.co/jinaai)** (`~570M–677M`, up to 32K, task-specific LoRA adapters; note **CC BY-NC 4.0**).
* **[EmbeddingGemma](https://huggingface.co/google)** (`~270–300M`, MMTEB Multilingual v2 **~61.36**) & **[ModernBERT (`gte-modernbert-base` / `gte-reranker-modernbert-base`)](https://huggingface.co/Alibaba-NLP/gte-reranker-modernbert-base)** (`~149M`, 8K, Apache 2.0): Fastest CPU retrieval/reranking ratio (`gte-modernbert-base`: MTEB-en **64.38** / CoIR **79.31**).
* **[mxbai-rerank-v2 (Mixedbread AI)](https://huggingface.co/mixedbread-ai)** (`Base 0.5B` / `Large 1.5B`, Apache 2.0, 8K/32K): RL-trained (ProRank) open-source BEIR leader excelling on code, structured JSON, and tool logs.
* **OCR-Free Visual PDF Retrievers**: **[`ColQwen2 / ColQwen2.5`](https://huggingface.co/vidore)** (`~2B`, 768 patch vectors/page, Apache 2.0 components) & **[`ColPali`](https://huggingface.co/vidore)** (`~3B`, Gemma terms) retrieve PDF pages directly as images via ColBERT late interaction—bypassing brittle OCR on chart-heavy docs.

### Reranker Benchmark Table (Official Top-100 & BEIR/CoIR Scores)

| Reranker Model | Params | MTEB-R (EN) | CMTEB-R (ZH) | MMTEB-R (Multi) | MLDR | MTEB-Code / CoIR |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Qwen3-Reranker-0.6B** | 0.6B | 65.80 | 71.31 | 66.36 | 67.28 | 73.42 (MTEB-Code) |
| **Qwen3-Reranker-4B** | 4B | **69.76** | 75.94 | **72.74** | 69.97 | **81.20** (MTEB-Code) |
| **Qwen3-Reranker-8B** | 8B | 69.02 | **77.45** | **72.94** | **70.19** | **81.22** (MTEB-Code) |
| **`gte-reranker-modernbert-base`** | **149M** | **BEIR 56.19** | — | **LoCo 90.68** | 8K ctx | **CoIR 79.99** |

### RAG Pre-Processing: Lightweight Chunking & Sentence Segmentation
Poor local RAG recall often comes from brittle fixed-character slicing rather than the embedding model itself:
* **[`SaT / wtpsplit`](https://github.com/segment-any-text/wtpsplit)** (`sat-3l` ~12M / `sat-12l` ~180M, **MIT**, [HF](https://huggingface.co/segment-any-text/sat-12l)): Fast CPU multilingual (85+ languages) sentence and paragraph segmentation—especially effective on unpunctuated ASR transcripts.
* **[`Chonkie`](https://github.com/chonkie-ai/chonkie)** (**MIT**): Ultra-lightweight RAG chunking library supporting token, recursive, and local-embedding semantic chunking with minimal dependencies.

### CPU-Only RAG Microservices via Hugging Face `TEI`
```bash
docker run -d --name tei-embed -p 8081:80 -v $PWD/hf-cache:/data \
  ghcr.io/huggingface/text-embeddings-inference:cpu-latest --model-id BAAI/bge-m3

docker run -d --name tei-rerank -p 8082:80 -v $PWD/hf-cache:/data \
  ghcr.io/huggingface/text-embeddings-inference:cpu-latest --model-id Alibaba-NLP/gte-reranker-modernbert-base
```

---

## 2. Local Machine Translation & Localization

| Model | Hub | Scale | Languages | Strengths & Trade-offs |
| :--- | :--- | :---: | :---: | :--- |
| **HY-MT (Tencent Hunyuan)** | [HF](https://huggingface.co/tencent) | 1.8B / 7B | ~30+ core | `1.8B` (~1.5–2GB quantized) excels on Asian–European pairs and strictly preserves line breaks, subtitles & UI placeholders |
| **Seed-X 7B (ByteDance)** | [HF](https://huggingface.co/ByteDance-Seed) | 7B (32K) | 28 major | CoT + PPO reasoning translation rivaling frontier closed models (OpenMDW license) |
| **TranslateGemma** | [HF](https://huggingface.co/google) | 4B / 12B | ~55 | Dedicated Gemma translation fine-tune with ISO templates and polished formal prose |
| **MADLAD-400** (Google) | [HF](https://huggingface.co/google) | 3B+ | **400+** | **Apache 2.0 commercial-friendly** ultra-broad low-resource coverage |
| **OPUS-MT** (Helsinki-NLP) | [HF](https://huggingface.co/Helsinki-NLP) | **< 1B** | Pairwise | **CC-BY 4.0**, < 2GB RAM instant CPU pairwise NMT |
| **TowerInstruct / Aya Expanse** | [Unbabel](https://huggingface.co/Unbabel) / [Cohere](https://huggingface.co/CohereForAI) | 7B–13B / 8B | 10 / 23+ | Post-editing (APE) & multilingual chat (**CC-BY-NC 4.0** non-commercial) |
| **NLLB-200** (Meta) | [HF](https://huggingface.co/facebook/nllb-200-distilled-600M) | 600M–3.3B | **200+** | Classic NMT via `CTranslate2` CPU; zero hallucination (**CC-BY-NC**) |

---

## 3. Local Speech: STT (ASR) & TTS

```mermaid
flowchart LR
    MIC["Mic / Audio File"] --> VAD["Silero VAD\n(~2MB Voice Activity Filter)"]
    VAD --> ASR{"STT / ASR Pick"}
    ASR -->|"Ultra-Fast English GPU"| P1["NVIDIA Parakeet TDT (0.6B)"]
    ASR -->|"Chinese / Multilingual CPU + Emotion"| P2["SenseVoice Small (~230M)"]
    ASR -->|"99 Languages / Noisy / Timestamps"| P3["Whisper large-v3-turbo (809M)"]
    ASR -->|"Ultra-Light Edge Streaming CPU"| P4["Moonshine (27M / 61M)"]
    P1 & P2 & P3 & P4 --> LLM["Local SLM Processing"]
    LLM --> TTS{"TTS Pick"}
    TTS -->|"Ultra-Light English CPU / Apache 2.0"| T1["Kokoro-82M (82M)"]
    TTS -->|"Chinese / Dialects / 3s Voice Cloning"| T2["CosyVoice (~0.5B+)"]
```

* **STT/ASR**: [**SenseVoice Small**](https://github.com/FunAudioLLM/SenseVoice) (`~230M`, **RTFx ~80x–100x** on GPUs, blazing CPU speed + emotion tags via [`sherpa-onnx`](https://github.com/k2-fsa/sherpa-onnx)); [**Qwen3-ASR**](https://huggingface.co/Qwen) (Apache 2.0, LLM-backed context accuracy); [**FireRedASR**](https://github.com/FireRedTeam/FireRedASR) (industrial noise resilience); [**NVIDIA Parakeet TDT**](https://huggingface.co/nvidia) (`0.6B`, **RTFx ~50x–100x+** English GPU king); [**Whisper `large-v3-turbo`**](https://huggingface.co/openai/whisper-large-v3-turbo) (`~809M`, MIT, **RTFx ~40x–56x**); [**Distil-Whisper**](https://huggingface.co/distil-whisper) (MIT, up to **6× faster**, ~50% smaller, ~99% WER retention); [**Moonshine**](https://github.com/usefulsensors/moonshine) (`27M/61M`, edge streaming). Always gate ASR behind [**Silero VAD**](https://github.com/snakers4/silero-vad) (~2MB).
* **TTS**: [**Kokoro-82M**](https://github.com/hexgrad/kokoro) (`82M`, **~170MB, RTF ~0.17**, Apache 2.0 English CPU king); [**Piper TTS**](https://github.com/rhasspy/piper) (`< 100MB`, GPLv3 engine, instant Raspberry Pi CPU speech); [**CosyVoice**](https://github.com/FunAudioLLM/CosyVoice) (Apache 2.0, Chinese/dialects/3s cloning) & [**IndexTTS2**](https://huggingface.co/IndexTeam) (`~0.6B`, precision timbre cloning); [**Chatterbox**](https://github.com/resemble-ai/chatterbox) & [**F5-TTS**](https://github.com/SWivid/F5-TTS) (MIT expressive/flow-matching zero-shot cloning); [**Orpheus TTS**](https://github.com/canopyai/Orpheus-TTS) (`~3B`, Apache 2.0 conversational English prosody).

### Audio Utility Models (Real-Time Denoising, Speaker Diarization & Stem Separation)

| Audio Utility | Source | Task | Hardware / VRAM | License | Key Highlights |
| :--- | :--- | :--- | :---: | :--- | :--- |
| **DeepFilterNet3** | [GitHub](https://github.com/Rikorose/DeepFilterNet) | 48kHz speech denoising | **Real-time on CPU** (< 2GB) | **MIT / Apache 2.0** | Ultra-light full-band noise suppression before ASR or voice calls |
| **3D-Speaker** (Alibaba) | [GitHub](https://github.com/modelscope/3D-Speaker) | Speaker diarization & verification | **2–4GB VRAM** *(CPU supported)* | **Apache 2.0** *(code)* | Commercial-friendly multi-speaker separation & Chinese/multilingual diarization |
| **pyannote-audio** | [GitHub](https://github.com/pyannote/pyannote-audio) | Speaker diarization ("who spoke when") | **4–6GB VRAM** | **MIT code** *(gated HF model terms)* | Standard diarization backbone paired with WhisperX for meetings & podcasts |
| **Demucs (`htdemucs`)** (Meta) | [GitHub](https://github.com/facebookresearch/demucs) | Vocal / drum / bass / stem separation | **4–8GB VRAM** | **MIT** | Leading open-source music & background-noise vocal isolation for video/podcast editing |

---

## 4. End-to-End Omni-Modal Real-Time Models (Audio + Vision + Text In/Out)

Chaining **`STT → Text LLM → TTS`** adds 2–3 seconds of latency and strips away tone of voice, sighs, interruptions, and live camera context. **End-to-end Omni models** process audio, images, video, and text inside one unified network—unlocking sub-250ms responsiveness and natural full-duplex interruptions:

| Omni Model | Source | Scale & Context | Modalities (In → Out) | License | Architecture & Edge Highlights |
| :--- | :--- | :---: | :--- | :--- | :--- |
| **Qwen2.5-Omni / Qwen3-Omni** (Alibaba) | [GitHub](https://github.com/QwenLM/Qwen2.5-Omni) / [HF](https://huggingface.co/Qwen) | `7B` / **`30B-A3B`** *(3B active, 32K–66K+)* | Text+Image+Video+Audio → Text+Speech | **Apache 2.0** | **Thinker-Talker** architecture + **TMRoPE** time-aligned positional encoding; `Qwen3-Omni-30B-A3B` achieves **~234ms** streaming audio latency |
| **Phi-4-multimodal-instruct** (Microsoft) | [HF](https://huggingface.co/microsoft/Phi-4-multimodal-instruct) | **5.6B** (`128K`) | Text+Image+Audio → Text / JSON | **MIT** | Combines `Phi-4-mini`, `SigLIP-400M`, and a Conformer speech encoder via **Mixture of LoRAs**; top OpenASR & multi-frame vision scores on an 8GB GPU |
| **Kyutai Moshi** | [GitHub](https://github.com/kyutai-labs/moshi) / [HF](https://huggingface.co/kyutai) | **7B** (+ `Mimi` 24kHz/1.1kbps codec) | Full-duplex Speech ↔ Speech + inner monologue | **CC-BY 4.0** *(weights)* / **Apache 2.0** *(code)* | True **full-duplex S2S** benchmark (~**160–200ms** latency): listens and speaks simultaneously with natural barge-in interruptions |
| **OpenBMB MiniCPM-o (`2.6` / `4.5`)** | [GitHub](https://github.com/OpenBMB/MiniCPM-o) / [HF](https://huggingface.co/openbmb) | **~8–9B** | Live camera video + audio ↔ speech | **Apache 2.0** *(attribution guidelines)* | Full-duplex live audio-visual streaming packaged with GGUF support for consumer GPUs and iPads |
| **Liquid `LFM2-Audio-1.5B`** (incl. `LFM2.5-Audio-1.5B-JP`) | [HF](https://huggingface.co/LiquidAI) | **1.5B** (`32K`) | Audio / Text ↔ Audio / Text | LFM Open v1.0 *(free `< $10M` rev)* | Ultra-compact FastConformer + Mimi hybrid for low-latency on-device S2S, ASR, and TTS without a discrete GPU |

---

## 5. Local Music & Sound Effects Generation (8GB VRAM Feasible)

Beyond speech TTS, compact local audio diffusion models run comfortably on 4GB–8GB GPUs:

| Music / SFX Model | Source | VRAM | License | Capabilities & Sweet Spot |
| :--- | :--- | :---: | :--- | :--- |
| **ACE-Step (`v1` / `v1.5`)** | [GitHub](https://github.com/ace-step/ACE-Step) / [HF](https://huggingface.co/ACE-Step) | **4–8GB VRAM** *(with text-encoder offload)* | **MIT / Apache 2.0** friendly | Go-to open local Suno alternative: full songs with multilingual vocals, lyrics, and full arrangements (ComfyUI compatible) |
| **Stable Audio Open (`1.0` / `1.5`)** | [HF](https://huggingface.co/stabilityai/stable-audio-open-1.0) | **< 6–8GB VRAM** | Stability Community | Up to **~47s 44.1kHz stereo** instrumentals, seamless loops, ambient beds, and game/video SFX (not full verse-chorus vocal tracks) |

---

Next, wire these pieces together into one resilient system: [**Part 8: Multi-Model Orchestration, Benchmarking & Turnkey Blueprints**](./08-multi-model-pipelines-and-production.md).
