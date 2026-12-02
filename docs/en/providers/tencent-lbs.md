# Tencent Location Service (Tencent LBS) Free Tier Guide

> [中文](../../zh/providers/tencent-lbs.md) | **English**

[Tencent Location Service](https://lbs.qq.com/) is the most seamlessly integrated domestic map and location service platform in the WeChat Mini Program ecosystem, offering WebService APIs, a WeChat Mini Program map plugin, JavaScript APIs, and reverse geocoding services.

> **Notes**
> - Official portal and quota table: [Tencent Location Service Official Site](https://lbs.qq.com/) · [Official Quota Limits Docs](https://lbs.qq.com/service/webService/webServiceGuide/webServiceQuota)
> - **Verification & Commercial Use**: Requires individual real-name verification. Free quotas are shared across all keys under the same account and are **strictly limited to non-commercial / personal learning purposes**.

---

## 1. Individual Developer WebService API Free Quota Breakdown

| API Endpoint | Individual Free Daily Quota (PV) | Concurrency Limit (QPS) | Official Docs |
| :--- | :--- | :--- | :--- |
| **Reverse Geocoding / Geocoding** (coordinate-to-address conversion) | **6,000 requests / day** | 5 QPS | [Quota Table](https://lbs.qq.com/service/webService/webServiceGuide/webServiceQuota) |
| **Keyword Autocomplete / Administrative Division Lookup** | **6,000 requests / day** | 5 QPS | [Quota Table](https://lbs.qq.com/service/webService/webServiceGuide/webServiceQuota) |
| **Place Search / POI Details / Nearby Recommendations** | **200 requests / day** | 5 QPS | [Quota Table](https://lbs.qq.com/service/webService/webServiceGuide/webServiceQuota) |
| **Route Planning (Driving / Walking / Cycling)** | Allocated per the latest official individual quota table (some heavy endpoints such as polygon search default to 0 quota for individuals) | 5 QPS | [Quota Table](https://lbs.qq.com/service/webService/webServiceGuide/webServiceQuota) |

---

## 2. Important Notes

1. **Tight POI search quota**: Tencent Location Service has tightened free POI search quotas for individual developers in recent years (only 200 requests/day); if your personal project needs more free place searches, compare with [AMap (AutoNavi)](./amap.md) (5,000 requests/month).
2. **Commercial mini-programs require licensing**: If your mini-program involves commercial transactions or is operated by an enterprise entity, complete enterprise verification and commercial licensing per official rules, and enable Key signature verification (SK) and domain allowlists to prevent abuse.
