# Render Free Quota Guide (Hobby / Free Tier)

> [中文](../../zh/providers/render.md) | **English**

[Render](https://render.com/) is a modern cloud PaaS with a Heroku-like workflow, supporting one-click deploys from Git repositories for Node.js, Python, Go, Docker containers, and static sites. Its free tier is well suited for demos, coursework, and lightweight prototyping.

> **Notes**
> - Official Pricing & Docs: [Render Pricing](https://render.com/pricing) · [Free Instances Guide](https://render.com/docs/free)
> - **Card & Overages**: No credit card required to deploy free Static Sites and Web Services; services pause automatically at the limit without charging (paid Starter instances start at $7/month).

---

## 1. Free Service Quotas

| Service | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **[Static Sites](https://render.com/docs/static-sites)** | Free hosting; **100 GB/month** bandwidth; unlimited custom domains with free TLS certificates; **500 build minutes/month** shared | [Static Sites Docs](https://render.com/docs/static-sites) |
| **[Web Services (Dynamic Backends / Docker)](https://render.com/docs/web-services)** | **750 hours/month** shared per workspace (enough to run 1 service all month); **512 MB RAM / 0.1 CPU** per instance; **spins down after 15 minutes of inactivity** (cold-start wake-up takes ~50 seconds) | [Free Instances Guide](https://render.com/docs/free) |
| **[Render Postgres (PostgreSQL)](https://render.com/docs/databases)** | Up to **1** free database per workspace; **256 MB RAM / 1 GB storage**; **expires 30 days after creation** (followed by a 14-day grace period to export or upgrade before permanent deletion) | [Free Postgres Guide](https://render.com/docs/free#free-postgresql) |
| **[Render Key Value (Redis-compatible)](https://render.com/docs/key-value)** | **25 MB** memory limit; no disk persistence (data is lost on restart); up to 50 concurrent connections | [Free Key Value Guide](https://render.com/docs/free#free-key-value) |

---

## 2. Features Excluded from the Free Tier

- **No** free Background Workers, Private Services, or Cron Jobs (all require paid instances).
- **No** free Persistent Disks; data written to the local filesystem is wiped when a container restarts.
- **No** SSH shell access or one-click scaling.

---

## 3. Important Notes

1. **Spin-Down & Cold Starts**: Free Web Services spin down after 15 minutes with no inbound HTTP traffic and take tens of seconds to wake on the next request, making them unsuitable for latency-sensitive production APIs or webhook receivers.
2. **PostgreSQL 30-Day Expiration**: Free Postgres is strictly for short-term testing and development. For forever-free PostgreSQL, pair a Render Web Service with [Neon](./neon.md) or [Supabase](./supabase.md).
3. **750 Hours Shared Across Workspace**: If you run 2 active Free Web Services in the same workspace, free services will be suspended once their combined monthly runtime exceeds 750 hours until the next monthly reset.
