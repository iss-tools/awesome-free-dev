# ngrok Free Tier Guide (Free Plan)

> [中文](../../zh/providers/ngrok.md) | **English**

[ngrok](https://ngrok.com/) is the go-to tunneling tool for debugging local webhooks (such as Stripe, GitHub, and WeChat Pay callbacks) and temporarily exposing local web services. Its Free plan now includes **1 free static dev domain**.

> **Notes**
> - Official pricing and docs: [ngrok Pricing](https://ngrok.com/pricing) · [Official Limits Docs](https://ngrok.com/docs/pricing-limits/)
> - No credit card required to sign up and use.

---

## 1. Free Plan Quota Details

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Static Dev Domain** | Includes **1** officially assigned static domain (e.g., `xxx.ngrok-free.app` / `.dev`) that persists across agent restarts (custom domains require a paid plan) | [Pricing](https://ngrok.com/pricing) |
| **Online Endpoints & Concurrent Agents** | Up to **3** simultaneously online Endpoints and **3** concurrent Agents | [Limits Docs](https://ngrok.com/docs/pricing-limits/) |
| **HTTP Requests** | **20,000 requests** per month | [Limits Docs](https://ngrok.com/docs/pricing-limits/) |
| **Outbound Data Transfer** | **1 GB** per month | [Limits Docs](https://ngrok.com/docs/pricing-limits/) |
| **Protocol Support** | HTTP / HTTPS and basic TCP tunnels (TCP endpoints typically require credit card verification for abuse prevention) | [Pricing](https://ngrok.com/pricing) |

---

## 2. Important Notes

1. **Browser warning interstitial**: On the free tier, first-time visitors opening an HTML web page see an ngrok security warning page (clicking "Visit Site" once bypasses it; API / webhook requests with the `ngrok-skip-browser-warning` header or non-browser User-Agents are generally unaffected).
2. **Use alternatives for long-term public hosting**: ngrok Free's 1 GB/month bandwidth and 20,000 requests are intended for development and debugging. For long-term free tunneling and public hosting, consider [Cloudflare Tunnel](./cloudflare.md).
