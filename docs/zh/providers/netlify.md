# Netlify 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/netlify.md)

[Netlify](https://www.netlify.com/) 是老牌 JAMstack 与现代前端托管平台。新账号的 **Free 计划（$0/月）** 已全面转向**统一月度积分制（Credit-Based Pricing）**，不再分别计算构建分钟与带宽配额，而是从统一的月度积分池中扣除。

> **说明**
> - 官方定价与说明：[Netlify Pricing](https://www.netlify.com/pricing/) · [套餐与积分文档](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/)
> - **绑卡与超额**：无需绑定信用卡；Free 计划为**硬限额**，当月积分归零后站点将暂停服务直至下个计费周期，不会产生超额账单。

---

## 1. 月度积分与计费消耗

Free 计划每月赠送 **300 Credits（积分）**，不同资源按以下费率扣减：

| 资源类型 | 积分消耗费率 | 若单独使用 300 积分约合 | 官方文档 |
| :--- | :--- | :--- | :--- |
| **生产环境部署（Production Deploy）** | **15 Credits / 次** | 约 **20 次/月** | [积分计费规则](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/) |
| **Web 带宽（Bandwidth）** | **20 Credits / GB** | 约 **15 GB/月** | [积分计费规则](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/) |
| **Web 请求（Web Requests）** | **2 Credits / 10,000 次** | 约 **150 万次/月** | [积分计费规则](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/) |
| **[Functions / Edge Functions](https://docs.netlify.com/build/functions/overview/)**（计算） | **10 Credits / GB-小时** | 约 **30 GB-小时/月** | [Functions 文档](https://docs.netlify.com/build/functions/overview/) |
| **AI 推理网关** | **180 Credits / $1 等值用量** | — | [积分计费规则](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/) |

---

## 2. 不消耗积分的免费功能

| 功能 | 免费说明 | 官方文档 |
| :--- | :--- | :--- |
| **Deploy Previews & 分支部署** | 预览部署与分支部署 **0 积分** | [Deploy Previews](https://docs.netlify.com/deploy/deploy-types/deploy-previews/) |
| **失败部署与回滚** | 构建失败及版本回滚 **0 积分** | [部署管理](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/) |
| **构建分钟数（Build Minutes）** | 不再单独限制构建时长 | [构建概览](https://docs.netlify.com/build/configure-builds/overview/) |
| **[Netlify Forms](https://docs.netlify.com/manage/forms/setup/)** | 表单提交 **不消耗积分** | [Forms 文档](https://docs.netlify.com/manage/forms/setup/) |
| **HTTPS 与自定义域名** | 自动签发 Let's Encrypt 免费 SSL 证书 | [HTTPS 文档](https://docs.netlify.com/manage/domains/secure-domains-with-https/https-ssl/) |

---

## 3. 使用注意事项

1. **关注生产部署频率**：在积分制下，每次触发主分支生产部署都会消耗 15 Credits。如果频繁 `git push` 主分支，300 积分很快会耗尽；建议日常在特性分支开发并利用免费的 Deploy Preview 验收，合并后再统一触发生产部署。
2. **带宽消耗敏感**：1 GB 带宽消耗 20 Credits，图片或大静态资源建议托管到 Cloudflare R2 等零出站费的对象存储中。
3. **老账号与新账号差异**：早期注册的旧版 Starter 账号可能仍沿用旧配额（100 GB 带宽 / 300 构建分钟），具体请以账号 Billing 页面显示为准。
