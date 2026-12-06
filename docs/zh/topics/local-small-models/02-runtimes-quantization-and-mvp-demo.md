---
title: "第 2 篇：本地部署基座全解析（含移动端 MNN）、量化版本统一说明与 5 分钟 MVP 实测"
description: "手把手选定本地推理基座：覆盖桌面（Ollama/LM Studio/llama.cpp/MLX）、大 MoE 分层（Strata/KTransformers）、高并发 GPU（vLLM/SGLang）、移动端（MNN/ExecuTorch/LiteRT-LM/MLC-LLM/PocketPal）、浏览器 WebGPU 与专用引擎；统一讲透所有量化版本命名，并附 5 分钟可测 MVP Demo。"
pubDate: 2026-12-06
category: "AI 与模型"
tags: ["AI", "本地部署", "llama.cpp", "Ollama", "LM Studio", "vLLM", "Strata", "MNN", "量化", "WebGPU"]
topic: "local-small-models"
topicTitle: "本地部署 AI 小模型从入门到实战"
topicDescription: "零基础也能看懂的本地 AI 完整指南（共 11 篇）：先厘清本地部署与官方 API/中转站/大模型厂商的取舍，再讲透全平台推理基座（含移动端 MNN）、量化命名规则与 5 分钟 MVP 实测，随后按 12 大功能建立小模型索引与逐一深度评测，最后附多模型编排、术语词典、可下载图文/音频的自测题库与消费级显卡 LoRA 微调导出实战。"
topicOrder: 2
---

# 第 2 篇：本地部署基座全解析（含移动端 MNN）、量化版本统一说明与 5 分钟 MVP 实测

> **中文** | [English](../../../en/topics/local-small-models/02-runtimes-quantization-and-mvp-demo.md)

确定要本地部署后，别急着一头扎进海量模型列表。你需要先完成三件“地基工程”：
1. **选对推理基座**（电脑、Mac、服务器、手机端、浏览器各用什么软件跑模型）；
2. **看懂量化版本命名**（为什么同一个模型在下载页有 `Q4_K_M`、`Q8_0`、`IQ4_XS`、`FP8`、`MNN Int4` 等十几个版本，到底该下哪个）；
3. **5 分钟跑通一个 MVP Demo**（先亲手在自己电脑/手机上跑起来并测通接口，建立直观体感）。

---

## 一、全平台本地推理基座全景对比

用大白话理解：**模型文件就像视频文件（MP4/MKV），推理基座就是播放器（VLC/PotPlayer）**。不同设备和模型类型，需要匹配对应的“播放器”。

```mermaid
flowchart TD
    START["你要在哪里跑本地模型?"] --> ENV{"目标运行平台与任务类型"}

    ENV -->|"个人电脑 / 笔记本\n(小白 & 开发者日常)"| PC["Ollama (命令行/后台服务)\nLM Studio (可视化桌面软件)\nllama.cpp + llama-swap (极客/嵌入)"]
    ENV -->|"苹果 Mac (M1–M5 芯片)"| MAC["MLX (mlx-lm / mlx-vlm)\n吃满统一内存带宽"]
    ENV -->|"12–16GB 游戏显卡 + 64GB 内存\n越级跑超大 MoE"| MOE["Strata (VRAM+RAM+NVMe 三级卸载)\nKTransformers (超大内存工作站)"]
    ENV -->|"团队服务器 / 多人高并发 GPU"| SRV["vLLM (通用吞吐)\nSGLang (多轮 Agent 前缀复用)\nDocker Model Runner / Ramalama"]
    ENV -->|"手机 / 嵌入式端侧\n(Android / iOS)"| MOB["Alibaba MNN (MNN-LLM)\nMeta ExecuTorch / Google LiteRT-LM\nMLC-LLM / PocketPal AI (小白 App)"]
    ENV -->|"纯网页零后端 (<= 3B)"| WEB["WebLLM / Transformers.js\n(浏览器 WebGPU + OPFS 缓存)"]
    ENV -->|"非自回归专用模型\n(OCR/RAG/NER/语音/生图)"| SPEC["ONNX Runtime / TEI / sherpa-onnx\nComfyUI / stable-diffusion.cpp (生图)"]
```

