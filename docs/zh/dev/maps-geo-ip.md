# 地图渲染、地理位置服务与 IP 归属零成本方案

> **中文** | [English](../../en/dev/maps-geo-ip.md)

地图与地理位置 API 是个人开发者最容易「踩商用合规红线」或「前端 Key 暴露被盗刷」的领域。本文区分**海外出海**、**国内非商用**与 **IP 归属查询**三大场景，从**免费配额与 QPS、商用许可、坐标系与防盗刷控制、绑卡/实名要求**四个维度提供对比与公式化省额度代码模板。

---

## 1. 地理位置能力架构选型图

```mermaid
flowchart TD
    GEO["你的定位 / 地图需求是什么？"] --> MAP["交互地图 / 路径规划 / POI 搜索"]
    GEO --> IP["识别访客国家 / 城市 / ASN"]

    MAP --> GLOBAL["出海 / 可商用 → Mapbox (5万次/月) 或 MapLibre + OSM"]
    MAP --> CN["国内非商用个人项目 → 高德开放平台 (150万定位) / 腾讯位置服务"]

    IP --> EDGE_HDR["流量经 Cloudflare / Vercel → 直接读边缘请求头 (0 延迟 0 成本)"]
    IP --> OFFLINE["自托管 VPS / 日志分析 → IPinfo Lite (Token 无限查询 + 离线 MMDB)"]
```

---

## 2. 地图渲染与 LBS 位置服务多维对比

