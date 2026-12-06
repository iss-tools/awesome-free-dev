---
title: "第 9 篇：小白必看——本地部署与大模型常用术语词典与高频避坑 FAQ"
description: "专为零基础与非开发人员准备的大白话词典：用生活化类比讲清 Token、参数量、Dense/MoE、VRAM/统一内存、KV Cache、量化/GGUF/QAT、TTFT/TPS、Temperature、Thinking、FIM、RAG/Embedding/Rerank、LoRA 与生图术语，并解答 8 个最高频踩坑问题。"
pubDate: 2026-12-06
category: "AI 与模型"
tags: ["AI", "SLM", "术语词典", "入门指南", "FAQ", "本地部署"]
topic: "local-small-models"
topicTitle: "本地部署 AI 小模型从入门到实战"
topicDescription: "零基础也能看懂的本地 AI 完整指南（共 12 篇）：覆盖本地 vs 云端 API、全平台推理基座（含移动端 MNN 与零显卡纯 CPU 专项部署）、量化规则与 5 分钟 MVP、12 大功能小模型索引与深度评测、多模型编排、术语词典、可下载素材自测题库与消费级显卡 LoRA 微调导出实战。"
topicOrder: 9
---

# 第 9 篇：小白必看——本地部署与大模型常用术语词典与高频避坑 FAQ

> **中文** | [English](../../../en/topics/local-small-models/09-glossary-and-faq.md)

看不懂技术社区里满天飞的 `MoE`、`Q4_K_M`、`KV Cache`、`TTFT`、`RAG`、`LoRA`？这篇词典不堆数学公式，全部用**大白话 + 生活化类比**一次讲透，建议收藏随时翻查。

---

## 一、模型与架构基础术语

| 术语 | 英文全称 | 大白话解释与生活类比 |
| :--- | :--- | :--- |
| **参数量（M / B）** | Parameters (Million / Billion) | 模型大脑里的“神经连接数量”。`M` = 百万（如 149M = 1.49 亿），`B` = 十亿（如 4B = 40 亿）。通常参数越大知识越多、越聪明，但也越占显存、越慢。 |
| **Dense（稠密模型）** | Dense Model | 每次回答问题都把大脑 100% 的参数全算一遍（如 `Qwen3.5-9B`、`Phi-4-mini 3.8B`）。 |
| **MoE（混合专家）与激活参数** | Mixture of Experts / Active Params | 大脑分成 128 个“专科医生”，每次只叫 8 个最相关的专家会诊。比如 `Qwen3-30B-A3B` 总参 30B（需要按 30B 装进内存），但每次只激活 **3B**（推理速度像 3B 小模型一样飞快）。 |
| **Token（词元）** | Token | AI 读写文本的最小计费与计算单位。大致换算：**1 个英文单词 ≈ 1.3 Token，1 个中文字 ≈ 1–1.5 Token**。 |
| **上下文窗口** | Context Window (如 32K / 128K) | AI 的“短期工作记忆容量”（输入问题 + 粘贴文档 + 历史对话 + 生成回答的总长度）。128K Token 大约相当于一本 10 万汉字的中篇小说。 |
| **SLM** | Small Language Model | 小语言模型，通常指可在个人电脑、单张消费级显卡或手机上本地运行的 `<= 14B` 稠密模型（或低激活 MoE）。 |
| **开源 vs 开放权重** | Open Source vs. Open-Weight | 绝大多数“开源大模型”准确说是**开放权重**（公开了权重文件并允许下载运行，按 MIT / Apache 2.0 等协议商用，但未必公开原始训练语料）。 |

---

## 二、硬件、显存与推理速度术语

