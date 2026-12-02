# 地图渲染、地理位置服务与 IP 归属零成本方案

> **中文** | [English](../../en/dev/maps-geo-ip.md)

地图与地理位置 API 是个人开发者最容易「踩商用合规红线」或「前端 Key 暴露被盗刷」的领域。本文区分**海外出海**、**国内非商用**与 **IP 归属查询**三大场景，给出选型对比、零成本代码模板与防盗刷清单。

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

## 2. 地图渲染与 LBS 位置服务对比

| 场景 / 平台 | 免费额度亮点 | 商用许可 | 绑卡/认证要求 | 详细文档 |
| :--- | :--- | :--- | :--- | :--- |
| **Mapbox**（出海/全球首选） | 每月 **50,000 次 Web 加载**、25,000 移动 MAU、**100,000 次地理编码/路径规划** | 允许商用（超额按量付费） | 需绑卡 | [mapbox.md](../providers/mapbox.md) |
| **高德开放平台（AMap）** | 个人认证 **150 万次/月**地图定位、**15 万次/月**基础 LBS、5,000 次/月 POI 搜索 | **严禁未授权商用** | 需国内个人实名 | [amap.md](../providers/amap.md) |
| **腾讯位置服务** | 个人 **6,000 次/日**逆地址/地址解析与输入提示（5 QPS）、200 次/日 POI 搜索 | **严禁未授权商用** | 需国内个人实名 | [tencent-lbs.md](../providers/tencent-lbs.md) |

> **零成本可商用开源地图备选**：如果海外项目不想绑卡或担心超额账单，可使用开源前端渲染引擎 **MapLibre GL JS** 搭配 OpenStreetMap / OpenFreeMap 矢量瓦片，零成本且无商业加载次数限制。

---

## 3. IP 归属地与地理信息获取方案

| 方式 / 平台 | 免费额度与数据精度 | 最佳使用方式 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **边缘平台原生请求头（零延迟最省事）** | **完全免费不限次数**；直接读取国家、城市、经纬度、时区与 ASN | 只要流量经过 Cloudflare 或 Vercel，**优先直接读请求头**，无需调用任何外部 IP API | [cloudflare.md](../providers/cloudflare.md) · [vercel.md](../providers/vercel.md) |
| **IPinfo Lite（独立 API + 离线库）** | 注册携带 Token **不限次数免费查询**（国家/大洲/ASN），并提供每日更新的免费离线 MMDB 数据库 | 适合后端离线日志分析、自托管 VPS 归属地识别与防火墙按国家/ASN 拦截 | [ipinfo.md](../providers/ipinfo.md) |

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

## 相关专题方案
- [零成本全栈 Web 应用架构选型指南](./zero-cost-fullstack.md)
- [免费云数据库与缓存选型方案](./database-selection.md)
- [内网穿透、远程组网、密钥管理与代码安全方案](./networking-tunnel-security.md)
