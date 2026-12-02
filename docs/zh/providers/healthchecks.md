# Healthchecks.io 免费额度指南（Hobbyist Plan）

> **中文** | [English](../../en/providers/healthchecks.md)

[Healthchecks.io](https://healthchecks.io/) 是开源的**定时任务与后台脚本「心跳死信监控」服务**（Dead Man's Switch）。只需在数据库备份、Cron 任务或同步脚本末尾发一次 HTTP `curl` Ping，一旦脚本静默崩溃未按时上报，系统就会立即触发告警。

> **说明**
> - 官方定价与文档：[Healthchecks.io Pricing](https://healthchecks.io/pricing/) · [官方文档](https://healthchecks.io/docs/) · [GitHub 开源仓库](https://github.com/healthchecks/healthchecks)
> - **Hobbyist 免费计划**无需绑定信用卡，支持丰富告警集成，也支持完全免费自托管。

---

## 1. Hobbyist 免费计划额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **心跳监控项（Checks）** | 最多 **20 个** Cron / 后台任务监控项 | [定价对比](https://healthchecks.io/pricing/) |
| **团队成员** | 最多 **3 名**成员 | [定价对比](https://healthchecks.io/pricing/) |
| **通知告警渠道** | 免费支持 **Email、Slack、Discord、Telegram、ntfy、Webhook、钉钉/飞书** 等 20+ 种集成 | [告警集成文档](https://healthchecks.io/docs/) |
| **上报日志保留** | 每个监控项保留最近 **100 条** Ping 记录（或约 7 天历史） | [定价对比](https://healthchecks.io/pricing/) |

---

## 2. 使用注意事项

1. **被动监听 vs 主动探测**：Healthchecks.io 专门解决「内网备份脚本 / Cron 静默挂掉无人察觉」的痛点（被动等你的脚本上报 Ping），不做主动外部 HTTP 探活；如需对外网站存活探测，搭配 [UptimeRobot](./uptimerobot.md) 或 [Better Stack](./better-stack.md)。
2. **支持耗时与失败上报**：可在任务开始时 Ping `/start`、异常时 Ping `/fail`，监控脚本是否超时或提前报错。
