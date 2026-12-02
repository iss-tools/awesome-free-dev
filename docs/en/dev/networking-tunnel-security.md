# Zero-Cost Tunneling, Mesh Networking, Secrets Management & Code Security Guide

> [中文](../../zh/dev/networking-tunnel-security.md) | **English**

From local webhook debugging and exposing home NAS/internal services to syncing team `.env` secrets and enforcing CI/CD security gates, this completely free engineering infrastructure stack gives solo developers and small teams near-enterprise security and operational standards.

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

| Use Case | Top Pick | Core Free Capabilities | Why Choose It | Details |
| :--- | :--- | :--- | :--- | :--- |
| **Exposing public web sites/APIs (no public IP)** | **Cloudflare Tunnel** | Up to 1,000 tunnels/account, **unlimited bandwidth**, auto HTTPS + CDN + WAF | No router port forwarding, hides origin IP, and pairs with Zero Trust login gates for up to 50 users | [cloudflare.md](../providers/cloudflare.md) |
| **Private access to SSH, NAS, or internal DBs** | **Tailscale** | Up to **6 users, unlimited personal devices**, 50 tagged nodes, MagicDNS | WireGuard-based P2P encrypted mesh supporting arbitrary TCP/UDP without opening public ports | [tailscale.md](../providers/tailscale.md) |
| **Quick local Webhook callback debugging** | **ngrok** | **1 free static dev domain**, 3 concurrent endpoints, 20k requests/mo | One command to debug Stripe / WeChat / GitHub webhooks locally | [ngrok.md](../providers/ngrok.md) |

---

## 3. Environment Variables & Secrets Management (Ditch Plaintext `.env` Files)

| Platform | Free Tier | Selection Advice | Details |
| :--- | :--- | :--- | :--- |
| **Infisical** | Free **5 identities**, **unlimited projects**, 100+ integrations, **MIT open-source for unlimited self-hosting** | Top pick if you manage many projects or plan to self-host on your own VPS later | [infisical.md](../providers/infisical.md) |
| **Doppler** | Free **5 users**, 10 projects, 4 environments/project, 5 platform syncs | Great if you want an out-of-the-box CLI and fast syncing to Vercel/GitHub Actions | [doppler.md](../providers/doppler.md) |
| **GCP Secret Manager** | Always free 6 active secret versions | Ideal for GCP-native projects storing only a handful of core master keys | [google.md](../providers/google.md) |

---

## 4. Code Hosting, CI/CD, Container Registries & Security Gates

| Stage | Recommended Free Tool | Core Free Tier | Details |
| :--- | :--- | :--- | :--- |
| **Code Hosting & CI/CD** | **GitHub** / **GitLab** | GitHub: unlimited Actions for public repos, 2,000 min/mo for private repos; GitLab: unlimited with self-hosted Runners | [github.md](../providers/github.md) · [gitlab.md](../providers/gitlab.md) |
| **Container Registry** | **GitHub Packages (ghcr.io)** + **Docker Hub** | Docker Hub: unlimited public repos + 200 pulls/6h authenticated; prefer ghcr.io / GitLab Registry for private images | [docker-hub.md](../providers/docker-hub.md) · [github.md](../providers/github.md) |
| **Static Code Quality & SAST** | **SonarQube Cloud** | **Unlimited LOC** for public repos; **50,000 LOC** free for private repos with automatic PR comments | [sonarcloud.md](../providers/sonarcloud.md) |
| **Dependency, Container & IaC Scanning** | **Snyk** | Unlimited users; 200 SCA + 100 SAST + 100 Container + 300 IaC tests/mo | [snyk.md](../providers/snyk.md) |
| **Unit Test Coverage** | **Codecov** | Unlimited public & private repos; unlimited users on public repos, free for ≤ 5 users on private repos | [codecov.md](../providers/codecov.md) |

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

## Related Guides
- [Serverless Functions, Container Hosting & Free VPS Deployment Guide](./serverless-containers.md)
- [Free Logging, Error Tracking, Uptime Monitoring & Observability Guide](./observability-monitoring.md)
- [Zero-Cost Full-Stack Web App Architecture Guide](./zero-cost-fullstack.md)
