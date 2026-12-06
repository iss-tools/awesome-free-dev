---
title: "Part 11: Local LoRA Fine-Tuning (Unsloth / LLaMA-Factory) & GGUF/MNN Export"
description: "Turn a general 4B/8B small model into a domain specialist on a single consumer GPU: Prompt vs. RAG vs. Fine-Tuning rules, preparing 300–1,000 distilled JSONL samples, Unsloth QLoRA with 1-line save_pretrained_gguf into Ollama, LLaMA-Factory zero-code WebUI, and MNN mobile export."
pubDate: 2026-12-06
category: "AI & Models"
tags: ["AI", "SLM", "LoRA", "QLoRA", "Unsloth", "LLaMA-Factory", "Fine-Tuning", "GGUF", "MNN", "Local LLM"]
topic: "local-small-models"
topicTitle: "Local Small AI Models: From Zero to Production"
topicDescription: "A complete 12-part beginner-to-production handbook for local AI: local vs. official APIs & relays; full-platform runtimes (including mobile MNN & CPU-only deployment), unified quantization, 5-minute MVP demo; a 12-domain small-model catalog & benchmarks; multi-model orchestration, glossary, downloadable benchmark assets, and consumer-GPU LoRA fine-tuning."
topicOrder: 11
---

# Part 11: Local LoRA Fine-Tuning (Unsloth / LLaMA-Factory) & GGUF/MNN Export

> [中文](../../../zh/topics/local-small-models/11-local-finetuning-lora-and-export.md) | **English**

When an off-the-shelf 4B/8B model plateaus around 75–85% on your domain tasks in [Part 10](./10-benchmark-test-suite.md)—such as internal API routing, proprietary contract JSON extraction, brand-voice support, or specialized SQL—**local QLoRA fine-tuning** turns a compact open model into a domain specialist that rivals frontier cloud APIs at zero per-token cost.

---

## 1. Prompt vs. RAG vs. Fine-Tuning: When to Actually Fine-Tune

* **Use Local RAG ([Part 7](./07-rag-translation-and-speech-models.md))** whenever the gap is **changing factual knowledge** (pricing tables, new product docs, live ticket records). Fine-tuning facts goes stale immediately and increases hallucination.
* **Use Prompting + Constrained `json_schema` ([Part 5](./05-coding-tools-and-extraction-models.md))** when the model only misses formatting or occasional edge rules.
* **Use Local LoRA / QLoRA (this chapter)** to teach **consistent style, strict schemas, routing habits, specialized SQL dialects, or compressing a 2,000-token system prompt into the weights** using just 300–1,000 curated examples.

```mermaid
flowchart LR
    DATA["1. 300–1,000 Curated JSONL Samples\n(Real logs / cloud distillation + review)"] --> TRAIN["2. Consumer-GPU QLoRA\nUnsloth (fast code) or\nLLaMA-Factory (WebUI)"]
    TRAIN --> MERGE["3. Merge & Quantize\nGGUF (Q4_K_M / Q6_K) or MNN"]
    MERGE --> DEPLOY["4. Ship Locally\nOllama / llama-server / Mobile MNN"]
    DEPLOY --> EVAL["5. Regression Eval\nPart 10 + Held-Out Validation Set"]
```

---

## 2. Data Preparation & Synthetic Distillation

Quality beats volume: **300 cleanly reviewed examples beat 10,000 noisy rows**. A proven cold-start loop is to take real (PII-redacted) inputs, distill draft outputs from a frontier cloud model, human-verify edge cases (holding out 10% for validation), and mix in **5–10% general instruction examples** to prevent catastrophic forgetting:

```json
{"messages": [{"role": "system", "content": "Extract support ticket fields as strict JSON only."}, {"role": "user", "content": "Order OD-9921 is 3 days late—refund my $299 now!"}, {"role": "assistant", "content": "{\"intent\":\"refund\",\"order_id\":\"OD-9921\",\"amount_usd\":299,\"urgent\":true}"}]}
```

---

## 3. Consumer GPU VRAM Requirements (Unsloth 4-bit QLoRA)

