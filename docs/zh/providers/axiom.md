# Axiom 免费额度指南（Personal Plan）

> **中文** | [English](../../en/providers/axiom.md)

[Axiom](https://axiom.co/) 是高性能无服务器日志、事件追踪与 OpenTelemetry 可观测性平台，最大特色是其 **Personal 永久免费计划**直接提供高达 **500 GB/月**的日志摄取量，且一键集成 Vercel、Cloudflare Workers、AWS 与 Docker。

> **说明**
> - 官方定价与文档：[Axiom Pricing](https://axiom.co/pricing) · [官方限额文档](https://axiom.co/docs/reference/limits)
> - 无需绑定信用卡，Personal 计划永久免费。

---

## 1. Personal 免费计划额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **月度数据摄取（Ingest）** | **500 GB / 月** | [定价页面](https://axiom.co/pricing) |
| **数据保留期与存储** | 保留 **30 天**（存储上限 **25 GB**） | [定价页面](https://axiom.co/pricing) |
| **查询计算时长** | 每月 **10 GB-小时** 查询算力 | [定价页面](https://axiom.co/pricing) |
| **数据集与字段限制** | 最多 **3 个** Datasets；每个 Dataset 最多 **256 个**字段 | [限额文档](https://axiom.co/docs/reference/limits) |

---

## 2. 使用注意事项

1. **Vercel / Cloudflare 免费日志持久化的最佳拍档**：Vercel Hobby 和 Cloudflare Workers Free 原生日志仅实时查看或保留极短时间；将 Log Drain / Worker 日志推送至 Axiom 即可免费享受 **30 天历史检索 + APL 类 SQL 查询 + 告警**。
2. **控制字段数量**：注意每个 Dataset 有 256 个字段上限，写入非结构化 JSON 日志时避免把动态 ID 当作 JSON 键名导致字段数爆炸。
