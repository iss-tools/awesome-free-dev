# AMap (AutoNavi) Open Platform Free Tier Guide

> [中文](../../zh/providers/amap.md) | **English**

[AMap Open Platform](https://lbs.amap.com/) (AutoNavi) is China's most comprehensive and up-to-date mapping and LBS (Location-Based Services) platform. It provides generous monthly non-commercial free call quotas for **verified individual developers**, covering JS map rendering, geocoding, route planning, and geolocation.

> **Note**
> - Official Docs & Quotas: [AMap Open Platform](https://lbs.amap.com/) · [Individual / Enterprise Quotas & Traffic Limits](https://lbs.amap.com/api/webservice/guide/tools/flowlevel)
> - Free quotas are **strictly limited to non-commercial use** and require real-name identity verification before use.

---

## 1. Free Quota Details for Verified Individual Developers

| Service Category | Typical Included APIs | Individual Monthly Free Quota | Official Docs |
| :--- | :--- | :--- | :--- |
| **Basic Map & Location Services** | JS API map loading, online geolocation, etc. | **1,500,000 calls / month** | [Traffic Limit Docs](https://lbs.amap.com/api/webservice/guide/tools/flowlevel) |
| **Basic LBS Services** | Geocoding / reverse geocoding, route planning, coordinate conversion, administrative district query, IP geolocation, static maps, etc. (shared pool) | **150,000 calls / month** | [Traffic Limit Docs](https://lbs.amap.com/api/webservice/guide/tools/flowlevel) |
| **Basic Search Services** | POI keyword search, nearby search, polygon search, input tips | **5,000 calls / month** | [Traffic Limit Docs](https://lbs.amap.com/api/webservice/guide/tools/flowlevel) |

---

## 2. Important Notes

1. **Unauthorized Commercial Use Strictly Prohibited**: AMap's free quotas are strictly limited to personal learning, academic research, and non-profit projects. Any commercial app, mini-program, or for-profit website must purchase a commercial license, or risk legal compliance issues and account suspension.
2. **Configure Security Key & Domain Allowlist**: Using JS API 2.0 requires pairing with `securityJsCode` (in production, proxy requests through your backend server to hide the secret key) and configuring a Referer domain allowlist.
