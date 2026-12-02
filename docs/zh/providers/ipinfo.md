# IPinfo 免费额度指南（IPinfo Lite）

> **中文** | [English](../../en/providers/ipinfo.md)

[IPinfo](https://ipinfo.io/) 是开发者最常用的高精度 IP 地理位置与 ASN（自治系统号）查询 API。其推出的 **IPinfo Lite** 免费方案为注册 Token 用户提供**不限次数的免费查询**以及免费离线数据库下载。

> **说明**
> - 官方定价与文档：[IPinfo Pricing](https://ipinfo.io/pricing) · [IPinfo Lite 官方说明](https://ipinfo.io/lite) · [API 文档](https://ipinfo.io/developers)
> - 无需绑定信用卡，注册领取免费 Token 后即可不限次数调用 Lite 接口。

---

## 1. IPinfo Lite 免费额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **API 请求次数（携带 Token）** | **不限次数（Unlimited）**，无每日或每月固定总量上限 | [IPinfo Lite](https://ipinfo.io/lite) |
| **返回数据字段** | 国家/地区（Country）、大洲（Continent）与基础 **ASN 自治系统信息**（支持 IPv4 & IPv6） | [IPinfo Lite](https://ipinfo.io/lite) |
| **免费离线数据库** | 支持免费下载每日更新的 Lite 离线 MMDB / CSV / JSON 数据库（适合本地零延迟查询） | [IPinfo Lite](https://ipinfo.io/lite) |
| **付费高级字段** | 城市级定位、经纬度坐标、运营商详情、VPN/代理/隐私检测与公司归属需升级付费套餐 | [定价对比](https://ipinfo.io/pricing) |

---

## 2. 使用注意事项

1. **必须注册并携带 Token**：不带 Token 的匿名公开调用会受到严格的共享 IP 限频保护；免费注册获取 Token 即可解锁 Lite 无上限调用。
2. **边缘场景优先用平台自带 Header**：如果应用部署在 [Cloudflare Workers](./cloudflare.md) 或 [Vercel](./vercel.md)，可直接从请求头免费读取用户国家、城市、经纬度与时区（如 `request.cf` / `x-vercel-ip-city`），零额外网络请求开销。
