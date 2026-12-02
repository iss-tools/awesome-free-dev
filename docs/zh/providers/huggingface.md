# Hugging Face 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/huggingface.md)

[Hugging Face](https://huggingface.co/) 是开源 AI 社区的「GitHub」，提供免费的开源模型权重托管、数据集托管、在线 Demo 演示空间（Spaces）以及共享 ZeroGPU 体验额度。

> **说明**
> - 官方定价与文档：[Hugging Face Pricing](https://huggingface.co/pricing) · [Spaces 硬件概览](https://huggingface.co/docs/hub/spaces-overview)
> - **绑卡与费用**：无需绑定信用卡即可注册使用；公开模型与数据集仓库长期免费，非常适合 AI 开发者托管开源权重与展示应用 Demo。

---

## 1. Hub 与 Spaces 免费额度明细

| 服务 / 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **[Models & Datasets 托管](https://huggingface.co/docs/hub/repositories)** | 无限公开与私有模型/数据集仓库（基于 Git LFS；账号免费存储空间与速率受 [Hub 存储限制](https://huggingface.co/docs/hub/storage-limits) 约束） | [存储限制文档](https://huggingface.co/docs/hub/storage-limits) |
| **[Hugging Face Spaces](https://huggingface.co/docs/hub/spaces-overview)**（应用托管） | 免费 **CPU Basic** 实例：**2 vCPU / 16 GB RAM**（支持静态站点等基础应用；无免费独占 GPU；免费空间闲置约 48 小时后自动休眠） | [Spaces 硬件说明](https://huggingface.co/docs/hub/spaces-gpus) |
| **[ZeroGPU](https://huggingface.co/docs/hub/spaces-zerogpu)**（共享 GPU 配额） | 免费登录用户每日享有少量共享 GPU 推理体验时长（约 **5 分钟/天** 左右，动态调整，用于体验社区开启 ZeroGPU 的应用） | [ZeroGPU 文档](https://huggingface.co/docs/hub/spaces-zerogpu) |
| **[Hub API](https://huggingface.co/docs/hub/api)** | 模型下载、元数据查询与仓库操作均免费，遵循基础速率限制（约每 5 分钟 1,000 次请求） | [速率限制](https://huggingface.co/docs/hub/rate-limits) |

---

## 2. 政策变更与使用注意事项

1. **Inference Providers 额度收紧**：早期的通用免费无服务器推理 API 已逐步收紧并整合为 [Inference Providers](https://huggingface.co/docs/inference-providers/index)。免费账号仅含极少量试用额度，高频或生产级模型 API 调用需订阅 PRO（$9/月，含月度推理抵扣金）或预充 Credits。
2. **Spaces SDK 与资源限制**：免费 CPU Basic 实例在连续闲置 48 小时后会自动进入休眠（Sleep），且 Gradio / Docker 等动态 Spaces 在免费账号下受限于较严格配额与安全审核策略。
3. **纯免费 LLM API 替代方案**：若只需要免费开源大模型推理 API，可结合使用 [Groq](./groq.md)、[Cloudflare Workers AI](./cloudflare.md) 或 [Google Gemini API](./google.md)。
