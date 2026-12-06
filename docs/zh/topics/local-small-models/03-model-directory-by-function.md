---
title: "第 3 篇：本地小模型功能全景索引（12 大场景速查字典）"
description: "按真实功能场景索引全部主流本地小模型：聊天推理、代码编程与 Text-to-SQL、文本处理（分类/情感/抽取/总结）与护栏、GUI 代理与表格/时序预测、看图与 OCR、CV 工具箱（BEN3/LaMa/SigLIP 2/深度/3D/人脸/审核）、本地生图与视频、RAG（切分+向量+重排）、翻译、语音与实用音频工具（降噪/说话人/伴奏分离）、Omni 全模态、以及本地 LoRA 微调导出。"
pubDate: 2026-12-06
category: "AI 与模型"
tags: ["AI", "SLM", "本地部署", "模型索引", "Omni", "BEN3", "RAG", "OCR", "生图", "语音", "LoRA"]
topic: "local-small-models"
topicTitle: "本地部署 AI 小模型从入门到实战"
topicDescription: "零基础也能看懂的本地 AI 完整指南（共 12 篇）：覆盖本地 vs 云端 API、全平台推理基座（含移动端 MNN 与零显卡纯 CPU 专项部署）、量化规则与 5 分钟 MVP、12 大功能小模型索引与深度评测、多模型编排、术语词典、可下载素材自测题库与消费级显卡 LoRA 微调导出实战。"
topicOrder: 3
---

# 第 3 篇：本地小模型功能全景索引（12 大场景速查字典）

> **中文** | [English](../../../en/topics/local-small-models/03-model-directory-by-function.md)

本地部署最忌讳“拿一个聊天模型干所有活”。这一篇是整个专题的**功能总地图（Model Catalog）**——覆盖从文本/SQL/表格预测、CV 视觉工具箱、音视频处理到 Omni 全模态与消费级显卡 LoRA 微调的 **12 大真实功能场景**，按需查表并一键跳转对应章节。

```mermaid
flowchart TD
    INDEX["本地小模型 12 大功能总索引"] --> F1["1. 聊天与逻辑推理\n→ 第 4 篇"]
    INDEX --> F2["2. 代码补全、编程代理与 Text-to-SQL\n→ 第 5 篇"]
    INDEX --> F3["3. 文本处理 (分类/情感/抽取/总结) 与护栏\n→ 第 5 篇"]
    INDEX --> F4["4. GUI 代理、表格预测与时间序列\n→ 第 5 篇"]
    INDEX --> F5["5. 图片理解与 PDF/OCR 解析\n→ 第 6 篇"]
    INDEX --> F6["6. CV 工具箱：抠图/检测/超分/以图搜图/3D\n→ 第 6 篇"]
    INDEX --> F7["7. 本地生图、修图与轻量视频生成\n→ 第 6 篇"]
    INDEX --> F8["8. 知识库 RAG (切分 + 向量 + 重排)\n→ 第 7 篇"]
    INDEX --> F9["9. 本地机器翻译与本地化\n→ 第 7 篇"]
    INDEX --> F10["10. 语音 (STT/TTS)、音频处理与音乐\n→ 第 7 篇"]
    INDEX --> F11["11. Omni 全模态音视频实时交互\n→ 第 7 篇"]
    INDEX --> F12["12. 本地 LoRA 微调与 GGUF/MNN 导出\n→ 第 11 篇"]
```

---

## 一、按 12 大功能场景速查小模型

### 1. 聊天对话、文案改写与逻辑推理（Chat & Reasoning）
* **详解与评测见**：[第 4 篇：聊天对话与逻辑推理小模型详解与评测](./04-chat-and-reasoning-models.md)

