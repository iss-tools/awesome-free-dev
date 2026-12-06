---
title: "第 5 篇：编程、工具调用、文本处理（分类/情感/抽取/总结）与安全护栏小模型"
description: "深入评测本地编程模型（Qwen Coder、Devstral Small）、工具调用（FunctionGemma、Hammer 2.1、xLAM-2）、全套文本处理小模型（GLiClass/mmBERT/SetFit 分类打标、Erlangshen/FinBERT/ABSA 情感、GLiNER/GLiREL/NuExtract 抽取、KeyBERT/BERTopic/LettuceDetect 总结分析与幻觉核验）、安全护栏、GUI 代理与时序预测。"
pubDate: 2026-12-06
category: "AI 与模型"
tags: ["AI", "SLM", "Coding Agent", "Function Calling", "NER", "GLiNER", "GLiClass", "ModernBERT", "情感分析", "文本分类", "Guardrails"]
topic: "local-small-models"
topicTitle: "本地部署 AI 小模型从入门到实战"
topicDescription: "零基础也能看懂的本地 AI 完整指南（共 11 篇）：先厘清本地部署与官方 API/中转站/大模型厂商的取舍，再讲透全平台推理基座（含移动端 MNN）、量化命名规则与 5 分钟 MVP 实测，随后按 12 大功能建立小模型索引与逐一深度评测，最后附多模型编排、术语词典、可下载图文/音频的自测题库与消费级显卡 LoRA 微调导出实战。"
topicOrder: 5
---

# 第 5 篇：编程、工具调用、文本处理（分类/情感/抽取/总结）与安全护栏小模型

> **中文** | [English](../../../en/topics/local-small-models/05-coding-tools-and-extraction-models.md)

在工程与自动化流水线中，**写代码、调 API、抽 JSON、做分类、拦攻击** 是最高频的四类任务。把一个 8B 聊天模型硬塞进所有环节往往会“补全卡顿、工具调崩、抽取爱幻觉、安全审校拖垮并发”。本篇结合[第 2 篇的推理基座与量化规则](./02-runtimes-quantization-and-mvp-demo.md)，逐一评测最佳专用小模型并给出可运行代码。

---

## 一、编程任务：行内 Tab 补全（FIM）vs 仓库级 Coding Agent

