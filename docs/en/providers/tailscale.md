# Tailscale Free Tier Guide (Personal Plan)

> [中文](../../zh/providers/tailscale.md) | **English**

[Tailscale](https://tailscale.com/) is a zero-config WireGuard-based mesh VPN and NAT traversal tool. Within minutes, it connects your home NAS, work laptop, phone, and cloud servers (such as Oracle Cloud / AWS) into a single encrypted virtual LAN, and provides Serve and Funnel capabilities for exposing ports.

> **Notes**
> - Official pricing and docs: [Tailscale Pricing](https://tailscale.com/pricing) · [Official Docs Home](https://tailscale.com/kb)
> - **The Personal plan is permanently free** (no credit card required; limited to non-commercial personal use).

---

## 1. Personal Free Plan Quota Breakdown

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Users** | Up to **6 users** per Tailnet | [Plan Comparison](https://tailscale.com/pricing) |
| **User Devices** | **Unlimited devices** (phones, laptops, desktops, etc.) | [Plan Comparison](https://tailscale.com/pricing) |
| **Tagged Resources** | Includes **50** tagged devices (servers, Subnet Routers, Exit Nodes, etc.) | [Plan Comparison](https://tailscale.com/pricing) |
| **ACL Groups & Subnet Routing** | Up to **3** ACL access control groups; supports Subnet Routers and Exit Nodes | [ACL Docs](https://tailscale.com/kb/1018/acls) |
| **Ephemeral / CI Nodes** | **1,000 minutes/month** of free ephemeral node usage | [Ephemeral Nodes Docs](https://tailscale.com/kb/1111/ephemeral-nodes) |
| **[MagicDNS](https://tailscale.com/kb/1081/magicdns) & [Tailscale Funnel](https://tailscale.com/kb/1223/funnel)** | Built-in private DNS resolution, automatic HTTPS certificates, and free public port forwarding (Funnel) | [Funnel Docs](https://tailscale.com/kb/1223/funnel) |

---

## 2. Important Notes

1. **P2P direct connections first, relay fallback**: Tailscale attempts NAT traversal to establish direct peer-to-peer connections (full bandwidth with zero relay latency); when direct connections fail, traffic automatically falls back to official DERP relay servers (bandwidth is limited, though you can self-host DERP nodes to improve speeds in mainland China).
2. **Comparison with Cloudflare Tunnel**: Tailscale is best suited for private access (for yourself or a small team) to SSH, NAS, internal databases, and arbitrary TCP/UDP services; for exposing public websites with CDN acceleration, [Cloudflare Tunnel](./cloudflare.md) is generally recommended instead.