Custom CUDA kernels in [**Unsloth**](https://github.com/unslothai/unsloth) cut training VRAM by **~70–80%** compared to naive FP16 LoRA:

| Base Model Scale | Method | Estimated Peak VRAM (`seq_len=2048`) | Consumer GPU Tier | Typical Time (500 rows × 3 epochs) |
| :--- | :--- | :---: | :--- | :---: |
| **`1.5B – 4B`** (`Qwen3.5-4B` / `Phi-4-mini`) | **Unsloth 4-bit QLoRA** | **~6GB – 9GB** | RTX 3060 / 4060 (8GB–12GB) | **5–12 min** |
| **`7B – 9B`** (`Qwen3.5-9B` / `Ministral 3 8B`) | **Unsloth 4-bit QLoRA** | **~10GB – 14GB** | RTX 4070 / 4080 / 3090 (12GB–24GB) | **15–30 min** |
| **`14B`** (`Phi-4 14B` / `Ministral 3 14B`) | **Unsloth 4-bit QLoRA** | **~16GB – 20GB** | RTX 3090 / 4090 (24GB) | **30–50 min** |

*Apple Silicon Mac tip*: Without NVIDIA CUDA, run native Metal LoRA directly on 16GB–32GB Unified Memory using Apple's **`mlx-lm` (`mlx_lm.lora`)**.

---

## 4. Path A (Fastest Code Workflow): `Unsloth` + 1-Line `save_pretrained_gguf`

```python
# pip install unsloth datasets trl
from unsloth import FastLanguageModel
from datasets import load_dataset
from trl import SFTTrainer, SFTConfig

model, tokenizer = FastLanguageModel.from_pretrained(
    model_name="unsloth/Qwen2.5-3B-Instruct-bnb-4bit",  # swap for Qwen3 / Qwen3.5 4B/8B
    max_seq_length=2048,
    load_in_4bit=True,
)

model = FastLanguageModel.get_peft_model(
    model,
    r=16,
    lora_alpha=16,
    lora_dropout=0,
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj", "gate_proj", "up_proj", "down_proj"],
    use_gradient_checkpointing="unsloth",
)

dataset = load_dataset("json", data_files="train.jsonl", split="train")
dataset = dataset.map(
    lambda x: {"text": tokenizer.apply_chat_template(x["messages"], tokenize=False)},
)

trainer = SFTTrainer(
    model=model,
    tokenizer=tokenizer,
    train_dataset=dataset,
    args=SFTConfig(
        dataset_text_field="text",
        per_device_train_batch_size=2,
        gradient_accumulation_steps=4,
        num_train_epochs=3,
        learning_rate=2e-4,
        output_dir="./outputs",
        logging_steps=10,
    ),
)
trainer.train()

# Merge LoRA and export directly to GGUF (Q6_K/Q8_0 for <=4B; Q4_K_M for 7B–9B)
model.save_pretrained_gguf("./my_domain_slm_gguf", tokenizer, quantization_method="q6_k")
```

Load straight into **Ollama** with a 3-line `Modelfile`:
```dockerfile
FROM ./my_domain_slm_gguf/unsloth.Q6_K.gguf
PARAMETER temperature 0.1
SYSTEM "Extract support ticket fields as strict JSON only."
```
```bash
ollama create my-ticket-slm -f Modelfile
ollama run my-ticket-slm "Order OD-5512 arrived missing a cable—please reship."
```

---

## 5. Path B (Zero-Code WebUI & Mobile MNN Packaging)

* **[`LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory)** (**Apache 2.0**): Launch a visual WebUI (`llamafactory-cli webui` at `http://localhost:7860`) supporting 100+ open models, SFT/DPO, optional Unsloth acceleration, and merged-weight export.
* **Mobile Packaging via [Alibaba MNN](https://github.com/alibaba/MNN)**: Export a merged 16-bit Hugging Face checkpoint (`save_pretrained_merged`) and quantize it for offline Android/iOS deployment:
```bash
python MNN/transformers/llm/export/llmexport.py \
  --path ./my_merged_hf_model --export mnn \
  --quant_bit 4 --quant_block 64 --dst_path ./my_mobile_slm_mnn
```

---

## 6. Three Pre-Production Fine-Tuning Guardrails

1. **License Inheritance**: Your fine-tuned weights inherit the **base model's license** (prefer Apache 2.0 / MIT bases like `Qwen3/3.5`, `Gemma 4`, `Phi-4`, or `Ministral 3` for commercial apps) and check each training framework's current `LICENSE` file (`LLaMA-Factory` is Apache 2.0; `Unsloth` uses tiered open/commercial terms).
2. **Prevent Overfitting**: Never leak validation items into training; if train loss drops below `0.05` while validation accuracy degrades, reduce `num_train_epochs` to 1–2 or lower learning rate to `1e-4`.
3. **Blind Regression Check**: Score the fine-tuned GGUF head-to-head against the un-tuned base on [Part 10](./10-benchmark-test-suite.md) and your held-out business test set before shipping.

---

Running on a **GPU-free laptop, mini-PC, or Linux VPS**? Finish with [**Part 12: CPU-Only Local AI Deployment Playbook**](./12-cpu-only-local-deployment-guide.md), or revisit the [12-Domain Directory (Part 3)](./03-model-directory-by-function.md) and [Hands-On Test Suite (Part 10)](./10-benchmark-test-suite.md).
