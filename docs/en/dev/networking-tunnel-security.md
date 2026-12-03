# Zero-Cost Tunneling, Mesh Networking, Secrets Management & Code Security Guide

> [中文](../../zh/dev/networking-tunnel-security.md) | **English**

From local webhook debugging and exposing home NAS/internal services to syncing team `.env` secrets and enforcing CI/CD security gates, this free infrastructure stack brings near-enterprise operational security to solo devs and small teams—compared across **node/seat limits, public/private repo rules, protocols, and card gates**.

---

## 1. Zero-Exposed-Ports Security Architecture

```mermaid
flowchart LR
    PUB["Public Visitors"] --> CF["Cloudflare DNS / WAF / Zero Trust Access"]
    CF --> CFT["Cloudflare Tunnel (Outbound-Only, Zero Port Forwarding)"]
    CFT --> HOME["Self-Hosted Server / Home NAS (Ports 80/443/22 Closed Inbound)"]

    DEV["Developer Laptop / Phone"] --> TS["Tailscale WireGuard Mesh (Encrypted P2P Direct Connection)"]
    TS --> HOME

    LOCAL["Local Dev Port :3000"] --> NG["ngrok Fixed Static Domain (Temporary Webhook Debugging)"]
```

---

## 2. Tunneling & Remote Mesh Networking Comparison

