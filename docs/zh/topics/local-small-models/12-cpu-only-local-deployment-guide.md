---
title: "第 12 篇：零显卡纯 CPU 本地部署完全实战（轻薄本 / 迷你主机 / Linux VPS 榨干指南）"
description: "没有独立显卡照样流畅跑本地 AI！深度拆解纯 CPU 推理的内存带宽物理规律、AVX-512/AMX/ARM 指令集与核心绑核调优，全景对比 llama.cpp、BitNet.cpp (1.58-bit)、OpenVINO、ONNX 与 TEI CPU 基座，附 8GB/16GB/32GB 纯 CPU 黄金选型矩阵、稀疏 MoE 越级玩法与零 GPU 一键 Docker Compose 生产栈。"
pubDate: 2026-12-06
category: "AI 与模型"
tags: ["AI", "SLM", "纯CPU", "CPU部署", "llama.cpp", "BitNet", "OpenVINO", "ONNX", "VPS", "本地部署"]
topic: "local-small-models"
topicTitle: "本地部署 AI 小模型从入门到实战"
topicDescription: "零基础也能看懂的本地 AI 完整指南（共 12 篇）：覆盖本地 vs 云端 API、全平台推理基座（含移动端 MNN 与零显卡纯 CPU 专项部署）、量化规则与 5 分钟 MVP、12 大功能小模型索引与深度评测、多模型编排、术语词典、可下载素材自测题库与消费级显卡 LoRA 微调导出实战。"
topicOrder: 12
---

# 第 12 篇：零显卡纯 CPU 本地部署完全实战（轻薄本 / 迷你主机 / Linux VPS 榨干指南）

> **中文** | [English](../../../en/topics/local-small-models/12-cpu-only-local-deployment-guide.md)

大多数人的办公轻薄本、公司内网老旧服务器、便宜的 4C8G/8C16G Linux VPS、N100 迷你主机和树莓派 5 **都没有独立显卡（GPU）**。但只要选对架构和推理引擎，纯 CPU 不仅能毫秒级扛住生产级文本/检索/语音服务，甚至能在 32GB DDR5 机器上流畅跑起 **30B 级稀疏 MoE 大模型**！

这一篇教你用最硬核的工程方法，把纯 CPU 机器的每一 GB/s 内存带宽都榨干。

---

## 一、先懂底层规律：为什么纯 CPU 跑 LLM 慢？怎么瞬间提速 3–5 倍？

在纯 CPU 上，**生成每个字（Decode 阶段）的瓶颈几乎 100% 是内存带宽，而不是 CPU 主频**。记牢这条“经验估算公式”：

> **纯 CPU 吐字速度估算**：`Decode tok/s ≈ (系统内存实际带宽 GB/s × 0.7) ÷ (每次推理实际读取的模型权重 GB)`

| 内存与硬件档位 | 典型实际带宽 | 跑 `Qwen3.5-4B (Q4_K_M, ~2.8GB)` 体感 | 跑 `Qwen3-30B-A3B (Q4_K_M, 仅激活 ~2GB)` 体感 |
| :--- | :---: | :---: | :---: |
| **老笔记本单通道 DDR4 / 树莓派 5** | ~15 – 22 GB/s | ~4 – 6 tok/s *(偏慢，建议换 `<= 2B` 或 `BitNet`)* | 内存容量不足 |
| **主流双通道 DDR4-3200** | ~35 – 45 GB/s | **~9 – 13 tok/s** *(流畅可阅读)* | 32GB 内存可跑 ~7 – 10 tok/s |
| **现代双通道 DDR5-5600/6400** | **~60 – 90 GB/s** | **~20 – 40+ tok/s** *(极度丝滑)* | **~10 – 16 tok/s** *(零显卡跑 30B 级！)* |
| **服务器 8/12 通道 EPYC / Xeon DDR5** | **200 – 400+ GB/s** | **50+ tok/s** | **25 – 45+ tok/s** *(媲美中端 GPU)* |

