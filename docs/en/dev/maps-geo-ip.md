# Zero-Cost Map Rendering, Geolocation & IP Lookup Guide

> [中文](../../zh/dev/maps-geo-ip.md) | **English**

Maps and geolocation APIs are among the easiest areas for solo developers to accidentally cross commercial licensing boundaries or get hit by frontend key abuse. This guide breaks down **global/commercial apps**, **China non-commercial projects**, and **IP geolocation lookups**, providing comparison tables, zero-cost code templates, and anti-abuse checklists.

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

## 2. Map Rendering & LBS Platform Comparison

| Scenario / Platform | Free Tier Highlights | Commercial License | Card / Verification Required | Details |
| :--- | :--- | :--- | :--- | :--- |
| **Mapbox** (Top Global Choice) | **50,000 web loads/mo**, 25,000 mobile MAU, **100,000 geocoding/directions requests/mo** | Commercial use allowed (pay-as-you-go beyond quota) | Card required | [mapbox.md](../providers/mapbox.md) |
| **AMap Open Platform (高德开放平台)** | Personal verified: **1.5M map positioning/mo**, **150k basic LBS/mo**, 5,000 POI searches/mo | **Strictly prohibited without commercial license** | China personal ID verification | [amap.md](../providers/amap.md) |
| **Tencent Location Service (腾讯位置服务)** | Personal: **6,000 geocoding/reverse-geocoding & autocomplete calls/day** (5 QPS), 200 POI searches/day | **Strictly prohibited without commercial license** | China personal ID verification | [tencent-lbs.md](../providers/tencent-lbs.md) |

> **Zero-Cost Commercial-Friendly Open-Source Alternative**: If your global project wants to avoid binding a credit card or risking overage bills, use the open-source frontend renderer **MapLibre GL JS** paired with OpenStreetMap / OpenFreeMap vector tiles—completely free with no commercial load limits.

---

## 3. IP Geolocation & Metadata Solutions

| Method / Platform | Free Quota & Data Precision | Best Usage Pattern | Details |
| :--- | :--- | :--- | :--- |
| **Edge Platform Native Headers (Zero Latency & Easiest)** | **100% free & unlimited**; directly provides country, city, lat/lng, timezone, and ASN | Whenever traffic flows through Cloudflare or Vercel, **read the request headers directly** instead of calling any external IP API | [cloudflare.md](../providers/cloudflare.md) · [vercel.md](../providers/vercel.md) |
| **IPinfo Lite (Standalone API + Offline DB)** | **Unlimited free queries** with a registered token (country/continent/ASN), plus a daily-updated free offline MMDB database | Ideal for backend offline log analysis, self-hosted VPS IP lookups, and country/ASN firewall blocking | [ipinfo.md](../providers/ipinfo.md) |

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

## Related Guides
- [Zero-Cost Full-Stack Web App Architecture Guide](./zero-cost-fullstack.md)
- [Free Cloud Database & Cache Selection Guide](./database-selection.md)
- [Zero-Cost Tunneling, Mesh Networking, Secrets Management & Code Security Guide](./networking-tunnel-security.md)