| 模型家族 | 推荐尺寸与量化 | 所需内存/显存 | 开源协议 | 一句话定位 |
| :--- | :--- | :---: | :--- | :--- |
| **Qwen3.5 Small / Qwen3** | `4B (Q6_K)` / `9B (Q4_K_M)` / `30B-A3B` | 4–10GB / 20GB | Apache 2.0 | 中文、多语种与推理最均衡的默认主力，Qwen3.5 原生支持看图 |
| **Gemma 4** | `E2B` / `E4B` / `12B` / `26B-A4B` | 4–8GB / 18GB | Apache 2.0 | 端侧智能密度极高，E2B/E4B **原生支持音频 + 图片 + 文本** |
| **Phi-4-mini / Phi-4** | `3.8B (Q6_K)` / `14B (Q4_K_M)` | 3.5GB / 10GB | MIT | 4B 档位数学推导与规则逻辑王者 |
| **IBM Granite 4.0** | `Micro 3B` / `Tiny 7B-A1B` | 2.5–6GB | Apache 2.0 | Mamba-2 低显存架构 + ISO 42001 合规，企业高并发与 RAG 极稳 |
| **Ministral 3** | `3B` / `8B` / `14B` | 3–10GB | Apache 2.0 | 欧洲多语种、低延迟响应，全系内置视觉 |
| **SmolLM3 / OLMo** | `3B` / `1B–7B` | 2–6GB | Apache 2.0 | 训练数据全透明（OLMo 连训练代码与日志全开源），最适合自研微调基座 |
| **Liquid LFM2 / LFM2.5** | `1.2B` / `24B-A2B` | 1–16GB | LFM Open (<$10M 免费) | 混合液态架构，低功耗 CPU 与手机端速度极快（含语音/视觉/日语特化版） |
| **NVIDIA Nemotron Nano** | `~30B (3B 激活 MoE)` | 18–24GB | NVIDIA Open | 最高支持 1M 上下文，面向企业边缘 Agent 与高吞吐函数调用 |
| **DeepSeek-R1-Distill** | `1.5B` / `7B` / `8B` / `14B` | 1.5–10GB | MIT | 经典强化学习思维链蒸馏小模型，数学与推理性价比极高 |
| **Meta Llama 3.2 / MiniCPM4** | `1B` / `3B` / `2B–4B` | 1–4GB | Llama 社区 / 开源 | 端侧与移动端生态兼容度最广（MiniCPM4 侧重中英双语端侧效率） |

---

### 2. 代码补全与仓库级编程代理（Coding & Agents）
* **详解与评测见**：[第 5 篇：编程、工具调用、信息抽取与安全护栏小模型](./05-coding-tools-and-extraction-models.md)

| 子任务 | 代表小模型 | 推荐尺寸与量化 | 所需显存/内存 | 开源协议 | 核心特点 |
| :--- | :--- | :--- | :---: | :--- | :--- |
| **IDE 实时 Tab 补全 (FIM)** | **Qwen2.5-Coder** / **Seed-Coder** / **Mellum** | `1.5B (Q8_0)` / `4B–8B` | 2GB / 5GB | Apache 2.0 | 必须 Non-Thinking 模式，TTFT < 150ms 无感补全 |
| **多文件仓库 Coding Agent** | **Devstral Small** / **Qwen3-30B-A3B** | `~24B (Q4_K_M)` / `30B-A3B` | 16–24GB（或 `Strata` 分层） | Apache 2.0 | 专精跨文件 Diff、Shell 执行与长程修 Bug |
| **数据库 Text-to-SQL** | **XiYanSQL-QwenCoder** / **Arctic-Text2SQL-R1** | `3B / 7B` | 4–8GB | Apache 2.0 | 专攻复杂多表 `JOIN`、方言语法与 BI 自然语言问数 |

---

### 3. 文本处理专项（分类/打标/情感/抽取/总结核验）、工具调用与安全护栏
* **详解与评测见**：[第 5 篇：编程、工具调用、文本处理与安全护栏小模型](./05-coding-tools-and-extraction-models.md)