| Use Case | Top Pick | Core Free Capabilities | Protocol & Node Limits | Card & Key Benefits | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Expose public web apps/APIs (no public IP)** | **Cloudflare Tunnel** | Up to 1,000 tunnels/acct, **unlimited bandwidth** | HTTP/TCP/SSH, auto HTTPS + CDN + WAF | Tunnel card-free (Zero Trust card check $0) | [Guide](../providers/cloudflare.md) · [Zero Trust](https://www.cloudflare.com/plans/zero-trust-services/) |
| **Private access to SSH, NAS & internal DBs** | **Tailscale** | Up to **6 users, unlimited personal devices**, 50 tagged nodes | WireGuard encrypted P2P mesh (any TCP/UDP) | **No card**; MagicDNS & ACL rules | [Guide](../providers/tailscale.md) · [Pricing](https://tailscale.com/pricing) |
| **Quick local Webhook callback debugging** | **ngrok** | **1 free static dev domain** | 3 concurrent endpoints, **20k requests/mo** | **No card**; instant Stripe / WeChat testing | [Guide](../providers/ngrok.md) · [Pricing](https://ngrok.com/pricing) |

---

## 3. Environment Variables & Secrets Management

| Platform | Free Tier | Self-Hosting & Platform Syncs | Card & Advice | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- |
| **Infisical** | Free **5 identities**, **unlimited projects**, 100+ integrations | **MIT open-source for unlimited self-hosting**; K8s/Vercel/GitHub sync | No card; #1 pick for multi-project or self-hosting | [Guide](../providers/infisical.md) · [Pricing](https://infisical.com/pricing) |
| **Doppler** | Free **5 users**, 10 projects, 4 envs/project | SaaS with **5 platform syncs** & sleek CLI | No card; fastest CLI developer experience | [Guide](../providers/doppler.md) · [Pricing](https://www.doppler.com/pricing) |
| **GCP Secret Manager** | Always free **6 active secret versions** | Native IAM integration with Cloud Run / GKE | Card required; best for minimal GCP master secrets | [Guide](../providers/google.md) · [GCP Free](https://cloud.google.com/free) |

---

## 4. Code Hosting, CI/CD, Registries & Security Gates

| Stage | Recommended Tool | Core Free Tier | Public/Private Repo Rules & Card Gate | Docs & Official Links |
| :--- | :--- | :--- | :--- | :--- |
| **Code Hosting & CI/CD** | **GitHub** / **GitLab** | GitHub: 2,000 private min/mo; GitLab: 400 min (**unlimited self-hosted Runners**) | Free unlimited Actions for public repos; GitLab requires card verification for hosted CI | [GitHub](../providers/github.md) ([Pricing](https://github.com/pricing)) · [GitLab](../providers/gitlab.md) ([Pricing](https://about.gitlab.com/pricing/)) |
| **Container Registry** | **GitHub Packages** + **Docker Hub** | Docker Hub: unlimited public + **200 pulls/6h** logged in | Use `ghcr.io` (500 MB) or GitLab Registry (10 GiB) for free private images | [Docker Hub](../providers/docker-hub.md) ([Pricing](https://www.docker.com/pricing/)) · [GitHub](../providers/github.md) |
| **Static Analysis & SAST** | **SonarQube Cloud** | **Unlimited LOC** public; **50,000 LOC** private | No card; automatic PR quality comments | [Guide](../providers/sonarcloud.md) · [Pricing](https://www.sonarsource.com/plans-and-pricing/sonarcloud/) |
| **SCA, Container & IaC Scans** | **Snyk** | Unlimited users; 200 SCA + 100 SAST + 100 Container + 300 IaC/mo | No card; covers public & private repos | [Guide](../providers/snyk.md) · [Plans](https://snyk.io/plans/) |
| **Test Coverage Reports** | **Codecov** | Unlimited public & private repos | Unlimited public users; **private repos capped at ≤ 5 committers** | [Guide](../providers/codecov.md) · [Pricing](https://about.codecov.io/pricing/) |

---

## 5. Practical Commands & CI Gate Configurations

### A. One-Command Secure Local Dev & Zero-Disk-Secrets Startup
```bash
# 1. Start local dev without .env files using Infisical / Doppler
infisical run --env=dev -- npm run dev
# or
doppler run -- npm run dev

# 2. Debug webhooks using a permanently free static dev domain on ngrok
ngrok http --url=your-static-name.ngrok-free.app 3000

# 3. Run Cloudflare Tunnel via Docker (no public ports required)
docker run -d --restart unless-stopped --name cloudflared \
  cloudflare/cloudflared:latest tunnel --no-autoupdate run --token "$TUNNEL_TOKEN"
```

### B. Free GitHub Actions Security & Coverage Gate Example
```yaml
name: CI Quality & Security
on: [pull_request]
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci && npm test -- --coverage
      - uses: codecov/codecov-action@v4
        with:
          token: ${{ secrets.CODECOV_TOKEN }}
      - uses: snyk/actions/node@master
        env:
          SNYK_TOKEN: ${{ secrets.SNYK_TOKEN }}
```

---

## 6. Security Checklist

1. **Never expose SSH or database ports directly to the public internet**: On a VPS (such as [Oracle Cloud](../providers/oracle.md)), restrict security groups to only required app ports, and lock down SSH (22) and databases (5432/3306/6379) exclusively behind [Tailscale](../providers/tailscale.md).
2. **Protect admin panels with Zero Trust**: Whenever exposing self-hosted dashboards (such as n8n, Portainer, or database admin UIs) via [Cloudflare Tunnel](../providers/cloudflare.md), enable free **Cloudflare Access (Zero Trust free for 50 users)** to block internet-wide scanners behind email OTP or GitHub login.
3. **Always authenticate Docker Hub pulls in CI**: Configure a Docker Hub Personal Access Token in GitHub Actions so shared runner egress IPs don't hit the anonymous 10 pulls/hour limit and break builds.

---

## 7. Referenced Providers & Official Links

| Provider | Handbook Doc | Official Site & Pricing | Official Docs |
| :--- | :--- | :--- | :--- |
| **Cloudflare Tunnel / Zero Trust** | [cloudflare.md](../providers/cloudflare.md) | [Zero Trust Plans](https://www.cloudflare.com/plans/zero-trust-services/) | [Plans](https://www.cloudflare.com/plans/) |
| **Tailscale / ngrok** | [tailscale.md](../providers/tailscale.md) · [ngrok.md](../providers/ngrok.md) | [Tailscale](https://tailscale.com/pricing) · [ngrok](https://ngrok.com/pricing) | [Tailscale KB](https://tailscale.com/kb) · [ngrok Limits](https://ngrok.com/docs/pricing-limits/) |
| **Infisical / Doppler** | [infisical.md](../providers/infisical.md) · [doppler.md](../providers/doppler.md) | [Infisical](https://infisical.com/pricing) · [Doppler](https://www.doppler.com/pricing) | [Infisical Docs](https://infisical.com/docs/documentation/getting-started/introduction) · [Doppler Docs](https://docs.doppler.com/docs/start) |
| **GitHub / GitLab / Docker Hub** | [github.md](../providers/github.md) · [gitlab.md](../providers/gitlab.md) · [docker-hub.md](../providers/docker-hub.md) | [GitHub](https://github.com/pricing) · [GitLab](https://about.gitlab.com/pricing/) · [Docker](https://www.docker.com/pricing/) | [GitHub Docs](https://docs.github.com/) · [Docker Pull Limits](https://docs.docker.com/docker-hub/usage/pulls/) |
| **SonarQube / Snyk / Codecov** | [sonarcloud.md](../providers/sonarcloud.md) · [snyk.md](../providers/snyk.md) · [codecov.md](../providers/codecov.md) | [Sonar](https://www.sonarsource.com/plans-and-pricing/sonarcloud/) · [Snyk](https://snyk.io/plans/) · [Codecov](https://about.codecov.io/pricing/) | [Sonar Docs](https://docs.sonarsource.com/sonarqube-cloud/) · [Snyk Docs](https://docs.snyk.io/) · [Codecov Docs](https://docs.codecov.com/) |

---

## Related Guides
- [Serverless Functions, Container Hosting & Free VPS Deployment Guide](./serverless-containers.md)
- [Free Logging, Error Tracking, Uptime Monitoring & Observability Guide](./observability-monitoring.md)
- [Zero-Cost Full-Stack Web App Architecture Guide](./zero-cost-fullstack.md)