### 纯 CPU 提速的 4 个核心杠杆
1. **双通道内存永远是第一优先级**：两根 8GB 组双通道的 CPU AI 推理速度，直接比单根 16GB 快接近 **一倍**！
2. **用“低激活 MoE”反杀“稠密模型”**：在 32GB+ 纯 CPU 机器上，总参 30B 但仅激活 3B 的 **`Qwen3-30B-A3B`** 每次吐字只需搬运 ~2GB 激活权重，**速度比 8B 稠密模型还快，智商却高一个次元**。
3. **硬件 SIMD 指令集红利**：优先选择支持 **AVX-512 / AVX-VNNI**（AMD Ryzen 7000/9000、Intel Xeon）、**Intel AMX** 或 **ARMv9 KleidiAI (`i8mm/dotprod`)** 的 CPU——它们能把长文读取（Prefill）和 4-bit 矩阵乘速度拉升 **2–4 倍**。
4. **绝不要把线程数 `-t` 设为逻辑超线程总数**：超线程（Hyper-Threading）只会争抢宝贵的 L3 缓存和内存控制器带宽，导致速度倒退。**`-t` 永远设为物理性能核（P-Cores）数量**！

---

## 二、纯 CPU 最佳推理基座全景对比（别只用 Ollama）

```mermaid
flowchart TD
    CPU["零显卡纯 CPU 机器"] --> T1["生成式对话 / 摘要 / 翻译\n(LLM / MoE)"]
    CPU --> T2["极致低功耗 / 树莓派 / 老电脑\n(1.58-bit 原生低比特)"]
    CPU --> T3["文本分类 / 情感 / NER / 护栏 / OCR / CV\n(非生成式编码器 5–50ms)"]
    CPU --> T4["知识库 RAG 向量与重排"]
    CPU --> T5["语音 STT / TTS / 降噪"]

    T1 --> E1["llama.cpp (llama-server)\n或 Intel OpenVINO"]
    T2 --> E2["Microsoft BitNet.cpp (MIT)\n0.4GB 内存, 省电 70–82%"]
    T3 --> E3["ONNX Runtime (CPU)\n/ OpenVINO / NCNN"]
    T4 --> E4["Hugging Face TEI (cpu-latest)\n(Rust 极速并发)"]
    T5 --> E5["sherpa-onnx / faster-whisper (CTranslate2)\n/ Kokoro ONNX / DeepFilterNet3"]
```

