# Pipedream 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/pipedream.md)

[Pipedream](https://pipedream.com/) 是面向开发者的事件驱动 API 集成与自动化平台，最大特色是可在可视化工作流中随时插入 **Node.js / Python / Go / Bash 代码步骤**，并内置 2,500+ 款第三方应用的 OAuth 托管鉴权（Pipedream Connect）。

> **说明**
> - 官方定价与文档：[Pipedream Pricing](https://pipedream.com/pricing) · [官方限额文档](https://pipedream.com/docs/limits/)
> - 无需绑定信用卡，Free 工作区提供每日免费积分用于轻量级集成与原型测试。

---

## 1. Free 计划额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **计算积分（Credits）** | 按计算耗时消耗积分（通常 1 Credit = 256 MB 内存运行 30 秒）；Free 工作区享有**每日免费积分限额** | [定价与积分](https://pipedream.com/pricing) |
| **活跃工作流与代码步骤** | 支持部署事件/Webhook/定时工作流，可直接在步骤内 `import` npm / PyPI 包 | [限额文档](https://pipedream.com/docs/limits/) |
| **第三方 OAuth 连接（Connect）** | 提供面向 AI Agent 与 SaaS 产品的托管第三方 OAuth 授权连接层（含免费开发额度） | [Pipedream Connect](https://pipedream.com/docs/connect/) |

---

## 2. 使用注意事项

1. **测试运行不扣正式积分**：在可视化编辑器内单步测试工作流通常不消耗正式部署积分（免费测试受每日测试运行时长约束），上线启用后才计入每日免费积分限额。
2. **产品战略转型提示**：Pipedream 正将重心转向面向 AI Agent 的第三方授权工具层 **Pipedream Connect**，传统通用工作流免费额度与策略可能随产品演进收紧；如需纯开源免受平台策略影响的自动化编排，可考虑在自己的 VPS 上自托管 **n8n**，或使用 [Make](./make.md) / [Inngest](./inngest.md)。