| 子任务 | 代表小模型 | 参数规模 | 推荐运行时 | 开源协议 | 核心特点 |
| :--- | :--- | :---: | :--- | :--- | :--- |
| **零样本分类与多标签打标** | **GLiClass** / **SetFit** / **FastText** / **mDeBERTa-v3 NLI** | 1M–439M | **ONNX / PyTorch (CPU)** | Apache 2.0 / MIT | `GLiClass` 单次前向判全标签（比 NLI 快 10–50×）；`SetFit` 每类仅需 8–16 样本；`FastText` 单核万级 QPS |
| **多语种 8K 长文本微调分类** | **mmBERT**（1,833 语种） / **ModernBERT** | 140M–395M | **ONNX / TEI (CPU)** | MIT / Apache 2.0 | 原生 8K 上下文，`mmBERT` 全面取代老旧 XLM-R，中文与跨语种极强 |
| **情感分析 / 情绪 / ABSA 属性情感** | **Erlangshen**（中文） / **FinBERT**（金融） / **GoEmotions** / **DeBERTa-v3 ABSA** | 110M–330M | **ONNX / CPU** | Apache 2.0 / MIT | 覆盖正负情感、金融利好利空、28 类细腻情绪及“夸屏幕骂续航”属性级拆分 |
| **零样本实体抽取、关系与 JSON** | **GLiNER / GLiNER2** / **GLiREL** / **NuExtract** | 50M–3.8B | **ONNX (CPU)** / `vLLM` | Apache 2.0 / MIT | `GLiNER` 10–50ms 原文零幻觉抽取；`GLiREL` 抽关系三元组；`NuExtract` 抽复杂嵌套 JSON |
| **摘要总结、主题分析与幻觉核验** | **DistilBART / Qwen3.5-4B** + **KeyBERT / BERTopic** + **LettuceDetect / Vectara HHEM** | 149M–4B | CPU / `llama.cpp` | MIT / Apache 2.0 | 短文本 CPU 摘要、长文结构化总结、无监督主题聚类 + `LettuceDetect` 精确到词级的幻觉高亮核验 |
| **工具调用（端侧 & 动态路由）** | **FunctionGemma** / **Hammer 2.1** / **xLAM-2** / **Ministral 3** / **Granite 4.0** | 270M–8B | LiteRT-LM / `llama.cpp` / `vLLM` | Apache 2.0 / 开源 | 端侧微调选 `FunctionGemma`，动态零样本务必配合 `json_schema` 约束解码 |
| **防注入与 Agent 护栏** | **Llama Prompt Guard 2** / **GLiNER Guard** / **Granite Guardian** / **ShieldGemma** | 22M–8B | ONNX (CPU) / `vLLM` | Apache 2.0 / 协议条款 | `Prompt Guard 2` 与 `GLiNER Guard` 毫秒防注入+脱敏；`Granite Guardian` 强 Agent 工具风控 |

---

### 4. GUI 电脑/手机操作代理与时间序列预测（GUI Agents & Time-Series）
* **详解与评测见**：[第 5 篇：编程、工具调用、信息抽取、GUI 代理与时序小模型](./05-coding-tools-and-extraction-models.md)

| 子任务 | 代表小模型 | 参数规模 | 所需显存/内存 | 开源协议 | 核心特点 |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **桌面/网页/手机 GUI 代理** | **UI-TARS**（字节跳动） / **ShowUI-2B** | `2B` / `7B` | 2–8GB | Apache 2.0 / 开源 | 看屏幕截图直接输出点击坐标与键鼠操作，`UI-TARS 7B` 达 OSWorld 轻量化标杆 |
| **通用零样本时间序列预测** | **Chronos-2**（Amazon） / **TimesFM**（Google） | `~120M` / `~500M` | **< 1–2GB (CPU/GPU)** | **Apache 2.0** *(TimesFM 3.0 自托管非商用)* | 销量/流量/能耗/服务器指标预测，`Chronos-2` 原生支持多变量与协变量且完全开源商用 |
| **表格结构化数据预测（CSV/DB）** | **TabICL / TabICLv2** / **TabPFN v2** | ~百兆级 | **轻 GPU / CPU** | **BSD-3-Clause** *(TabPFN v2.5+ 权重非商用)* | 风控评分、流失预测与定价回归零样本开箱即用，企业自托管首选 `TabICL` |

---

### 5. 看图理解与文档 OCR 解析（Vision & OCR）
* **详解与评测见**：[第 6 篇：图片理解、文档 OCR 解析与本地生图小模型](./06-vision-ocr-and-image-generation-models.md)

