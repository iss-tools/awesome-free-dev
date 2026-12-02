# Zeabur 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/zeabur.md)

[Zeabur](https://zeabur.com/) 是一款面向开发者的一站式全栈应用与容器托管平台，自动识别前后端框架（Next.js、Node.js、Python、Go、Java、Docker 等）并支持一键部署开源模板与托管数据库，对中文开发者非常友好。

> **说明**
> - 官方定价与文档：[Zeabur Pricing](https://zeabur.com/pricing) · [官方计费文档](https://zeabur.com/docs/billing/plans)
> - Free 计划**无需绑定信用卡**即可上手，适合个人学习、Demo 展示与轻量工具部署。

---

## 1. Free 计划额度明细

| 服务 / 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **计算资源** | 免费体验区提供最高约 **1 vCPU / 512 MB RAM** 的轻量运行额度（受限共享节点，部分高消耗服务与数据库需升级） | [套餐对比](https://zeabur.com/docs/billing/plans) |
| **持久化存储** | 最多 **1 GB** 持久化存储空间 | [套餐对比](https://zeabur.com/docs/billing/plans) |
| **网络带宽** | 约 **100 GB/月** 免费带宽额度（以控制台当前展示为准） | [定价页面](https://zeabur.com/pricing) |
| **自定义域名与 HTTPS** | 支持绑定自定义域名并自动签发免费 SSL 证书 | [域名文档](https://zeabur.com/docs/deploy/domain-binding) |
| **模板市场** | 支持一键部署众多开源项目（如博客、工具站、AI 面板等） | [模板市场](https://zeabur.com/templates) |

---

## 2. 使用注意事项

1. **免费区服务类型限制**：部分预置数据库服务（如独立 MySQL / PostgreSQL）或需要高内存的开源镜像在 Free 计划下可能受限，仅适合部署前端与轻量级无状态后端。
2. **开发者计划性价比**：如果需要部署完整后端 + 数据库组合，Developer 计划为 **$5/月**（内含 $5 月度用量抵扣金），按实际资源消耗计费。
3. **区域选择**：创建项目时可根据目标用户群体选择亚太（如香港、东京、新加坡）或欧美集群节点以降低延迟。