| 纯 CPU 推理基座 | 开源仓库 | 协议 | 最适合跑什么模型 | 核心优势 |
| :--- | :--- | :--- | :--- | :--- |
| **`llama.cpp` (`llama-server`)** | [GitHub](https://github.com/ggml-org/llama.cpp) | MIT | 通用 GGUF LLM / VLM / 稀疏 MoE | 原生优化 AVX-512 / AMX / ARM KleidiAI，支持 `Q4_K_M`/`IQ4_XS`、KV 量化与 **CPU 投机解码** |
| **`Microsoft BitNet.cpp`** | [GitHub](https://github.com/microsoft/BitNet) | **MIT** | 原生 1.58-bit 三值模型（如 **`BitNet-b1.58-2B-4T`**） | 用廉价整数加减替代浮点乘法：**2.4B 模型仅占 ~0.4GB 内存**，x86 提速最高 **6.17×**、ARM 提速 **5.07×**，解码延迟低至 **~29ms**，能耗直降 **70%–82%** |
| **`ONNX Runtime` + `OpenVINO`** | [ONNX](https://github.com/microsoft/onnxruntime) / [OpenVINO](https://github.com/openvinotoolkit/openvino) | MIT / Apache 2.0 | `GLiClass`、`GLiNER`、`mmBERT`、`RapidOCR`、`rembg`、`YOLO26`、`Kokoro-82M` | 针对 Intel/AMD CPU 做图融合与 INT8 量化，编码器与小 CV 模型纯 CPU 轻松跑出 **5–50ms** |
| **`Model2Vec` (`model2vec-rs`)** | [GitHub](https://github.com/MinishLab/model2vec) | **MIT** | 静态蒸馏向量（如 **`potion-multilingual-128M`**，101 语种） | 查表 + 均值池化替代深层注意力，纯 CPU 向量化比 Transformer 快 **100×–500×**（每秒数千至上万句） |
| **`Hugging Face TEI (CPU)`** | [GitHub](https://github.com/huggingface/text-embeddings-inference) | Apache 2.0 | `BGE-M3`、`Nomic Embed v2`、`ModernBERT Reranker` | 纯 Rust + Candle/ONNX 编写，纯 CPU 扛高并发本地 RAG 检索远胜 Python FastAPI |
| **`sherpa-onnx` & `CTranslate2`** | [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) / [CTranslate2](https://github.com/OpenNMT/CTranslate2) | Apache 2.0 / MIT | `SenseVoice`、`Distil-Whisper`、`Moonshine`、`OPUS-MT`、`NLLB` | C++ INT8 量化推理，无显卡 VPS 上批量转写音频与翻译秒级完成 |

---

## 三、全功能纯 CPU 小模型总表（覆盖 12 大功能域，按可行性分级）

> **纯 CPU 可行性图例**：🟢 **纯 CPU 原生王者**（5–200ms 级，完全不需要 GPU） · 🟡 **纯 CPU 流畅可用**（双通道 DDR4/DDR5 体验好） · 🟠 **仅适合单条/离线小批** · 🔴 **不推荐纯 CPU**（建议换 8GB+ GPU 或云端 API）

| 功能域 | 推荐纯 CPU 小模型（含量化/格式） | 最佳 CPU 运行时 | 内存占用 | 典型纯 CPU 速度 | 可行性 | 选型要点 |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **1. 聊天对话与逻辑推理** | **`BitNet-b1.58-2B-4T`** (MIT)、`Liquid LFM2-1.2B`、`Qwen3.5-2B/4B (Q4_K_M/Q6_K)`、`Phi-4-mini (3.8B)`、`Gemma 4 E2B/E4B`、`Granite 4.0-Micro (3B)`；32GB+ 内存选 **`Qwen3-30B-A3B`** / **`Granite 4.0-Tiny (7B-A1B)`** | `BitNet.cpp` / `llama.cpp` / `OpenVINO` | 0.4GB – 4GB *(30B MoE 约 20GB)* | `BitNet` ~30+ tok/s；`4B` ~10–40 tok/s；`30B-A3B` DDR5 ~10–16 tok/s | 🟡 | 8GB 老机用 `BitNet` 或 `<=2B`；16GB 主力用 `4B`；32GB+ 直接上低激活 MoE 越级体验 |
| **2. 代码补全与 Text-to-SQL** | 行内补全 **`Qwen2.5-Coder-1.5B (Q8_0)`** / `3B`；数据库问数 **`XiYanSQL-QwenCoder-3B`** (Apache 2.0) | `llama-server` (`-ngl 0`, Non-Thinking) | 2GB – 3.5GB | 15–45 tok/s（短上下文补全流畅） | 🟡 | 1.5B 做 IDE 补全够用；24B 仓库级 Coding Agent（`Devstral`）纯 CPU 偏慢，32GB DDR5 可改用 `Qwen3-30B-A3B` |
| **3. 文本分类与多标签打标** | **`FastText`** (MIT)、**`GLiClass Edge (32.7M) / Base (151–187M)`** (Apache 2.0)、**`mmBERT (140M/307M)`** (MIT, 1833 语种 8K)、`ModernBERT (149M)`、`SetFit` | `ONNX Runtime (CPU)` / `FastText` | 50MB – 1GB | `FastText` **10,000+ QPS**；`GLiClass` **~11–30ms/条** | 🟢 | **纯 CPU 最强主场**：零样本多标签用 `GLiClass`，极少样本微调用 `SetFit`，超高速粗筛用 `FastText` |
| **4. 情感分析与 ABSA 属性情感** | 中文 **`Erlangshen-Roberta-110M-Sentiment`**、金融 **`FinBERT`** (EN/ZH)、多语 **`twitter-xlm-roberta-sentiment`**、28 类情绪 **`GoEmotions`**、属性情感 **`DeBERTa-v3 ABSA`** / **`SetFitABSA`** | `ONNX Runtime (CPU)` | 400MB – 1GB | **15–60ms/条** | 🟢 | 单核 CPU 即可扛住电商评论质检、财经舆情与客服情绪实时监控 |
| **5. 实体/关系抽取、摘要与幻觉核验** | 抽取 **`GLiNER / GLiNER2`** + **`GLiREL`** + `Presidio`、`NuExtract (0.5B/1.5B)`；短摘要 **`DistilBART / Flan-T5`**；长摘要 `Qwen3.5-4B`；主题聚类 **`KeyBERT + BERTopic`**；幻觉核验 **`LettuceDetect (149M ModernBERT, MIT)`** / **`Vectara HHEM-2.1`** | `ONNX Runtime` / `llama.cpp` | 0.5GB – 4GB | `GLiNER` **10–50ms**；`LettuceDetect` 毫秒级标出胡编词 | 🟢 | 判别抽取与幻觉核验全部纯 CPU 飞快，彻底省掉高价云端审校 API |
| **6. 工具调用与安全护栏** | 工具路由 **`FunctionGemma (270M)`**、**`Hammer 2.1 (1.5B/3B)`** + `json_schema`；入站护栏 **`Llama Prompt Guard 2 (22M/86M)`**、**`GLiNER Guard (140M–300M)`** | `ONNX Runtime` / `LiteRT-LM` / `llama.cpp` | 150MB – 2.5GB | 护栏 **< 30ms**；270M 路由 **< 50ms** | 🟢 | 把 `Prompt Guard 2` 或 `GLiNER Guard` 放在网关第一层，纯 CPU 零显存拦截越狱与脱敏 PII |
| **7. 文档 OCR 与轻量看图 (VLM)** | 通用文字 OCR 首选 **`RapidOCR` (`PP-OCRv5` Mobile ONNX, Apache 2.0)**；PDF 表格转 Markdown 选 **`IBM Granite-Docling (258M, Apache 2.0)`**；轻量看图选 `SmolVLM (256M/500M)`、`Moondream 2`、`LFM2.5-VL (450M)` | `ONNX Runtime (CPU)` / `llama.cpp` | 100MB – 2GB | `RapidOCR` **数十–数百 ms/图**；`Granite-Docling` ~1–3s/页 | 🟢 / 🟡 | 纯 CPU 扫图识字**千万别硬上 7B VLM**，`RapidOCR`（检测 4.8MB + 识别 16.5MB）快出几十倍！ |
| **8. CV 视觉工具箱（检测/抠图/超分/搜图/去水印/审核）** | 检测 **`YOLO26 Nano (2.4M)`** *(CPU 比 YOLO11 快 43%，注意 AGPL-3.0)*；图像审核 **`NudeNet`**；抠图 **`rembg` + `u2netp`** *(极速)* / **`birefnet-general-lite`** *(精边, MIT)*；超分 **`Real-ESRGAN x4v3 (1.21M, NCNN)`**；以图搜图 `SigLIP 2 Base`；去水印 `LaMa (IOPaint)` | `ONNX Runtime` / `OpenVINO` / `NCNN` | 50MB – 4GB | `YOLO26` **10–40ms/帧**；`u2netp` **0.2–0.8s/图**；`LaMa`/`SigLIP` 秒级 | 🟢 / 🟡 | 实时检测、图像审核与轻量去背景纯 CPU 极佳；高精 `BEN3` / `SAM 3` / `LaMa` 批处理更适合配 GPU |
| **9. 知识库 RAG（切分 + 向量 + 重排）** | 前置切分 **`SaT (wtpsplit, MIT)`** + **`Chonkie`**；极限速度静态向量 **`Model2Vec` (`potion-multilingual-128M`, MIT)**；高精神经向量 **`EmbeddingGemma (300M)`** / **`BGE-M3`** / **`Nomic Embed v2 MoE`**；精排 **`ModernBERT Reranker (149M)`** | `Model2Vec (Rust/Py)` / `TEI (cpu-latest)` / `ONNX` | 200MB – 3GB | `Model2Vec` **数千–上万句/秒**；`TEI + BGE-M3` 几十 ms/批 | 🟢 | 百万级廉价 VPS 粗排用 `Model2Vec` 提速 **100×–500×**，精排挂 `TEI (ModernBERT 149M)` 兼顾精度 |
| **10. 本地机器翻译** | **`OPUS-MT (<1B, CC-BY 4.0)`**、**`HY-MT 1.8B (GGUF)`**、**`NLLB-200-distilled-600M`** *(非商用)*、**`MADLAD-400 (Apache 2.0)`** | `CTranslate2 (INT8)` / `llama.cpp` | 0.5GB – 3GB | `OPUS-MT` 毫秒–百毫秒级；`HY-MT 1.8B` ~20–40 tok/s | 🟢 / 🟡 | 固定双语高并发用 `OPUS-MT + CTranslate2 INT8`，保格式/术语/字幕翻译用 `HY-MT 1.8B` |
| **11. 语音 (STT/TTS)、降噪与轻量音频** | 静音检测 **`Silero VAD (~2MB)`**；实时降噪 **`DeepFilterNet3`** (MIT/Apache 2.0)；STT **`SenseVoice Small`** / **`Moonshine (27M/61M)`** / **`Distil-Whisper`**；TTS **`Kokoro-82M`** (RTF ~0.17, Apache 2.0) / **`Piper TTS`**；端侧语音对话 `Liquid LFM2-Audio-1.5B` | `sherpa-onnx` / `CTranslate2` / `ONNX` | 100MB – 2GB | **全部超越实时**（`Kokoro` ~6× 实时，`DeepFilterNet3` 实时无感） | 🟢 | 除大型说话人分离（`pyannote`）与 `Demucs` 伴奏分离纯 CPU 较慢外，语音核心链路全线绿灯！ |
| **12. 时序预测 / 表格预测 & 视觉生成/微调** | **🟢 推荐纯 CPU**：时序 **`Chronos-2 (~120M, Apache 2.0)`**、小表格 **`TabICL (BSD-3-Clause)`**<br>**🔴 不推荐纯 CPU**：生图（`FLUX`/`Z-Image`）、视频（`Wan 2.2`）、音乐（`ACE-Step`）、3D（`TRELLIS`）、`>=14B` 稠密 LLM、LoRA 微调 | `PyTorch CPU` / `ONNX` | `< 1–2GB` *(时序/表格)* | `Chronos-2` 秒级出预测；生图/视频纯 CPU 需数分钟–半小时 | 🟢 / 🔴 | 数值预测纯 CPU 性价比极高；扩散生图/视频与微调果断切 8GB+ GPU 或云端 API |

### 按设备内存直接抄作业（速查总结）
* **8GB 内存（4C8G VPS / N100 迷你主机 / 树莓派 5）**：`BitNet-b1.58-2B-4T` / `Qwen3.5-2B` + `Model2Vec` / `EmbeddingGemma` + `RapidOCR (PP-OCRv5)` + `GLiClass Edge` + `GLiNER` + `SenseVoice Small` + `Kokoro-82M` / `Piper` + `DeepFilterNet3` + `YOLO26 Nano`。
* **16GB 内存（主流双通道办公本 / 8C16G VPS）**：升级主力模型至 `Qwen3.5-4B` / `Phi-4-mini (3.8B)` / `Gemma 4 E4B` + `Qwen2.5-Coder-1.5B` + `TEI (BGE-M3 + ModernBERT Reranker)` + `Granite-Docling (258M)` + `rembg (u2netp/birefnet-general-lite)` + `HY-MT 1.8B`。
* **32GB–64GB 内存（大内存无卡工作站 / 裸金属服务器）**：解锁 **`Qwen3-30B-A3B` / `Granite 4.0-Tiny` / `LFM2-24B-A2B`** 低激活稀疏 MoE，同时常驻 `TEI` + `RapidOCR` + `GLiClass/GLiNER` + `SenseVoice`，零显卡撑起 10–30 人部门级内网 AI 平台！

### 纯 CPU 三大“开箱即用”毫秒级神兵代码（免 GPU 直接跑）

```python
# 1. Model2Vec：纯 CPU 100x–500x 极速多语种向量（pip install model2vec，MIT 协议）
from model2vec import StaticModel
embedder = StaticModel.from_pretrained("minishlab/potion-multilingual-128M")  # BGE-M3 蒸馏，101 语种
vecs = embedder.encode(["本地部署 AI 小模型", "CPU-only local embeddings"])

# 2. RapidOCR (PP-OCRv5 ONNX)：纯 CPU 几十毫秒高精识字（pip install rapidocr-onnxruntime，Apache 2.0）
from rapidocr_onnxruntime import RapidOCR
ocr = RapidOCR()
result, elapse = ocr("invoice.png")

# 3. rembg (u2netp / birefnet-general-lite)：纯 CPU 离线抠图去背景（pip install "rembg[cpu]"，MIT）
from rembg import remove
from PIL import Image
remove(Image.open("product.jpg"), model_name="u2netp").save("cutout.png")
```

---

## 四、纯 CPU 实战调优命令（直接复制运行）

### 1. 先查清你的物理核心数与指令集（Linux / macOS）
```bash
# Linux 查看物理核心数与是否支持 AVX2 / AVX-512 / AMX
lscpu | grep -E "Model name|Core\(s\) per socket|Socket\(s\)|Flags" | head -n 10
grep -oE 'avx2|avx512f|avx_vnni|amx_tile' /proc/cpuinfo | sort -u

# macOS 查看物理性能核（P-Cores）数量
sysctl -n hw.perflevel0.physicalcpu
```

### 2. `llama-server` 纯 CPU 极限优化启动参数
```bash
# 假设本机有 8 个物理性能核（P-Cores），16GB 内存，跑 Qwen3.5-4B
llama-server \
  -m ./Qwen3.5-4B-Q4_K_M.gguf \
  -ngl 0 \                 # 明确纯 CPU（0 层 GPU）
  -t 8 \                   # 生成阶段线程数 = 物理 P 核数（切忌填逻辑超线程数！）
  -tb 8 \                  # Prefill 批处理线程数
  -c 8192 \                # 合理上下文，省内存防缓存抖动
  -ctk q8_0 -ctv q8_0 \    # KV Cache 8-bit 量化，省一半上下文内存
  --flash-attn on \        # 降低长文内存占用
  --mlock \                # 锁定权重在物理内存，防止被系统 Swap 到硬盘卡死
  --host 0.0.0.0 --port 8080
```

*多路服务器（双路 Xeon / EPYC）必加 NUMA 绑定*：启动参数加上 `--numa distribute` 或使用 `numactl --interleave=all llama-server ...`，避免跨插槽访问内存导致带宽腰斩。

### 3. 纯 CPU 投机解码提速（32GB DDR5 跑 `Qwen3-30B-A3B` 实测提速 1.3×–1.6×）
对于**代码补全、JSON 抽取、模板总结与翻译**等高确定性任务，挂载同家族超小草稿模型（Draft Model）可显著拉高纯 CPU 速度：

```bash
llama-server \
  -m ./Qwen3-30B-A3B-Q4_K_M.gguf \
  -md ./Qwen3-0.6B-Q8_0.gguf \   # 或 Qwen3-4B-Q4_K_M.gguf（必须同分词器家族！）
  --draft-max 4 \                # 纯 CPU 建议保守设 3–4，防止猜错验证开销倒挂
  -ngl 0 -t 16 -c 8192 -ctk q8_0 -ctv q8_0 --flash-attn on
```

### 4. 体验 0.4GB 极速 1.58-bit 纯 CPU 大模型（`BitNet.cpp`）
```bash
git clone --recursive https://github.com/microsoft/BitNet.git
cd BitNet && pip install -r requirements.txt
# 下载微软官方原生 1.58-bit 2.4B 模型并编译优化内核（MIT 协议）
huggingface-cli download microsoft/BitNet-b1.58-2B-4T-gguf --local-dir models/BitNet-b1.58-2B-4T
python setup_env.py -md models/BitNet-b1.58-2B-4T -q i2_s
python run_inference.py -m models/BitNet-b1.58-2B-4T/ggml-model-i2_s.gguf -p "用三句话解释什么是 RAG：" -n 128 -t 4
```

---

## 五、零显卡一键部署：纯 CPU `docker-compose.yml` 全栈生产模板

不需要装 NVIDIA 驱动、不需要 `nvidia-container-toolkit`，在一台 **16GB 内存的普通 Linux VPS 或公司旧主机**上 `docker compose up -d` 即可拉起「聊天/总结 + 本地 RAG 检索 + 重排」完整 OpenAI 兼容服务：

```yaml
services:
  # 1. 纯 CPU 主力小模型（OpenAI API: http://localhost:8080/v1）
  llama-cpu:
    image: ghcr.io/ggml-org/llama.cpp:server
    ports: ["8080:8080"]
    volumes: ["./models:/models:ro"]
    command: >
      -m /models/Qwen3.5-4B-Q4_K_M.gguf
      -ngl 0 -t 6 -c 8192 -ctk q8_0 -ctv q8_0 --flash-attn on
      --host 0.0.0.0 --port 8080
    deploy:
      resources:
        limits:
          memory: 6G

  # 2. 纯 CPU 知识库向量化（BGE-M3，端口 8081）
  tei-embed-cpu:
    image: ghcr.io/huggingface/text-embeddings-inference:cpu-latest
    ports: ["8081:80"]
    volumes: ["./hf-cache:/data"]
    command: ["--model-id", "BAAI/bge-m3", "--max-client-batch-size", "16"]
    deploy:
      resources:
        limits:
          memory: 3G

  # 3. 纯 CPU 极速精排重排（ModernBERT 149M，端口 8082）
  tei-rerank-cpu:
    image: ghcr.io/huggingface/text-embeddings-inference:cpu-latest
    ports: ["8082:80"]
    volumes: ["./hf-cache:/data"]
    command: ["--model-id", "Alibaba-NLP/gte-reranker-modernbert-base"]
    deploy:
      resources:
        limits:
          memory: 2G
```

---

## 六、纯 CPU 部署的 4 条硬边界（别硬扛，该切云端或买显卡就切）

1. **别用纯 CPU 硬跑高分辨率文生图 / 视频生成**：`FLUX` / `Wan 2.2` 在纯 CPU 上出一张图或一段视频动辄 5–30 分钟，这类任务直接配一张二手 8GB 显卡或走云端按量 API。
2. **别在慢速内存上硬跑 `>= 14B` 稠密 LLM**：14B Q4 权重约 9GB，在双通道 DDR4 上只有 ~3 tok/s，读起来像挤牙膏——宁可用 **`Qwen3.5-4B` / `Phi-4-mini`** 或在 32GB 内存上换低激活 MoE（**`Qwen3-30B-A3B`**）。
3. **别把纯 CPU 拿来做 LoRA 微调训练**：反向传播计算量是推理的 3–5 倍，微调请用 12GB 消费级 GPU 或按小时租用云端单卡（详见 [第 11 篇](./11-local-finetuning-lora-and-export.md)）。
4. **控制单机并发**：纯 CPU 推理天然是带宽受限型，适合 **1–5 人并发** 的个人/部门级工具；若要扛高并发对话，优先把能拆的环节全拆成 **ONNX CPU 编码器**（分类、抽取、检索、降噪、VAD 全部单核扛百级 QPS），仅把最后一步生成交给 LLM！

---

相关章节直达：[第 2 篇：全平台基座与量化规则](./02-runtimes-quantization-and-mvp-demo.md) · [第 3 篇：12 大功能全景索引](./03-model-directory-by-function.md) · [第 8 篇：多模型编排与压测](./08-multi-model-pipelines-and-production.md) · [第 10 篇：实战自测题库](./10-benchmark-test-suite.md)。
