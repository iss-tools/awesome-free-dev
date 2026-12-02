# Doppler 免费额度指南（Developer Plan）

> **中文** | [English](../../en/providers/doppler.md)

[Doppler](https://www.doppler.com/) 是老牌云端统一密钥与配置管理平台（Universal Secrets Manager），以极简 CLI 与多平台自动同步体验著称，适合个人开发者与 5 人以内初创小团队统一管理多环境密钥。

> **说明**
> - 官方定价与文档：[Doppler Pricing](https://www.doppler.com/pricing) · [官方限额文档](https://docs.doppler.com/docs/start)
> - **Developer 免费计划**无需绑定信用卡即可使用。

---

## 1. Developer 免费计划额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **团队成员（Users）** | 最多 **5 名用户** | [定价页面](https://www.doppler.com/pricing) |
| **项目与环境数** | 最多 **10 个项目**；每个项目最多 **4 个环境**（如 Dev / Staging / Prod 等） | [限额文档](https://docs.doppler.com/docs/start) |
| **同步与 Webhook** | 最多 **5 个**外部平台同步（Syncs，如 Vercel / GitHub Actions / Cloudflare）与 **5 个** Webhooks | [限额文档](https://docs.doppler.com/docs/start) |
| **日志与速率限制** | 活动审计日志保留 **3 天**；API 限速约 240 次读取/分钟 | [限额文档](https://docs.doppler.com/docs/start) |

---

## 2. 使用注意事项

1. **与 Infisical 对比**：Doppler 界面简洁、开箱即用同步体验稳定，免费 5 名人类成员不挤占基础项目配额，但限 10 个项目与 5 个 Syncs；如果需要无限项目或未来自托管，可对比 [Infisical](./infisical.md)。
2. **本地与 CI 零 `.env` 文件注入**：开发机安装 `doppler` CLI 后通过 `doppler run -- npm run dev` 注入环境变量，CI/CD 可使用 Service Token 只读拉取指定环境配置，避免明文密钥提交到 Git。
3. **升级门槛**：Team 付费套餐按人头计费（约 $21/用户/月起），解锁无限项目、无限同步与更长审计日志保留。
