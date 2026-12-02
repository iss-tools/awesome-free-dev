# cron-job.org 免费额度指南

> **中文** | [English](../../en/providers/cron-job-org.md)

[cron-job.org](https://cron-job.org/) 是由开源社区捐赠维持的 **100% 完全免费云端 HTTP 定时任务调度服务**，最高支持**每分钟触发一次**，是弥补 Vercel Hobby（每天仅限 1 次 Cron）或激活休眠服务的极佳工具。

> **说明**
> - 官方入口与文档：[cron-job.org 官网](https://cron-job.org/en/) · [官方说明与文档](https://docs.cron-job.org/)
> - 无付费墙，无需绑定信用卡，完全免费（遵循合理使用原则）。

---

## 1. 免费能力与限制明细

| 维度 | 免费能力 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **最低触发频率** | 最高支持**每分钟执行 1 次**（每小时 60 次），支持标准 Cron 表达式与自定义时区 | [官方文档](https://docs.cron-job.org/) |
| **任务数量** | 无严格付费门槛限制（遵循合理使用政策 Fair Use） | [FAQ](https://cron-job.org/en/faq/) |
| **单次 HTTP 超时与响应** | 单次请求超时上限 **30 秒**；响应读取上限 **64 KB**；支持自定义 HTTP Method、Header、Body 与基础认证 | [官方文档](https://docs.cron-job.org/) |
| **执行历史与失败通知** | 保留最近 **50 次**执行记录（含响应体）；支持任务连续失败自动发邮件告警 | [官方文档](https://docs.cron-job.org/) |

---

## 2. 使用注意事项

1. **接口必须做好鉴权**：通过 cron-job.org 调用自己的 Webhook / Serverless API 时，务必在自定义 Header 中传入 `Authorization: Bearer <SECRET>` 密钥校验，防止公开 URL 被恶意触发。
2. **连续失败自动禁用保护**：如果目标接口持续报错多次，cron-job.org 会自动暂停该任务并发送邮件通知，修复接口后记得手动重新启用。
