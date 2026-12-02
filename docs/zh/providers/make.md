# Make 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/make.md)

[Make](https://www.make.com/)（原 Integromat）是功能极强的可视化无代码/低代码自动化编排平台，通过拖拽即可串联 **2,000+ 款主流 SaaS、Webhook、HTTP API、数据库与 AI 模型**，免费层比 Zapier 拥有更灵活的分支、循环与数据处理能力。

> **说明**
> - 官方定价与文档：[Make Pricing](https://www.make.com/en/pricing) · [官方帮助文档](https://www.make.com/en/help/home)
> - 无需绑定信用卡，Free 计划永久免费。

---

## 1. Free 计划额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **月度操作额度（Operations / Credits）** | 每月 **1,000 次操作**（每月刷新，超额停止执行不扣费） | [定价对比](https://www.make.com/en/pricing) |
| **活跃工作流（Active Scenarios）** | 最多 **2 条**同时启用的活跃自动化场景 | [定价对比](https://www.make.com/en/pricing) |
| **最低轮询间隔** | 定时触发最短间隔 **15 分钟**（Webhook 即时触发不受 15 分钟限制） | [定价对比](https://www.make.com/en/pricing) |
| **单次执行与文件大小** | 单次场景执行最长约 40 分钟；单文件传输上限 **5 MB** | [帮助文档](https://www.make.com/en/help/home) |

---

## 2. 使用注意事项

1. **优先用 Webhook 替代定时轮询**：定时触发每 15 分钟轮询一次即便没有新数据也会消耗 1 次操作（全月就耗尽 2,880 次）；尽量改用 **Instant Webhook** 事件驱动，让 1,000 次操作全部用在真实业务上。
2. **巧用 Router 合并场景**：虽然免费版限 2 个活跃场景，但你可以在 1 个 Webhook 入口后接多路 Router 分支，处理多种不同类型的事件。
