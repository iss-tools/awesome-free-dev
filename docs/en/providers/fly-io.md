# Fly.io Free Tier Guide (Free Plan)

> [中文](../../zh/providers/fly-io.md) | **English**

[Fly.io](https://fly.io/) is a global edge container hosting platform built on Firecracker MicroVMs, allowing you to deploy Docker containers, stateful services, and databases to regions closest to your users with millisecond cold starts and automatic scale-to-zero (Auto-Stop / Auto-Start).

> **Notes**
> - Official Pricing & Docs: [Fly.io Pricing](https://fly.io/pricing) · [Official Billing Docs](https://fly.io/docs/about/pricing/)
> - Fly.io has transitioned to a flexible **monthly usage credit** model, letting you freely mix and match compute, persistent volumes, and networking resources.

---

## 1. Free Quota Breakdown

| Plan / Scenario | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Trial Without Card** | **$1 starter credit** for quick deployment testing | [Billing Overview](https://fly.io/docs/about/pricing/) |
| **Card-Verified Free Plan** | Up to **$5/month in free usage credits** after adding a credit card (covering combinations of up to 3 Machines, persistent volumes, network bandwidth, etc.) | [Fly.io Pricing](https://fly.io/pricing) |
| **Typical Free Setup** | $5/month typically covers 1 always-on lightweight `shared-cpu-1x` (256 MB RAM) VM, a small persistent Volume, and outbound traffic—or multiple low-traffic services using auto-stop/auto-start | [Machines Docs](https://fly.io/docs/machines/) |
| **SSL & Global Routing** | Free Anycast IPv6, shared IPv4, and automatic Let's Encrypt TLS certificates (dedicated IPv4 incurs an extra monthly fee) | [Networking Docs](https://fly.io/docs/networking/) |

---

## 2. Important Notes

1. **Avoid accidentally allocating a Dedicated IPv4**: Shared IPv4 and Anycast IPv6 are free by default. Requesting a Dedicated IPv4 address adds roughly $2/month per address and quickly burns through your free credit.
2. **Leverage Auto-Stop / Auto-Start**: Enable `auto_stop_machines = "stop"` and `auto_start_machines = true` in `fly.toml` so idle instances stop billing automatically and wake up in seconds on incoming traffic, stretching your $5 monthly credit.
3. **Watch for pay-as-you-go overages**: Once a card is on file, usage beyond the $5/month free credit is billed pay-as-you-go—check your billing preview and resource usage in the dashboard regularly.
