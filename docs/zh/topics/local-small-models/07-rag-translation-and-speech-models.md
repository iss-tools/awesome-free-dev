---
title: "第 7 篇：RAG（Embedding/Rerank）、本地翻译与语音（STT/TTS）小模型详解与评测"
description: "全面对比本地知识库检索与重排（Qwen3-Embedding/Reranker、BGE-M3、EmbeddingGemma、ModernBERT）、机器翻译（HY-MT、TranslateGemma、NLLB-200）以及本地语音转文字与配音（SenseVoice、Parakeet、Whisper-turbo、Moonshine、Kokoro-82M、CosyVoice），附 TEI CPU 部署命令。"
pubDate: 2026-12-06
category: "AI 与模型"
tags: ["AI", "SLM", "RAG", "Embedding", "Rerank", "翻译", "STT", "ASR", "TTS"]
topic: "local-small-models"
topicTitle: "本地部署 AI 小模型从入门到实战"
topicDescription: "零基础也能看懂的本地 AI 完整指南（共 11 篇）：先厘清本地部署与官方 API/中转站/大模型厂商的取舍，再讲透全平台推理基座（含移动端 MNN）、量化命名规则与 5 分钟 MVP 实测，随后按 12 大功能建立小模型索引与逐一深度评测，最后附多模型编排、术语词典、可下载图文/音频的自测题库与消费级显卡 LoRA 微调导出实战。"
topicOrder: 7
---

# 第 7 篇：RAG（Embedding/Rerank）、本地翻译与语音（STT/TTS）小模型详解与评测

> **中文** | [English](../../../en/topics/local-small-models/07-rag-translation-and-speech-models.md)

知识库问答（RAG）、批量本地翻译以及离线语音转文字（STT/ASR）与配音（TTS），是最容易体现“**专用小模型碾压通用大模型**”的三个领域——`82M–600M` 的轻量模型配合 CPU 专用运行时即可交付商业级体验。

---

## 一、本地 RAG 双阶段检索：Embedding + Reranker

本地知识库“答非所问”，80% 不是生成模型笨，而是**检索漏掉关键段落，或排序把无关噪声塞进了 Top-5**。生产标准是两阶段：**Embedding 宽召回（Top-50/100）→ Cross-Encoder Reranker 精重排（Top-5/10）**。

### 1. 向量化模型（Embedding）对比

