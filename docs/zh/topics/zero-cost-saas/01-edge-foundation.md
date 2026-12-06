---
title: "第 1 篇：域名、DNS、边缘托管与防刷基线搭建"
description: "从零搭建可商用零成本 SaaS 的第一站：用 Cloudflare DNS、Pages、Workers 与 Turnstile 构建安全可扩展的边缘入口。"
pubDate: 2026-11-28
category: "云与部署"
tags: ["Cloudflare", "SaaS", "Serverless", "全栈架构"]
topic: "zero-cost-saas"
topicTitle: "从 0 搭建可商用零成本 SaaS"
topicDescription: "按实战顺序拆解独立开发者如何组合免费云服务，从架构基线、数据层到可观测性完整上线一款可收费的 SaaS 产品。"
topicOrder: 1
---

# 第 1 篇：域名、DNS、边缘托管与防刷基线搭建

> **中文** | [English](../../../en/topics/zero-cost-saas/01-edge-foundation.md)

在正式写业务代码前，把入口层的 **DNS、HTTPS、边缘静态托管、人机校验与限流** 一次配好，可以避开后期 80% 的迁移与被刷账单风险。

---

## 本章核心组件选型

- **DNS 与安全防护**：[Cloudflare](../../providers/cloudflare.md)（不限流量 CDN + Turnstile 免费人机验证）。
- **前端与边缘接口**：[Cloudflare Pages & Workers](../../providers/cloudflare.md)（允许商用，10 万次/天免费请求，平滑升级仅 $5/月）。
- **限流缓存**：[Upstash Redis](../../providers/upstash.md)（REST 接口免长连接，守住登录与发信配额）。

完整全栈架构蓝图可随时参考 [零成本全栈 Web 应用架构选型指南](../../dev/zero-cost-fullstack.md)。
