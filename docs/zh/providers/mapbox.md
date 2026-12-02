# Mapbox 免费额度指南（Pay-as-you-go 免费层）

> **中文** | [English](../../en/providers/mapbox.md)

[Mapbox](https://www.mapbox.com/) 是全球开发者与设计师最喜爱的矢量地图与位置服务平台，提供高度可定制样式的 WebGL 交互地图、地理编码、路线规划与静态地图图片，各项接口均包含独立的每月免费额度。

> **说明**
> - 官方定价与文档：[Mapbox Pricing](https://www.mapbox.com/pricing) · [官方开发者文档](https://docs.mapbox.com/)
> - 开通账号通常需要绑定信用卡（防止超额中断），在月度免费额度内不会扣费。

---

## 1. 各核心服务每月免费额度明细

| 服务模块 | 每月免费额度 | 官方文档 |
| :--- | :--- | :--- |
| **Web 交互地图（Mapbox GL JS）** | 前 **50,000 次**地图加载免费 | [定价页面](https://www.mapbox.com/pricing) |
| **移动端地图（iOS / Android SDK）** | 前 **25,000 MAU**（月活跃用户）免费 | [定价页面](https://www.mapbox.com/pricing) |
| **地理编码（Geocoding API）** | 前 **100,000 次**请求免费 | [Geocoding 文档](https://docs.mapbox.com/api/search/geocoding/) |
| **路径规划（Directions / Matrix API）** | 前 **100,000 次**请求/元素免费 | [Directions 文档](https://docs.mapbox.com/api/navigation/directions/) |
| **静态地图图片（Static Images API）** | 前 **50,000 次**请求免费 | [Static Images 文档](https://docs.mapbox.com/api/maps/static-images/) |

---

## 2. 使用注意事项

1. **务必为 Public Token 配置 URL 白名单**：前端暴露的 `pk.` Token 必须在 Mapbox 后台设置 `URL Restrictions`（限定仅允许自己的域名调用），防止被他人盗用刷爆免费额度产生账单。
2. **注意低免费额度接口**：部分新接口（如 Address Autofill 地址自动补全）免费额度较低（如 1,000 次/月），接入前请先核对官网价格表。
3. **完全免绑卡开源替代**：如果只需要基础矢量地图展示，也可使用开源的 **MapLibre GL JS** 搭配 OpenFreeMap / OpenStreetMap 免费瓦片。