| 子任务 | 代表小模型 | 参数规模 | 所需显存 | 开源协议 | 核心特点 |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **超轻边缘文档/表格 OCR** | **IBM Granite-Docling** / **GOT-OCR2.0** | **258M** / 580M | < 1.5GB | Apache 2.0 | `Granite-Docling` 仅 258M 却达表格结构 TEDS ~0.97，纯 CPU/边缘 RAG 神器 |
| **PDF/表格/多语种 OCR** | **PaddleOCR-VL** / **dots.ocr** / **MinerU 2.5** | 0.9B / 1.7B / 1.2B | 2–4GB | Apache 2.0 | OmniDocBench 第一梯队；`dots.ocr` 专精多语种阅读顺序，`MinerU 2.5` 批量极快 |
| **中文扫描件/图表/论文 OCR** | **MiniCPM-OCR** / **GLM-OCR** / **olmOCR 2** | 1.3B / 轻量 / 7B | 4–10GB | 开源 | `MiniCPM-OCR` 强印章/手写，`GLM-OCR` 强内嵌图表数据读取，`olmOCR 2` 强硬核学术论文 |
| **海量历史档案高吞吐 OCR** | **DeepSeek-OCR** | 3B MoE (570M 激活) | 6–12GB | MIT | 视觉 Token 高倍压缩，单位 GPU 吞吐量极高 |
| **看图问答/定位与端侧 VLM** | **Qwen3.5 Small** / **InternVL3.5** / **MiniCPM-V/o** / **Moondream 2/3** / **Apple FastVLM** / **LFM2.5-VL** / **SmolVLM** | 256M–9B | 1–10GB | Apache 2.0 / MIT / 见详解 | `Moondream` 强目标框选与指向；`FastVLM` 苹果端高分极速；`InternVL3.5` 与 `Qwen3.5` 强综合图文推理 |

---

### 6. CV 图像处理专项（抠图去背景、检测分割、超分放大）
* **详解与评测见**：[第 6 篇：图片理解、OCR、CV 抠图检测与本地生图/视频小模型](./06-vision-ocr-and-image-generation-models.md)

| 子任务 | 代表小模型 | 参数规模 | 所需显存/内存 | 开源协议 | 核心特点 |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **高精度抠图 / 去背景** | **BEN3** / **BEN2** / **BiRefNet** / **RMBG-2.0** | ~116M–220M | **1.5–2GB** | **MIT** *(RMBG-2.0 非商用)* | `BEN3`（DINOv3 + MHFNet）视频/图片 SOTA；`BEN2` 专精发丝级 Alpha 边缘；`BiRefNet` 经典 MIT 基线 |
| **通用视觉多任务 / 零样本检测** | **Florence-2** / **RF-DETR** | 232M–777M / ~30M+ | **< 1–2GB** | **MIT / Apache 2.0** | `Florence-2` 单模型统包检测+OCR+描述；`RF-DETR` 免 NMS、对小目标与迁移极强 |
| **实时检测与视频跟踪分割** | **YOLO26 / YOLO11** / **SAM 2 / SAM 3** | 2.4M–848M | **0.2–4GB** | **AGPL-3.0** / SAM 定制协议 | `YOLO26` 免 NMS 比 YOLO11 CPU 快最高 43%（闭源商用需购授权）；`SAM 3` 支持开放词汇概念分割 |
| **老图/动漫/视频超分放大** | **Real-ESRGAN**（`x4v3` / `x4plus`） | **1.2M–15.9M** | **< 1–4GB (支持 NCNN)** | **BSD 3-Clause** | 极轻 4 倍无损修复放大，支持 CPU/手机/Vulkan 端侧离线批处理 |
| **以图搜图 / 去水印 / 深度 / 3D / 审核** | **SigLIP 2** / **LaMa (`IOPaint`)** / **Depth Anything V2** / **TripoSR** / **ShieldGemma 2** | 25M–4B | **2–8GB** | Apache 2.0 / MIT *(人脸模型限非商用)* | 覆盖本地相册搜图、无痕去水印、单目深度、单图 3D 网格与图片安全审核 |

---

### 7. 本地文生图、修图与轻量视频生成（Image & Video Generation）
* **详解与评测见**：[第 6 篇：图片理解、OCR、CV 抠图检测与本地生图/视频小模型](./06-vision-ocr-and-image-generation-models.md)

