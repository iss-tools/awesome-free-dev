# IPinfo Free Quota Guide (IPinfo Lite)

> [中文](../../zh/providers/ipinfo.md) | **English**

[IPinfo](https://ipinfo.io/) is one of the most popular high-accuracy IP geolocation and ASN (Autonomous System Number) lookup APIs for developers. Its **IPinfo Lite** free tier provides **unlimited free lookups** for registered token holders as well as free offline database downloads.

> **Notes**
> - Official pricing & docs: [IPinfo Pricing](https://ipinfo.io/pricing) · [IPinfo Lite Overview](https://ipinfo.io/lite) · [API Docs](https://ipinfo.io/developers)
> - No credit card required. Sign up for a free token to call the Lite API with unlimited requests.

---

## 1. IPinfo Lite Free Quota Breakdown

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **API Requests (with Token)** | **Unlimited**, with no fixed daily or monthly total cap | [IPinfo Lite](https://ipinfo.io/lite) |
| **Returned Data Fields** | Country, Continent, and basic **ASN info** (supports IPv4 & IPv6) | [IPinfo Lite](https://ipinfo.io/lite) |
| **Free Offline Databases** | Free downloads of daily updated Lite offline MMDB / CSV / JSON databases (ideal for zero-latency local lookups) | [IPinfo Lite](https://ipinfo.io/lite) |
| **Paid Advanced Fields** | City-level geolocation, latitude/longitude coordinates, carrier details, VPN/proxy/privacy detection, and company attribution require a paid plan | [Pricing Comparison](https://ipinfo.io/pricing) |

---

## 2. Important Notes

1. **Register and pass your token**: Anonymous public requests without a token are subject to strict shared-IP rate limiting. Signing up for a free token unlocks unlimited Lite API calls.
2. **Prefer platform headers at the edge**: If your app is deployed on [Cloudflare Workers](./cloudflare.md) or [Vercel](./vercel.md), you can read the user's country, city, coordinates, and timezone directly from request headers for free (e.g., `request.cf` / `x-vercel-ip-city`) with zero extra network overhead.
