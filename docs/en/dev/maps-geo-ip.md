# Zero-Cost Map Rendering, Geolocation & IP Lookup Guide

> [中文](../../zh/dev/maps-geo-ip.md) | **English**

Maps and geolocation APIs are among the easiest areas for solo developers to accidentally cross commercial licensing boundaries or get hit by frontend key abuse. This guide compares solutions across **quotas & QPS limits, commercial terms, coordinate systems & anti-abuse controls, and card/KYC gates** with direct official links.

---

## 1. Geolocation Architecture Decision Tree

```mermaid
flowchart TD
    GEO["What is your location / mapping requirement?"] --> MAP["Interactive Maps / Routing / POI Search"]
    GEO --> IP["Detect Visitor Country / City / ASN"]

    MAP --> GLOBAL["Global / Commercial -> Mapbox (50k/mo) or MapLibre + OSM"]
    MAP --> CN["China Non-Commercial Personal Projects -> AMap (1.5M/mo) / Tencent LBS"]

    IP --> EDGE_HDR["Traffic via Cloudflare / Vercel -> Read Edge Request Headers (0 Latency, $0 Cost)"]
    IP --> OFFLINE["Self-Hosted VPS / Log Analysis -> IPinfo Lite (Unlimited Token Queries + Offline MMDB)"]
```

---

## 2. Map Rendering & LBS Multi-Dimensional Comparison

| Scenario / Platform | Free Quota & QPS | Commercial License | Coordinate System & Security | Card / KYC Gate | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Mapbox** (Top Global Pick) | **50k web loads/mo**, 25k mobile MAU, **100k geocoding/directions/mo** | Commercial OK (pay-as-you-go overages) | WGS-84; domain URL allowlist | Card required | [Guide](../providers/mapbox.md) · [Pricing](https://www.mapbox.com/pricing) |
| **AMap (高德开放平台)** | Personal verified: **1.5M positioning/mo**, **150k LBS/mo**, 5,000 POI/mo | **Strictly prohibited without license** | GCJ-02; Referer/IP allowlists | China personal KYC | [Guide](../providers/amap.md) · [Quota Docs](https://lbs.amap.com/api/webservice/guide/tools/flowlevel) |
| **Tencent LBS (腾讯位置服务)** | Personal: **6,000 geocoding/autocomplete/day** (5 QPS), 200 POI/day | **Strictly prohibited without license** | GCJ-02; domain allowlist & sig check | China personal KYC | [Guide](../providers/tencent-lbs.md) · [Quota Docs](https://lbs.qq.com/service/webService/webServiceGuide/webServiceQuota) |

> **Zero-Cost Commercial-Friendly Open-Source Alternative**: If your global project wants to avoid binding a credit card or risking overage bills, use the open-source frontend renderer **MapLibre GL JS** paired with OpenStreetMap / OpenFreeMap vector tiles—completely free with no commercial load limits.

---

## 3. IP Geolocation & Metadata Solutions

| Method / Platform | Free Quota & Data Precision | Latency & Offline Support | Best Usage Pattern | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- |
| **Edge Platform Native Headers** | **100% free & unlimited**; country, city, lat/lng, timezone, ASN | **0 ms zero external hops** (injected at edge) | Whenever traffic flows through Cloudflare or Vercel, **read request headers directly** | [Cloudflare](../providers/cloudflare.md) · [Vercel](../providers/vercel.md) |
| **IPinfo Lite (API + Offline DB)** | **Unlimited free queries** with token (country/continent/ASN) | Daily-updated free **offline MMDB database** | Backend offline log enrichment, self-hosted VPS IP lookups & firewalls | [Guide](../providers/ipinfo.md) · [IPinfo Lite](https://ipinfo.io/lite) |

---

## 4. Zero-Cost Code Templates

### A. Reading Visitor Geolocation at Zero Cost in Cloudflare Workers / Vercel Edge
```ts
// Cloudflare Workers (zero external requests, free & unlimited)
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

### B. Grid-Based Caching for Reverse Geocoding (Saves 80%+ LBS Quota)
Truncate latitude and longitude to 3 decimal places (~100-meter grid precision) as a cache key stored in [Upstash Redis](../providers/upstash.md) or [Cloudflare KV](../providers/cloudflare.md), serving nearby coordinates directly from cache:
```ts
export function geoCacheKey(lat: number, lng: number) {
  return `revgeo:${lat.toFixed(3)}:${lng.toFixed(3)}`;
}
```

---

## 5. Anti-Abuse & Compliance Checklist

1. **Restrict frontend map keys with Referer domain allowlists**: Mapbox Public Tokens (`pk.`), AMap JS Keys, and Tencent LBS Keys are exposed in browser source code. Always configure strict allowed-domain lists in the provider console before launch to prevent key scraping from running up bills or exhausting daily quotas.
2. **China map commercial compliance**: Free personal quotas from AMap and Tencent Location Service are strictly for learning and non-profit display. If your mini-program or website involves paid features, ad monetization, or corporate operation, evaluate official commercial licensing costs upfront.
3. **China coordinate system conversion**: Raw GPS coordinates use `WGS-84`, whereas AMap and Tencent Maps use encrypted `GCJ-02` coordinates. Convert coordinates before rendering tracks or markers across different map providers to avoid offsets of several hundred meters.

---

## 6. Referenced Providers & Official Links

| Provider | Handbook Doc | Official Site & Console | Quotas & Docs |
| :--- | :--- | :--- | :--- |
| **Mapbox** | [mapbox.md](../providers/mapbox.md) | [Pricing](https://www.mapbox.com/pricing) | [Mapbox Docs](https://docs.mapbox.com/) |
| **AMap (高德)** | [amap.md](../providers/amap.md) | [lbs.amap.com](https://lbs.amap.com/) | [Quota Reference](https://lbs.amap.com/api/webservice/guide/tools/flowlevel) |
| **Tencent LBS** | [tencent-lbs.md](../providers/tencent-lbs.md) | [lbs.qq.com](https://lbs.qq.com/) | [Quota Reference](https://lbs.qq.com/service/webService/webServiceGuide/webServiceQuota) |
| **IPinfo** | [ipinfo.md](../providers/ipinfo.md) | [IPinfo Lite](https://ipinfo.io/lite) · [Pricing](https://ipinfo.io/pricing) | [Developer Docs](https://ipinfo.io/developers) |
| **Cloudflare / Vercel** | [cloudflare.md](../providers/cloudflare.md) · [vercel.md](../providers/vercel.md) | [Cloudflare](https://www.cloudflare.com/plans/) · [Vercel](https://vercel.com/pricing) | [Vercel Limits](https://vercel.com/docs/limits) |

---

## Related Guides
- [Zero-Cost Full-Stack Web App Architecture Guide](./zero-cost-fullstack.md)
- [Free Cloud Database & Cache Selection Guide](./database-selection.md)
- [Zero-Cost Tunneling, Mesh Networking, Secrets Management & Code Security Guide](./networking-tunnel-security.md)