| 代表生成小模型 | 参数 / 量化门槛 | 推荐步数/规格 | 开源协议 | 推荐基座 | 核心特点 |
| :--- | :---: | :---: | :--- | :--- | :--- |
| **FLUX.2 Klein** | 4B / 9B (4–6GB VRAM) | 4–8 步 | Apache 2.0 | `ComfyUI` (`ComfyUI-GGUF`) | 轻量化高质感，极快出图，英文排版与指令遵循顶尖 |
| **FLUX.1 Schnell (GGUF)** | Q4/Q5 GGUF (6–8GB) | 4 步 | Apache 2.0 | `ComfyUI` / `stable-diffusion.cpp` | 经典 4 步开源商用标杆，社区插件/LoRA 极丰富 |
| **Z-Image-Turbo** (阿里通义) | 6–8GB VRAM | ~8 步 | Apache 2.0 | `ComfyUI` | **中英文双语画面文字渲染极强**，海报/封面本地生成利器 |
| **SANA-Sprint / Lumina-Image 2.0** | 0.6B–2.6B (4–8GB) | 2 步 / 28 步 | MIT / Apache 2.0 | `ComfyUI` | `SANA-Sprint` 8GB 卡 4 秒出 1024px；`Lumina 2.0` 轻量 Apache 2.0 DiT |
| **Chroma / SD3.5 Medium / SDXL-Turbo** | 8.9B / 2.6B (4–8GB) | 1–8 步 | Apache 2.0 / 社区 | `ComfyUI` | `Chroma` 艺术风格化强；`SDXL-Turbo` 1–4 步 512px 实时草图 |
| **OmniGen2 / HiDream O1 / Qwen-Image** | 7B–8B (8–17GB) | 8–28 步 | Apache 2.0 / MIT / 非商用 | `ComfyUI` | 免 ControlNet 指令修图；`Qwen-Image` 支持**原生 RGBA 透明图**（非商用） |
| **轻量本地视频生成（8GB 可跑）** | **Wan 2.2 TI2V-5B** / **Wan 2.1 1.3B** / **LTX-Video** | 480p–720p (GGUF/Offload) | **Apache 2.0** / 社区 | `ComfyUI (--lowvram)` | `Wan 2.2 5B` 集文生+图生视频于一体，8GB 显卡本地出片甜点 |

---

### 8. 知识库检索 RAG（Embedding 向量化 + Reranker 重排）
* **详解与评测见**：[第 7 篇：RAG、本地翻译与语音（STT/TTS）小模型](./07-rag-translation-and-speech-models.md)

| 阶段 | 代表小模型 | 参数规模 | 上下文 | 开源协议 | 核心特点 |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **多语种与 MoE 向量化** | **Qwen3-Embedding** / **Snowflake Arctic Embed 2.0** / **Nomic Embed v2 (MoE)** / **Jina v3–v5** | 0.3B–8B | 8K–32K | Apache 2.0 *(Jina NC)* | `Nomic v2` 首个 MoE 向量模型 CPU 极快；`Arctic 2.0` 企业 MRL 强 |
| **混合向量化 / 端侧向量** | **BGE-M3** / **EmbeddingGemma** | 568M / ~300M | 8K / 紧凑 | MIT / Gemma | `BGE-M3` 一模型出 Dense+Sparse+ColBERT；`EmbeddingGemma` 适移动端 |
| **精排 (Reranker)** | **Qwen3-Reranker** / **mxbai-rerank-v2** / **BGE-Reranker-v2-M3** / **ModernBERT Reranker** | 149M–8B | 8K–32K | Apache 2.0 | `mxbai-rerank-v2 (0.5B/1.5B)` RL 训练 BEIR/JSON/代码极强；`ModernBERT` CPU 毫秒级 |
| **视觉文档 RAG（免 OCR）** | **ColQwen2 / ColQwen2.5** / **ColPali** | 2B / 3B | 页面多向量 | Apache 2.0 / Gemma | 直接把 PDF 页面当图片做多向量检索，彻底绕过 OCR 排版丢失 |
| **文档断句与语义切块（前置提分）** | **SaT (`wtpsplit`)** / **Chonkie** | **12M–180M** | 纯 CPU 毫秒级 | **MIT** | 85+ 语种无标点智能断句与语义切块，显著提升本地知识库召回率 |

---

### 9. 本地机器翻译与本地化（Translation）
* **详解与评测见**：[第 7 篇：RAG、翻译、语音音乐与 Omni 全模态小模型](./07-rag-translation-and-speech-models.md)

| 代表翻译模型 | 参数规模 | 覆盖语种 | 核心特点 |
| :--- | :---: | :---: | :--- |
| **HY-MT**（腾讯混元） / **Seed-X 7B**（字节） | 1.8B / 7B | ~28–30+ 核心语种 | `HY-MT 1.8B` 极轻且保格式；`Seed-X 7B` 结合 CoT+PPO 译文质量逼近闭源旗舰 |
| **TranslateGemma** / **TowerInstruct** / **Aya Expanse** | 4B–12B / 7B / 8B | 10–55 语种 | `TowerInstruct` 强译后编辑(APE)；`Aya` 强多语对话（注意后两者 CC-BY-NC 非商用） |
| **MADLAD-400** / **NLLB-200** / **OPUS-MT** | <1B – 3.3B | **400+ / 200+ / 双语对** | **`MADLAD-400`（Apache 2.0 商用友好覆盖 400 语种）**；`OPUS-MT`（CC-BY 4.0）CPU 秒出 |