| 术语 | 大白话解释 |
| :--- | :--- |
| **VRAM（显存）vs RAM（系统内存）** | **VRAM** 是独立显卡自带的超高速内存（如 RTX 4060 的 8GB），带宽极高；**RAM** 是主板内存条（如 32GB），便宜但带宽慢得多。模型全部装进 VRAM 最快，装不下溢出到 RAM（Offload）就会明显变慢。 |
| **统一内存（Unified Memory）** | 苹果 M1–M5 芯片的核心优势：CPU 和 GPU 共享同一块高带宽大内存（如 32GB/64GB），所以 Mac 不需要昂贵的服务器显卡也能直接跑大参数本地模型。 |
| **KV Cache（键值缓存）** | 为了不让 AI 每吐一个新字就把之前聊过的几万字重新算一遍，系统会把历史计算的中间结果存进显存。**上下文越长、同时聊天人数越多，KV Cache 占显存越大**（开启 `q8_0` 量化可省一半显存）。 |
| **Prefill（预填充）vs Decode（解码）** | 你发过去一篇 1 万字 PDF，AI 一口气“读完”的过程叫 **Prefill**（吃算力）；读完后逐字往外蹦答案的过程叫 **Decode**（吃显存带宽）。 |
| **TTFT** | Time To First Token（**首字延迟**）：从你按下回车到屏幕上蹦出第一个字的时间。IDE 代码补全要求 `< 150ms`，聊天一般 `< 1s` 体验最佳。 |
| **TPS（tok/s）** | Tokens Per Second（**每秒吐字速度**）：人类正常阅读速度大约 10–15 tok/s，本地模型达到 **20+ tok/s** 就会感觉非常丝滑。 |
| **OOM** | Out Of Memory（**显存/内存爆了**）：模型权重 + KV Cache 超过了设备可用显存导致程序崩溃。解决办法：换更小尺寸、改 Q4 量化、调小 `--ctx-size` 或开启 KV Cache 量化。 |
| **Offloading（卸载/分层）** | 显存不够时把部分模型层放到 RAM 甚至 NVMe 硬盘（如 `llama.cpp` 的 `-ngl` 或 `Strata` 的三级分层卸载），用速度换取“能跑起来”。 |

---

## 三、量化、采样与功能术语

