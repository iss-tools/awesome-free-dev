---
title: "Part 2: Local Inference Runtimes (incl. Mobile MNN), Unified Quantization Guide & 5-Minute MVP Demo"
description: "Complete foundation before picking models: desktop, Apple Silicon, tiered MoE (Strata/KTransformers), multi-user GPU (vLLM/SGLang), mobile (Alibaba MNN, ExecuTorch, LiteRT-LM, MLC-LLM, PocketPal), browser WebGPU, and specialist runtimes; unified quantization naming guide; plus a 5-minute hands-on MVP demo."
pubDate: 2026-12-06
category: "AI & Models"
tags: ["AI", "Local LLM", "llama.cpp", "Ollama", "LM Studio", "vLLM", "Strata", "MNN", "Quantization", "WebGPU"]
topic: "local-small-models"
topicTitle: "Local Small AI Models: From Zero to Production"
topicDescription: "A complete 12-part beginner-to-production handbook for local AI: local vs. official APIs & relays; full-platform runtimes (including mobile MNN & CPU-only deployment), unified quantization, 5-minute MVP demo; a 12-domain small-model catalog & benchmarks; multi-model orchestration, glossary, downloadable benchmark assets, and consumer-GPU LoRA fine-tuning."
topicOrder: 2
---

# Part 2: Local Inference Runtimes (incl. Mobile MNN), Unified Quantization Guide & 5-Minute MVP Demo

> [中文](../../../zh/topics/local-small-models/02-runtimes-quantization-and-mvp-demo.md) | **English**

Before browsing specific models, build three solid pillars: (1) choose the right **inference runtime** for your device (including mobile **MNN** and browser **WebGPU**), (2) decode **quantization naming conventions** once and for all, and (3) spin up a working **5-minute MVP demo** right now.

---

## 1. Full-Platform Local Runtimes Compared

Think of a model file as a video (`.mp4`) and the inference runtime as the media player (`VLC`). Different devices and model types need different players:

```mermaid
flowchart TD
    START["Where will the model run?"] --> ENV{"Target Platform & Model Type"}

    ENV -->|"Desktop / Laptop\n(Beginners & Daily Dev)"| PC["Ollama (CLI/Daemon)\nLM Studio (Visual GUI)\nllama.cpp + llama-swap (Low-level)"]
    ENV -->|"Apple Silicon Mac (M1–M5)"| MAC["MLX (mlx-lm / mlx-vlm)\nZero-copy Unified Memory"]
    ENV -->|"12–16GB GPU + 64GB RAM\nLarge Sparse MoEs"| MOE["Strata (VRAM+RAM+NVMe 3-Tier)\nKTransformers (High-RAM CPU+GPU)"]
    ENV -->|"Team / Multi-User GPU Server"| SRV["vLLM (Throughput)\nSGLang (Agent Prefix Sharing)\nDocker Model Runner / Ramalama"]
    ENV -->|"Mobile / Edge\n(Android / iOS)"| MOB["Alibaba MNN (MNN-LLM)\nMeta ExecuTorch / Google LiteRT-LM\nMLC-LLM / PocketPal AI (User App)"]
    ENV -->|"Zero-Server Browser (<= 3B)"| WEB["WebLLM / Transformers.js\n(WebGPU + OPFS Cache)"]
    ENV -->|"Specialist Non-LLM\n(RAG/NER/Speech/Image-Gen)"| SPEC["ONNX Runtime / TEI / sherpa-onnx\nComfyUI / stable-diffusion.cpp"]
```

### A. Desktop, Server, Browser & Specialist Runtimes

