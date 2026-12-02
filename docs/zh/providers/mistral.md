# Mistral AI 免费额度指南（Experiment Free Tier）

> **中文** | [English](../../en/providers/mistral.md)

[Mistral AI](https://mistral.ai/) 是欧洲领先的大模型厂商，旗下涵盖通用对话（Mistral Small / Ministral）、代码专精（Codestral）与文档 OCR 模型。其 API 平台 **La Plateforme** 长期提供免绑信用卡的 **Experiment 免费实验层**。

> **说明**
> - 官方控制台与文档：[La Plateforme Console](https://console.mistral.ai/) · [定价总览](https://mistral.ai/pricing) · [官方 API 文档](https://docs.mistral.ai/)
> - 通常只需验证手机号即可激活免费实验层，具体动态配额请以控制台 `Limits` 页面显示为准。

---

## 1. Experiment 免费层额度与限速

| 维度 | 免费额度 / 限制参考 | 官方文档 |
| :--- | :--- | :--- |
| **每分钟请求数（RPM）** | 严格限制在约 **2 RPM**（适合低频个人测试与脚本批处理，不适合并发生产应用） | [API 文档](https://docs.mistral.ai/) |
| **每分钟 Token 数（TPM）** | 约 **500,000 TPM**（随模型动态调整） | [API 文档](https://docs.mistral.ai/) |
| **月度 Token 额度** | 提供面向个人实验的慷慨月度免费池（官方已改为在 Admin Console 中动态展示个人额度） | [控制台](https://console.mistral.ai/) |
| **可用模型范围** | 覆盖 Ministral、Mistral Small、Codestral 等主流中小模型；部分最新旗舰模型在免费层可能受限，需充值切换至按量付费解锁 | [模型列表](https://docs.mistral.ai/getting-started/models/models_overview/) |

---

## 2. 使用注意事项

1. **数据训练条款（重要）**：Experiment 免费层要求同意将请求与返回数据用于 Mistral 模型训练与改进；如涉及用户隐私或企业代码，务必升级至付费层（付费层默认不用于训练）。
2. **2 RPM 低并发约束**：调用端建议配置请求排队与指数退避重试，避免频繁触发 `429`。