| 术语 | 大白话解释 |
| :--- | :--- |
| **量化（Quantization） / GGUF / Q4_K_M / QAT** | 把模型权重从高精度（16-bit）压缩成 8-bit/4-bit 以省显存提速。**GGUF** 是 `llama.cpp`/Ollama 最常用的单文件格式；**`Q4_K_M`** 是最均衡的 4-bit 版本；**`QAT`** 是官方训练期就优化过的量化版（同体积更聪明）。详见 [第 2 篇量化统一说明](./02-runtimes-quantization-and-mvp-demo.md)。 |
| **Temperature（温度）与 Top-P** | 控制回答的“发散程度”。`0` 代表死板确定（适合抽 JSON、分类、代码修复）；`0.6–0.8` 代表更有创造力（适合写文案、头脑风暴）。 |
| **Thinking Mode（慢思考模式）** | 像 `Qwen3 / Qwen3.5` 会先在 `<think>...</think>` 里打草稿推理再给答案。适合做数学题和复杂排错；**简单翻译、改写、补全务必关掉**，否则白白耗时。 |
| **FIM（Fill-In-the-Middle）** | “中间填空”能力：IDE 代码补全时，AI 同时看光标**前面**和**后面**的代码，把中间缺的那几行无缝补上。 |
| **Function Calling / Tool Use / MCP** | 让 AI 不只是“嘴上说说”，而是能输出标准结构化指令去调用外部查天气、查数据库、操作文件等工具；**MCP** 是统一连接各种工具的开放协议。 |
| **约束解码（Constrained Decoding / GBNF）** | 在推理引擎生成每个字时直接屏蔽不符合 JSON Schema 语法的候选字，从底层保证输出 **100% 是合法 JSON**。 |
| **RAG / Embedding / Reranker** | **RAG** = 考场“开卷考试”（先查资料再作答）；**Embedding（向量化）** 把文字变成数字坐标用来粗查 Top-50 候选；**Reranker（重排）** 把候选段落逐一精读打分挑出最准的 Top-5。 |
| **LoRA / QLoRA / 蒸馏 / 灾难性遗忘** | **LoRA** 只训练极小比例的外挂补丁参数，**QLoRA** 在 4-bit 量化基座上微调让 12GB 消费卡也能训 8B 模型；**蒸馏** 用云端大模型造标准题库教小模型；训练时混入 5–10% 通用数据可防**灾难性遗忘**（详见 [第 11 篇](./11-local-finetuning-lora-and-export.md)）。 |
| **VAD / STT (ASR) / TTS / Diarization** | **VAD** = 过滤静音；**STT / ASR** = 语音转文字；**TTS** = 文字转语音；**Diarization（说话人分离）** = 标记会议录音中“谁在什么时候说话”（如 `3D-Speaker`、`pyannote`）。 |
| **Omni 全模态 / 全双工（Full-Duplex）** | **Omni** 指单模型直接吞吐文本、图片、视频与音频（无需先转文字再转语音）；**全双工**指像真人打电话一样可以边听边说、随时插话打断（如 `Moshi`、`Qwen3-Omni`、`MiniCPM-o`）。 |
| **Matting（抠图） / Alpha 通道** | 不只是把主体粗暴裁成方块，而是计算每个像素的透明度（Alpha 遮罩），连发丝、纱裙和玻璃反光都能细腻扣出透明底图（如 `BEN3`、`BEN2`）。 |
| **NMS-Free / 开放词汇检测** | 传统目标检测（如旧版 YOLO）需要靠 NMS 后处理去重框；**NMS-Free**（如 `YOLO26`、`RF-DETR`）端到端直接出唯一精准框、CPU 更省时。**开放词汇**（如 `SAM 3`）指直接用自然语言搜“穿红衣拿伞的人”，不限于固定几十个类别。 |
| **VLA / GUI Grounding** | 视觉-语言-动作模型（如 `UI-TARS`、`ShowUI`）：看懂电脑或手机屏幕截图后，精准算出按钮 `(x, y)` 像素坐标并执行点击、输入等动作。 |
| **零样本分类 / 多标签打标 / ABSA** | **零样本分类**（如 `GLiClass`）不用训练，直接传新标签就能分类；**多标签**允许一句话同时命中多个标签（如同时属于“物流异常”和“退款售后”）；**ABSA（属性级情感）** 能把“屏幕很棒但续航太差”拆解为“屏幕正面、续航负面”。 |
| **主题建模（Topic Modeling）与幻觉核验（NLI）** | **主题建模**（如 `BERTopic`）用向量聚类自动总结十万条评论里的热点话题；**幻觉核验 / NLI**（如 `LettuceDetect`、`Vectara HHEM`）用编码器小模型逐句甚至逐词比对摘要与原文，揪出 AI 胡编乱造的内容。 |
| **Inpainting（无痕修复）与 Tabular ICL** | **Inpainting**（如 `LaMa` / `IOPaint`）涂抹擦除图片水印或路人并智能补全背景；**Tabular ICL**（如 `TabICL`、`TabPFN`）直接把 CSV/Excel 表格送进百兆基础模型零样本预测，无需像传统 XGBoost 反复调参。 |
| **BitNet (1.58-bit) 与投机解码（Speculative Decoding）** | **BitNet** 把权重原生压缩到 `{-1, 0, +1}` 三值，用整数加减取代浮点乘法，纯 CPU 省内存又省电；**投机解码** 让超小草稿模型快速猜出 3–4 个词，再由大模型一次批量校验，显著拉高纯 CPU / 单卡吐字速度（详见 [第 12 篇](./12-cpu-only-local-deployment-guide.md)）。 |
| **DiT / Steps / CFG（本地生图/视频术语）** | **DiT** 是新一代基于 Transformer 的生图与视频架构（如 FLUX / Z-Image / SANA / Wan 2.2）；**Steps** 是去噪步数（Turbo/Schnell 模型 4–8 步即可）；**CFG** 控制画面有多听提示词的话（FLUX Schnell 设为 `1.0`）。 |

---

## 四、小白最高频 8 大避坑 FAQ

