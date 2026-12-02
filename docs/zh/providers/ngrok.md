# ngrok 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/ngrok.md)

[ngrok](https://ngrok.com/) 是开发者调试本地 Webhook（如 Stripe、GitHub、微信支付回调）与临时展示本地 Web 服务最常用的内网穿透工具，Free 计划现已包含 **1 个免费固定静态开发域名**。

> **说明**
> - 官方定价与文档：[ngrok Pricing](https://ngrok.com/pricing) · [官方限额文档](https://ngrok.com/docs/pricing-limits/)
> - 无需绑定信用卡即可注册使用。

---

## 1. Free 计划额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **固定静态开发域名** | 包含 **1 个**官方分配的固定静态域名（如 `xxx.ngrok-free.app` / `.dev`），重启代理后域名不变（绑定自定义域名需付费） | [定价](https://ngrok.com/pricing) |
| **在线端点与并发代理** | 最多 **3 个**同时在线的端点（Endpoints）与 **3 个**并发代理（Agents） | [限额文档](https://ngrok.com/docs/pricing-limits/) |
| **HTTP 请求数** | 每月 **20,000 次**请求 | [限额文档](https://ngrok.com/docs/pricing-limits/) |
| **出站数据传输** | 每月 **1 GB** 流量 | [限额文档](https://ngrok.com/docs/pricing-limits/) |
| **协议支持** | 支持 HTTP / HTTPS 及基础 TCP 隧道（TCP 端点通常需验证信用卡防滥用） | [定价](https://ngrok.com/pricing) |

---

## 2. 使用注意事项

1. **浏览器拦截警告页**：免费版访问 HTML 网页时，访客首次打开会看到 ngrok 安全提示页（点击一次 Visit Site 后放行，API / Webhook 携带 `ngrok-skip-browser-warning` 请求头或非浏览器 UA 通常不受影响）。
2. **长期对外建站请选替代方案**：ngrok Free 的 1 GB/月流量与 2 万请求主要面向开发联调；如需长期免费穿透对外建站，建议使用 [Cloudflare Tunnel](./cloudflare.md)。