| 维度 | 行内 Tab 补全（Autocomplete / FIM） | 仓库级 Coding Agent（多文件编辑 / 跑终端） |
| :--- | :--- | :--- |
| **核心指标** | 首字延迟（TTFT `< 150ms`）、Fill-In-the-Middle 精度 | 长程规划、多轮工具调用稳定性、精准 Diff 生成 |
| **推荐参数档位** | `1.5B – 7B/9B`（**必须 Non-Thinking 模式**） | **`>= 12B–14B`，甜点在 `24B – 35B`（或更大稀疏 MoE）** |
| **代表本地模型** | [`Qwen2.5-Coder-1.5B / 7B`](https://huggingface.co/Qwen)、[`Qwen3.5-4B / 9B`](https://huggingface.co/Qwen)、`Seed-Coder`、`Mellum` | [`Devstral Small (~24B)`](https://huggingface.co/mistralai)、[`Qwen3-30B-A3B`](https://huggingface.co/Qwen)、[`Phi-4 (14B)`](https://huggingface.co/microsoft) |
| **推荐基座** | `Ollama` / `llama.cpp` / `MLX` | 24GB+ 用 `vLLM`/`SGLang`/`MLX`；12–16GB 卡跑超大 MoE 用 [**`Strata`**](https://github.com/Niko1221/Strata)（原生 `/v1/messages` 直连 Claude Code） |

* **[Qwen2.5-Coder / Qwen3.5](https://huggingface.co/Qwen)**：`Qwen2.5-Coder-7B-Instruct` 在 **HumanEval（pass@1）上稳定超过 80%（基线 BF16 约 ~84%）**，以 7B 体积达到早年大型闭源模型的代码生成水平；`1.5B (Q8_0)` 在普通笔记本即可做到打字无感补全，`7B (Q4_K_M)` 仅占 ~5GB 显存；`Qwen3.5-9B` 关闭思考模式兼具侧边栏重构与报错截图识图。
* **[Devstral Small (~24B)](https://huggingface.co/mistralai)**（Apache 2.0）：Mistral 联合软件工程 Agent 框架社区（All Hands AI / OpenHands）专精打造的仓库级模型，剥离视觉模块，全参数投入代码库导航与 Shell 工具执行。在 **SWE-bench Verified**（真实 GitHub 仓库修 Bug 基准，OpenHands 脚手架）上迭代演进显著：**Devstral Small 1.0 达到 46.8% → 1.1 提升至 53.6% → Devstral Small 2 / Devstral 2 系列进一步推高至 ~68%–72% 区间**。**红线提醒**：多轮工具调用型本地 Agent 切勿低于 12B–14B，小模型连续 5 轮后极易参数幻觉。

### Text-to-SQL 专精小模型（本地 BI 问数与复杂多表 JOIN）
如果业务场景是**“自然语言查 PostgreSQL / MySQL / ClickHouse 数据库”**，直接用通用 7B 模型容易把表别名、聚合子查询和方言语法写错，建议改用专门针对数据库 Schema 与执行反馈训练的 Text-to-SQL 小模型：
* **[`XiYanSQL-QwenCoder`](https://github.com/XGenerationLab/XiYanSQL-QwenCoder)**（`3B / 7B / 14B / 32B`，**Apache 2.0**，[HF](https://huggingface.co/XGenerationLab)）：基于 QwenCoder 系列强化训练，针对 BIRD / Spider 复杂多表嵌套查询大幅优化，7B 量化版在 8GB 显卡上即可稳定输出精准 SQL。
* **[`Arctic-Text2SQL-R1-7B`](https://huggingface.co/Snowflake/Arctic-Text2SQL-R1-7B)**（Snowflake，**7B，Apache 2.0**）：结合基于数据库执行结果的强化学习（Execution-Guided RL）训练，以 7B 体积实现媲美大模型的多表推理与语法纠错能力。

### IDE 双模型落地配置（[`Continue`](https://github.com/continuedev/continue) `config.yaml`）
```yaml
name: Local Coding Stack
version: 1.0.0
schema: v1
models:
  - name: Qwen2.5-Coder 1.5B (FIM Tab 补全)
    provider: ollama
    model: qwen2.5-coder:1.5b
    roles: [autocomplete]
  - name: Qwen3.5 9B (Chat & Edit)
    provider: ollama
    model: qwen3.5:9b
    roles: [chat, edit, apply]
  - name: BGE-M3 (代码库本地检索)
    provider: ollama
    model: bge-m3
    roles: [embed]
```

---

## 二、函数调用（Function Calling）与意图路由

| 模型 | 参数规模 | 协议 | 是否需要微调 | 核心定位与优势 |
| :--- | :---: | :--- | :---: | :--- |
| [**FunctionGemma**](https://huggingface.co/google) | 270M | Gemma Terms | **强烈建议 LoRA 微调** | 256K JSON 友好词表（量化 ~250MB），微调固定 10–50 个 API 后可在手机（`LiteRT-LM`）/ CPU 几十毫秒离线精准路由 |
| [**Hammer 2.1**](https://huggingface.co/MadeAgents) | 1.5B / 3B / 7B | Apache 2.0 | 无需（支持端侧） | 采用 **Function Masking** 技术防止参数过拟合，极适合低延迟端侧、vLLM 与 Google AI Edge 精准函数调用 |
| [**Salesforce xLAM-2**](https://huggingface.co/Salesforce) | **1B / 3B** (`-fc-r`) | 开源研究/商用核对 | 无需（多轮极强） | 基于 APIGen-MT 训练的轻量 **Large Action Model (LAM)**，1B–3B 即可在多轮状态追踪与 BFCL 工具榜上越级抗衡大模型 |
| [**Ministral 3 (3B / 8B)**](https://huggingface.co/mistralai) | 3B / 8B | Apache 2.0 | 无需（零样本强） | 动态工具集开箱即用，嵌套 JSON 与欧洲多语种参数提取极稳 |
| [**IBM Granite 4.0-H-Micro**](https://huggingface.co/ibm-granite) | 3B (Mamba-2) | Apache 2.0 | 无需（零样本稳） | 低温度（`temperature=0`）下工具名与字段类型幻觉率极低 |

### 生产必做：推理层 `json_schema` 约束解码（100% 语法合法）
```typescript
import OpenAI from "openai";

const client = new OpenAI({ baseURL: "http://127.0.0.1:8080/v1", apiKey: "local" });

const res = await client.chat.completions.create({
  model: "ministral-3-8b",
  temperature: 0,
  messages: [
    { role: "system", content: "将用户工单分类并提取关键动作。" },
    { role: "user", content: "订单 #9527 重复扣款了，请帮我退一笔 199 元" },
  ],
  response_format: {
    type: "json_schema",
    json_schema: {
      name: "ticket_route",
      strict: true,
      schema: {
        type: "object",
        properties: {
          intent: { type: "string", enum: ["refund", "shipping", "tech_support", "other"] },
          order_id: { type: "string" },
          amount_cny: { type: "number" },
        },
        required: ["intent", "order_id", "amount_cny"],
        additionalProperties: false,
      },
    },
  },
});
const parsed = JSON.parse(res.choices[0].message.content!);
```

---

## 三、文本处理专项小模型：分类打标、情感分析、实体/关系抽取与总结分析

> [!TIP]
> **降维打击原则**：凡是**文本分类、多标签打标、情感判断、实体抽取、关键词/主题聚类与摘要幻觉核验**这类高频文本处理任务，优先用 **`30M–450M` 专用编码器 + ONNX Runtime（纯 CPU）**，而非动辄 8B 的聊天大模型——单条耗时仅 **5–50ms**（速度快 **10–50 倍**），无需独立显卡，且零格式错乱与胡编乱造。

### A. 文本分类、意图路由与多标签打标（Classification & Multi-Label Tagging）

| 分类/打标小模型 | 开源仓库 | 参数规模 | 典型速度/内存 | 开源协议 | 核心特点与适用场景 |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **GLiClass**（Knowledgator） | [GitHub](https://github.com/Knowledgator/GLiClass) / [HF](https://huggingface.co/knowledgator) | `Edge 32.7M` / `Base 151–187M` / `Large 439M` | 单次前向同时判全部标签（Edge 低至 **~11ms**，比 NLI 快 **10–50×**） | **Apache 2.0** | **零样本单/多标签打标王者**（GLiNER 同源家族）：无需训练数据，直接传业务标签列表即可完成工单分类、新闻打标、意图路由与情感判定 |
| **mmBERT**（约翰霍普金斯大学） | [HF](https://huggingface.co/jhu-clsp/mmBERT-base) | `Small 140M` / `Base 307M` | 原生 **8,192 Token** *(YaRN 可扩 32K)*，纯 CPU 极快 | **MIT** | **多语种版 ModernBERT**，覆盖 **1,833 种语言**，采用 Gemma 2 大词表，全面取代老旧 XLM-R，适合中文及跨语种长文本微调分类 |
| **ModernBERT** | [HF](https://huggingface.co/answerdotai/ModernBERT-base) | `149M` / `395M` | 原生 8K 上下文，CPU 扛数百 QPS | **Apache 2.0** | 英文长文本微调分类、路由与过滤的现代默认基座 |
| **SetFit**（Hugging Face + Intel） | [GitHub](https://github.com/huggingface/setfit) | 基于 `bge-small` / `MiniLM`（~22M–110M） | CPU 毫秒级数百 QPS | **Apache 2.0** | **极少样本分类神器**：每个分类只需 **8–16 条标注样本** 即可在笔记本上几分钟微调出超越 Prompt 工程的高精度分类器 |
| **FastText**（Meta） | [GitHub](https://github.com/facebookresearch/fastText) | **< 1MB – 50MB** | 单核 CPU **10,000+ QPS** | **MIT** | 经典非 Transformer 极速基线：适合 176 语种识别（`lid.176`）、垃圾广告粗筛与百万级流式日志预分流 |
| **mDeBERTa-v3-mnli-xnli** | [HF](https://huggingface.co/MoritzLaurer/mDeBERTa-v3-base-mnli-xnli) | ~278M | 约 100+ 语种零样本 | **MIT** | 经典多语种 NLI 逻辑蕴含零样本分类基线（标签数少时精度很稳，标签多时优先换 `GLiClass`） |

```python
# GLiClass 零样本多标签打标最小示例（pip install gliclass，纯 CPU 毫秒级运行）
from gliclass import GLiClassModel, ZeroShotClassificationPipeline
from transformers import AutoTokenizer

model = GLiClassModel.from_pretrained("knowledgator/gliclass-base-v3.0")
tokenizer = AutoTokenizer.from_pretrained("knowledgator/gliclass-base-v3.0")
pipe = ZeroShotClassificationPipeline(model, tokenizer, classification_type="multi-label", device="cpu")

text = "发票金额开错了，而且快递已经延迟三天没更新物流，请尽快处理退款！"
labels = ["物流异常", "发票财务", "退款售后", "产品建议", "紧急投诉"]
print(pipe(text, labels, threshold=0.5)[0])
```

### B. 情感分析、细腻情绪与属性级情感（Sentiment, Emotion & ABSA）

普通“好评/差评”二分类往往不够用——实际电商评论、客服质检和财经舆情需要区分**中文语境、金融利好利空、多维度情绪**，以及同一句话里“夸 A 骂 B”的 **ABSA（属性级情感分析）**：

| 情感/情绪小模型 | 开源仓库 / Hub | 参数规模 | 适用方向与亮点 |
| :--- | :--- | :---: | :--- |
| **Erlangshen-Roberta-Sentiment**（二郎神） | [HF (`IDEA-CCNL`)](https://huggingface.co/IDEA-CCNL/Erlangshen-Roberta-110M-Sentiment) | `110M` / `330M` | 中文通用评论、舆情正/负情感极性分类的成熟轻量首选，纯 CPU 极快 |
| **FinBERT**（英文 & 中文金融版） | [ProsusAI (EN)](https://huggingface.co/ProsusAI/finbert) / [HKUST (ZH)](https://huggingface.co/yiyanghkust/finbert-tone-chinese) | ~110M | 专为财报、财经新闻与研报微调，精准判定**利好 / 利空 / 中性**，避免通用情感模型误判“成本下降”为负面 |
| **Twitter-RoBERTa / XLM-RoBERTa Sentiment** | [CardiffNLP](https://huggingface.co/cardiffnlp/twitter-xlm-roberta-base-sentiment) | ~125M / 278M | 针对社交媒体口语、缩写与 Emoji 优化的英文及多语种正/中/负情感分析 |
| **RoBERTa GoEmotions** | [HF](https://huggingface.co/SamLowe/roberta-base-go_emotions) | ~125M | 超越正负二分，细粒度识别喜悦、愤怒、失望、感激、担忧等 **28 种人类情绪** |
| **DeBERTa-v3 ABSA** / **SetFitABSA** | [DeBERTa ABSA](https://huggingface.co/yangheng/deberta-v3-base-absa-v1.1) / [SetFit](https://github.com/huggingface/setfit) | ~184M / ~22–110M | **属性级情感分析**：输入“屏幕惊艳但电池掉电太快”，分别输出 `屏幕 → 正面`、`电池 → 负面`；`SetFitABSA` 支持少量样本快速定制行业属性 |

### C. 实体抽取（NER）、关系抽取（RE）与嵌套 JSON 结构化

* **[GLiNER / GLiNER2](https://github.com/urchade/GLiNER)**（50M–450M，Apache 2.0，[HF Hub](https://huggingface.co/gliner-community)）：零样本任意标签实体抽取，CPU 单条 **10–50ms**、内存 < 1GB，直接输出原文起止下标，**绝不篡改身份证号、金额或日期**（也可无缝接入 [**Microsoft Presidio**](https://github.com/microsoft/presidio) 做生产级 PII 脱敏）：

```python
from gliner import GLiNER

model = GLiNER.from_pretrained("urchade/gliner_multi-v2.1")
text = "甲方：星辰科技有限公司，联系人张三（138-0013-8000），合同总额 48,500 元，签署日 2026-12-01。"
labels = ["公司名称", "人名", "手机号", "金额", "日期"]

for ent in model.predict_entities(text, labels, threshold=0.5):
    print(f"{ent['label']:<6} | {ent['text']} ({ent['start']}:{ent['end']})")
```

* **[GLiREL](https://github.com/jackboyla/glirel)**（Apache 2.0）：与 GLiNER 黄金搭档的**零样本关系三元组抽取模型**，单次前向推理把实体连成结构化图谱关系（如 `(星辰科技, 签约金额, 48,500元)`），极适合本地知识图谱与事件抽取。
* **[NuExtract](https://github.com/numindai/nuextract)**（0.5B–3.8B / 2.0 系列，MIT，[HF Hub](https://huggingface.co/numind/NuExtract)）：专为 `非结构化文本 + JSON 模板 → 填充 JSON` 微调，支持嵌套数组且缺失字段老实留空，极适合简历、发票与病历结构化。

### D. 文本总结、关键词/主题分析与摘要幻觉核验（Summarization, Topics & Fact-Checking）

做“总结分析”切忌一刀切，应按**文本长度与分析目标**分三层选型：

| 任务层级 | 推荐小模型 / 工具 | 参数 / 硬件 | 开源协议 | 为什么选它 |
| :--- | :--- | :---: | :--- | :--- |
| **短新闻/工单极速摘要** *(<= 1024 Token)* | **DistilBART-CNN** / **Flan-T5** / **Randeng-Pegasus**（中文） | 200M–500M（纯 CPU 可跑） | Apache 2.0 / MIT | 传统编码-解码摘要小模型，无聊天废话、输出极其克制，适合短文本高并发离线批处理 |
| **长文档/会议纪要/多文分析** *(8K–128K)* | **Qwen3.5-4B** / **Gemma 4 E4B** / **Phi-4-mini (3.8B)** / **Granite 4.0-Micro (3B)** | 3B–4B (`Q6_K`, ~3.5GB) | Apache 2.0 / MIT | 传统 BART/T5 超过 1024 字就截断；长会议、财报与跨文档综合分析直接上 3B–4B 现代小模型 + `json_schema` 输出结构化结论、行动项与风险点 |
| **关键词提取 & 万级文本主题聚类** | **KeyBERT** + **BERTopic** *(挂载本地 `BGE-M3` / `Qwen3-Embedding-0.6B`)* | 向量小模型（CPU/轻 GPU） | **MIT** | **零大模型生成成本**完成海量用户反馈/舆情的关键词自动打标、无监督主题聚类与趋势演化分析 |
| **摘要忠实度 / 幻觉核验（Token 级）** | [**LettuceDetect**](https://github.com/KRLabsOrg/LettuceDetect) (`KRLabsOrg/lettucedect-base-modernbert-en-v1`) | **149M–395M** *(ModernBERT，原生 8K)* | **MIT** | 专门校验摘要或 RAG 回答是否忠于原文，能精确到 **Token/片段级高亮标出哪几个词是模型胡编的** |
| **摘要事实一致性打分（整句级）** | [**Vectara HHEM-2.1-Open**](https://huggingface.co/vectara/hallucination_evaluation_model) | 轻量 DeBERTaV3 NLI 编码器 | 开源社区权重 | 输入`(原文, 摘要)` 直接输出校准后的事实一致性置信分，极适合自动化 QA 流水线卡点拦截 |

---

## 四、本地安全护栏（Guardrails）：编码器前置 + 按需深度复核

```mermaid
flowchart LR
    IN["用户输入文本"] --> L1["第一道：编码器一体化护栏\nGLiNER Guard / Prompt Guard\n(140M–300M, ONNX CPU < 30ms)"]
    L1 -->|"命中 PII 敏感信息"| MASK["自动脱敏 / 替换占位符\n([PHONE_1], [ID_1])"]
    L1 -->|"命中 Prompt 注入 / 越狱"| BLOCK["直接拦截拒绝"]
    L1 -->|"常规放行"| MAIN["主小模型推理"]
    MAIN --> L2["可选第二道：深度审校\nShieldGemma / Llama Guard"]
    L2 --> OUT["安全响应输出"]
```

* **超轻入站防注入编码器（[`Llama Prompt Guard 2`](https://huggingface.co/meta-llama) `22M / 86M` & `GLiNER Guard` `140M–300M`）**：
  * `Prompt Guard 2` 基于 `DeBERTa-xsmall (22M)` 与 `mDeBERTa-base (86M)`，专门修改分词器以抵御对抗分词与空白填充注入，支持多语种毫秒级拦截；
  * `GLiNER Guard` 单次 CPU 前向推理同时搞定安全分类、PII 脱敏定位与注入拦截，零 GPU 显存开销，两者最适合作为第一道网关防线。
* **Agent 中间态与企业风控护栏（[`IBM Granite Guardian`](https://huggingface.co/ibm-granite) `2B / 3B / 8B`）**：覆盖 IBM AI Risk Atlas 风险维度，独特强项是**在 Agent 执行工具调用前检测参数幻觉、语法/语义偏差，并支持自定义审核规则（BYOC）**。
* **生成式多轮深度审校（[`ShieldGemma`](https://huggingface.co/google) `2B/9B`、[`Llama Guard`](https://huggingface.co/meta-llama) `3/4`）**：擅长结合完整多轮对话审校隐晦合规风险，建议作为高敏业务的异步/二次复核层。

---

## 五、GUI 电脑/手机操作代理（Computer Use）与时间序列预测小模型

除了写代码和调 API，还有两类极高频的企业/个人自动化垂直小模型，在消费级硬件上就能离线跑出惊艳效果：

### A. GUI 屏幕操作代理小模型（直接看截图点击/输入）

传统 RPA 高度依赖网页 DOM 或固定像素坐标，页面一改版脚本就失效；新一代 **GUI VLA（视觉-语言-动作）小模型** 可以像人一样看懂屏幕截图，直接定位按钮坐标并输出点击、输入或滑动动作：

| GUI 代理小模型 | 开源仓库 | 推荐尺寸与显存 | 开源协议 | 核心特点与适用场景 |
| :--- | :--- | :---: | :--- | :--- |
| **UI-TARS**（字节跳动） | [GitHub](https://github.com/bytedance/UI-TARS) / [HF](https://huggingface.co/ByteDance-Seed) | `2B` (~2GB) / `7B` (~5–8GB) | **Apache 2.0** | 基于 Qwen2-VL 的原生跨平台（Windows/macOS/Web/Android）GUI 代理，在 OSWorld 与 VisualWebBench 上达到轻量级 SOTA，8GB 显卡即可本地接管桌面重复流程 |
| **ShowUI (`ShowUI-2B`)** | [GitHub](https://github.com/showlab/ShowUI) / [HF](https://huggingface.co/showlab/ShowUI-2B) | **`2B`** (~2–3GB) | 开源 | 专为低算力端侧打造的 2B 视觉定位（GUI Grounding）与点击模型，结合 UI-Guided Visual Token Selection 大幅压缩截图 Token，延迟极低 |

> [!TIP]
> **安全落地原则**：本地跑 GUI 代理（如操作浏览器、填报表或自动化 QA）时，**务必运行在虚拟机/独立容器或沙箱用户账户中**，对涉及删除文件、支付或发送外部消息的步骤开启人工二次确认。

### B. 通用零样本时间序列预测小模型（Time-Series Foundation Models）

面向**销量预测、服务器流量/容量预测、电价/能耗预测、金融与库存补货**等数字序列任务，不需要像传统 Prophet/ARIMA 那样为每条曲线单独调参，也不该用 LLM 瞎猜数字——百兆级时间序列基础小模型纯 CPU 就能零样本开箱预测：

| 时序预测小模型 | 来源 | 参数规模 | 显存/内存需求 | 开源协议 | 核心差异化亮点 |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **Chronos-2**（Amazon Science） | [GitHub](https://github.com/amazon-science/chronos-forecasting) / [HF](https://huggingface.co/amazon/chronos-2) | **~120M** | **< 1GB（CPU/GPU 均快）** | **Apache 2.0** | 通用编码器架构，支持**单变量、多变量联合预测与外部协变量（如节假日/促销价）**，在 `fev-bench` 与 `GIFT-Eval` 名列前茅，企业自托管商用零顾虑 |
| **TimesFM (`2.5` / `3.0`)**（Google Research） | [GitHub](https://github.com/google-research/timesfm) / [HF](https://huggingface.co/google) | ~200M–500M | 1–2GB | **⚠️ 协议分叉**：`2.5` 为 Apache 2.0；**`3.0` 仅在 Google Cloud BigQuery ML 内免费商用，自托管下载权重为非商用** | Patch 解码器架构，长周期趋势拟合极强；若需纯本地商用自托管，优先选 **`Chronos-2`** 或 **`TimesFM 2.5`** |

### C. 表格结构化数据基础小模型（Tabular ML：CSV / Excel / 数据库预测）

面对**风控违约评分、用户流失预测、房价/定价回归、医疗体检表格分类**等经典表格数据，不要把几百行 CSV 塞进大语言模型瞎算——新一代**表格上下文学习（Tabular In-Context Learning）基础小模型**不需要像 XGBoost/LightGBM 那样反复做特征工程与超参搜索，单次前向推理几秒即可输出顶尖预测精度：

| 表格基础小模型 | 开源仓库 / Hub | 硬件需求 | 开源协议 | 核心特点与商用选型提醒 |
| :--- | :--- | :---: | :--- | :--- |
| **TabICL / TabICLv2**（Inria） | [GitHub](https://github.com/soda-inria/tabicl) / [HF](https://huggingface.co/jingang/TabICL) | 轻 GPU / CPU 均可（~百兆级） | **BSD-3-Clause** *(完全开放商用)* | 专为表格上下文学习设计，可优雅扩展到数万行数据集，**企业自托管商用首选** |
| **TabPFN (`v2` / `v2.5`)**（Prior Labs） | [GitHub](https://github.com/PriorLabs/TabPFN) / [HF](https://huggingface.co/Prior-Labs/TabPFN-v2-clf) | 轻 GPU / CPU 均可 | **⚠️ 协议区分**：代码 Apache 2.0，**新版权重（v2.5+）为 Prior Labs 非商用/定制协议** | 中小规模表格（万行以内）零样本精度惊艳，但生产商用前务必核对对应版本权重协议，或直接采用 BSD-3-Clause 的 **`TabICL`** |

---

下一篇聚焦图片理解、文档 OCR 解析、BEN3/YOLO26/LaMa/SigLIP 2 等 CV 视觉工具箱，以及 4GB–8GB 显卡可跑的本地生图与轻量视频小模型：[**第 6 篇：图片理解、文档 OCR、CV 视觉工具箱与本地生图/视频小模型**](./06-vision-ocr-and-image-generation-models.md)。
