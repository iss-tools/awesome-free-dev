---
title: "Part 6: Vision Understanding, Document OCR & Local Image Generation Models"
description: "Complete guide to image-related local small models: visual QA (Qwen3.5, Gemma 4, SmolVLM), document OCR (PaddleOCR-VL, MiniCPM-OCR, DeepSeek-OCR), and 4GB–8GB VRAM local image generators (FLUX.2 Klein, FLUX.1 Schnell GGUF, Z-Image-Turbo, SANA, SD3.5) with ComfyUI and stable-diffusion.cpp setups."
pubDate: 2026-12-06
category: "AI & Models"
tags: ["AI", "SLM", "VLM", "OCR", "Image Generation", "FLUX", "ComfyUI", "Z-Image", "SANA"]
topic: "local-small-models"
topicTitle: "Local Small AI Models: From Zero to Production"
topicDescription: "A complete 12-part beginner-to-production handbook for local AI: local vs. official APIs & relays; full-platform runtimes (including mobile MNN & CPU-only deployment), unified quantization, 5-minute MVP demo; a 12-domain small-model catalog & benchmarks; multi-model orchestration, glossary, downloadable benchmark assets, and consumer-GPU LoRA fine-tuning."
topicOrder: 6
---

# Part 6: Vision Understanding, Document OCR & Local Image Generation Models

> [中文](../../../zh/topics/local-small-models/06-vision-ocr-and-image-generation-models.md) | **English**

Visual local AI divides cleanly into three buckets: **visual reasoning (VLM)**, **end-to-end document OCR**, and **text-to-image generation**. Thanks to compact architectures, 4–8 step distillation, and GGUF quantization, all three now run smoothly inside **4GB–8GB VRAM**.

---

## 1. Compact Vision-Language Models (VLM)

