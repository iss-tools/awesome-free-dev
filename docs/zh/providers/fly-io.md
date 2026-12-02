# Fly.io 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/fly-io.md)

[Fly.io](https://fly.io/) 是基于 Firecracker 微虚拟机（MicroVM）的全球边缘容器托管平台，支持将 Docker 容器、有状态服务与数据库部署到离用户最近的全球多地机房，并支持毫秒级冷启动与自动缩容至零（Auto-Stop / Auto-Start）。

> **说明**
> - 官方定价与文档：[Fly.io Pricing](https://fly.io/pricing) · [官方计费文档](https://fly.io/docs/about/pricing/)
> - Fly.io 已全面转向**按月赠送固定用量抵扣金**的弹性免费模式，方便自由组合计算、存储卷与网络资源。

---

## 1. 免费额度明细

| 计划 / 场景 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **未绑卡体验** | 赠送 **$1 起步额度**用于快速体验部署 | [计费说明](https://fly.io/docs/about/pricing/) |
| **绑卡 Free Plan** | 绑定信用卡后，每月提供最高 **$5 免费用量额度**（覆盖最多 3 台 Machines、持久卷、网络带宽等组合） | [Fly.io Pricing](https://fly.io/pricing) |
| **典型免费可用配置** | $5/月额度通常足以覆盖 1 台轻量 `shared-cpu-1x`（256 MB RAM）常驻虚拟机、少量持久化 Volume 与出站流量，或搭配自动启停运行多台低频服务 | [Machines 文档](https://fly.io/docs/machines/) |
| **SSL 与全球路由** | 免费 Anycast IPv6、共享 IPv4 与自动 Let's Encrypt TLS 证书（独立专用 IPv4 需额外按月收费） | [网络文档](https://fly.io/docs/networking/) |

---

## 2. 使用注意事项

1. **避免误开专用 IPv4**：默认分配的共享 IPv4 与 IPv6 免费；如果在配置中额外申请 Dedicated IPv4，每个地址每月会产生约 $2 费用并快速消耗免费额度。
2. **善用 Auto-Stop / Auto-Start**：在 `fly.toml` 中开启 `auto_stop_machines = "stop"` 和 `auto_start_machines = true`，无流量时自动停止计费，有请求时秒级唤醒，极大节省每月 $5 额度。
3. **超额自动计费提醒**：绑卡后若超出 $5/月 免费额度会进入按量付费，建议定期在控制台检查账单预览与资源用量。
