---
title: "第 8 篇：多模型协同编排、显存调度、压测验收与场景一键配单"
description: "把基座与各类垂直小模型整合成稳定不 OOM 的本地系统：四档硬件常驻方案、llama-swap + TEI 完整编排配置、Compound AI 架构与脱敏云端兜底、6 项压测验收清单及 5 大场景一键配单。"
pubDate: 2026-12-06
category: "AI 与模型"
tags: ["AI", "SLM", "架构设计", "RAG", "Strata", "Ollama", "vLLM", "llama-swap", "本地部署"]
topic: "local-small-models"
topicTitle: "本地部署 AI 小模型从入门到实战"
topicDescription: "零基础也能看懂的本地 AI 完整指南（共 11 篇）：先厘清本地部署与官方 API/中转站/大模型厂商的取舍，再讲透全平台推理基座（含移动端 MNN）、量化命名规则与 5 分钟 MVP 实测，随后按 12 大功能建立小模型索引与逐一深度评测，最后附多模型编排、术语词典、可下载图文/音频的自测题库与消费级显卡 LoRA 微调导出实战。"
topicOrder: 8
---

# 第 8 篇：多模型协同编排、显存调度、压测验收与场景一键配单

> **中文** | [English](../../../en/topics/local-small-models/08-multi-model-pipelines-and-production.md)

挑完各个功能的最佳小模型后，真正的落地难题是：**单台电脑或单张 8GB–24GB 显卡，如何让 5–6 个小模型和平共处、不爆显存（OOM）、不频繁卡顿，且具备压测验收标准？**

---

## 一、四档硬件的多模型常驻分工方案

| 硬件档位 | 可用内存 / 显存 | CPU 常驻层（ONNX / TEI / sherpa-onnx） | GPU / 统一内存主力层 | 弹性/按需唤醒层 |
| :--- | :--- | :--- | :--- | :--- |
| **1. 轻薄本 / 纯 CPU** | 8GB–16GB RAM | `GLiNER Guard` + `ModernBERT` + `SenseVoice Small` + `Kokoro-82M` | `Qwen3.5-2B/4B`（Q6/Q8）或 `Phi-4-mini` | `HY-MT 1.8B`（用完卸载） |
| **2. 8GB 独显游戏本** | 8GB VRAM + 16–32GB RAM | `BGE-M3` + `ModernBERT Reranker (149M)` + `GLiNER` | `Qwen3.5-4B/9B` 或 `Ministral 3 8B`（Q4_K_M） | `PaddleOCR-VL (0.9B)` / `FLUX.2 Klein`（生图按需切换） |
| **3. 进阶独显 / 24GB Mac** | 12–24GB VRAM + 48–64GB RAM（或 24GB 统一内存） | `GLiNER Guard` + `ModernBERT` + `SenseVoice` | 24GB 卡：`Qwen3-30B-A3B` / `Devstral Small 24B`<br>12–16GB 卡：**`Strata`** 分层卸载大 MoE | `MiniCPM-OCR` / `CosyVoice` / `Z-Image-Turbo` |
| **4. 工作站 / Mac Studio** | 32GB–64GB+ 统一内存 / 多卡 | 独立 `TEI` 向量与重排微服务 | `MLX` / `vLLM` / `SGLang` 全栈常驻 | 零冷启动切换 |

---

## 二、可复制落地：单机 `llama-swap`（GPU 热切换）+ `TEI`（CPU RAG）编排