* **[Qwen3.5 Small](https://huggingface.co/Qwen) (`2B / 4B / 9B`, Apache 2.0)**: Top visual reasoning for chart analysis, UI screenshot debugging, and multimodal document QA (4–10GB).
* **[Gemma 4 E2B / E4B](https://huggingface.co/google) (Apache 2.0)**: Native **text + vision + audio** input in one edge package.
* **[Ministral 3](https://huggingface.co/mistralai) (`3B / 8B / 14B`, Apache 2.0)**: Built-in ~0.4B vision encoder with snappy latency across European languages.
* **[InternVL3 / InternVL3.5](https://huggingface.co/OpenGVLab) (`1B–8B`, MIT/Apache 2.0)**: Cascade RL + Visual Resolution Routers (ViR) delivering top open OCR, chart QA, and multi-image reasoning.
* **[MiniCPM-V / MiniCPM-o](https://github.com/OpenBMB/MiniCPM-V) (`1B–8B`, Apache 2.0 code + free commercial registration)**: Dynamic aspect ratios, multi-frame video, and real-time audio/visual interactivity (`MiniCPM-o`).
* **[Moondream 2 / 3](https://github.com/vikhyat/moondream) (`0.5B` < 1GB RAM / `2B` Apache 2.0 / `9B-A2B MoE` BSL 1.1)**: Production edge specialist with **native bounding boxes, pointing, and ultra-low-latency VQA**.
* **[Apple FastVLM](https://github.com/apple/ml-fastvlm) (`0.5B / 1.5B / 7B`, Apple AMLR non-commercial default)**: FastViTHD hybrid vision encoder drastically slashing high-res TTFT on Apple Silicon/CoreML/Web.
* **[Liquid LFM2.5-VL / LFM3-VL](https://huggingface.co/LiquidAI) (`450M–2B`, LFM Open `< $10M` rev)**: SigLIP2 + liquid hybrid backbone, 32K–128K context, extreme edge prefill speed.
* **[SmolVLM](https://huggingface.co/HuggingFaceTB) (`256M / 500M`, Apache 2.0)**: Runs under 1.5GB on phones, Raspberry Pi, or WebGPU for lightweight captioning and tagging.

---

## 2. Document Parsing & OCR VLMs

| Model | Official Links | Parameters | OmniDocBench | VRAM | License | Preferred Runtime | Strengths |
| :--- | :--- | :---: | :---: | :---: | :--- | :--- | :--- |
| **IBM Granite-Docling** | [HF](https://huggingface.co/ibm-granite) | **258M** | Table TEDS **~0.97** | < 1.5GB | Apache 2.0 | `llama.cpp` / `Ollama` | Ultra-compact DocTags/Markdown conversion on CPU/edge |
| **PaddleOCR-VL** | [GitHub](https://github.com/PaddlePaddle/PaddleOCR) / [HF](https://huggingface.co/PaddlePaddle/PaddleOCR-VL) | ~0.9B | **~94.5–96.3%+** | 2–3GB | Apache 2.0 | `llama.cpp` / `vLLM` | Native GGUF, clean Markdown tables & LaTeX—default RAG PDF ingestion pick |
| **MiniCPM-OCR** | [GitHub](https://github.com/OpenBMB/MiniCPM-OCR) / [HF](https://huggingface.co/collections/openbmb/minicpm-ocr-6ae0762cbcba7e73e30ea730) | ~1.3B | **~93.7–96.4%** | < 4GB | Open-weight | `vLLM` / `Ollama` | Excels on seals, handwriting, multi-column contracts & financial reports |
| **dots.ocr / dots.mocr** | [HF](https://huggingface.co/rednote-hilab) | **1.7B** | Sub-2B SOTA | ~4GB | Open-source | `vLLM` | Unified multilingual layout parsing & reading-order leader on OmniDocBench |
| **GLM-OCR** | [HF](https://huggingface.co/zai-org) | Compact | 94–96% tier | 3–6GB | Open-weight | `vLLM` | Excels at extracting embedded chart data points, axis titles & legends |
| **MinerU 2.5 / Pro** | [GitHub](https://github.com/opendatalab/MinerU) | ~1.2B | 94–96% tier | 4–6GB | Open-source | Pipeline / `vLLM` | Fast bulk multi-page Markdown with extracted image assets |
| **DeepSeek-OCR** | [GitHub](https://github.com/deepseek-ai/DeepSeek-OCR) / [HF](https://huggingface.co/deepseek-ai/DeepSeek-OCR) | 3B MoE (~570M act.) | Top-tier parity | 6–12GB | MIT | `vLLM` / `Ollama` | `DeepEncoder` visual token compression for maximum archival pages/sec throughput |
| **olmOCR 2** (AI2) | [GitHub](https://github.com/allenai/olmocr) | **7B** | Academic gold | 8–12GB | Apache 2.0 | `vLLM` | Trained with RLVR unit-test rewards for tough academic PDFs & heavy math |
| **GOT-OCR2.0** | [GitHub](https://github.com/Ucas-HaoranWei/GOT-OCR2.0) | 580M | Classic compact | 2–3GB | Apache 2.0 | Transformers | Lightweight snippets, formulas, and single-crop OCR |

---

## 3. Lightweight Local Image Generation (4GB–8GB VRAM)

| Model | Source | 8GB GPU VRAM Usage | 8GB GPU Gen Time (1024px) | License | Standout Strengths |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **FLUX.2 Klein (`4B`)** | Black Forest Labs | ~6–8.4GB *(quant+offload)* | **~1–4s** (4 steps) *(< 0.5s on RTX 5090)* | **Apache 2.0** | Best speed/quality balance on 8GB cards; crisp typography and prompt adherence |
| **FLUX.1 Schnell (GGUF)** | [HF Hub](https://huggingface.co/black-forest-labs/FLUX.1-schnell) | ~6–8GB *(Q4/Q5 GGUF)* | **~4–9s** (4 steps) | **Apache 2.0** | Battle-tested 4-step open commercial benchmark with huge LoRA ecosystem |
| **Z-Image-Turbo** | Alibaba Tongyi | ~6–8GB *(int8+offload)* | **~4–8s** (8 steps) | **Apache 2.0** | Single-stream DiT with standout **bilingual English + Chinese typography rendering** |
| **SANA-Sprint (`0.6B`) / SANA (`1.6B`)** | [GitHub](https://github.com/NVlabs/Sana) | **~4.9–5.0GB** *(CPU offload)* | **~4.0–4.4s** (0.6B, 2 steps)<br>~20–26s (1.6B, 20 steps) | **MIT** | 32× autoencoder + linear attention; safest low-VRAM architecture *(avoid un-offloaded VRAM spill)* |
| **SD3.5 Medium / Turbo** | [Stability AI](https://huggingface.co/stabilityai) | ~6–8GB | **~5–12s** | Stability Community | Reliable composition (free commercial under $1M revenue) |
| **Lumina-Image 2.0** | [Alpha-VLLM](https://huggingface.co/Alpha-VLLM) | ~6–8GB (`2–2.6B` DiT) | 28 steps (GGUF) | **Apache 2.0** | Compact flow-based DiT + Gemma 2 2B text encoder, 1024×1024 |
| **Chroma (`Chroma1`)** | [lodestones](https://huggingface.co/lodestones) | ~8–12GB (`8.9B` MMDiT) | **4 steps** (Flash) | **Apache 2.0** | Modified FLUX.1-schnell excelling at rich fantasy & stylized art |
| **SDXL-Turbo** | [Stability AI](https://huggingface.co/stabilityai/sdxl-turbo) | **~4–6GB** (`2.6B`) | **1–4 steps** | Non-commercial | Instant 512px real-time sketching on low-VRAM cards |

### Unified Text-to-Image + Instruction Editing Models (No External ControlNet)
* **[OmniGen2](https://github.com/VectorSpaceLab/OmniGen2)** (`~7B`: 3B Qwen2.5-VL + 4B diffusion, **Apache 2.0**, ~17GB VRAM or CPU offload): Unifies visual understanding, T2I, instruction editing, and multi-reference subject composition in one workflow.
* **[HiDream (`O1-Image 8B` / `I1`)](https://huggingface.co/HiDream-ai)** (**MIT**, up to 2048×2048): Pixel-level Unified Transformer handling T2I, editing, and personalization with zero commercial restrictions.
* **[Qwen-Image](https://huggingface.co/Qwen)** (`~7B` DiT, Turbo ~8 steps, **Qwen Research Non-Commercial**): Up to 10 reference images + **native RGBA transparent background output**.

### Running Smoothly on 8GB VRAM
1. **[`ComfyUI`](https://github.com/comfyanonymous/ComfyUI) + [`ComfyUI-GGUF`](https://github.com/city96/ComfyUI-GGUF)**: Load Q4_K_M/Q5_K_S GGUF diffusion weights with quantized text encoders and launch with `python main.py --lowvram`.
2. **[`stable-diffusion.cpp`](https://github.com/leejet/stable-diffusion.cpp)**: Zero-Python C++ CLI (analogous to `llama.cpp`) supporting GGUF & CPU offloading (`--offload-to-cpu`) for scripts, CI cover-art generation, and Apple Silicon Metal:

```bash
sd --diffusion-model ./flux1-schnell-Q4_K_M.gguf \
   --vae ./ae.safetensors --clip_l ./clip_l.safetensors --t5xxl ./t5xxl_fp8_e4m3fn.safetensors \
   --cfg-scale 1.0 --steps 4 --sampling-method euler \
   -W 1024 -H 1024 --offload-to-cpu \
   -p "minimalist developer desk with warm lamp light, clean editorial illustration" \
   -o ./output.png
```

---

## 4. CV Specialists: Background Removal (BEN3/BEN2), Detection, Segmentation & Super-Resolution

For high-volume pixel tasks—**e-commerce cutouts, video background erasure, real-time object detection, interactive video segmentation, and 4× image upscaling**—purpose-built sub-1B CV models beat multi-billion VLMs on both pixel precision and speed (1–4GB VRAM or pure CPU/mobile):

### A. Background Removal & Matting

| Model | Source | Params / VRAM / Speed | License | Strengths & Selection Notes |
| :--- | :--- | :---: | :--- | :--- |
| **BEN3** (Background Erase Network 3) | [GitHub](https://github.com/PramaLLC/BEN3) / [HF](https://huggingface.co/PramaLLC/BEN3) | **~167M** (~1.7 GiB FP16 VRAM,<br>~208ms/img @ RTX 3090) | **MIT** *(open hypothesis generator & core weights; hosted API adds proprietary fusion)* | Meta **DINOv3 (`ViT-B/16`)** encoder + Multi-Hypothesis Fusion Network (MHFNet); SOTA on DIS-5k for both **still images and video matting** |
| **BEN2** (PramaLLC) | [GitHub](https://github.com/PramaLLC/BEN2) / [ComfyUI](https://github.com/PramaLLC/BEN2_ComfyUI) | ~0.13s/img (@ RTX 3090) | Commercial-friendly open base | Confidence Guided Matting (CGM) refiner excels at **hair strands and semi-transparent edges**; plug-and-play ComfyUI node |
| **BiRefNet** | [GitHub](https://github.com/ZhengPeng7/BiRefNet) | ~215M (~2GB VRAM) | **MIT** | Battle-tested high-resolution dichotomous segmentation baseline with zero commercial friction |
| **RMBG-2.0** (Bria AI) | [HF](https://huggingface.co/briaai/RMBG-2.0) | BiRefNet-based (~2GB VRAM) | **⚠️ Non-Commercial** *(commercial license required from Bria)* | Very clean product/portrait edges trained on licensed stock data—do not ship commercially without an agreement |

### B. Object Detection, Promptable Segmentation & Super-Resolution

| Model | Source | Params | Hardware | License | Key Differentiation |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **Florence-2** (Microsoft) | [HF](https://huggingface.co/microsoft/Florence-2-large) | `Base 232M` / `Large 777M` | **< 1–2GB VRAM** | **MIT** | Compact prompt-driven multitask vision backbone: detection, captioning, OCR, and grounding |
| **RF-DETR** (Roboflow) | [GitHub](https://github.com/roboflow/rf-detr) | ~30M+ | 1–2GB GPU | **Apache 2.0** | DINOv2-backed **NMS-free** deformable-attention detector excelling on small objects & domain fine-tuning |
| **YOLO26 / YOLO11** (Ultralytics) | [GitHub](https://github.com/ultralytics/ultralytics) | `Nano ~2.4M`+ | **< 0.5GB (CPU/Edge)** | **⚠️ AGPL-3.0** *(enterprise license for closed-source distribution)* | **YOLO26** introduces an NMS-free dual-head design & drops DFL, delivering **up to 43% faster CPU inference** than YOLO11 |
| **SAM 2 / SAM 3** (Meta) | [GitHub](https://github.com/facebookresearch/sam2) | `SAM 2` ~10M–224M / `SAM 3` ~848M | 1–4GB VRAM | **Custom SAM License** *(commercial OK; military/ITAR restricted; gated)* | Promptable image/video tracking segmentation; **SAM 3** adds open-vocabulary concept detection & Object Multiplexing |
| **Real-ESRGAN** (Tencent ARC Lab) | [GitHub](https://github.com/xinntao/Real-ESRGAN) | **`x4v3 ~1.21M`** (4.6MB) / `x4plus ~15.9M` | **4GB GPU or NCNN/Vulkan CPU/Mobile** | **BSD 3-Clause** | Ultra-lightweight 4× restoration and anime/photo upscaling across GPUs, laptops, and phones |

### C. Image-Text Retrieval, Inpainting, Depth/3D, Face & Visual Safety

| CV Utility Domain | Top Small Models / Tools | Source | Hardware / VRAM | License | Highlights & Commercial Notes |
| :--- | :--- | :--- | :---: | :--- | :--- |
| **Image-Text Retrieval (Photo Search)** | **SigLIP 2** (Google) / **OpenCLIP** / **Chinese-CLIP** | [SigLIP 2 (HF)](https://huggingface.co/google) / [OpenCLIP](https://github.com/mlfoundations/open_clip) | **~2GB VRAM** *(base runs on CPU)* | **Apache 2.0 / MIT** | Natural-language search across local photo libraries & video frames (`SigLIP 2` excels at multilingual zero-shot retrieval) |
| **Watermark & Object Removal (Inpainting)** | **LaMa** via **`IOPaint`** | [Sanster/IOPaint](https://github.com/Sanster/IOPaint) | **~4–6GB VRAM** *(CPU supported)* | **Apache 2.0** | Fast Fourier-convolution large-mask inpainting that erases watermarks/objects without hallucinating surrounding structure |
| **Monocular Depth Estimation** | **Depth Anything V2** | [GitHub](https://github.com/DepthAnything/Depth-Anything-V2) | **< 4GB VRAM** *(Small 25M / Base 97M)* | **Apache 2.0** *(core checkpoints)* | Crisp single-image depth maps for bokeh, ControlNet conditioning, and spatial workflows |
| **Single-Image-to-3D Meshes** | **TripoSR** / **TRELLIS** / **Hunyuan3D-2.1** | [TripoSR](https://github.com/stabilityai/triposr) / [TRELLIS](https://github.com/microsoft/TRELLIS) / [Hunyuan3D](https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1) | `TripoSR` **6–8GB**; `TRELLIS` 12–24GB; `Hunyuan3D` 10–21GB | **MIT** *(TripoSR/TRELLIS)* / Hunyuan terms *(commercial thresholds)* | `TripoSR` generates textured 3D meshes in `< 1s` on 8GB GPUs; `TRELLIS` / `Hunyuan3D-2.1` target studio PBR assets |
| **Face Recognition & Restoration** | **InsightFace** / **CodeFormer** / **GFPGAN** | [InsightFace](https://github.com/deepinsight/insightface) / [CodeFormer](https://github.com/sczhou/CodeFormer) | **< 2–4GB VRAM** *(ONNX CPU)* | **⚠️ Non-Commercial Research Weights** | Top local album face clustering and restoration—requires commercial licensing before shipping in commercial apps |
| **Visual Content Safety (NSFW/Policy)** | **ShieldGemma 2 (4B Image)** / **NudeNet** | [ShieldGemma 2](https://huggingface.co/google) / [NudeNet](https://github.com/notAI-tech/NudeNet) | `NudeNet` **< 0.5GB CPU**; `ShieldGemma 2` ~4–8GB | Gemma Terms / Open-Source | Fast pre-filter (`NudeNet`) + policy-aware image moderation (`ShieldGemma 2`) for local image generation or UGC apps |

---

## 5. Lightweight Local Video Generation (8GB VRAM Feasible)

With GGUF/FP8 quantization and `ComfyUI --lowvram` offloading, a single 8GB GPU can now produce coherent local 480p–720p clips:

| Local Video Model | Source | Scale & VRAM | License | Strengths & 8GB Practical Notes |
| :--- | :--- | :---: | :--- | :--- |
| **Wan 2.2 TI2V-5B** (Alibaba) | [GitHub](https://github.com/Wan-Video/Wan2.2) / [HF](https://huggingface.co/Wan-AI) | **5B** (8GB VRAM + ComfyUI offload) | **Apache 2.0** | **8GB GPU sweet spot**: unified Text-to-Video & Image-to-Video, sharp 480p and usable 720p clips |
| **Wan 2.1 T2V-1.3B** | [HF](https://huggingface.co/Wan-AI/Wan2.1-T2V-1.3B) | **1.3B** (easy on 8GB VRAM) | **Apache 2.0** | Entry-level fast 480p T2V baseline ideal for rapid storyboarding on entry GPUs |
| **LTX-Video / LTX-2 (GGUF/FP8)** | [GitHub](https://github.com/Lightricks/LTX-Video) / [HF](https://huggingface.co/Lightricks) | Community GGUF/FP8 | Lightricks Open License | Fast distilled video pipeline; on 8GB VRAM stick to compact or community GGUF/FP8 offloaded builds (unquantized 22B variants OOM) |

---

Continue to [**Part 7: RAG, Translation, Speech, Local Music & End-to-End Omni-Modal Models**](./07-rag-translation-and-speech-models.md).
