---
title: "Part 5: Coding, Tool Calling, Text NLP (Classification/Sentiment/NER/Summary) & Guardrails"
description: "Task-specific guide to local coding models (Qwen Coder, Devstral Small), tool calling (FunctionGemma, Hammer 2.1, xLAM-2), dedicated text NLP models (GLiClass/mmBERT/SetFit/FastText classification, FinBERT/ABSA/GoEmotions sentiment, GLiNER/GLiREL/NuExtract extraction, KeyBERT/BERTopic/LettuceDetect/HHEM summarization & fact-checking), guardrails, GUI agents, and time-series forecasting."
pubDate: 2026-12-06
category: "AI & Models"
tags: ["AI", "SLM", "Coding Agent", "Function Calling", "NER", "GLiNER", "GLiClass", "ModernBERT", "Sentiment", "Classification", "Guardrails"]
topic: "local-small-models"
topicTitle: "Local Small AI Models: From Zero to Production"
topicDescription: "A complete 12-part beginner-to-production handbook for local AI: local vs. official APIs & relays; full-platform runtimes (including mobile MNN & CPU-only deployment), unified quantization, 5-minute MVP demo; a 12-domain small-model catalog & benchmarks; multi-model orchestration, glossary, downloadable benchmark assets, and consumer-GPU LoRA fine-tuning."
topicOrder: 5
---

# Part 5: Coding, Tool Calling, Text NLP (Classification/Sentiment/NER/Summary) & Guardrails

> [中文](../../../zh/topics/local-small-models/05-coding-tools-and-extraction-models.md) | **English**

Coding, calling APIs, extracting structured JSON, classifying text, and blocking prompt injections are the four highest-frequency automation tasks. Paired with the runtimes and quantization rules from [Part 2](./02-runtimes-quantization-and-mvp-demo.md), here are the specialist small models that outperform generic 8B chat models on each job.

---

## 1. Coding: Inline FIM Autocomplete vs. Repo-Level Coding Agents

