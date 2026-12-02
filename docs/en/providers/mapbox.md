# Mapbox Free Quota Guide (Pay-as-you-go Free Tier)

> [中文](../../zh/providers/mapbox.md) | **English**

[Mapbox](https://www.mapbox.com/) is a favorite vector map and location services platform among developers and designers worldwide. It offers highly customizable WebGL interactive maps, geocoding, routing, and static map images, with independent monthly free quotas for each API.

> **Notes**
> - Official pricing & docs: [Mapbox Pricing](https://www.mapbox.com/pricing) · [Official Developer Docs](https://docs.mapbox.com/)
> - Account activation typically requires a credit card (to prevent service interruption on overages), with no charges as long as you stay within the monthly free quotas.

---

## 1. Monthly Free Quota Breakdown by Core Service

| Service Module | Monthly Free Quota | Official Docs |
| :--- | :--- | :--- |
| **Web Interactive Maps (Mapbox GL JS)** | First **50,000** map loads free | [Pricing Page](https://www.mapbox.com/pricing) |
| **Mobile Maps (iOS / Android SDK)** | First **25,000 MAU** (Monthly Active Users) free | [Pricing Page](https://www.mapbox.com/pricing) |
| **Geocoding (Geocoding API)** | First **100,000** requests free | [Geocoding Docs](https://docs.mapbox.com/api/search/geocoding/) |
| **Routing (Directions / Matrix API)** | First **100,000** requests/elements free | [Directions Docs](https://docs.mapbox.com/api/navigation/directions/) |
| **Static Map Images (Static Images API)** | First **50,000** requests free | [Static Images Docs](https://docs.mapbox.com/api/maps/static-images/) |

---

## 2. Important Notes

1. **Always configure URL allowlists for Public Tokens**: Any `pk.` token exposed in frontend code must have `URL Restrictions` configured in the Mapbox dashboard (restricting calls strictly to your own domains) to prevent unauthorized third parties from exhausting your free quota and incurring charges.
2. **Watch out for APIs with lower free tiers**: Some newer APIs (such as Address Autofill) have much smaller free quotas (e.g., 1,000 requests/month). Always verify the official pricing table before integrating.
3. **Card-free open-source alternative**: If you only need basic vector map rendering, consider using open-source **MapLibre GL JS** with free OpenFreeMap / OpenStreetMap tiles.
