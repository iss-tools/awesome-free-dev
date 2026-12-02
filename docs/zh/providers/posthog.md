# PostHog 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/posthog.md)

[PostHog](https://posthog.com/) 是开源一体化产品分析与开发者可观测性平台，在一个后台内整合了**产品埋点分析、会话回放（Session Replay）、功能开关（Feature Flags）、A/B 实验、错误追踪与用户问卷**，其月度免费额度在同类 SaaS 中堪称顶级慷慨。

> **说明**
> - 官方定价与文档：[PostHog Pricing](https://posthog.com/pricing) · [官方开发者文档](https://posthog.com/docs)
> - 无需绑卡即可直接使用 Free 计划；每月 1 日自动重置全部免费配额，达到上限后自动停止采集而不产生任何费用。

---

## 1. 月度免费额度明细

| 模块 | 免费额度 / 月 | 官方文档 |
| :--- | :--- | :--- |
| **[Product Analytics（产品埋点分析）](https://posthog.com/docs/product-analytics)** | **1,000,000 条事件（Events）** | [定价](https://posthog.com/pricing) |
| **[Session Replay（Web 会话回放）](https://posthog.com/docs/session-replay)** | **5,000 次录制（Recordings）** | [定价](https://posthog.com/pricing) |
| **[Feature Flags & Experiments](https://posthog.com/docs/feature-flags)** | **1,000,000 次请求**（支持灰度发布与 A/B 测试） | [定价](https://posthog.com/pricing) |
| **[Error Tracking（错误监控）](https://posthog.com/docs/error-tracking)** | **100,000 条异常事件** | [错误追踪文档](https://posthog.com/docs/error-tracking) |
| **[Data Warehouse（数据同步/导出）](https://posthog.com/docs/data-warehouse)** | **1,000,000 行同步数据** | [数据仓库文档](https://posthog.com/docs/data-warehouse) |
| **[Surveys（应用内问卷）](https://posthog.com/docs/surveys)** | **1,500 条问卷回复** | [Surveys 文档](https://posthog.com/docs/surveys) |
| **团队席位与数据保留** | **不限团队成员数**；Free 计划通常限制 1 个项目、数据保留 **1 年** | [定价](https://posthog.com/pricing) |

---

## 2. 使用注意事项

1. **隐私与反屏蔽代理**：主流广告拦截器有时会拦截 PostHog 默认域名，可通过 [Reverse Proxy 文档](https://posthog.com/docs/advanced/proxy) 配合 Cloudflare Workers 或 Next.js Rewrites 做反代上报。
2. **按量付费也可享免费额度**：即使升级为 Pay-as-you-go 计划（绑定信用卡解锁多项目与 7 年数据保留），每月的上述免费额度依然保留，且可在 Billing 中设置消费上限（Billing Limits）防止超额。
3. **支持美区与欧区托管**：注册时可选择 US Cloud 或 EU Cloud（GDPR 友好）。