| Runtime | Platforms | Formats | Best For | License |
| :--- | :--- | :--- | :--- | :--- |
| [**`LM Studio`**](https://lmstudio.ai/) | Win / Mac / Linux | GGUF / MLX | **Best for beginners & non-devs**: visual search, GPU-fit indicator, 1-click OpenAI server | Proprietary (free personal/work) |
| [**`Ollama`**](https://github.com/ollama/ollama) | Win / Mac / Linux | GGUF | **Default developer daemon**: `ollama run`, auto VRAM eviction, widest SDK ecosystem | MIT |
| [**`llama.cpp`**](https://github.com/ggml-org/llama.cpp) / [**`ik_llama.cpp`**](https://github.com/ikawrakow/ik_llama.cpp) | All CPU/GPU | **GGUF / IQK** | Core C/C++ engine: GBNF grammar constraints, KV quant, zero Python deps (pair with [**`llama-swap`**](https://github.com/mostlygeek/llama-swap) for auto hot-swapping) | MIT |
| [**`MLX`**](https://github.com/ml-explore/mlx) | **Apple Silicon** | **MLX** | Apple-native (`mlx-lm`/`mlx-vlm`), often 15–35% faster than GGUF on M1–M5 Macs | MIT |
| [**`Strata`**](https://github.com/Niko1221/Strata) / [**`KTransformers`**](https://github.com/kvcache-ai/ktransformers) | 12–16GB GPU + large RAM | Tiered MoE / GGUF | **`Strata`**: 3-tier **VRAM + RAM + NVMe** expert offloading + speculative decoding + OpenAI/Anthropic APIs (wires straight to Claude Code); **`KTransformers`**: 100B+ MoEs on workstation CPUs | Open-source / Apache 2.0 |
| [**`vLLM`**](https://github.com/vllm-project/vllm) / [**`SGLang`**](https://github.com/sgl-project/sglang) | Linux GPU | Safetensors / FP8 / AWQ | **Multi-user production GPU serving**: PagedAttention (`vLLM`) & RadixAttention prefix caching (`SGLang`) | Apache 2.0 |
| [**`Docker Model Runner`**](https://docs.docker.com/ai/model-runner/) / [**`Ramalama`**](https://github.com/containers/ramalama) | Docker / Podman | **OCI** / GGUF | Container-native model lifecycle inside `docker-compose.yml` & CI | Apache 2.0 / Docker |
| [**`WebLLM`**](https://github.com/mlc-ai/web-llm) / [**`Transformers.js`**](https://github.com/huggingface/transformers.js) | Browser WebGPU | MLC / ONNX | Zero-server private web apps (`<= 3B` inside Web Workers + OPFS cache) | Apache 2.0 |
| [**`ONNX Runtime`**](https://github.com/microsoft/onnxruntime) / [**`TEI`**](https://github.com/huggingface/text-embeddings-inference) / [**`sherpa-onnx`**](https://github.com/k2-fsa/sherpa-onnx) | All CPU/GPU | ONNX / Safetensors | Specialist encoders & speech (`GLiNER`, `ModernBERT`, `BGE-M3`, `SenseVoice`, `Kokoro-82M`) in < 50ms on CPU | MIT / Apache 2.0 |
| [**`ComfyUI`**](https://github.com/comfyanonymous/ComfyUI) / [**`stable-diffusion.cpp`**](https://github.com/leejet/stable-diffusion.cpp) | Win / Mac / Linux | Safetensors / GGUF | Local image generation with `--lowvram` & `ComfyUI-GGUF` for 8GB GPUs | GPL-3.0 / MIT |

### B. Mobile & Edge Runtimes (Android / iOS)

| Mobile Runtime | Origin / Repo | Format | Acceleration | Standout Strengths |
| :--- | :--- | :--- | :--- | :--- |
| [**Alibaba MNN (`MNN-LLM`)**](https://github.com/alibaba/MNN) | Alibaba | `.mnn` (Int4/Int8) | ARM CPU, iOS Metal, OpenCL, Vulkan, NPU | Ultra-lightweight unified CV + LLM runtime, tiny binary footprint, fastest day-one support for Qwen mobile models, ships MNN Chat demo |
| [**Meta ExecuTorch**](https://github.com/pytorch/executorch) | Meta (PyTorch) | `.pte` | CPU, GPU, **Snapdragon QNN NPU**, CoreML | Production-proven in WhatsApp/Instagram; top efficiency on Qualcomm Snapdragon NPUs |
| [**Google LiteRT-LM**](https://github.com/google-ai-edge/LiteRT-LM) | Google AI Edge | `.litertlm` | CPU, GPU, Android NPU / TPU | Native multimodal (text + vision + audio) & constrained tool-calling; ideal partner for Gemma 4 & FunctionGemma |
| [**MLC-LLM**](https://github.com/mlc-ai/mlc-llm) | Apache TVM | Compiled TVM libs | CPU, Metal, Vulkan, WebGPU, NPUs | Single compilation pipeline targeting iOS, Android, desktop, and WebLLM |
| [**PocketPal AI**](https://github.com/a-ghorbani/pocketpal-ai) | Community App (not SDK) | **GGUF** (`llama.rn`) | Mobile CPU, iOS Metal | **Zero-code mobile chat app** to pull & test Hugging Face GGUF models directly on iOS/Android |

### C. Reference Inference Throughput Across Hardware (Tokens/sec)

Typical decode speeds across representative hardware tiers (exact TPS varies with quantization, context length, and driver versions):

| Hardware Class | Runtime | Reference Workload | Typical Decode Speed (tok/s) | Concurrency Scaling |
| :--- | :--- | :--- | :---: | :--- |
| **NVIDIA RTX 4090 (24GB)** | **`vLLM`** | Llama-3.1-8B (FP16) | **~180 – 190** | **Excellent** (PagedAttention, 50+ concurrent users) |
| **NVIDIA RTX 4090 (24GB)** | **`SGLang`** | Llama-3.1-8B (FP16) | **~175 – 185** | **Excellent** (RadixAttention excels in multi-turn agents) |
| **NVIDIA RTX 4090 (24GB)** | **`llama.cpp`** | 8B (FP16 CUDA; faster at Q4) | **~130 – 140** | Basic (single-user focus) |
| **NVIDIA RTX 4090 (24GB)** | **`Ollama`** | 8B (FP16 / Q4_K_M) | **~125 – 135** | Basic (thin wrapper overhead over `llama.cpp`) |
| **Apple M4 Max Unified** | **`MLX` (`mlx-lm`)** | 8B (4-bit / 8-bit) | **~45 – 65** | Peak single-node Mac bandwidth (zero-copy) |
| **Apple M4 Max Unified** | **`llama.cpp` (Metal)** | 8B (Q4_K_M) | **~40 – 55** | Close runner-up, cross-platform |
| **Apple M4 Max Unified** | **`Ollama`** | 8B (Q4_K_M Metal) | **~40 – 45** | Easiest single-user workflow |
| **Snapdragon Flagship Mobile** | **`Alibaba MNN`** | 1B–3B (Int4 on-device) | **~15 – 40** | On-device single-user (CPU threads + NPU delegation) |

---

## 2. Unified Quantization Guide (Read Once, Understand Every Download Page)

Quantization compresses 16-bit weights (`FP16 / BF16`, like raw camera files) into 8-bit or 4-bit representations (like crisp WebP images), slashing RAM/VRAM 2–4x while doubling memory-bandwidth speed.

* **Decoding GGUF Names (`Q4_K_M`, `IQ4_XS`)**:
  * `Q4` = ~4 bits/weight (`Q8 > Q6 > Q5 > Q4 > Q3 > Q2`).
  * `K` = K-Quants (smarter mixed-precision per layer than legacy `Q4_0`).
  * `S / M / L` = Small / **Medium (sweet spot)** / Large.
  * `IQ` = Importance-Matrix quantized (preserves accuracy better at tight bit budgets).
  * **`QAT` vs `PTQ`**: Official **Quantization-Aware Trained (QAT)** weights (e.g., Gemma/Qwen QAT) beat post-training quants (`PTQ`) at the same bit width—always prefer QAT when available.

| Quant Format | Runtimes | Bytes/Param | Relative Size | Quality | Recommendation |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **`FP16 / BF16`** | `vLLM` / PyTorch | 2.0 B | 100% | Lossless | Training / huge VRAM servers |
| **`FP8`** | `vLLM` / `SGLang` (RTX 40/50+) | 1.0 B | ~50% | Near-lossless | Default for modern NVIDIA production serving |
| **`Q8_0` / `MNN Int8` / `MLX 8-bit`** | `llama.cpp` / `Ollama` / `MNN` / `MLX` | ~1.05 B | ~53% | Near-lossless | **Best for `<= 4B` models** & strict extraction |
| **`Q6_K`** | `llama.cpp` / `Ollama` / `LM Studio` | ~0.82 B | ~41% | Near-lossless | **Sweet spot for `3B–4B` models** |
| **`Q4_K_M` / `Q5_K_M`** | `llama.cpp` / `Ollama` / `LM Studio` | ~0.62–0.72 B | ~31–36% | Great balance | **Default pick for `7B–14B` & `24B–35B`** |
| **`AWQ` / `GPTQ` / `MLX 4-bit` / `MNN Int4`** | `vLLM` / `MLX` / `MNN` | ~0.55 B | ~28% | Strong | Platform-native 4-bit defaults |
| **`Q2_K` / `Q3_K`** | `llama.cpp` | ~0.35–0.45 B | ~18–22% | **Severe degradation** | **Avoid on `<= 9B` models** (broken JSON & repetition) |

> **Memory Sizing Rule**: `Total Memory ≈ Quantized Weights + KV Cache (context × concurrency) + Runtime Overhead (~0.5–1.5GB)`. Always enable **`q8_0` KV-cache quantization** (`-ctk q8_0 -ctv q8_0` in `llama-server` or `OLLAMA_KV_CACHE_TYPE=q8_0` in Ollama) when using 32K+ context.

---

## 3. Five-Minute Hands-On MVP Demo

### Track A: Zero-Code Beginner Demo (GUI / Mobile)
* **Desktop**: Install [**LM Studio**](https://lmstudio.ai/) → search **`Qwen3.5-4B`** (`Q6_K` or `Q4_K_M`) → check the green **"Full GPU Offload Possible"** badge → download & chat offline (or toggle **Developer → Running** for an OpenAI server on `http://127.0.0.1:1234/v1`).
* **Phone**: Install [**PocketPal AI**](https://github.com/a-ghorbani/pocketpal-ai) (or Alibaba MNN Chat) → download `Qwen3.5-0.8B` or `2B` (`Q4_K_M`) → turn on Airplane Mode and test completely offline.

### Track B: Developer CLI MVP (Ollama + Structured JSON Test)
```bash
# 1. Install Ollama & enable Flash Attention + Q8 KV cache
curl -fsSL https://ollama.com/install.sh | sh
export OLLAMA_FLASH_ATTENTION=1
export OLLAMA_KV_CACHE_TYPE=q8_0
export OLLAMA_KEEP_ALIVE=10m

# 2. Pull and interactively test your first all-round small model
ollama run qwen3.5:4b
```

```bash
# 3. Verify OpenAI-compatible API + strict JSON Schema decoding
curl http://127.0.0.1:11434/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "qwen3.5:4b",
    "temperature": 0.1,
    "messages": [
      {"role": "system", "content": "Extract fields as strict JSON only."},
      {"role": "user", "content": "Customer Jane Doe requested a $299 refund on 2026-12-06."}
    ],
    "response_format": {
      "type": "json_schema",
      "json_schema": {
        "name": "refund_extract",
        "strict": true,
        "schema": {
          "type": "object",
          "properties": {
            "customer": {"type": "string"},
            "date": {"type": "string"},
            "amount": {"type": "number"}
          },
          "required": ["customer", "date", "amount"],
          "additionalProperties": false
        }
      }
    }
  }'
```

---

Now that your local runtime works end-to-end, browse the master task directory: [**Part 3: Local Small Model Function Directory (8-Domain Index)**](./03-model-directory-by-function.md).