1. **Q：为什么我 8GB 显存显卡，跑一个仅 5GB 的 `Q4_K_M` 模型还是 OOM 崩溃？**
   * **答**：忘了算 **KV Cache** 和桌面系统占用！Windows 桌面 + 浏览器通常会吃掉 1–1.5GB 显存，再加上 32K 上下文的 FP16 KV Cache（可能再占 3–4GB），瞬间超过 8GB。把上下文调到 `8192` 或 `16384` 并开启 `q8_0` KV Cache 量化即可解决。
2. **Q：为什么对话聊到第 20 轮以后，AI 突然变得巨慢无比？**
   * **答**：随着聊天记录变长，KV Cache 溢出显存掉进系统内存，或每次重算长历史 Prefill。开新对话、精简历史或启用前缀缓存（`llama.cpp` 默认缓存 / `SGLang` RadixAttention）即可恢复丝滑。
3. **Q：为什么本地 4B 小模型一问公司历史、冷门新闻或明星八卦就一本正经胡说八道（幻觉）？**
   * **答**：小模型参数少，不可能背下整个互联网的冷门百科。**正确用法是让小模型负责“理解、推理、改写、抽取”，事实知识交给本地 RAG 检索提供**。
4. **Q：同一个模型，下载 `Q2_K` 体积特别小，为什么回答像傻子一样不断重复同一句话？**
   * **答**：过度量化摧毁了小模型的权重精度。切记：`<= 4B` 选 `Q6_K / Q8_0`，`7B–14B` 选 `Q4_K_M`，**永远别给小模型用 Q2/Q3**。
5. **Q：我是 MacBook（16GB/24GB），应该用 Ollama 还是 MLX？**
   * **答**：日常图省心、对接插件多用 **Ollama**（或 LM Studio）；追求极限出字速度和更低发热，优先在 LM Studio 中选择 **MLX 版本**或直接跑 `mlx-lm`。
6. **Q：为什么我用本地模型做 JSON 提取，偶尔多出一句“好的，以下是 JSON：”导致程序 `JSON.parse` 报错？**
   * **答**：不要靠 Prompt 祈祷，必须在 API 请求里传 **`response_format: { type: "json_schema", ... }`** 启用约束解码（详见 [第 5 篇示例](./05-coding-tools-and-extraction-models.md)）。
7. **Q：没有独立显卡的普通办公笔记本或 Linux VPS，本地 AI 还能干什么？**
   * **答**：大有可为！纯 CPU 跑 **`GLiClass`、`GLiNER`、`mmBERT`、`BGE-M3`、`SenseVoice Small`、`Kokoro-82M`、`DeepFilterNet3`、`BitNet-b1.58-2B-4T`、`Qwen3.5-4B`**，甚至在 32GB DDR5 上跑 **`Qwen3-30B-A3B`** 稀疏 MoE 全部可用——详见专门整理的 [**第 12 篇：零显卡纯 CPU 本地部署完全实战**](./12-cpu-only-local-deployment-guide.md)。
8. **Q：本专题 12 篇怎么按顺序读最高效？**
   * **零基础新手**：依次读 [第 1 篇](./01-local-vs-api-and-llm-landscape.md) → [第 2 篇（照着跑通 MVP）](./02-runtimes-quantization-and-mvp-demo.md) → [第 3 篇（12 大功能总索引）](./03-model-directory-by-function.md) → [第 10 篇（拿现成图文/音频自测）](./10-benchmark-test-suite.md)，无独显用户重点看 [第 12 篇纯 CPU 指南](./12-cpu-only-local-deployment-guide.md)。
   * **有明确需求的开发者**：直接从 [第 3 篇功能索引](./03-model-directory-by-function.md) 跳转到对应第 4–7 篇抄模型与代码，参考 [第 8 篇编排](./08-multi-model-pipelines-and-production.md) 上线，用 [第 10 篇自测题库](./10-benchmark-test-suite.md) 横向验收；若垂直业务仍有瓶颈，再看 [第 11 篇本地 LoRA 微调](./11-local-finetuning-lora-and-export.md)。