### 1. 电脑、服务器与浏览器端基座速查表

| 基座方案 | 适用平台 | 模型格式 | 适合人群与核心定位 | 开源协议 |
| :--- | :--- | :--- | :--- | :--- |
| [**`LM Studio`**](https://lmstudio.ai/) | Win / Mac / Linux | GGUF / MLX | **非开发人员与小白首选**：纯图形界面搜模型、自动标出本机能不能跑、一键开本地 API | 闭源（个人/内部免费） |
| [**`Ollama`**](https://github.com/ollama/ollama) | Win / Mac / Linux | GGUF | **开发者默认首选**：一条命令下载运行、空闲自动释放显存、生态接入率第一 | MIT |
| [**`llama.cpp`**](https://github.com/ggml-org/llama.cpp) / [**`ik_llama.cpp`**](https://github.com/ikawrakow/ik_llama.cpp) | 全平台 CPU/GPU | **GGUF / IQK** | 底层 C/C++ 心脏；零 Python 依赖、原生 GBNF 语法约束与 KV Cache 量化（配合 [**`llama-swap`**](https://github.com/mostlygeek/llama-swap) 可自动热切换多模型） | MIT |
| [**`MLX`**](https://github.com/ml-explore/mlx) | **Apple Silicon Mac** | **MLX** | 苹果官方框架（`mlx-lm`/`mlx-vlm`），零拷贝吃满统一内存，Mac 上通常比 GGUF 快 15%–35% | MIT |
| [**`Strata`**](https://github.com/Niko1221/Strata) / [**`KTransformers`**](https://github.com/kvcache-ai/ktransformers) | 12–16GB 独显 + 大内存 | 分层 MoE / GGUF | **越级跑大 MoE 神器**：`Strata` 支持 **VRAM+RAM+NVMe 三级卸载**、投机解码与 OpenAI/Anthropic 双协议（直连 Claude Code）；`KTransformers` 主攻百亿级大内存工作站 | 开源 / Apache 2.0 |
| [**`vLLM`**](https://github.com/vllm-project/vllm) / [**`SGLang`**](https://github.com/sgl-project/sglang) | Linux NVIDIA/AMD GPU | Safetensors / FP8 / AWQ | **团队多人高并发生产服务**：`vLLM` 凭 PagedAttention 稳居吞吐标杆；`SGLang` 凭 RadixAttention 加速多轮 Agent 与前缀复用 | Apache 2.0 |
| [**`Docker Model Runner`**](https://docs.docker.com/ai/model-runner/) / [**`Ramalama`**](https://github.com/containers/ramalama) | Docker / Podman | **OCI 制品** / GGUF | 后端 DevOps 友好：把模型像容器镜像一样放进 `docker-compose.yml` 管理 | Apache 2.0 / Docker |
| [**`WebLLM`**](https://github.com/mlc-ai/web-llm) / [**`Transformers.js`**](https://github.com/huggingface/transformers.js) | 现代浏览器 WebGPU | MLC / ONNX | **零服务器纯前端 AI**：在用户浏览器 Web Worker 内跑 `<= 3B` 模型 + OPFS 本地缓存 | Apache 2.0 |
| [**`ONNX Runtime`**](https://github.com/microsoft/onnxruntime) / [**`TEI`**](https://github.com/huggingface/text-embeddings-inference) / [**`sherpa-onnx`**](https://github.com/k2-fsa/sherpa-onnx) | 全平台 CPU/GPU | ONNX / Safetensors | **专用非自回归小模型底座**：专跑 Embedding、Reranker、GLiNER、ModernBERT、护栏、ASR/TTS，纯 CPU 毫秒级 | MIT / Apache 2.0 |
| [**`ComfyUI`**](https://github.com/comfyanonymous/ComfyUI) / [**`stable-diffusion.cpp`**](https://github.com/leejet/stable-diffusion.cpp) | Win / Mac / Linux | Safetensors / GGUF | **本地生图底座**：支持 `--lowvram` 与 `ComfyUI-GGUF`，让 8GB 显卡流畅跑 FLUX / Z-Image / SANA | GPL-3.0 / MIT |

---

### 2. 移动端与端侧推理基座专场（Android / iOS / 嵌入式）

想把小模型直接塞进手机 App 里彻底离线运行（如离线翻译、隐私笔记、语音唤醒），需要专门针对 ARM CPU、移动 GPU（Metal/Vulkan/OpenCL）和手机 NPU 优化的移动端基座：

| 移动端基座 | 出品方 / GitHub | 模型格式 | 硬件加速支持 | 核心定位与优势 | 适用场景与注意 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [**Alibaba MNN (`MNN-LLM`)**](https://github.com/alibaba/MNN) | 阿里巴巴 | `.mnn`（Int4/Int8） | ARM CPU、iOS Metal、OpenCL、Vulkan、NPU | **国内最成熟的轻量端侧全栈引擎**（CV + LLM 一体化），包体积小、内存控制极佳，对 Qwen 等国产小模型适配速度最快，官方自带 MNN Chat 演示 App | 适合国内 Android/iOS 原生 App 集成，兼顾视觉与对话；英文社区资料相对偏少 |
| [**Meta ExecuTorch**](https://github.com/pytorch/executorch) | Meta (PyTorch) | `.pte` | CPU、GPU、**高通骁龙 NPU (QNN)**、Apple CoreML | PyTorch 原生端侧导出管线（WhatsApp/Instagram 生产验证），在旗舰安卓高通 NPU 上速度表现顶尖 | 适合已有 PyTorch 研发体系、重度追求骁龙 NPU 极致能效的 App |
| [**Google LiteRT-LM**](https://github.com/google-ai-edge/LiteRT-LM) | Google AI Edge | `.litertlm` | CPU、GPU、Android NPU / Google TPU | TFLite 演进的新一代端侧大模型编排层，**原生支持文本+视觉+音频多模态与端侧工具调用约束解码** | 搭配 **Gemma 4 E2B/E4B**、**FunctionGemma** 的官方最佳拍档 |
| [**MLC-LLM**](https://github.com/mlc-ai/mlc-llm) | Apache TVM 社区 | TVM 编译库 | CPU、Metal、Vulkan、WebGPU、移动 NPU | 一次编译跨 iOS / Android / 浏览器（WebLLM）/ 桌面，内置分页 KV Cache | 跨端统一编译能力强，但本地搭建 TVM 编译工具链学习曲线较陡 |
| [**PocketPal AI**](https://github.com/a-ghorbani/pocketpal-ai) | 开源社区（非 SDK） | **GGUF**（基于 `llama.rn`） | 手机 CPU、iOS Metal | **手机端小白开箱即用 App**！直接在手机上搜 Hugging Face 的 GGUF 小模型下载离线聊天，零代码门槛 | 适合非开发人员手机体验，或开发者快速实测某款 GGUF 模型在真机上的速度与发热 |

### 3. 主流基座实测吞吐参考（Tokens/sec，8B 级与移动端 1B–3B）

不同硬件下各推理基座的实际吐字速度（TPS，数值越高越丝滑；注：受具体模型、上下文长度与驱动版本影响存在合理浮动）：

| 测试硬件平台 | 推理基座 | 测试口径参考 | 典型吞吐区间（tok/s） | 并发扩展能力 |
| :--- | :--- | :--- | :---: | :--- |
| **RTX 4090 (24GB VRAM)** | **`vLLM`** | Llama-3.1-8B (FP16) | **~180 – 190** | **极强**（PagedAttention 支撑 50+ 并发） |
| **RTX 4090 (24GB VRAM)** | **`SGLang`** | Llama-3.1-8B (FP16) | **~175 – 185** | **极强**（多轮 Agent / 前缀复用往往反超 vLLM） |
| **RTX 4090 (24GB VRAM)** | **`llama.cpp`** | 8B (FP16 CUDA；Q4 更高) | **~130 – 140** | 基础（单用户低延迟） |
| **RTX 4090 (24GB VRAM)** | **`Ollama`** | 8B (FP16 / Q4_K_M) | **~125 – 135** | 基础（对 `llama.cpp` 封装损耗极小） |
| **Apple M4 Max 统一内存** | **`MLX` (`mlx-lm`)** | 8B (4-bit / 8-bit) | **~45 – 65** | 单机高带宽最优（零 CPU↔GPU 拷贝） |
| **Apple M4 Max 统一内存** | **`llama.cpp` (Metal)** | 8B (Q4_K_M) | **~40 – 55** | 单机次优，跨平台通用 |
| **Apple M4 Max 统一内存** | **`Ollama`** | 8B (Q4_K_M Metal) | **~40 – 45** | 单机开发最省心 |
| **高通骁龙旗舰手机芯片** | **`Alibaba MNN`** | 1B–3B (Int4 移动端) | **~15 – 40** | 端侧单用户（取决于 CPU 多线程与 NPU 委托） |

---

## 二、量化版本统一大白话说明（全专题通用标准）

小白下载模型时最懵的画面：搜一个 `Qwen3.5-4B`，结果出来 `F16`、`Q8_0`、`Q6_K`、`Q5_K_M`、`Q4_K_M`、`IQ4_XS`、`Q2_K`、`AWQ`、`FP8`、`MNN-Int4` 二十几个文件，到底有什么区别？

### 1. 什么是量化（Quantization）？
把模型想象成一张高清原图：
* **原始高精度（`FP16 / BF16`）** = 无损 RAW 原图（每个参数占 16 位 = 2 字节，体积大、显存要求高）；
* **量化（`Q8 / Q4`）** = 高质量压缩的 JPG/WebP（每个参数压到 8 位甚至 4 位，体积缩小 2–4 倍、读取速度翻倍，肉眼几乎看不出画质下降）；
* **过度量化（`Q2 / Q3`）** = 压糊了的马赛克图（体积虽小，但模型开始胡言乱语、漏括号、复读机）。

### 2. 看懂常见后缀命名规则（以最主流的 GGUF 为例）
以 **`Q4_K_M`** 为例拆解每个字母：
* **`Q4`**：平均每个权重用 **4-bit** 存储（数字越大精度越高、体积越大：`Q8 > Q6 > Q5 > Q4 > Q3 > Q2`）。
* **`K`**（K-Quants）：现代分组混合量化技术——对关键层保留更高精度，比老式一刀切的 `Q4_0` 聪明得多。
* **`S / M / L`**：分别代表 Small（偏小略损精度）、Medium（**最均衡甜点**）、Large（偏大更保精度）。
* **`IQ`（Importance Matrix Quants，如 `IQ4_XS`）**：利用校准数据集测出哪些权重最重要，在极低比特下比普通 K 量化保真度更高，但部分老旧 CPU 解码稍慢。
* **`PTQ` vs `QAT`**：绝大多数社区 GGUF 都是训练完再压缩的 **PTQ（训练后量化）**；而官方专门推出的 **QAT（量化感知训练，如 Gemma/Qwen QAT 版）** 在训练阶段就模拟了 4-bit 误差，**同等 4-bit 下精度明显高于普通 Q4，看到官方 QAT 版无脑优先选它！**

### 3. 全平台量化格式与显存占用统一对照表

| 量化版本 | 适配基座 | 单参数约占字节 | 相对 FP16 体积 | 精度表现 | 推荐选型建议 |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **`FP16 / BF16`** | `vLLM` / `PyTorch` | 2.0 B | 100% | 100% 原版无损 | 仅适合显存极富裕或微调训练，消费级本地推理一般不需要 |
| **`FP8`** | `vLLM` / `SGLang`（RTX 40/50 系） | 1.0 B | ~50% | 几乎无损 | 团队 NVIDIA 新卡跑高并发服务的生产首选 |
| **`Q8_0` / `MNN Int8` / `MLX 8-bit`** | `llama.cpp` / `Ollama` / `MNN` / `MLX` | ~1.05 B | ~53% | 几乎无损 | **`<= 4B` 小模型与关键抽取/代码任务首选** |
| **`Q6_K`** | `llama.cpp` / `Ollama` / `LM Studio` | ~0.82 B | ~41% | 极接近无损 | **`3B–4B` 小模型的黄金平衡点**（比 Q4 只多 1GB，聪明不少） |
| **`Q4_K_M` / `Q5_K_M`** | `llama.cpp` / `Ollama` / `LM Studio` | ~0.62–0.72 B | ~31–36% | 极佳性价比 | **`7B–14B` 与 `24B–35B` 万能甜点**，全网下载量最高 |
| **`AWQ` / `GPTQ` (4-bit)** | `vLLM` / `SGLang` | ~0.55 B | ~28% | 优秀 | 面向老一代 NVIDIA GPU（如 RTX 3090/A10）跑 `vLLM` 并发 |
| **`MLX 4-bit` / `MNN Int4`** | Apple `MLX` / 手机 `MNN` | ~0.55 B | ~28% | 优秀 | Mac 统一内存与手机端侧默认首选 |
| **`IQ4_XS`** | `llama.cpp` / `ik_llama.cpp` | ~0.53 B | ~27% | 良好 | 显存卡在临界点（如 24GB 卡硬塞 32B 模型）时的救急压缩 |
| **`Q2_K` / `Q3_K`** | `llama.cpp` | ~0.35–0.45 B | ~18–22% | **严重智商退化** | **对 `<= 9B` 小模型一律禁选！** 极易复读、JSON 报错、代码写错 |

### 4. 显存估算万能公式与速算表

> **显存估算公式**：`所需总显存/内存 ≈ 量化模型权重 + KV Cache（随上下文长度与并发增长） + 运行时开销（约 0.5–1.5GB）`

| 参数规模 | `Q8_0` 权重 | `Q6_K` 权重 | `Q4_K_M` 权重 | 最低设备门槛 |
| :--- | :---: | :---: | :---: | :--- |
| **`0.5B – 1.8B`** | 0.6–2.0 GB | 0.5–1.6 GB | 0.4–1.2 GB | 手机（MNN/PocketPal）/ 浏览器 WebGPU / 任意笔记本 |
| **`3B – 4B`** | 3.5–4.5 GB | 2.8–3.5 GB | 2.2–3.0 GB | 8GB 内存笔记本（建议 Q6/Q8）或 6GB+ 独显 |
| **`7B – 9B`** | 8–10 GB | 6.2–7.8 GB | 4.8–6.5 GB | 8GB–12GB 独显 / 16GB Mac |
| **`12B – 14B`** | 13–15 GB | 10.5–12 GB | 7.5–9.5 GB | 12GB–16GB 独显 / 24GB Mac |
| **`24B – 35B`（含 MoE）** | 26–38 GB | 20–29 GB | 15–22 GB | 24GB 独显 / 32GB Mac；12–16GB 独显用 **`Strata`** 分层卸载 |

* **KV Cache 量化提醒**：当你把上下文拉到 32K–128K 时，对话历史缓存（KV Cache）可能比模型本身还占显存；在 `llama-server`（`-ctk q8_0 -ctv q8_0`）或 `Ollama`（`OLLAMA_KV_CACHE_TYPE=q8_0`）开启 **Q8 KV Cache 量化**，显存直接减半且几乎不掉精度。

---

## 三、5 分钟零门槛 MVP Demo（立即亲手测试！）

不要停留在理论，马上任选下面一条路线，5 分钟在自己设备上跑通第一个本地小模型！

### 路线 A：纯小白 / 非开发人员（零命令行，3 步图形化跑通）
1. **电脑端（推荐 [`LM Studio`](https://lmstudio.ai/)）**：
   * 下载安装 LM Studio → 点击左侧放大镜搜索 **`Qwen3.5-4B`**（8GB 内存电脑选 `Q4_K_M` 或 `Q6_K`；16GB 以上可选 `Qwen3.5-9B`）→ 看界面右侧提示为绿色的 **"Full GPU Offload Possible"** 即表示本机可流畅运行 → 点击 Download → 切到 Chat 标签页加载模型即可断网聊天！
   * 想给其他软件当后端？切到左侧 **Developer** 标签页把开关拨到 **Running**，就会在 `http://127.0.0.1:1234/v1` 开启标准 OpenAI 兼容接口。
2. **手机端（推荐 [`PocketPal AI`](https://github.com/a-ghorbani/pocketpal-ai) 或阿里 MNN Chat）**：
   * 在 App Store / GitHub 安装 PocketPal AI → Models 页搜索下载 `Qwen3.5-0.8B` 或 `Qwen3.5-2B`（`Q4_K_M`，约 1–1.5GB）→ 打开飞行模式，依然能离线秒回！

### 路线 B：开发者命令行 MVP（Ollama 3 步跑通 + 接口实测）

#### 第 1 步：安装并启动 Ollama（带 Flash Attention 与 Q8 KV 缓存优化）
```bash
# macOS / Linux 安装（Windows 直接去 ollama.com 下载安装包）
curl -fsSL https://ollama.com/install.sh | sh

# 开启长上下文显存优化环境变量（可写入 ~/.zshrc 或 ~/.bashrc）
export OLLAMA_FLASH_ATTENTION=1
export OLLAMA_KV_CACHE_TYPE=q8_0
export OLLAMA_KEEP_ALIVE=10m
```

#### 第 2 步：拉取并交互式测试你的第一个全能小模型
```bash
# 轻薄本 / 8GB 显卡首选 4B；16GB Mac / 12GB+ 显卡可换 qwen3.5:9b
ollama run qwen3.5:4b
```
在终端看到 `>>>` 提示符后，直接输入问题测试中文理解、代码生成与响应速度，输入 `/bye` 退出（后台服务会保持运行）。

#### 第 3 步：用 `curl` 验证本地 OpenAI 兼容 API 与结构化 JSON 输出
下面这条命令直接验证你的本地服务是否已经可以被任意程序（Node.js / Python / Continue / Open WebUI）无缝调用：

```bash
curl http://127.0.0.1:11434/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "model": "qwen3.5:4b",
    "temperature": 0.1,
    "messages": [
      {"role": "system", "content": "你是一个信息抽取助手，只返回合法 JSON。"},
      {"role": "user", "content": "把这句话提取成字段：客户王明于2026年12月6日提交了退款申请，金额299元。"}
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

如果终端毫秒级返回了合法的 `{"customer":"王明","date":"2026-12-06","amount":299}`，恭喜你——**你的第一个生产级本地 AI 服务已经跑通了！**

*(进阶：如果希望给非技术同事提供一个像 ChatGPT 一样的本地网页界面，用 Docker 一条命令启动 [**Open WebUI**](https://github.com/open-webui/open-webui) 自动对接上述 Ollama：`docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data --name open-webui ghcr.io/open-webui/open-webui:main`，浏览器打开 `http://localhost:3000` 即可。)*

---

地基搭好、MVP 也测通了！接下来打开我们的**「本地小模型功能全景索引」**：[**第 3 篇：本地小模型功能全景索引（8 大场景速查字典）**](./03-model-directory-by-function.md)，也可以随时跳转到 [**第 10 篇：实战自测题库（含可复制 Prompt 与可下载图文/音频样本）**](./10-benchmark-test-suite.md) 直接上手实测。