---

### 10. 语音识别（STT）、配音（TTS）与音乐音效生成
* **详解与评测见**：[第 7 篇：RAG、翻译、语音音乐与 Omni 全模态小模型](./07-rag-translation-and-speech-models.md)

| 方向 | 代表小模型 | 参数规模 | 推荐运行时 | 核心特点 |
| :--- | :--- | :---: | :--- | :--- |
| **STT（中文/工业抗噪/上下文）** | **SenseVoice Small** / **Qwen3-ASR** / **FireRedASR** | 230M – 1.7B | `sherpa-onnx` / `vLLM` | `SenseVoice` CPU 极快+情感；`Qwen3-ASR`（Apache 2.0）上下文纠错强；`FireRedASR` 抗噪优 |
| **STT（英文极速 / 99 语种 / 端侧）** | **Parakeet TDT** / **Whisper-turbo** / **Distil-Whisper** / **Moonshine** | 27M–809M | `faster-whisper` / ONNX | `Parakeet` 英文最快；`Distil-Whisper` 提速 6 倍且保 99% 精度（MIT）；`Moonshine` 端侧流式 |
| **TTS（超轻 CPU / 嵌入式）** | **Kokoro-82M** / **Piper TTS** | **82M / <100MB** | ONNX Runtime (CPU) | `Kokoro-82M` 英文自然度王者（Apache 2.0）；`Piper` 树莓派瞬时发声（GPLv3 引擎） |
| **TTS（情感克隆 / 中英配音）** | **CosyVoice** / **Chatterbox** / **F5-TTS** / **IndexTTS2** / **Orpheus TTS** | 0.3B–3B | PyTorch / `vLLM` | `CosyVoice`/`IndexTTS2` 强中文克隆；`Chatterbox`/`F5-TTS`（MIT）强英文情绪克隆；`Orpheus`（Apache 2.0）强长文韵律 |
| **音乐与音效生成（8GB 显卡可跑）** | **ACE-Step (v1/v1.5)** / **Stable Audio Open** | 轻量扩散 / DiT (4–8GB) | `ComfyUI` / PyTorch | `ACE-Step`（MIT/Apache 2.0）开源 Suno 级人声完整歌曲；`Stable Audio Open` 44.1kHz 音效/循环配乐 |
| **实用音频工具（降噪/说话人/伴奏分离）** | **DeepFilterNet3** / **3D-Speaker** / **pyannote** / **Demucs** | 轻量 / 2–8GB | CPU / PyTorch | `DeepFilterNet3` 纯 CPU 48kHz 实时降噪；`3D-Speaker`/`pyannote` 会议说话人分离；`Demucs` 人声伴奏分离 |

---

### 11. 端到端全模态实时交互（Omni-Modal：音/图/视频直进直出）
* **详解与评测见**：[第 7 篇：RAG、翻译、语音音乐与 Omni 全模态小模型](./07-rag-translation-and-speech-models.md)

| 代表 Omni 小模型 | 参数规模 | 模态输入 → 输出 | 开源协议 | 核心特点 |
| :--- | :---: | :--- | :--- | :--- |
| **Qwen2.5-Omni / Qwen3-Omni** | `7B` / `30B-A3B` | 文+图+视频+音频 → 文本+语音 | **Apache 2.0** | Thinker-Talker 架构 + TMRoPE 时间对齐，`30B-A3B` 仅 3B 激活、流式音频延迟约 **234ms** |
| **Phi-4-multimodal-instruct** | **5.6B (128K)** | 文+图+语音 → 文本/结构化 | **MIT** | Mixture of LoRAs 融合视觉与语音编码器，单卡端侧跨模态理解性价比极高 |
| **Kyutai Moshi** | **7B** (+ Mimi 编解码器) | 全双工语音 ↔ 语音+内心独白 | **CC-BY 4.0 / Apache 2.0** | **160–200ms 真全双工对话**，支持边听边说与自然打断 |
| **OpenBMB MiniCPM-o (`2.6/4.5`)** | **~8–9B** | 实时摄像头视频+语音 ↔ 语音 | **Apache 2.0** | 端侧全双工视听流式交互，支持 GGUF 在桌面 GPU 与 iPad 上本地运行 |
| **Liquid `LFM2-Audio-1.5B`** | **1.5B (32K)** | 音频/文本 ↔ 音频/文本 | LFM Open (<$10M) | FastConformer + Mimi 超轻混合端侧模型，无独立显卡设备也能低延迟 S2S/ASR/TTS |

