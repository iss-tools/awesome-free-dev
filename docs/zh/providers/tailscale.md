# Tailscale 免费额度指南（Personal Plan）

> **中文** | [English](../../en/providers/tailscale.md)

[Tailscale](https://tailscale.com/) 是基于 WireGuard 协议的零配置 Mesh VPN 与内网穿透工具，可在几分钟内把家用 NAS、公司电脑、手机与云服务器（如 Oracle Cloud / AWS）连入同一个加密虚拟局域网，并提供 Serve 与 Funnel 端口暴露能力。

> **说明**
> - 官方定价与文档：[Tailscale Pricing](https://tailscale.com/pricing) · [官方文档首页](https://tailscale.com/kb)
> - **Personal 个人计划永久免费**（无需绑定信用卡，限非商用个人用途）。

---

## 1. Personal 免费计划额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **用户数（Users）** | 单 Tailnet 最多 **6 名用户** | [定价对比](https://tailscale.com/pricing) |
| **个人终端设备（User Devices）** | **不限设备数量**（手机、笔记本、台式机等） | [定价对比](https://tailscale.com/pricing) |
| **标签资源（Tagged Resources）** | 包含 **50 个**带标签设备（服务器、Subnet Router、Exit Node 等） | [定价对比](https://tailscale.com/pricing) |
| **ACL 权限组与子网路由** | 最多 **3 个**访问控制组（ACL Groups）；支持 Subnet Routers 与 Exit Nodes | [ACL 文档](https://tailscale.com/kb/1018/acls) |
| **临时节点（Ephemeral / CI 节点）** | 每月 **1,000 分钟**免费临时节点时长 | [Ephemeral Nodes 文档](https://tailscale.com/kb/1111/ephemeral-nodes) |
| **[MagicDNS](https://tailscale.com/kb/1081/magicdns) & [Tailscale Funnel](https://tailscale.com/kb/1223/funnel)** | 内置内网域名解析、自动 HTTPS 证书，以及免费公网端口透传（Funnel） | [Funnel 文档](https://tailscale.com/kb/1223/funnel) |

---

## 2. 使用注意事项

1. **优先 P2P 直连，中继自动兜底**：Tailscale 会尽量打洞建立点对点直连（满速且零中转延迟）；无法直连时自动经官方 DERP 服务器中继（带宽受限，可自建 DERP 节点优化国内速度）。
2. **与 Cloudflare Tunnel 对比**：Tailscale 适合「自己/小团队私密访问 SSH、NAS、内网数据库与任意 TCP/UDP 服务」；公开对外提供 Web 站点与 CDN 加速则更推荐 [Cloudflare Tunnel](./cloudflare.md)。