用 [`llama-swap`](https://github.com/mostlygeek/llama-swap) 接管 GPU 模型按需启停（空闲自动释放显存），用 CPU 侧 `TEI` 常驻检索重排：

```yaml
# llama-swap.yaml — 按请求 model 名自动热切换 GPU 模型
healthCheckTimeout: 120
models:
  "qwen3.5-9b":
    ttl: 300
    cmd: >
      llama-server -m /models/Qwen3.5-9B-Q4_K_M.gguf
      --port ${PORT} --ctx-size 32768 --jinja --flash-attn on
      -ctk q8_0 -ctv q8_0 -ngl 99
  "ministral-3-8b":
    ttl: 300
    cmd: >
      llama-server -m /models/Ministral-3-8B-Instruct-Q4_K_M.gguf
      --port ${PORT} --ctx-size 32768 --jinja --flash-attn on
      -ctk q8_0 -ctv q8_0 -ngl 99
  "paddleocr-vl":
    ttl: 120
    cmd: >
      llama-server -m /models/PaddleOCR-VL-0.9B-Q8_0.gguf
      --port ${PORT} --mmproj /models/PaddleOCR-VL-mmproj-f16.gguf -ngl 99
```

```yaml
# docker-compose.yml — CPU 侧常驻 RAG 向量与重排微服务
services:
  tei-embed:
    image: ghcr.io/huggingface/text-embeddings-inference:cpu-latest
    ports: ["8081:80"]
    volumes: ["./hf-cache:/data"]
    command: ["--model-id", "BAAI/bge-m3", "--max-client-batch-size", "32"]
  tei-rerank:
    image: ghcr.io/huggingface/text-embeddings-inference:cpu-latest
    ports: ["8082:80"]
    volumes: ["./hf-cache:/data"]
    command: ["--model-id", "Alibaba-NLP/gte-reranker-modernbert-base"]
```

---

## 三、本地优先复合 AI（Compound AI）+ 脱敏免费云端兜底架构

```mermaid
flowchart LR
    U["用户输入 (文本 / PDF / 语音)"] --> PRE{"多模态入口"}
    PRE -->|"PDF / 扫描件"| OCR["PaddleOCR-VL (0.9B) / MiniCPM-OCR\n(按需加载)"]
    PRE -->|"音频输入"| ASR["SenseVoice Small / Parakeet\n(sherpa-onnx CPU)"]
    PRE -->|"纯文本"| G["入站安全护栏\nGLiNER Guard (140M, CPU)"]

    OCR --> EMB["向量入库\nBGE-M3 / Qwen3-Embedding\n(TEI CPU)"]
    ASR --> G

    G -->|"PII 脱敏 / 放行"| ROUTE["意图路由 & 抽取\nModernBERT / GLiNER (CPU)"]
    ROUTE -->|"知识库问答"| RET["BGE-M3 + ModernBERT Reranker"]
    ROUTE -->|"工具/API 调用"| FC["Ministral 3 / Granite 4.0\n(JSON Schema 约束)"]
    ROUTE -->|"翻译"| MT["HY-MT 1.8B"]
    ROUTE -->|"生图"| IMG["FLUX.2 Klein / Z-Image-Turbo"]
    ROUTE -->|"仓库级编码"| CODE["Devstral Small 24B / Strata MoE"]

    RET & FC --> SLM["综合生成与推理\nQwen3.5-9B / Gemma 4 E4B / Phi-4-mini"]
    SLM -->|"可选语音播报"| TTS["Kokoro-82M / CosyVoice"]
    SLM --> OUT["最终响应 (90%+ 本地零成本闭环)"]
```

* **90% 常规、批量与隐私任务**：100% 本地闭环，零账单、零出域；
* **10% 超难长程任务**：由 `GLiNER Guard` 自动脱敏 PII 后，按需路由至免费云端旗舰模型 API 兜底（免费额度见 [免费 AI API、向量库与 GPU 算力指南](../../dev/free-ai-api-guide.md)；本地链路监控见 [开源可观测性平台与轻量 npm 包选型指南](../../posts/open-source-observability-guide.md)）。

---

## 四、上线前 6 项压测清单与 5 大场景一键配单

建议用 [`promptfoo`](https://github.com/promptfoo/promptfoo) 或 [`DeepEval`](https://github.com/confident-ai/deepeval) 跑通以下 6 项基线：
1. **TTFT（首字延迟）**：补全 `< 150ms`、对话 `< 800ms`、编码器 `< 50ms`；
2. **吞吐（tok/s）**：交互阅读 `>= 20 tok/s`；
3. **并发 OOM 余量**：峰值并发 × 目标上下文下显存剩余 `>= 10%`；
4. **结构化 JSON 合法率**：200 条真实样本 **100% 可解析**、字段准确 `>= 95%`；
5. **长文本召回率（NIAH）**：目标上下文内关键信息召回 `>= 90%`；
6. **护栏误杀率**：注入拦截 `>= 95%` 且正常业务误杀 `< 2%`。

| 你的场景与设备 | 推荐基座组合 | 一键抄作业模型配单 |
| :--- | :--- | :--- |
| **1. 苹果 Mac 开发者（16–32GB）** | `MLX` + `Ollama` + `sherpa-onnx` | `Qwen3.5-9B` + `Qwen2.5-Coder-7B` + `BGE-M3` + `SenseVoice Small` |
| **2. 8GB 独显游戏本独立开发** | `llama-server` + `llama-swap` + CPU `ONNX` + `ComfyUI` | `Qwen3.5-4B (Q6_K)` + `PaddleOCR-VL` + `FLUX.2 Klein (4B)` + CPU `GLiNER`/`BGE-M3` |
| **3. 12–16GB 卡 + 64GB 内存编码站** | **`Strata`** + `Ollama` | `Strata` 分层跑大 MoE 接 Claude Code + `Qwen2.5-Coder-1.5B` 做 Tab 补全 |
| **4. 小微团队 24GB 服务器** | `vLLM` / `SGLang` + CPU `TEI` | `Qwen3-30B-A3B` / `Ministral 3 14B` + `MiniCPM-OCR` + `TEI (BGE-M3 + ModernBERT)` + `GLiNER Guard` |
| **5. 手机端 / 纯前端零服务器应用** | **手机 `MNN` / `LiteRT-LM`** 或 **浏览器 `WebLLM`** | `Qwen3.5-0.8B/2B` / `Gemma 4 E2B` / `FunctionGemma (270M)` + `Moonshine` + `SmolVLM` |
| **6. 本地全自动会议纪要管线（8GB 显卡）** | `ONNX` (CPU) + `llama-server` | `Silero VAD` → `DeepFilterNet3` 降噪 → `3D-Speaker` 说话人分离 → `SenseVoice Small` 转写 → `Qwen3.5-4B` 结构化纪要 → `LettuceDetect` 幻觉核验 |
| **7. 电商/自媒体视觉批处理管线（8GB 显卡）** | `ComfyUI (--lowvram)` + `IOPaint` | `BEN3` 像素级抠图 → `LaMa` 去水印/路人 → `Real-ESRGAN` 4 倍超分 → `Z-Image-Turbo` 换场景与中英文海报排版 |

### 两大新高频生产流水线拓扑速览

```mermaid
flowchart LR
    subgraph MEET["蓝图 6：离线会议纪要流水线（全本地零外传）"]
        A1["会议录音"] --> A2["Silero VAD +\nDeepFilterNet3 降噪"]
        A2 --> A3["3D-Speaker\n说话人分离"]
        A3 --> A4["SenseVoice Small\n极速转写"]
        A4 --> A5["Qwen3.5-4B\nJSON 行动项纪要"]
        A5 --> A6["LettuceDetect\n逐词幻觉核验"]
    end

    subgraph ECOM["蓝图 7：电商视觉批处理流水线（8GB 卡）"]
        B1["商品原图"] --> B2["BEN3\n发丝级透明抠图"]
        B2 --> B3["LaMa (IOPaint)\n无痕去水印/杂物"]
        B3 --> B4["Real-ESRGAN\n4x 清晰化超分"]
        B4 --> B5["Z-Image-Turbo\n换背景 + 双语海报"]
    end
```

---

如果你在阅读前几篇时对某些缩写和概念还不熟，接下来先看 [**第 9 篇：常用术语词典与高频避坑 FAQ**](./09-glossary-and-faq.md)；如果想拿现成图文/音频自测或亲手微调自己的专属小模型，可继续阅读 [**第 10 篇：实战自测题库**](./10-benchmark-test-suite.md) 与 [**第 11 篇：消费级显卡本地微调（LoRA）与 GGUF/MNN 导出实战**](./11-local-finetuning-lora-and-export.md)。
