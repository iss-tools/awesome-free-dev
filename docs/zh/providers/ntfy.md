# ntfy 免费额度指南（跨平台 HTTP Pub-Sub 推送）

> **中文** | [English](../../en/providers/ntfy.md)

[ntfy](https://ntfy.sh/) 是一款极简开源的基于 HTTP 的发布-订阅（Pub-Sub）推送工具。无需注册账号，在任意脚本或服务器中执行一行 `curl -d "任务完成" ntfy.sh/你的主题名`，即可向 **Android、iOS、桌面浏览器与命令行**实时推送通知。

> **说明**
> - 官方入口与文档：[ntfy.sh 官网](https://ntfy.sh/) · [官方帮助文档](https://docs.ntfy.sh/) · [GitHub 源码](https://github.com/binwiederhier/ntfy)
> - **绑卡与方式**：无需绑卡、甚至无需注册即可通过公开主题使用官方托管免费层；同时支持单二进制文件或 Docker 极简自托管（自托管完全无任何限额）。

---

## 1. 官方托管（`ntfy.sh`）免费能力与限制

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **使用方式** | 免费公共主题免注册直接收发；支持 Android / iOS App、Web 推送、附件发送、点击按钮（Action Buttons）与优先级铃声 | [发布文档](https://docs.ntfy.sh/publish/) |
| **每日配额与速率限制** | 官方托管免费层按**来源 IP 地址**统计每日消息条数、单条大小与附件配额（具体阈值随服务器负载动态防滥用调整） | [配置与限额文档](https://docs.ntfy.sh/config/) |
| **保留主题权限** | 公共免费主题任何人知道名称均可读写；保留私有鉴权主题或大幅提升配额需升级付费计划或自托管 | [访问控制文档](https://docs.ntfy.sh/config/#access-control) |

---

## 2. 使用注意事项

1. **云函数共享 IP 易触发 429**：官方托管免费层按来源 IP 计费，如果从 Cloudflare Workers、GitHub Actions、AWS Lambda 等共享出口 IP 推送到 `ntfy.sh`，可能受同 IP 其他用户影响而遇到 `429 Daily message quota reached`。
2. **保护主题名称或自托管**：使用公共 `ntfy.sh` 时务必把 Topic 名称设为高强度随机字符串（如 `my-alerts-9f8a2c7b1e`），避免被他人猜中监听或灌水；最稳妥的方式是用 Docker 在自己的 [Oracle Cloud](./oracle.md) / VPS 上一键部署私有 `ntfy` 服务，彻底零限流。
