# 飞书 / 钉钉 / 企业微信机器人免费推送指南

> **中文** | [English](../../en/providers/feishu-dingtalk.md)

对于中国内地开发者与团队而言，**飞书、钉钉与企业微信**的「群自定义机器人（Webhook）」是最稳定、国内直连零延迟且**完全免费**的告警通知、CI/CD 构建播报与业务消息推送方式。

> **说明**
> - 官方文档：[飞书自定义机器人](https://open.feishu.cn/document/client-docs/bot-v3/add-custom-bot) · [钉钉自定义机器人](https://open.dingtalk.com/document/robots/custom-robot-access) · [企业微信群机器人](https://developer.work.weixin.qq.com/document/path/91770)
> - **绑卡与接入**：无需绑卡与额外付费（注册对应免费版组织/群组即可），直接 HTTP `POST` Webhook URL 即可推送富文本卡片。

---

## 1. 三大平台自定义机器人免费限频对比

| 平台 | 单机器人限频规则 | 超限惩罚 / 表现 | 富文本与安全校验 | 官方文档 |
| :--- | :--- | :--- | :--- | :--- |
| **[飞书（Feishu）](https://open.feishu.cn/document/client-docs/bot-v3/add-custom-bot)** | 单机器人 **100 次/分钟**，且不超过 **5 次/秒** | 返回 `HTTP 429`（响应头 `x-ogw-ratelimit-reset` 提示等待秒数） | 支持交互式消息卡片（Card JSON）、关键词 / IP 白名单 / 签名校验 | [飞书文档](https://open.feishu.cn/document/client-docs/bot-v3/add-custom-bot) |
| **[钉钉（DingTalk）](https://open.dingtalk.com/document/robots/custom-robot-access)** | 单机器人单群 **20 次/分钟** | **超限后直接禁发/限流 10 分钟**（非常严格！） | 支持 Markdown、ActionCard、FeedCard；支持关键词 / 加签 / IP 白名单 | [钉钉文档](https://open.dingtalk.com/document/robots/custom-robot-access) |
| **[企业微信（WeCom）](https://developer.work.weixin.qq.com/document/path/91770)** | 单机器人 **20 条/分钟** | 触发频控拦截并返回限频错误码 | 支持文本、Markdown、图文、文件与模板卡片 | [企业微信文档](https://developer.work.weixin.qq.com/document/path/91770) |

---

## 2. 使用注意事项

1. **钉钉 20 次/分钟强惩罚避坑**：钉钉一旦在 1 分钟内超过 20 条会被**直接封禁 10 分钟**，线上异常风暴时极易导致后续关键告警全部丢失。务必在发送端加本地令牌桶限流、同类告警合并降噪，或在群内创建多个机器人轮询分流。
2. **飞书避开整点高峰**：飞书官方文档特别提醒尽量避免在整点/半点（如 `09:00`、`18:00`）批量并发推送定时日报，可随机错峰偏移几十秒以防触发平台全局流控。
3. **微信个人号直达技巧**：通过「企业微信」创建的群或自建应用，在开启**微信插件**后，消息可直接推送到个人微信的「企业微信」通知栏中，无需单独安装企业微信 App 即可在微信内接收服务器告警。
