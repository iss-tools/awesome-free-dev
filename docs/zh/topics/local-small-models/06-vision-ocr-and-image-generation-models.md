---
title: "第 6 篇：图片理解、文档 OCR 解析与本地生图小模型详解与评测"
description: "一网打尽与图片相关的三类本地小模型：看图问答（Qwen3.5/Gemma 4/SmolVLM）、文档与表格 OCR（PaddleOCR-VL、MiniCPM-OCR、DeepSeek-OCR）、以及 4GB–8GB 显卡可跑的本地生图小模型（FLUX.2 Klein、FLUX.1 Schnell、Z-Image-Turbo、SANA、SD3.5）与 ComfyUI/stable-diffusion.cpp 部署指南。"
pubDate: 2026-12-06
category: "AI 与模型"
tags: ["AI", "SLM", "VLM", "OCR", "生图", "FLUX", "ComfyUI", "Z-Image", "SANA"]
topic: "local-small-models"
topicTitle: "本地部署 AI 小模型从入门到实战"
topicDescription: "零基础也能看懂的本地 AI 完整指南（共 11 篇）：先厘清本地部署与官方 API/中转站/大模型厂商的取舍，再讲透全平台推理基座（含移动端 MNN）、量化命名规则与 5 分钟 MVP 实测，随后按 12 大功能建立小模型索引与逐一深度评测，最后附多模型编排、术语词典、可下载图文/音频的自测题库与消费级显卡 LoRA 微调导出实战。"
topicOrder: 6
---

# 第 6 篇：图片理解、文档 OCR 解析与本地生图小模型详解与评测

> **中文** | [English](../../../en/topics/local-small-models/06-vision-ocr-and-image-generation-models.md)

所有和“图片/文档画面”打交道的本地任务，可以清晰分成三大块：**看图理解（VLM）**、**PDF/扫描件精准转 Markdown（OCR）**、以及**文字生成图片（Text-to-Image）**。过去大家以为本地画图和文档解析非得 24GB 顶级显卡不可，但 2025–2026 年的新一代量化小模型已经把门槛拉低到了 **4GB–8GB 显存**。

---

## 一、看图理解与端侧视觉小模型（VLM）

当你不只是“提取文字”，而是想让 AI **看懂报错截图、解读柱状图趋势、描述监控画面或回答图文混合问题**时，选择原生视觉语言小模型：