| Dimension | Inline Tab Autocomplete (FIM) | Repo-Level Coding Agent (Multi-File / Shell) |
| :--- | :--- | :--- |
| **Primary Metric** | TTFT `< 150ms`, Fill-In-the-Middle accuracy | Multi-turn planning, strict tool syntax, clean diffs |
| **Target Scale** | `1.5B – 7B/9B` (**Non-Thinking only**) | **`>= 12B–14B`, sweet spot `24B – 35B` (or larger sparse MoE)** |
| **Recommended Models** | [`Qwen2.5-Coder-1.5B / 7B`](https://huggingface.co/Qwen), [`Qwen3.5-4B / 9B`](https://huggingface.co/Qwen) | [`Devstral Small (~24B)`](https://huggingface.co/mistralai), [`Qwen3-30B-A3B`](https://huggingface.co/Qwen), [`Phi-4 (14B)`](https://huggingface.co/microsoft) |
| **Best Runtime** | `Ollama` / `llama.cpp` / `MLX` | `vLLM` / `SGLang` / `MLX` (24GB+); [**`Strata`**](https://github.com/Niko1221/Strata) on 12–16GB GPUs (`/v1/messages` for Claude Code) |

* **Key Coding Benchmarks**: **`Qwen2.5-Coder-7B-Instruct`** exceeds **80% pass@1 on HumanEval (~84% BF16 baseline)** in a 7B footprint. For repo-level SWE agents (OpenHands scaffold), **`Devstral Small`** progressed from **46.8% (1.0)** → **53.6% (1.1)** → **~68–72% (Devstral Small 2 / Devstral 2)** on **SWE-bench Verified**. Avoid sub-12B models for multi-turn agent loops.

### Dedicated Text-to-SQL Small Models (Local BI & Multi-Table JOINs)
For natural-language queries over PostgreSQL/MySQL/ClickHouse, purpose-trained SQL models beat general 7B chat models on dialect accuracy and nested subqueries:
* **[`XiYanSQL-QwenCoder`](https://github.com/XGenerationLab/XiYanSQL-QwenCoder)** (`3B / 7B / 14B / 32B`, **Apache 2.0**, [HF](https://huggingface.co/XGenerationLab)): Specialized on BIRD/Spider complex multi-table schemas; the 7B quantized variant fits comfortably on 8GB VRAM.
* **[`Arctic-Text2SQL-R1-7B`](https://huggingface.co/Snowflake/Arctic-Text2SQL-R1-7B)** (Snowflake, **7B, Apache 2.0**): Trained with execution-guided RL for strong multi-table reasoning and syntax precision in a compact 7B footprint.

### Dual-Model IDE Config (`~/.continue/config.yaml`)
```yaml
name: Local Coding Stack
version: 1.0.0
schema: v1
models:
  - name: Qwen2.5-Coder 1.5B (Fast FIM)
    provider: ollama
    model: qwen2.5-coder:1.5b
    roles: [autocomplete]
  - name: Qwen3.5 9B (Chat & Edit)
    provider: ollama
    model: qwen3.5:9b
    roles: [chat, edit, apply]
  - name: BGE-M3 (Repo Embeddings)
    provider: ollama
    model: bge-m3
    roles: [embed]
```

---

## 2. Function Calling & Constrained JSON Decoding

* **[FunctionGemma](https://huggingface.co/google) (`270M`)**: ~250MB quantized with a 256K JSON-friendly vocab. Fine-tune via LoRA/SFT on 10–50 fixed app APIs for millisecond offline mobile (`LiteRT-LM`) or CPU routing.
* **[Hammer 2.1](https://huggingface.co/MadeAgents) (`1.5B / 3B / 7B`, Apache 2.0)** & **[Salesforce xLAM-2](https://huggingface.co/Salesforce) (`1B / 3B -fc-r`)**: Dedicated on-device/multi-turn action models (`Hammer 2.1` uses function masking for strict edge JSON calls; `xLAM-2` trained via APIGen-MT punches far above its size on multi-turn BFCL).
* **[Ministral 3](https://huggingface.co/mistralai) (`3B / 8B`, Apache 2.0) & [IBM Granite 4.0-H-Micro](https://huggingface.co/ibm-granite) (`3B`, Apache 2.0)**: Best zero-shot tool callers when tool definitions change dynamically.

```typescript
import OpenAI from "openai";

const client = new OpenAI({ baseURL: "http://127.0.0.1:8080/v1", apiKey: "local" });

const res = await client.chat.completions.create({
  model: "ministral-3-8b",
  temperature: 0,
  messages: [
    { role: "system", content: "Classify the support ticket and extract action fields." },
    { role: "user", content: "Order #9527 was double-charged; please refund $29.90." },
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
          amount_usd: { type: "number" },
        },
        required: ["intent", "order_id", "amount_usd"],
        additionalProperties: false,
      },
    },
  },
});
const parsed = JSON.parse(res.choices[0].message.content!);
```

---

## 3. Dedicated Text NLP Models: Classification, Tagging, Sentiment, Extraction & Summarization

> [!TIP]
> **The CPU-First NLP Rule**: For discriminative text tasks—classification, multi-label tagging, sentiment/ABSA, entity/relation extraction, topic clustering, and summary fact-checking—a **30M–450M encoder on CPU/ONNX** runs **10×–50× faster** than an 8B generative LLM, needs zero GPU VRAM, and eliminates JSON/hallucination failures.

### A. Text Classification, Routing & Multi-Label Tagging

| Model | Source | Scale | Speed / Context | License | Sweet Spot |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **GLiClass** (Knowledgator) | [GitHub](https://github.com/Knowledgator/GLiClass) / [HF](https://huggingface.co/knowledgator) | `Edge 32.7M` / `Base 151–187M` / `Large 439M` | Scores all candidate labels in **1 forward pass** (~11ms edge; **10–50× faster** than NLI cross-encoders) | **Apache 2.0** | Go-to **zero-shot single/multi-label tagger** (sibling of GLiNER) for ticket routing, topic tagging, intent classification & sentiment |
| **mmBERT** (Johns Hopkins) | [HF](https://huggingface.co/jhu-clsp/mmBERT-base) | `Small 140M` / `Base 307M` | Native **8,192 tokens** *(32K via YaRN)* | **MIT** | **Multilingual ModernBERT** covering **1,833 languages** with Gemma 2's 256K vocabulary—modern drop-in replacement for XLM-R |
| **ModernBERT** | [HF](https://huggingface.co/answerdotai/ModernBERT-base) | `149M` / `395M` | Native 8K context, hundreds of CPU QPS | **Apache 2.0** | Best fine-tunable English encoder for long-document routing and classification |
| **SetFit** (HF + Intel) | [GitHub](https://github.com/huggingface/setfit) | `bge-small` / `MiniLM` (~22M–110M) | CPU milliseconds | **Apache 2.0** | **Few-shot classification** using just **8–16 labeled examples per class**—no prompt fragility |
| **FastText** (Meta) | [GitHub](https://github.com/facebookresearch/fastText) | **< 1MB – 50MB** | **10,000+ QPS** on 1 CPU core | **MIT** | Ultra-fast 176-language ID (`lid.176`), spam pre-filtering, and high-volume log triage |
| **mDeBERTa-v3-mnli-xnli** | [HF](https://huggingface.co/MoritzLaurer/mDeBERTa-v3-base-mnli-xnli) | ~278M | 100+ languages | **MIT** | Classic multilingual NLI zero-shot classifier (great for small label sets; use `GLiClass` for large label sets) |

```python
# GLiClass zero-shot multi-label tagging on CPU (pip install gliclass)
from gliclass import GLiClassModel, ZeroShotClassificationPipeline
from transformers import AutoTokenizer

model = GLiClassModel.from_pretrained("knowledgator/gliclass-base-v3.0")
tokenizer = AutoTokenizer.from_pretrained("knowledgator/gliclass-base-v3.0")
pipe = ZeroShotClassificationPipeline(model, tokenizer, classification_type="multi-label", device="cpu")

text = "The invoice amount is wrong and shipping has been stuck for three days—please refund."
labels = ["shipping_delay", "billing_issue", "refund_request", "feature_feedback", "urgent"]
print(pipe(text, labels, threshold=0.5)[0])
```

### B. Sentiment Analysis, Fine-Grained Emotions & Aspect-Based Sentiment (ABSA)

* **Financial Sentiment ([`FinBERT`](https://huggingface.co/ProsusAI/finbert) EN / [`finbert-tone-chinese`](https://huggingface.co/yiyanghkust/finbert-tone-chinese) ZH, ~110M)**: Trained on earnings calls and financial news to classify bullish/bearish/neutral accurately (so "operating costs fell" isn't misread as negative).
* **Social & Multilingual Reviews ([`twitter-xlm-roberta-base-sentiment`](https://huggingface.co/cardiffnlp/twitter-xlm-roberta-base-sentiment) & [`Erlangshen-Roberta-110M/330M-Sentiment`](https://huggingface.co/IDEA-CCNL/Erlangshen-Roberta-110M-Sentiment))**: Fast CPU polarity scoring tailored to informal social posts and Chinese reviews.
* **28-Class Emotion Detection ([`roberta-base-go_emotions`](https://huggingface.co/SamLowe/roberta-base-go_emotions), ~125M)**: Distinguishes joy, anger, disappointment, gratitude, curiosity, etc., beyond binary positive/negative.
* **Aspect-Based Sentiment ([`deberta-v3-base-absa-v1.1`](https://huggingface.co/yangheng/deberta-v3-base-absa-v1.1) & `SetFitABSA`)**: Splits mixed reviews like *"Amazing screen, terrible battery"* into `(screen → positive)` and `(battery → negative)`.

### C. Entity Extraction (NER), Relation Extraction (RE) & Nested JSON

* **[GLiNER / GLiNER2](https://github.com/urchade/GLiNER)** (`50M–450M`, Apache 2.0, [HF Hub](https://huggingface.co/gliner-community)): Zero-shot arbitrary entity extraction in **10–50ms on CPU** with zero character hallucination (pairs cleanly with [**Microsoft Presidio**](https://github.com/microsoft/presidio) for production PII redaction):

```python
from gliner import GLiNER

model = GLiNER.from_pretrained("urchade/gliner_multi-v2.1")
text = "Acme Corp signed contract #A-204 for $48,500 on 2026-12-01. Contact: Jane Doe (+1-555-0199)."
labels = ["company", "person", "phone", "amount", "date"]

for ent in model.predict_entities(text, labels, threshold=0.5):
    print(f"{ent['label']:<8} | {ent['text']} ({ent['start']}:{ent['end']})")
```

* **[GLiREL](https://github.com/jackboyla/glirel)** (Apache 2.0): Zero-shot **relation triple extraction** companion to GLiNER (`(Acme Corp, signed_amount, $48,500)`) in a single forward pass for local knowledge graphs.
* **[NuExtract](https://github.com/numindai/nuextract)** (`0.5B–3.8B` / 2.0, MIT, [HF Hub](https://huggingface.co/numind/NuExtract)): Nested JSON template extraction that leaves absent fields blank instead of fabricating values.

### D. Summarization, Keyword/Topic Analysis & Hallucination Fact-Checking

| Analysis Layer | Recommended Small Models / Tools | Footprint | License | Why Use It |
| :--- | :--- | :---: | :--- | :--- |
| **Short-Text Fast Summarization** *(<= 1024 tokens)* | **DistilBART-CNN** / **Flan-T5** / **Randeng-Pegasus** (ZH) | 200M–500M (CPU) | Apache 2.0 / MIT | Concise, deterministic encoder-decoder summaries for short news/tickets with zero chat filler |
| **Long-Doc / Meeting / Multi-Doc Analysis** *(8K–128K)* | **Qwen3.5-4B** / **Gemma 4 E4B** / **Phi-4-mini (3.8B)** / **Granite 4.0-Micro (3B)** | 3B–4B (`Q6_K`, ~3.5GB) | Apache 2.0 / MIT | Bypasses the 1024-token ceiling of legacy summarizers; pair with `json_schema` for structured takeaways, action items, and risk tables |
| **Keywords & Corpus Topic Clustering** | **KeyBERT** + **BERTopic** *(backed by local `BGE-M3` / `Qwen3-Embedding-0.6B`)* | Compact embeddings | **MIT** | Zero generative LLM cost for tagging and clustering 100K+ customer reviews or support tickets into trends |
| **Token-Level Hallucination Verification** | [**LettuceDetect**](https://github.com/KRLabsOrg/LettuceDetect) (`KRLabsOrg/lettucedect-base-modernbert-en-v1`) | **149M–395M** *(ModernBERT, 8K)* | **MIT** | Pinpoints the exact unsupported **tokens/spans** inside a summary or RAG answer against source evidence |
| **Answer-Level Factual Consistency** | [**Vectara HHEM-2.1-Open**](https://huggingface.co/vectara/hallucination_evaluation_model) | Compact DeBERTaV3 NLI | Open community weights | Outputs a calibrated groundedness score for `(premise, summary)` pairs in automated QA gates |

---

## 4. Local Guardrails: Unified Encoders vs. Generative Judges

```mermaid
flowchart LR
    IN["User Input"] --> L1["Layer 1: Unified Encoder Guardrail\nGLiNER Guard / Prompt Guard\n(140M–300M, ONNX CPU < 30ms)"]
    L1 -->|"PII Detected"| MASK["Auto-Redact / Mask Entities"]
    L1 -->|"Prompt Injection / Jailbreak"| BLOCK["Block Immediately"]
    L1 -->|"Clean"| MAIN["Primary Local SLM"]
    MAIN --> L2["Optional Layer 2: Deep Audit\nShieldGemma / Llama Guard"]
    L2 --> OUT["Safe Response"]
```

* **Ultra-Fast Input Gateways ([`Llama Prompt Guard 2`](https://huggingface.co/meta-llama) `22M / 86M` & `GLiNER Guard` `140M–300M`)**: `Prompt Guard 2` (DeBERTa-xsmall / mDeBERTa-base with adversarial-tokenization defenses) stops multilingual prompt injections on CPU in milliseconds; `GLiNER Guard` handles safety, PII masking, and injection in one CPU pass.
* **Agent Tool-Call Risk Judge ([`IBM Granite Guardian`](https://huggingface.co/ibm-granite) `2B / 3B / 8B`)**: Inspects mid-trajectory agent tool calls for parameter hallucinations and supports Bring-Your-Own-Criteria (BYOC) enterprise policies.
* **Generative Multi-Turn Judges ([`ShieldGemma`](https://huggingface.co/google) `2B/9B`, [`Llama Guard`](https://huggingface.co/meta-llama) `3/4`)**: Reserve for selective multi-turn policy verification or asynchronous high-risk auditing.

---

## 5. GUI Computer-Use Agents & Time-Series Forecasting Models

Beyond code and JSON APIs, two high-ROI vertical small-model categories run smoothly on consumer hardware:

### A. GUI Computer-Use Agents (Direct Screen-to-Action)
Unlike brittle DOM/coordinate RPA scripts, compact **GUI Vision-Language-Action (VLA)** models read raw desktop/mobile screenshots and output click coordinates, keystrokes, or swipes directly:

| GUI Agent Model | Source | Scale & VRAM | License | Key Strengths |
| :--- | :--- | :---: | :--- | :--- |
| **UI-TARS** (ByteDance) | [GitHub](https://github.com/bytedance/UI-TARS) / [HF](https://huggingface.co/ByteDance-Seed) | `2B` (~2GB) / `7B` (~5–8GB) | **Apache 2.0** | Native OS/web/mobile agent on Qwen2-VL; lightweight SOTA on OSWorld & VisualWebBench, practical on 8GB consumer GPUs |
| **ShowUI (`ShowUI-2B`)** | [GitHub](https://github.com/showlab/ShowUI) / [HF](https://huggingface.co/showlab/ShowUI-2B) | **`2B`** (~2–3GB) | Open-Source | Edge-oriented UI element grounding & clicking using UI-Guided Visual Token Selection for low latency |

> [!TIP]
> **Sandboxing rule**: Always run local GUI agents inside an isolated VM/container or dedicated OS profile, with human confirmation required before destructive actions (file deletion, payments, external sends).

### B. Zero-Shot Time-Series Forecasting Models
For demand forecasting, server traffic capacity planning, energy loads, and telemetry, avoid feeding raw numeric arrays into chat LLMs—use compact purpose-built time-series foundation models:

| Time-Series Model | Source | Params | Memory | License | Key Highlights |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **Chronos-2** (Amazon Science) | [GitHub](https://github.com/amazon-science/chronos-forecasting) / [HF](https://huggingface.co/amazon/chronos-2) | **~120M** | **< 1GB (CPU/GPU)** | **Apache 2.0** | Encoder-only universal forecaster supporting **univariate, multivariate, and exogenous covariates**; top tier on `fev-bench` & `GIFT-Eval`, unrestricted commercial self-hosting |
| **TimesFM (`2.5` / `3.0`)** (Google Research) | [GitHub](https://github.com/google-research/timesfm) / [HF](https://huggingface.co/google) | ~200M–500M | 1–2GB | **⚠️ Split License**: `2.5` is Apache 2.0; **`3.0` is commercial inside Google Cloud BigQuery ML only, non-commercial for self-hosted weights** | Strong long-horizon decoder forecaster; for self-hosted commercial production choose **`Chronos-2`** or **`TimesFM 2.5`** |

### C. Tabular Foundation Models (CSV / Excel / Structured DB Prediction)
For credit scoring, churn prediction, pricing regression, and tabular analytics, never feed CSV tables into chat LLMs—use compact **Tabular In-Context Learning** foundation models that rival tuned XGBoost in seconds without manual hyperparameter sweeps:

| Tabular Model | Source | Hardware | License | Strengths & Commercial Notes |
| :--- | :--- | :---: | :--- | :--- |
| **TabICL / TabICLv2** (Inria) | [GitHub](https://github.com/soda-inria/tabicl) / [HF](https://huggingface.co/jingang/TabICL) | Light GPU / CPU | **BSD-3-Clause** *(permissive commercial)* | Scales cleanly to tens of thousands of rows; **safest open commercial choice** for self-hosted tabular ML |
| **TabPFN (`v2` / `v2.5`)** (Prior Labs) | [GitHub](https://github.com/PriorLabs/TabPFN) / [HF](https://huggingface.co/Prior-Labs/TabPFN-v2-clf) | Light GPU / CPU | **⚠️ Split License**: Apache 2.0 code; **v2.5+ weights carry Prior Labs non-commercial/custom terms** | Outstanding small-to-medium tabular accuracy; verify weight license before commercial deployment or default to **`TabICL`** |

---

Continue to [**Part 6: Vision Understanding, Document OCR, CV Toolbox & Local Image/Video Generation**](./06-vision-ocr-and-image-generation-models.md).
