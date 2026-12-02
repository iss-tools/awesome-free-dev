# ntfy Free Tier Guide (Cross-Platform HTTP Pub-Sub Push)

> [中文](../../zh/providers/ntfy.md) | **English**

[ntfy](https://ntfy.sh/) is a minimalist, open-source HTTP-based Pub-Sub notification service. Without even registering an account, running a single line like `curl -d "Task complete" ntfy.sh/your-topic-name` from any script or server pushes real-time notifications to **Android, iOS, desktop browsers, and the CLI**.

> **Notes**
> - Official entry points and docs: [ntfy.sh Website](https://ntfy.sh/) · [Official Docs](https://docs.ntfy.sh/) · [GitHub Source](https://github.com/binwiederhier/ntfy)
> - **Card & hosting**: No credit card—and not even an account—is required to use public topics on the official hosted free tier; also supports ultra-simple single-binary or Docker self-hosting (with zero limits when self-hosted).

---

## 1. Official Hosted (`ntfy.sh`) Free Capabilities & Limits

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Usage** | Free public topics work without registration; supports Android / iOS apps, Web push, file attachments, Action Buttons, and priority notification sounds | [Publishing Docs](https://docs.ntfy.sh/publish/) |
| **Daily Quota & Rate Limits** | The official hosted free tier tracks daily message counts, per-message size, and attachment quotas **by source IP address** (exact thresholds adjust dynamically for anti-abuse based on server load) | [Configuration & Limits Docs](https://docs.ntfy.sh/config/) |
| **Reserved Topic Permissions** | Anyone who knows a public free topic name can read/write to it; reserving private authenticated topics or raising quotas significantly requires a paid plan or self-hosting | [Access Control Docs](https://docs.ntfy.sh/config/#access-control) |

---

## 2. Important Notes

1. **Shared cloud function IPs easily trigger 429**: Because the official hosted free tier meters by source IP, pushing to `ntfy.sh` from shared egress IPs like Cloudflare Workers, GitHub Actions, or AWS Lambda may hit `429 Daily message quota reached` due to traffic from other users on the same IP.
2. **Protect topic names or self-host**: When using public `ntfy.sh`, always choose a high-entropy random string for your topic name (e.g., `my-alerts-9f8a2c7b1e`) to prevent others from guessing, listening to, or spamming it. The most reliable approach is one-click Docker deployment of a private `ntfy` instance on your own [Oracle Cloud](./oracle.md) / VPS for zero rate limiting.