---

### 12. 消费级显卡本地微调（LoRA / QLoRA）与私有化导出
* **详解与实操见**：[第 11 篇：消费级显卡本地微调（Unsloth / LLaMA-Factory）与 GGUF/MNN 导出实战](./11-local-finetuning-lora-and-export.md)

| 微调与导出工具 | 适用硬件 | 开源协议 | 一句话定位 |
| :--- | :---: | :--- | :--- |
| **Unsloth** | 8GB–16GB GPU（3B/4B 仅需 ~6–9GB，8B ~10–14GB） | 开源/企业双轨 *(核对仓库 LICENSE)* | 手写 CUDA 算子省显存 70%，训练完调用 `save_pretrained_gguf` **一行导出 GGUF 喂给 Ollama** |
| **LLaMA-Factory** | 12GB–24GB+ 单卡或多卡 | **Apache 2.0** | 零代码可视化 WebUI 微调 100+ 开源模型，支持 LoRA/QLoRA/DPO 及模型合并导出 |
| **MNN `llmexport`** | 导出后运行于 Android / iOS | **Apache 2.0** | 将微调合并后的专属 2B–4B 小模型量化打包，直接塞进移动端 App 离线运行 |

---

## 二、按你的设备直接抄作业（速查卡片）

* **📱 手机端（Android / iOS，MNN / LiteRT-LM / PocketPal）**：`Qwen3.5-0.8B/2B`、`Gemma 4 E2B`、`LFM2-Audio-1.5B`、`FunctionGemma (270M)`、`SenseVoice Small`、`Moonshine`、`EmbeddingGemma`、`Real-ESRGAN (NCNN)`。
* **🌐 纯浏览器零服务器（WebLLM / Transformers.js）**：`Qwen2.5-1.5B (q4f16)`、`SmolLM2`、`SmolVLM (256M)`、`Moonshine`、`All-MiniLM`。
* **💻 普通轻薄本 / 无显卡 Linux VPS（纯 CPU 8GB–32GB 内存，详解见 [第 12 篇纯 CPU 实战](./12-cpu-only-local-deployment-guide.md)）**：`BitNet-b1.58-2B-4T (0.4GB)`、`Qwen3.5-4B (Q4_K_M/Q6_K)`、`Phi-4-mini (3.8B)`、`Qwen3-30B-A3B`（32GB DDR5）、`HY-MT 1.8B`、`GLiClass`、`GLiNER / GLiREL`、`mmBERT`、`FinBERT / Erlangshen`、`LettuceDetect`、`Chronos-2`、`YOLO26 Nano`、`BGE-M3`、`SenseVoice Small`、`Kokoro-82M`、`DeepFilterNet3`。
* **🎮 8GB 独显游戏本（如 RTX 4060）**：`Qwen3.5-9B (Q4_K_M)`、`Phi-4-multimodal (5.6B)`、`UI-TARS 7B`、`BEN3 / BEN2`（抠图）、`PaddleOCR-VL (0.9B)`、`FLUX.2 Klein` / `Z-Image-Turbo`（生图）、`Wan 2.2 5B`（视频）、`ACE-Step`（音乐）+ CPU 常驻 `BGE-M3` / `GLiNER`。
* **🖥️ 16GB–32GB Mac 或 12–24GB 高配独显**：`Qwen3-30B-A3B`、`Qwen3-Omni-30B-A3B`、`MiniCPM-o`、`Kyutai Moshi (7B)`、`Devstral Small (24B)`、`Gemma 4 26B-A4B`（12–16GB 卡配合 `Strata`）、`SAM 3`、`MiniCPM-OCR`、`DeepSeek-OCR`、`CosyVoice`。

---

接下来按功能模块逐一深入评测与实操：先看 [**第 4 篇：聊天对话与逻辑推理小模型详解与评测**](./04-chat-and-reasoning-models.md)；如果你已经装好本地模型、想直接拿真题和图文/音频素材开测，直接跳到 [**第 10 篇：本地小模型实战自测题库**](./10-benchmark-test-suite.md)。