| 场景 / 平台 | 免费额度亮点与限频 | 商用许可 | 坐标系与防盗刷能力 | 绑卡/认证要求 | 详评与官方直链 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Mapbox**（出海/全球首选） | **50,000 Web 加载/月**、25,000 移动 MAU、**100,000 地理编码/路径规划** | 允许商用（超额按量付费） | WGS-84；支持 URL 域名白名单防盗刷 | 需绑卡 | [详评](../providers/mapbox.md) · [官方定价](https://www.mapbox.com/pricing) |
| **高德开放平台（AMap）** | 个人认证 **150 万次/月**定位、**15 万次/月**基础 LBS、5,000 POI/月 | **严禁未授权商用** | GCJ-02；支持 Referer 域名/IP 白名单 | 需国内个人实名 | [详评](../providers/amap.md) · [流量限制文档](https://lbs.amap.com/api/webservice/guide/tools/flowlevel) |
| **腾讯位置服务** | 个人 **6,000 次/日**解析与提示（5 QPS）、200 次/日 POI 搜索 | **严禁未授权商用** | GCJ-02；支持域名白名单与签名校验 | 需国内个人实名 | [详评](../providers/tencent-lbs.md) · [配额文档](https://lbs.qq.com/service/webService/webServiceGuide/webServiceQuota) |

> **零成本可商用开源地图备选**：如果海外项目不想绑卡或担心超额账单，可使用开源前端渲染引擎 **MapLibre GL JS** 搭配 OpenStreetMap / OpenFreeMap 矢量瓦片，零成本且无商业加载次数限制。

---

## 3. IP 归属地与地理信息获取方案

| 方式 / 平台 | 免费额度与数据精度 | 延迟与离线部署能力 | 最佳使用方式 | 详评与官方直链 |
| :--- | :--- | :--- | :--- | :--- |
| **边缘平台原生请求头** | **完全免费不限次数**；国家、城市、经纬度、时区与 ASN | **0 ms 零外部请求**（边缘网关直接注入） | 流量经过 Cloudflare 或 Vercel 时**直接读请求头**，不调外部 API | [Cloudflare](../providers/cloudflare.md) · [Vercel](../providers/vercel.md) |
| **IPinfo Lite（API + 离线库）** | 注册带 Token **不限次数免费查询**（国家/大洲/ASN） | 提供每日更新免费**离线 MMDB 数据库** | 适合后端离线日志分析、自托管 VPS 识别与防火墙拦截 | [详评](../providers/ipinfo.md) · [IPinfo Lite](https://ipinfo.io/lite) |

---

## 4. 零成本代码实战模板

### A. 在 Cloudflare Workers / Vercel Edge 中零成本读取访客地理信息
```ts
// Cloudflare Workers（零外部请求、免费不限次）
export default {
  fetch(request: Request) {
    const cf = (request as Request & { cf?: Record<string, unknown> }).cf;
    return Response.json({
      country: cf?.country,
      city: cf?.city,
      timezone: cf?.timezone,
      asn: cf?.asn,
    });
  },
};

// Vercel Edge / Next.js Route Handler
export function GET(req: Request) {
  return Response.json({
    country: req.headers.get("x-vercel-ip-country"),
    city: decodeURIComponent(req.headers.get("x-vercel-ip-city") || ""),
    timezone: req.headers.get("x-vercel-ip-timezone"),
  });
}
```

### B. 网格化缓存逆地理编码结果（节省 80%+ LBS 配额）
将经纬度截断保留 3 位小数（精度约 100 米网格）作为缓存 Key 存入 [Upstash Redis](../providers/upstash.md) 或 [Cloudflare KV](../providers/cloudflare.md)，相同区域直接命中缓存：
```ts
export function geoCacheKey(lat: number, lng: number) {
  return `revgeo:${lat.toFixed(3)}:${lng.toFixed(3)}`;
}
```

---

## 5. 防盗刷与合规避坑要点

1. **前端地图 Key 必须配 Referer 域名白名单**：Mapbox Public Token（`pk.`）、高德 JS Key、腾讯位置服务 Key 暴露在浏览器源码中，上线前务必在控制台严格限制允许调用的域名列表，防止被扒取盗刷账单或耗尽日配额。
2. **国内地图商业化合规**：高德与腾讯位置服务的免费个人配额仅用于学习与非盈利展示；如果小程序或网站涉及收费、广告变现或企业主体经营，务必提前评估官方商业授权费用。
3. **国内坐标系转换提醒**：GPS 原始坐标为 `WGS-84`，高德与腾讯地图使用加密的 `GCJ-02`（火星坐标）；跨地图渲染轨迹或标记点时注意先做坐标转换，避免几百米偏移。

---

## 6. 涉及厂商官方文档速查

| 厂商 | 站内详评 | 官方网站 / 控制台 | 配额与开发文档 |
| :--- | :--- | :--- | :--- |
| **Mapbox** | [mapbox.md](../providers/mapbox.md) | [官网与定价](https://www.mapbox.com/pricing) | [Mapbox 文档](https://docs.mapbox.com/) |
| **高德开放平台** | [amap.md](../providers/amap.md) | [高德开放平台](https://lbs.amap.com/) | [流量限制文档](https://lbs.amap.com/api/webservice/guide/tools/flowlevel) |
| **腾讯位置服务** | [tencent-lbs.md](../providers/tencent-lbs.md) | [腾讯位置服务](https://lbs.qq.com/) | [配额限制文档](https://lbs.qq.com/service/webService/webServiceGuide/webServiceQuota) |
| **IPinfo** | [ipinfo.md](../providers/ipinfo.md) | [IPinfo Lite](https://ipinfo.io/lite) · [定价](https://ipinfo.io/pricing) | [开发者文档](https://ipinfo.io/developers) |
| **Cloudflare / Vercel** | [cloudflare.md](../providers/cloudflare.md) · [vercel.md](../providers/vercel.md) | [Cloudflare](https://www.cloudflare.com/plans/) · [Vercel](https://vercel.com/pricing) | [Vercel 限额文档](https://vercel.com/docs/limits) |

---

## 相关专题方案
- [零成本全栈 Web 应用架构选型指南](./zero-cost-fullstack.md)
- [免费云数据库与缓存选型方案](./database-selection.md)
- [内网穿透、远程组网、密钥管理与代码安全方案](./networking-tunnel-security.md)