| 模型 | 官方 Hub | 参数规模 | 显存门槛 | 协议 | 核心特点与适用场景 |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **Qwen3.5 Small** (`2B / 4B / 9B`) | [Hugging Face](https://huggingface.co/Qwen) | 2B–9B | 4–10GB | Apache 2.0 | **综合视觉理解与中文识图第一梯队**，擅长图表分析、UI 截图排错与长文档图文问答 |
| **Gemma 4 E2B / E4B** | [Hugging Face](https://huggingface.co/google) | ~5.1B / ~8B 总参 | 4–8GB | Apache 2.0 | **图文 + 原生音频三模态合一**，手机/桌面端离线多模态交互首选 |
| **Ministral 3** (`3B / 8B / 14B`) | [Hugging Face](https://huggingface.co/mistralai) | 3B–14B | 3–10GB | Apache 2.0 | 全系内置 ~0.4B 视觉编码器，响应极快，适合欧语图文工单与轻量识图 |
| **InternVL3 / InternVL3.5** | [Hugging Face](https://huggingface.co/OpenGVLab) | 1B / 2B / 4B / 8B | 2–10GB | MIT / Apache 2.0 | 书生开源 VLM 旗舰系，3.5 引入 Cascade RL 与动态分辨率路由（ViR），多图、图表与 OCR 推理极强 |
| **MiniCPM-V / MiniCPM-o** | [GitHub](https://github.com/OpenBMB/MiniCPM-V) / [HF](https://huggingface.co/openbmb) | 1B–8B | 2–10GB | Apache 2.0 代码 + 登记免商用 | 端侧多模态与**实时音视频交互（MiniCPM-o）**标杆，支持多帧视频与动态高宽比 |
| **Moondream 2 / 3** | [GitHub](https://github.com/vikhyat/moondream) / [HF](https://huggingface.co/vikhyatk) | 0.5B / 2B / 9B-A2B MoE | < 1GB – 6GB | Apache 2.0 (v2) / BSL 1.1 (v3) | 面向生产级边缘 AI，**原生支持目标检测框（Bounding Boxes）、精准指向（Pointing）与低延迟 VQA** |
| **Apple FastVLM** | [GitHub](https://github.com/apple/ml-fastvlm) / [HF](https://huggingface.co/apple) | 0.5B / 1.5B / 7B | 1–8GB | Apple AMLR *(默认非商用)* | FastViTHD 混合编码器大幅降低高分辨率图像首字延迟（TTFT），针对 Apple Silicon / CoreML / 浏览器优化 |
| **Liquid LFM2.5-VL / LFM3-VL** | [Hugging Face](https://huggingface.co/LiquidAI) | 450M – 2B | < 2.5GB | LFM Open (<$10M 免费) | SigLIP2 + 液态混合底座，32K–128K 上下文，CPU/端侧 Prefill 速度极快 |
| **SmolVLM** (`256M / 500M`) | [Hugging Face](https://huggingface.co/HuggingFaceTB) | 256M / 500M | **< 1.5GB (CPU/端侧)** | Apache 2.0 | 树莓派、手机或浏览器 WebGPU 基础图片打标与简述（不适合重度表格解析） |

---

## 二、PDF 与扫描件 OCR 文档解析小模型

传统“文本检测 + 裁剪识别 + 表格拼装”的脆弱级联方案，正在被 **0.9B–3B 端到端文档解析 VLM** 全面取代——直接吃进整页图像，吐出带合并表格与 LaTeX 公式的干净 Markdown。

| 模型 | 官方仓库 / Hub | 参数规模 | OmniDocBench 参考分 | 显存门槛 | 协议 | 推荐基座 | 核心强项 |
| :--- | :--- | :---: | :---: | :---: | :--- | :--- | :--- |
| **IBM Granite-Docling** | [HF Hub](https://huggingface.co/ibm-granite) | **258M** | 表格 TEDS **~0.97** | **< 1.5GB (CPU/端侧)** | Apache 2.0 | `llama.cpp` / `Ollama` | SigLIP2 + 165M 底座，输出 DocTags/Markdown，**258M 超轻体积实现企业级表格保真** |
| **PaddleOCR-VL** | [GitHub](https://github.com/PaddlePaddle/PaddleOCR) / [HF](https://huggingface.co/PaddlePaddle/PaddleOCR-VL) | **~0.9B** | **~94.5 – 96.3%+** | **2–3GB** | Apache 2.0 | `llama.cpp` / `vLLM` | 原生 GGUF，复杂表格与数学公式极稳，**本地知识库 PDF 入库默认首选** |
| **MiniCPM-OCR** | [GitHub](https://github.com/OpenBMB/MiniCPM-OCR) / [HF](https://huggingface.co/collections/openbmb/minicpm-ocr-6ae0762cbcba7e73e30ea730) | **~1.3B** | **~93.7 – 96.4%** | **< 4GB** | 开源友好 | `vLLM` / `Ollama` | SigLIP + Qwen 底座，专项强化**中文印章遮挡、手写体、多栏合同与财务报表** |
| **dots.ocr / dots.mocr** | [HF Hub](https://huggingface.co/rednote-hilab) | **1.7B** | OmniDocBench 2B 级顶尖 | **~4GB** | MIT / 开源 | `vLLM` | 小红书开源，单阶段端到端解析，**多语种（含小语种）复杂版面阅读顺序极准** |
| **GLM-OCR** | [HF Hub](https://huggingface.co/zai-org) | 轻量紧凑 | 94%–96% 梯队 | 3–6GB | 开源 | `vLLM` | 智谱出品，独特强项是**直接读取 PDF 内嵌柱状图/折线图的坐标轴、图例与数据点** |
| **MinerU 2.5 / Pro** | [GitHub](https://github.com/opendatalab/MinerU) | ~1.2B | 94%–96% 梯队 | 4–6GB | AGPL / 开源 | 专用管线 / `vLLM` | 批量长文档处理速度（p50 延迟）极快，自动切出本地配图资产 |
| **DeepSeek-OCR** | [GitHub](https://github.com/deepseek-ai/DeepSeek-OCR) / [HF](https://huggingface.co/deepseek-ai/DeepSeek-OCR) | 3B MoE（~570M 激活） | 第一梯队 | 6–12GB | MIT | `vLLM` / `Ollama` | `DeepEncoder` 视觉 Token 高倍压缩，**海量历史扫描档案批量数字化吞吐量之王** |
| **olmOCR 2** (AI2) | [GitHub](https://github.com/allenai/olmocr) / [HF](https://huggingface.co/allenai) | **7B** | 学术扫描金标 | 8–12GB | Apache 2.0 | `vLLM` | 采用 **RLVR 单元测试可验证奖励强化学习**，专克极难英文学术论文、多栏旧扫与复杂数学公式 |
| **GOT-OCR2.0** | [GitHub](https://github.com/Ucas-HaoranWei/GOT-OCR2.0) | 580M | 经典轻量 | 2–3GB | Apache 2.0 | Transformers | 擅长单块截图、乐谱/公式等短文本片段识别（多页排版已逐步被上列替代） |

> [!TIP]
> **PDF 入库避坑**：先把 PDF 每页按 `150–200 DPI` 转为 PNG（清晰度够用且不浪费视觉 Token），优先交给 `PaddleOCR-VL` 或 `MiniCPM-OCR` 转 Markdown，再按标题层级切片入库，比用通用 7B 聊天 VLM 硬转快 5 倍且阅读顺序准确得多。

---

## 三、本地文生图小模型（4GB–8GB 消费级显卡也能流畅画图！）

原版 FP16 大生图模型动辄吃 16GB–24GB 显存，但结合 **轻量化 DiT 架构、少步数蒸馏（4–8 步出图）与 GGUF 4-bit/8-bit 量化**，如今 **RTX 3060 / 4060（8GB 显存）甚至 16GB Apple Silicon** 都能秒级生成 1024×1024 高清图：

| 生图小模型 | 官方出处 | 8GB 显卡实测显存 | 8GB 显卡单图耗时参考 | 开源协议 | 核心优势与适用场景 |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **FLUX.2 Klein (`4B`)** | Black Forest Labs | ~6–8.4GB *(量化+Offload)* | **~1 – 4 秒** (4 步) *(旗舰卡 < 0.5s)* | **Apache 2.0** | **8GB 显卡现代画质与速度甜点**：极快出图，英文排版与复杂提示词遵循顶尖 |
| **FLUX.1 Schnell (GGUF)** | [Black Forest Labs](https://huggingface.co/black-forest-labs/FLUX.1-schnell) | ~6–8GB *(Q4/Q5 GGUF)* | **~4 – 9 秒** (4 步) | **Apache 2.0** | 经典 4 步开源商用标杆，社区 LoRA / ControlNet 生态极其成熟 |
| **Z-Image-Turbo** | 阿里通义 | ~6–8GB *(Int8+Offload)* | **~4 – 8 秒** (8 步) | **Apache 2.0** | 单流 DiT 架构，**中英文双语画面文字渲染极强**，海报/公众号封面首选 |
| **SANA-Sprint (`0.6B`) / SANA (`1.6B`)** | [Efficient-Large-Model](https://github.com/NVlabs/Sana) | **~4.9 – 5.0GB** *(CPU Offload)* | **~4.0 – 4.4 秒** (0.6B, 2 步)<br>~20 – 26 秒 (1.6B, 20 步) | **MIT** | 32× 深度压缩自编码器 + 线性注意力，8GB 轻薄本/游戏本最稳低显存方案 *(未开 Offload 溢显存会拖慢至 ~12s)* |
| **SD3.5 Medium / Turbo** | [Stability AI](https://huggingface.co/stabilityai) | ~6–8GB | **~5 – 12 秒** | Stability Community | 结构构图稳定（年营收 < $1M 免费商用），插件兼容面广 |
| **Lumina-Image 2.0** | [Alpha-VLLM](https://huggingface.co/Alpha-VLLM) | ~6–8GB (`2–2.6B` DiT) | 28 步（支持蒸馏/GGUF） | **Apache 2.0** | 搭配 Gemma 2 2B 编码器，1024×1024 轻量开源流匹配 DiT 底座 |
| **Chroma (`Chroma1`)** | [lodestones](https://huggingface.co/lodestones) | ~8–12GB (`8.9B` MMDiT) | **4 步** (Flash 版) | **Apache 2.0** | 基于 FLUX.1-schnell 深度改良，极擅长奇幻插画与电影光影风格 |
| **SDXL-Turbo** | [Stability AI](https://huggingface.co/stabilityai/sdxl-turbo) | **~4–6GB** (`2.6B` UNet) | **1 – 4 步 (毫秒级)** | 非商用研究协议 | 512×512 实时草图预览与低配显卡极速原型验证 |

### 文生图 + 指令修图一体化小模型（免外挂 ControlNet / IP-Adapter）

如果你需要**“上传参考图 + 用自然语言改背景/换衣服/保留人物一致性”**，2025–2026 年的统一多模态生图小模型已能单模型搞定：

| 一体化生图/修图模型 | 参数与显存 | 开源协议 | 核心差异化亮点 |
| :--- | :---: | :--- | :--- |
| [**OmniGen2**](https://github.com/VectorSpaceLab/OmniGen2) | `~7B` (3B VLM + 4B 扩散，~17GB 或 Offload) | **Apache 2.0** | 彻底省去 ControlNet / IP-Adapter，单模型覆盖看图理解、文生图、指令修图与多参考图主体合成 |
| [**HiDream (`O1-Image 8B` / `I1`)**](https://huggingface.co/HiDream-ai) | `8B` / `17B`（支持 2048×2048） | **MIT** | 像素级统一 Transformer（UiT），同时支持文生图、指令编辑与主体定制，MIT 商用极友好 |
| [**Qwen-Image**](https://huggingface.co/Qwen) | `~7B` DiT（Turbo 版 ~8 步） | **Qwen Research *(非商用)*** | 支持最多 10 张参考图指令修图、顶尖中英文渲染，**原生支持 RGBA 透明背景图直出**（注意：商用需单独授权） |

### 本地生图两大推荐基座与 8GB 显卡防爆显存实操

1. **可视化工作流首选：[`ComfyUI`](https://github.com/comfyanonymous/ComfyUI) + [`ComfyUI-GGUF`](https://github.com/city96/ComfyUI-GGUF)**
   * 相比重型 WebUI，ComfyUI 的动态显存调度最省内存，加载 `Q4_K_M` / `Q5_K_S` 量化生图权重和量化版 T5 文本编码器，8GB 显卡也能稳跑 1024×1024：
```bash
# 8GB 显存启动 ComfyUI 防 OOM 参数（显存充裕可改 --normalvram）
python main.py --lowvram --preview-method auto
```

2. **极简纯 C++ 命令行首选：[`stable-diffusion.cpp`](https://github.com/leejet/stable-diffusion.cpp)**
   * 像 `llama.cpp` 一样零 Python 依赖、原生支持 GGUF，适合嵌入本地脚本、CI 自动生成封面图或在 Mac Metal 上极简运行：
```bash
# 使用 stable-diffusion.cpp 在 8GB 显存/Mac 上 4 步生成 1024x1024 图像
sd --diffusion-model ./flux1-schnell-Q4_K_M.gguf \
   --vae ./ae.safetensors \
   --clip_l ./clip_l.safetensors \
   --t5xxl ./t5xxl_fp8_e4m3fn.safetensors \
   --cfg-scale 1.0 --steps 4 --sampling-method euler \
   -W 1024 -H 1024 --offload-to-cpu \
   -p "minimalist developer desk with warm lamp light, clean editorial illustration" \
   -o ./output.png
```

---

## 四、CV 视觉处理专项小模型：BEN3 抠图、目标检测分割与超分放大

很多高频视觉需求（**电商白底抠图、绿幕视频去背景、监控目标检测、万物抠选分割、老照片/动漫无损放大**）完全不需要庞大的多模态大语言模型——百兆级专用 CV 小模型在 **1–4GB 显存甚至纯 CPU/手机端** 就能跑出远超通用 VLM 的像素级精度与毫秒速度：

### A. 像素级抠图与去背景（Background Removal / Matting）

| 抠图小模型 | 开源仓库 | 参数 / 显存 / 速度 | 开源协议 | 核心特点与选型建议 |
| :--- | :--- | :---: | :--- | :--- |
| **BEN3** (Background Erase Network 3) | [GitHub](https://github.com/PramaLLC/BEN3) / [HF](https://huggingface.co/PramaLLC/BEN3) | **~167M** (~1.7 GiB FP16 VRAM，<br>~208ms / 图 @ RTX 3090) | **MIT** *(开源权重与假设生成器；商业 API 另含高级融合层)* | 基于 Meta **DINOv3 (`ViT-B/16`)** 编码器 + 多假设融合网络（MHFNet），在 DIS-5k 达 SOTA，**同时支持静态图与视频流去背景** |
| **BEN2** (PramaLLC) | [GitHub](https://github.com/PramaLLC/BEN2) / [ComfyUI](https://github.com/PramaLLC/BEN2_ComfyUI) | ~0.13s / 图 (@ RTX 3090) | 商用友好开源基座 | 独创 Confidence Guided Matting (CGM) 细化器，**发丝、婚纱半透明边缘与复杂前景**极稳，ComfyUI 插件开箱即用 |
| **BiRefNet** | [GitHub](https://github.com/ZhengPeng7/BiRefNet) | ~215M (~2GB VRAM) | **MIT** | 高分辨率二值图像分割经典基线，生态兼容最广、商业落地零顾虑 |
| **RMBG-2.0** (Bria AI) | [HF](https://huggingface.co/briaai/RMBG-2.0) | 基于 BiRefNet (~2GB VRAM) | **⚠️ 非商用** *(商用需向 Bria 付费授权)* | 依托 Bria 合规商业图库训练，电商人像与商品边缘极干净，但**切勿未授权直接商用** |

### B. 目标检测、万物分割与超分辨率放大（Detection, Segmentation & Upscaling）

| 专项 CV 模型 | 开源仓库 | 参数规模 | 显存/硬件 | 开源协议 | 核心差异化定位 |
| :--- | :--- | :---: | :---: | :--- | :--- |
| **Florence-2** (Microsoft) | [HF](https://huggingface.co/microsoft/Florence-2-large) | `Base 232M` / `Large 777M` | **< 1–2GB VRAM** | **MIT** | 极轻统一视觉基座：一条文本指令切换目标检测、区域描述、OCR 与视觉定位 |
| **RF-DETR** (Roboflow) | [GitHub](https://github.com/roboflow/rf-detr) | ~30M+ | 1–2GB GPU | **Apache 2.0** | DINOv2 主干 + 可变形注意力，**免 NMS 后处理**，小目标与跨域微调极强，商用最放心 |
| **YOLO26 / YOLO11** (Ultralytics) | [GitHub](https://github.com/ultralytics/ultralytics) | `Nano ~2.4M` 起 | **< 0.5GB（纯 CPU/边缘）** | **⚠️ AGPL-3.0** *(闭源商用需购企业授权)* | **YOLO26** 引入免 NMS 双头结构并移除 DFL，**纯 CPU 推理比 YOLO11 提速最高 43%**，兼顾检测/分割/姿态/旋转框 |
| **SAM 2 / SAM 3** (Meta) | [GitHub](https://github.com/facebookresearch/sam2) | `SAM 2` ~10M–224M / `SAM 3` ~848M | 1–4GB VRAM | **SAM 定制协议** *(可商用，限军事/受控领域，需申请下载)* | 点选/框选交互式图像与视频追踪分割；**SAM 3** 新增开放词汇文本概念分割与多目标复用 |
| **Real-ESRGAN** (腾讯 ARC Lab) | [GitHub](https://github.com/xinntao/Real-ESRGAN) | **`x4v3 ~1.21M`** (4.6MB) / `x4plus ~15.9M` | **4GB GPU 或 NCNN 纯 CPU/手机** | **BSD 3-Clause** | 低画质老照片、压缩模糊图与动漫 4 倍超分修复标杆，Vulkan/NCNN 端侧极速批处理 |

### C. 以图搜图、去水印擦除、深度/单图 3D、人脸与图片安全审核

补齐本地视觉应用最后几块高频刚需拼图（相册自然语言搜图、电商去水印、单图生成 3D 网格与 UGC 图片审核）：

| 视觉工具子领域 | 代表小模型 / 工具 | 开源仓库 / Hub | 显存 / 硬件 | 开源协议 | 核心特点与商用提醒 |
| :--- | :--- | :--- | :---: | :--- | :--- |
| **以图搜图 / 跨模态向量** | **SigLIP 2** (Google) / **OpenCLIP** / **Chinese-CLIP** | [SigLIP 2 (HF)](https://huggingface.co/google) / [OpenCLIP](https://github.com/mlfoundations/open_clip) | **~2GB VRAM** *(Base 版 CPU 可跑)* | **Apache 2.0 / MIT** | 本地相册/视频帧实现“海边落日穿白裙子”自然语言检索，中文优先评估 `SigLIP 2` 多语种或 `Chinese-CLIP` |
| **无痕去水印 / 去路人** | **LaMa** (`IOPaint` 集成) | [Sanster/IOPaint](https://github.com/Sanster/IOPaint) | **~4–6GB VRAM** *(支持 CPU 模式)* | **Apache 2.0** | 傅里叶卷积大掩码修复，**纯像素级涂抹擦除水印、电线杆与杂物**，不改画面原有结构 |
| **单目深度估计** | **Depth Anything V2** | [GitHub](https://github.com/DepthAnything/Depth-Anything-V2) | **< 4GB VRAM** *(Small 25M / Base 97M)* | **Apache 2.0** *(核心权重)* | 单张照片毫秒级生成高精度深度图，广泛用于背景虚化、ControlNet 控图与空间计算 |
| **单图生成 3D 网格** | **TripoSR** / **TRELLIS** / **Hunyuan3D-2.1** | [TripoSR](https://github.com/stabilityai/triposr) / [TRELLIS](https://github.com/microsoft/TRELLIS) / [Hunyuan3D](https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1) | `TripoSR` **6–8GB**；`TRELLIS` 12–24GB；`Hunyuan3D` 10–21GB | **MIT** *(TripoSR/TRELLIS)* / 混元开源协议 *(含商用条款)* | `TripoSR` 8GB 显卡 1 秒内出带纹理 3D 网格；高保真 PBR 材质用 `TRELLIS` 或 `Hunyuan3D-2.1` |
| **人脸识别聚类 & 老照修复** | **InsightFace** / **CodeFormer** / **GFPGAN** | [InsightFace](https://github.com/deepinsight/insightface) / [CodeFormer](https://github.com/sczhou/CodeFormer) | **< 2–4GB VRAM** *(ONNX CPU 可跑)* | **⚠️ 非商用研究权重** *(商用需联系官方授权)* | 本地相册人物聚类（`Buffalo_L`）与模糊人脸高清复原效果顶尖，但**切勿未获授权直接打包进商业产品** |
| **图片安全审核（NSFW/暴恐）** | **ShieldGemma 2 (4B Image)** / **NudeNet** | [ShieldGemma 2](https://huggingface.co/google) / [NudeNet](https://github.com/notAI-tech/NudeNet) | `NudeNet` **< 0.5GB CPU**；`ShieldGemma 2` ~4–8GB | Gemma 条款 / 开源 | 本地生图或 UGC 社区入库前的自动安全网，`NudeNet` 极速初筛 + `ShieldGemma 2` 深度合规判定 |

---

## 五、轻量本地视频生成（8GB 显存可跑）

2025–2026 年随着 GGUF 量化与 `ComfyUI --lowvram` 动态显存卸载成熟，**单张 8GB 消费级显卡也能在本地生成连贯的 480p–720p 短视频**：

| 本地视频小模型 | 来源 | 参数与显存门槛 | 开源协议 | 核心特点与 8GB 实操要点 |
| :--- | :--- | :---: | :--- | :--- |
| **Wan 2.2 TI2V-5B**（阿里通义万相） | [GitHub](https://github.com/Wan-Video/Wan2.2) / [HF](https://huggingface.co/Wan-AI) | **5B**（8GB 显存 + ComfyUI 卸载可跑） | **Apache 2.0** | **8GB 显卡本地视频甜点**：单模型同时支持文生视频（T2V）与图生视频（I2V），480p 清晰流畅、720p 可用 |
| **Wan 2.1 T2V-1.3B** | [HF](https://huggingface.co/Wan-AI/Wan2.1-T2V-1.3B) | **1.3B**（8GB 显存轻松跑） | **Apache 2.0** | 入门级 480p 极轻文生视频基线，出片速度快、最适合低配显卡尝鲜与快速分镜预览 |
| **LTX-Video / LTX-2 (GGUF/FP8)** | [GitHub](https://github.com/Lightricks/LTX-Video) / [HF](https://huggingface.co/Lightricks) | 社区 GGUF / FP8 量化 | Lightricks 开源协议 | 极速蒸馏视频管线（适合快速迭代运动镜头）；**注意**：8GB 显卡务必选用轻量版本或社区 GGUF/FP8 卸载版，原版 22B 权重会直接 OOM |

---

下一篇聚焦知识库检索（RAG）、本地翻译、语音（STT/TTS）、音乐生成以及 **Omni 端到端全模态实时交互** 小模型：[**第 7 篇：RAG、本地翻译、语音音乐与 Omni 全模态小模型详解与评测**](./07-rag-translation-and-speech-models.md)。
