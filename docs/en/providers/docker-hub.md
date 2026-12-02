# Docker Hub Free Tier Guide (Docker Personal)

> [中文](../../zh/providers/docker-hub.md) | **English**

[Docker Hub](https://hub.docker.com/) is the world's largest container image registry. The free **Docker Personal** plan is designed for individual developers, open-source projects, and learning, providing unlimited public image hosting and free pull quotas.

> **Notes**
> - Official Pricing & Docs: [Docker Pricing](https://www.docker.com/pricing/) · [Pull Rate Limit Docs](https://docs.docker.com/docker-hub/usage/pulls/)
> - **Card & Commercial Use**: No credit card required to sign up for Docker Personal; free for individual developers, education, and qualifying small businesses (subject to employee count and revenue thresholds—see official terms).

---

## 1. Docker Personal Free Quota Breakdown

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Public Repositories** | **Unlimited** | [Pricing](https://www.docker.com/pricing/) |
| **Private Repositories** | **1** private repository | [Pricing](https://www.docker.com/pricing/) |
| **Pull Rate Limit (Authenticated Free Account)** | Up to **200 pulls per 6 hours** (applies after running `docker login`) | [Pull Rate Docs](https://docs.docker.com/docker-hub/usage/pulls/) |
| **Pull Rate Limit (Unauthenticated Anonymous IP)** | Approx. **10 pulls per hour** (tracked per IPv4 address; easily throttled in CI or shared egress IPs) | [Pull Rate Docs](https://docs.docker.com/docker-hub/usage/pulls/) |
| **[Docker Scout](https://docs.docker.com/scout/)** | Includes basic image vulnerability analysis (free tier supports continuous scanning on a small number of repos) | [Scout Docs](https://docs.docker.com/scout/) |

---

## 2. Important Notes

1. **Always authenticate in CI/CD**: Pulling Docker Hub images anonymously in GitHub Actions or on cloud servers quickly triggers `toomanyrequests` rate-limit errors. Configure a Personal Access Token login to unlock the 200 pulls / 6 hours quota.
2. **Free alternatives for multiple private images**: If 1 free private repository is not enough, pair it with [GitHub Container Registry (ghcr.io)](./github.md) or [GitLab Container Registry](./gitlab.md) to host additional private images.