| 模型 | 官方 Hub | 参数规模 | 上下文 | 核心特性 | 最佳用途 |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **Qwen3-Embedding** | [Hugging Face](https://huggingface.co/Qwen) | 0.6B / 4B / 8B | **32K** | 指令感知、**Matryoshka（MRL 可截断维度）**、代码+多语种 MTEB 霸榜、原生 GGUF | 长文档、代码库与高精度多语种 RAG（轻设备 `0.6B`，高配 `4B`） |
| **BGE-M3** (BAAI) | [Hugging Face](https://huggingface.co/BAAI/bge-m3) | ~568M | 8K | **单次推理同时输出 Dense + Sparse (关键词权重) + ColBERT 多向量**，100+ 语种 | 含专有名词/型号/错误码的企业知识库（免维护独立 BM25/ES） |
| **Nomic Embed v2 (MoE)** | [Hugging Face](https://huggingface.co/nomic-ai) | 475M (305M 激活) | 512–8K | **首个通用稀疏 MoE 文本向量模型**（8 选 2 专家，768→256 MRL），Apache 2.0 | 纯 CPU 极速高吞吐本地 RAG 首选之一 |
| **Snowflake Arctic Embed 2.0** | [Hugging Face](https://huggingface.co/Snowflake) | 305M / 568M | 8K | 1024→256 MRL 降维，Apache 2.0 企业级多语种高精度 | 企业多语种知识库低存储高精检索 |
| **Jina Embeddings v3–v5** | [Hugging Face](https://huggingface.co/jinaai) | ~570M–677M | 最高 **32K** | 1024→32 MRL + **任务专属 LoRA 适配器**（检索/分类/代码切换）；*注意 CC BY-NC 4.0* | 研究与非商用长文本多任务检索（商用需授权） |
| **EmbeddingGemma** | [Hugging Face](https://huggingface.co/google) | ~270–300M | 紧凑端侧 | Google 轻量编码架构（MMTEB Multilingual v2 ~61.36），体积小、冷启动快 | 移动端 App、本地笔记软件（如 Obsidian）、纯 CPU 检索 |

### 2. 重排模型（Reranker）权威评测数据对比

下表汇总官方公开评测数据（`Qwen3-Reranker` 基于 `Qwen3-Embedding-0.6B` Top-100 召回重排；`ModernBERT` 展示其核心 BEIR / LoCo / CoIR 榜单分数）：

| 重排模型 | 参数量 | MTEB-R (英) | CMTEB-R (中) | MMTEB-R (多语) | MLDR (长文) | MTEB-Code / CoIR |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| [**Qwen3-Reranker-0.6B**](https://huggingface.co/Qwen) | 0.6B | 65.80 | 71.31 | 66.36 | 67.28 | 73.42 (MTEB-Code) |
| [**Qwen3-Reranker-4B**](https://huggingface.co/Qwen) | 4B | **69.76** | 75.94 | **72.74** | 69.97 | **81.20** (MTEB-Code) |
| [**Qwen3-Reranker-8B**](https://huggingface.co/Qwen) | 8B | 69.02 | **77.45** | **72.94** | **70.19** | **81.22** (MTEB-Code) |
| [**BGE-Reranker-v2-M3**](https://huggingface.co/BAAI/bge-reranker-v2-m3) | ~568M | ~57–64 | ~68–72 | 生产稳健基线 | — | — |
| [**`mxbai-rerank-v2`**](https://huggingface.co/mixedbread-ai) | **0.5B / 1.5B** | BEIR 领先商业 API | — | 8K (兼容 32K) | Apache 2.0 | 强代码/JSON/工具日志 (RL ProRank) |
| [**`gte-reranker-modernbert-base`**](https://huggingface.co/Alibaba-NLP/gte-reranker-modernbert-base) | **149M** | **BEIR 56.19** | — | **LoCo 90.68** | 8K 长文 | **CoIR 79.99** |

### 2b. 新一代视觉文档检索（免 OCR 直接检索整页 PDF！）
如果 PDF 充满复杂图表、流程图与跨栏排版，做完 OCR 往往已经丢失了视觉结构。**视觉多向量延迟交互（Late-Interaction）检索器**直接把每一页 PDF 当图片编码成数百个 Patch 向量，跳过 OCR 直接召回最相关的那一页，再把原页图片交给 VLM 回答：
* **[`ColQwen2 / ColQwen2.5`](https://huggingface.co/vidore)**（`~2B`，基于 Qwen2-VL，每页生成 **768 个 Patch 多向量**，ViDoRe 基准超越 ColPali 且存储更省，含 Apache 2.0 权重组件）；
* **[`ColPali`](https://huggingface.co/vidore)**（`~3B`，基于 PaliGemma，每页 ~1,030 个 128 维向量，开创“页即图像”检索范式，遵循 Gemma 条款）。

> **Embedding 官方核心基准速查**：`Qwen3-Embedding-8B` 发布即以 **70.58** 登顶 **MMTEB 多语种榜单第 1**；`Qwen3-Embedding-0.6B` 在 MMTEB v2 取得 **~64.33**（越级击败同类大编码器 `multilingual-e5-large-instruct`）；Google `EmbeddingGemma` (~270–300M) 在 MMTEB Multilingual v2 取得 **~61.36**；`gte-modernbert-base` 取得 MTEB-en **64.38** / BEIR **55.33** / CoIR **79.31**。

### 2c. RAG 前置隐形提分器：文档断句与语义切块小模型（Chunking）
很多本地知识库检索不准，根因不是 Embedding 不行，而是用固定字符数硬切把表格和句子拦腰截断了。在向量化之前挂一个超轻切分模型/库，往往能立竿见影拉升召回率：
* **[`SaT / wtpsplit`](https://github.com/segment-any-text/wtpsplit)**（`sat-3l` ~12M / `sat-12l` ~180M，**MIT**，[HF](https://huggingface.co/segment-any-text/sat-12l)）：纯 CPU 毫秒级多语种（85+ 语种）智能断句与段落切分小模型，彻底告别脆弱的标点正则（特别擅长无标点 ASR 会议转写文本断句）。
* **[`Chonkie`](https://github.com/chonkie-ai/chonkie)**（**MIT**）：专为本地 RAG 打造的超轻量零臃肿切块库，支持 Token、递归与基于本地 Embedding 的语义切块（Semantic Chunking）。

### 3. 实战部署：用 Hugging Face `TEI` 在纯 CPU 起 RAG 检索微服务
```bash
# 1. 启动 BGE-M3 向量服务（CPU 镜像，端口 8081）
docker run -d --name tei-embed -p 8081:80 \
  -v $PWD/hf-cache:/data \
  ghcr.io/huggingface/text-embeddings-inference:cpu-latest \
  --model-id BAAI/bge-m3

# 2. 启动 ModernBERT 极速重排服务（CPU 镜像，端口 8082）
docker run -d --name tei-rerank -p 8082:80 \
  -v $PWD/hf-cache:/data \
  ghcr.io/huggingface/text-embeddings-inference:cpu-latest \
  --model-id Alibaba-NLP/gte-reranker-modernbert-base
```

> [!TIP]
> **MRL 省内存技巧**：用 `Qwen3-Embedding-4B/8B` 时，把输出向量从 2560/4096 维截断到 **512 或 1024 维**并重新做 L2 归一化，召回率损失 < 1%，却能将本地向量库内存和磁盘体积直接砍掉 **75%**。

---

## 二、本地机器翻译与本地化（Translation）

通用 8B 聊天模型批量翻译字幕或软件 i18n JSON 时，常会擅自加解释、吞换行符或破坏 `{name}` 占位符。专用翻译小模型更稳更快：

| 模型 | 官方 Hub | 参数规模 | 覆盖语种 | 核心优势 | 局限与避坑 |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **HY-MT（腾讯混元翻译）** | [Hugging Face](https://huggingface.co/tencent) | 1.8B / 7B | ~30+ 核心语种 | `1.8B` 量化仅 ~1.5–2GB，中日韩 ↔ 欧美质量越级，**严格保真换行符、字幕编号与 UI 占位符** | 不覆盖冷门小语种 |
| **Seed-X 7B（字节）** | [Hugging Face](https://huggingface.co/ByteDance-Seed) | 7B (32K) | 28 主流语种 | 结合 CoT 思维链与 PPO 强化学习，法律/医疗/技术长文翻译质量逼近闭源旗舰 | OpenMDW 协议（商用前核对条款）；需 ~8–15GB 显存 |
| **TranslateGemma** | [Hugging Face](https://huggingface.co/google) | 4B / 12B | ~55 语种 | 原生 ISO 语言代码模板，长文档正式书面语感佳 | 显存比 `HY-MT 1.8B` 重，极短 UI 词偶发意译 |
| **MADLAD-400** (Google) | [Hugging Face](https://huggingface.co/google) | 3B 等小尺寸 | **400+ 语种** | **Apache 2.0 商用友好！** 覆盖超 400 种罕见与低资源语言，是 NLLB 的最佳商用替代 | 传统 Seq2Seq 架构，缺乏复杂指令控制 |
| **OPUS-MT** (Helsinki-NLP) | [Hugging Face](https://huggingface.co/Helsinki-NLP) | **< 1B** | 千组双语对 | **CC-BY 4.0 商用友好**，< 2GB 内存纯 CPU 瞬时批量直译 | 逐句独立翻译，无跨段语境理解 |
| **TowerInstruct / Aya Expanse** | [Unbabel](https://huggingface.co/Unbabel) / [Cohere](https://huggingface.co/CohereForAI) | 7B–13B / 8B | 10 / 23+ 语种 | `Tower` 专精译后编辑（APE）与术语注入；`Aya` 强多语种对话 | **均受 CC-BY-NC 4.0 限制（仅限非商用研究）** |
| **NLLB-200** (Meta) | [Hugging Face](https://huggingface.co/facebook/nllb-200-distilled-600M) | 600M / 1.3B / 3.3B | **200+ 语种** | 经典 Encoder-Decoder NMT，配合 `CTranslate2` 纯 CPU 极速且零幻觉 | 逐句翻译无术语表控制；**CC-BY-NC** 限非商用 |

* **批量翻译工程三条铁律**：① 译前将 `{{var}}` / `%s` / HTML 标签临时替换为 `<x1>` 并在译后校验数量回填；② 单次输入控制在 300–600 字（或 15–20 行字幕）防后半段漏译；③ 全程关闭 Thinking 模式。

---

## 三、本地语音识别（STT / ASR）与语音合成（TTS）

```mermaid
flowchart LR
    MIC["麦克风 / 音频文件"] --> VAD["Silero VAD\n(约 2MB, 静音切分防幻觉)"]
    VAD --> ASR{"STT / ASR 选型"}
    ASR -->|"英文极速 GPU"| P1["NVIDIA Parakeet TDT (0.6B)"]
    ASR -->|"中文/中英混说/CPU/情感"| P2["SenseVoice Small (~230M)"]
    ASR -->|"99 语种/抗噪/时间戳"| P3["Whisper large-v3-turbo (809M)"]
    ASR -->|"端侧超轻流式 CPU"| P4["Moonshine (27M / 61M)"]
    P1 & P2 & P3 & P4 --> LLM["本地小模型处理"]
    LLM --> TTS{"TTS 选型"}
    TTS -->|"英文超轻 CPU / Apache 2.0"| T1["Kokoro-82M (82M)"]
    TTS -->|"中文/方言/3秒克隆"| T2["CosyVoice (~0.5B+)"]
```

### A. 语音转文字（STT / ASR）
* **[Alibaba SenseVoice Small](https://github.com/FunAudioLLM/SenseVoice)**（~230M，[HF](https://huggingface.co/FunAudioLLM/SenseVoiceSmall)）：**中文及中英混说、纯 CPU 首选**。非自回归速度极快，原生输出情感与笑声/掌声事件，通过 [`sherpa-onnx`](https://github.com/k2-fsa/sherpa-onnx) 轻松嵌入端侧。
* **[Qwen3-ASR](https://huggingface.co/Qwen)**（Apache 2.0）与 **[FireRedASR](https://github.com/FireRedTeam/FireRedASR)**：`Qwen3-ASR` 依托 Qwen3 语境理解能力在多语种与口音纠错上表现突出；`FireRedASR` 专攻工业级噪声鲁棒性与中英高精识别。
* **[NVIDIA Parakeet TDT](https://huggingface.co/nvidia)**（0.6B）：消费级 GPU 上英文实时听写与批量转写的吞吐与词错率标杆。
* **[Whisper `large-v3-turbo`](https://huggingface.co/openai/whisper-large-v3-turbo)**（~809M，MIT）与 **[Distil-Whisper](https://huggingface.co/distil-whisper)**（MIT）：`turbo` 仍是 99 语种与时间戳通用标杆；`Distil-Whisper` 体积减半、提速最高 **6 倍**且保留近 99% 精度，极适合纯 CPU 实时英文转写。
* **[Moonshine](https://github.com/usefulsensors/moonshine)**（27M / 61M）：消除 Whisper 固定 30 秒窗口填充浪费，树莓派/浏览器短音频流式听写首选。

### B. 文字转语音（TTS）
* **[Kokoro-82M](https://github.com/hexgrad/kokoro)**（82M，Apache 2.0，[HF](https://huggingface.co/hexgrad/Kokoro-82M)）：纯 CPU 超越实时输出极自然英文人声（~170MB 内存，RTF ~0.17），商用零顾虑。
* **[Piper TTS](https://github.com/rhasspy/piper)**（**< 100MB**，GPLv3 引擎）：专为树莓派、Home Assistant 与低功耗 CPU 打造的超轻量瞬时神经 TTS（不支持零样本克隆，使用预置多语种音色）。
* **[Alibaba CosyVoice](https://github.com/FunAudioLLM/CosyVoice)**（Apache 2.0，[HF](https://huggingface.co/FunAudioLLM/CosyVoice2-0.5B)）与 **[IndexTTS2](https://huggingface.co/IndexTeam)**（~0.6B）：**中文、方言、角色配音与 3 秒零样本声音克隆主力**，`IndexTTS2` 在音色相似度与文本规整上口碑极佳。
* **[Chatterbox TTS](https://github.com/resemble-ai/chatterbox)**（Resemble AI，MIT）与 **[F5-TTS](https://github.com/SWivid/F5-TTS)**（MIT）：两款极具人气的 MIT 开源零样本克隆模型——`Chatterbox` 情感表现力顶尖，`F5-TTS` 凭非自回归 Flow Matching 速度极快。
* **[Orpheus TTS](https://github.com/canopyai/Orpheus-TTS)**（Canopy Labs，~3B，Apache 2.0）：擅长极自然的英文对话韵律、停顿与复杂技术术语朗读。

### C. 语音模型实测速度与指标速查（RTFx / RTF）

* **ASR 速度指标 `RTFx`**（音频时长 ÷ 处理耗时，**越大越快**，例如 `50x` = 1 秒处理 50 秒音频）；**TTS 速度指标 `RTF`**（生成耗时 ÷ 音频时长，**小于 1.0 即超越实时**）：

| 模型 | 类型 | 参数 / 内存占用 | 典型实测速度（消费级硬件） | 适用定位 |
| :--- | :---: | :---: | :---: | :--- |
| **NVIDIA Parakeet TDT (0.6B)** | STT | 0.6B | **RTFx ~50x – 100x+** (GPU) | 英文极速批量转写与低 WER 听写标杆 |
| **SenseVoice Small** | STT | ~230M | **RTFx ~80x – 100x** (GPU) / CPU 极快 | 中文/中英混说 + 情感/音频事件检测 |
| **Whisper `large-v3-turbo`** | STT | ~809M | **RTFx ~40x – 56x** *(依量化/硬件)* | 99 语种通用抗噪与精准时间戳标杆 |
| **Kokoro-82M** | TTS | **82M (~170MB)** | **RTF ~0.17** *(接近实时 6 倍速)* | 英文纯 CPU 超轻量商用 TTS 之王 |
| **CosyVoice 2 / 3** | TTS | ~0.5B | **RTF < 1.0** (4GB+ GPU 流式实时) | 中文、方言与 3 秒零样本声音克隆 |

> [!NOTE]
> **防静音幻觉必配**：无论用哪款 ASR，前端务必挂载约 2MB 的 [**Silero VAD**](https://github.com/snakers4/silero-vad) 过滤静音段——既能避免白噪音触发字幕幻觉，又能降低 60% 以上无效计算。

### D. 实用音频处理小模型（实时降噪、说话人分离与人声伴奏分离）

真实世界的会议录音、播客和短视频往往伴随风扇噪声、多人插话或背景音乐——在送入 ASR 或剪辑之前，以下 4 个专用音频小模型是离线流水线的黄金配角：

| 音频工具小模型 | 开源仓库 | 核心任务 | 硬件 / 显存 | 开源协议 | 核心特点与选型建议 |
| :--- | :--- | :--- | :---: | :--- | :--- |
| **DeepFilterNet3** | [GitHub](https://github.com/Rikorose/DeepFilterNet) | 48kHz 实时降噪与语音增强 | **纯 CPU 实时流畅** (< 2GB) | **MIT / Apache 2.0 双协议** | 低复杂度端侧降噪王者，普通笔记本纯 CPU 即可对会议/麦克风音频实时去背景杂音 |
| **3D-Speaker**（阿里通义） | [GitHub](https://github.com/modelscope/3D-Speaker) | 说话人分离（Diarization）与声纹识别 | **2–4GB VRAM** *(支持 CPU)* | **Apache 2.0** *(代码)* | 中文会议场景口碑极佳，精准标记“说话人 A / B / C 各自发言时间段”，商用部署最省心 |
| **pyannote-audio** | [GitHub](https://github.com/pyannote/pyannote-audio) | 说话人分离（Who spoke when） | **4–6GB VRAM** *(CPU 可跑较慢)* | **MIT 代码** *(HF 预训练权重需同意访问条款)* | 欧美社区与 WhisperX 最常用的说话人分离标杆，适合长访谈与多语种播客切分 |
| **Demucs (`htdemucs`)**（Meta） | [GitHub](https://github.com/facebookresearch/demucs) | 人声 / 鼓 / 贝斯 / 伴奏四轨分离 | **4–8GB VRAM** *(CPU 较慢)* | **MIT** | 开源音源分离标杆，短视频去 BGM 留人声、提取清唱或播客净化必备（追求极速人声分离也可评估社区 `audio-separator` / MDX-Net） |

---

## 四、端到端全模态实时交互小模型（Omni-Modal：音/图/视频直进直出）

传统语音助手必须串行拼接 **`STT → 文本 LLM → TTS`** 三段管线，不仅端到端延迟动辄 2–3 秒，还会丢失说话人的**语气、叹息、语速与实时画面上下文**。**Omni 全模态小模型**把音频、图片、视频与文本融进同一套神经网络，实现毫秒级听看说一体（甚至**边听边说、随时打断的“真全双工”**）：

```mermaid
flowchart LR
    OLD["传统三级串联\nSTT → 文本 LLM → TTS\n延迟 2–3s，丢语气/打断生硬"] -.->|"端到端融合升级"| OMNI["Omni 全模态单模型\n音视频 Token 直进直出\n~160–240ms 低延迟 + 情绪感知 + 全双工打断"]
```

| Omni 全模态小模型 | 开源仓库 | 参数规模 / 上下文 | 模态输入 → 输出 | 开源协议 | 核心架构与端侧亮点 |
| :--- | :--- | :---: | :--- | :--- | :--- |
| **Qwen2.5-Omni / Qwen3-Omni**（阿里通义） | [GitHub](https://github.com/QwenLM/Qwen2.5-Omni) / [HF](https://huggingface.co/Qwen) | `7B` / **`30B-A3B`** *(仅 3B 激活，32K–66K+)* | 文+图+视频+音频 → 文本+流式语音 | **Apache 2.0** | **Thinker-Talker 双轨架构** + **TMRoPE** 音视频时间对齐；`Qwen3-Omni-30B-A3B` 首包流式语音延迟仅约 **234ms**，中英文多模态体验极佳 |
| **Phi-4-multimodal-instruct**（Microsoft） | [HF](https://huggingface.co/microsoft/Phi-4-multimodal-instruct) | **5.6B** (`128K` 上下文) | 文+图+语音 → 文本 / 结构化 JSON | **MIT** | 以 `Phi-4-mini` 为底座，通过 **Mixture of LoRAs** 融合 `SigLIP-400M` 视觉与 Conformer 语音编码器，在 OpenASR 与多帧视觉理解上表现顶尖，8GB 显卡轻松跑 |
| **Kyutai Moshi** | [GitHub](https://github.com/kyutai-labs/moshi) / [HF](https://huggingface.co/kyutai) | **7B** (+ `Mimi` 24kHz/1.1kbps 编解码器) | 全双工语音 ↔ 语音 + 内心文本独白 | **CC-BY 4.0** *(权重)* / **Apache 2.0** *(代码)* | **开源真全双工语音对话标杆**：约 **160–200ms** 理论超低延迟，能一边听你插话一边调整回应，彻底摆脱“对讲机式轮流发言” |
| **OpenBMB MiniCPM-o (`2.6` / `4.5`)**（面壁智能） | [GitHub](https://github.com/OpenBMB/MiniCPM-o) / [HF](https://huggingface.co/openbmb) | **~8–9B** | 实时摄像头视频+语音 ↔ 实时语音 | **Apache 2.0** *(遵循署名指引)* | 面向消费级 GPU 与 iPad 的端侧全双工视听流式模型，支持 `llama.cpp` GGUF 离线部署，中英双语友好 |
| **Liquid `LFM2-Audio-1.5B`**（含 `LFM2.5-Audio-1.5B-JP`） | [HF](https://huggingface.co/LiquidAI) | **1.5B** (`32K` 上下文) | 音频 / 文本 ↔ 音频 / 文本 | LFM Open v1.0 *(年营收 <$10M 免费商用)* | 融合 FastConformer + Mimi 编解码器的超轻端侧语音模型，无独立显卡的轻薄本与边缘设备即可低延迟跑 S2S、ASR 与 TTS |

---

## 五、本地音乐与音效生成小模型（8GB 显存可跑）

除了人声配音（TTS），本地小模型现在也能在 **4GB–8GB 消费级显卡** 上离线创作带人声演唱的完整歌曲，或生成免版权游戏/视频背景配乐与音效：

| 音乐/音效小模型 | 开源仓库 | 显存门槛 | 开源协议 | 核心能力与适用场景 |
| :--- | :--- | :---: | :--- | :--- |
| **ACE-Step (`v1` / `v1.5`)** | [GitHub](https://github.com/ace-step/ACE-Step) / [HF](https://huggingface.co/ACE-Step) | **4–8GB VRAM** *(开启文本编码器卸载)* | **MIT / Apache 2.0** 友好 | **开源本地版 Suno 首选**：支持输入歌词与曲风标签，端到端生成多语种带人声、完整编曲的歌曲，支持 ComfyUI 集成 |
| **Stable Audio Open (`1.0` / `1.5`)** | [HF](https://huggingface.co/stabilityai/stable-audio-open-1.0) | **< 6–8GB VRAM** | Stability Community *(中小团队免费商用)* | 专注最长 **~47 秒 44.1kHz 立体声**纯音乐片段、Loop 循环、环境氛围音与游戏/剪辑音效（不适合长篇主歌+副歌人声流行曲） |

---

所有 11 大垂直小模型评测完毕！下一篇教你把它们拼装成一套稳定不 OOM 的本地系统：[**第 8 篇：多模型协同编排、显存调度、压测验收与场景一键配单**](./08-multi-model-pipelines-and-production.md)。
