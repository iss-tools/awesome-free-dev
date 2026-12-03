# 内网穿透、远程组网、密钥管理与代码安全方案

> **中文** | [English](../../en/dev/networking-tunnel-security.md)

从本地联调、家用 NAS/内网服务暴露，到团队 `.env` 密钥同步与 CI/CD 安全门禁，这套完全免费的工程基础设施组合能让个人与小团队具备接近大厂的研发与运维安全标准。本文补充**节点与成员上限、公私库限制、协议与绑卡要求**等对比维度及官方直链。

---

## 1. 零公网端口暴露的安全架构

```mermaid
flowchart LR
    PUB["公网访客"] --> CF["Cloudflare DNS / WAF / Zero Trust Access"]
    CF --> CFT["Cloudflare Tunnel (仅出站连接，零端口映射)"]
    CFT --> HOME["自托管服务器 / 家用 NAS (关闭 80/443/22 入站)"]

    DEV["开发者电脑 / 手机"] --> TS["Tailscale WireGuard Mesh (P2P 加密直连)"]
    TS --> HOME

    LOCAL["本地开发端口 :3000"] --> NG["ngrok 固定静态域 (Webhook 临时联调)"]
```

---

## 2. 内网穿透与远程组网多维对比

| 需求场景 | 首选方案 | 核心免费能力 | 协议与连接上限 | 绑卡与适用特点 | 详评与官方直链 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **公开暴露 Web 站点/API（无公网 IP）** | **Cloudflare Tunnel** | 每账号 1,000 Tunnel，**不限流量** | HTTP/TCP/SSH，自动 HTTPS + CDN + WAF | Tunnel 免卡（Zero Trust 绑卡验证免扣费） | [详评](../providers/cloudflare.md) · [Zero Trust 方案](https://www.cloudflare.com/plans/zero-trust-services/) |
| **私密访问 SSH、NAS、内网库** | **Tailscale** | 最多 **6 用户、无限个人设备**、50 标签节点 | 基于 WireGuard P2P 加密直连（全 TCP/UDP） | **免绑卡**；含 MagicDNS 与 ACL 控制 | [详评](../providers/tailscale.md) · [官方定价](https://tailscale.com/pricing) |
| **本地快速调试 Webhook 回调** | **ngrok** | **1 个免费固定静态开发域名** | 3 并发端点、**2 万请求/月** | **免绑卡**；适合临时联调 Stripe / 微信 | [详评](../providers/ngrok.md) · [官方定价](https://ngrok.com/pricing) |

---

## 3. 环境变量与密钥托管（告别 `.env` 明文满天飞）

| 平台 | 免费额度 | 开源自托管 / 集成同步 | 绑卡与选型建议 | 详评与官方直链 |
| :--- | :--- | :--- | :--- | :--- |
| **Infisical** | 免费 **5 个身份**、**无限项目**、100+ 集成 | **MIT 开源可无限自托管**；支持 K8s/Vercel/GitHub 同步 | 免绑卡；项目多或需自托管的首选 | [详评](../providers/infisical.md) · [官方定价](https://infisical.com/pricing) |
| **Doppler** | 免费 **5 用户**、10 项目、每项目 4 环境 | 闭源 SaaS；提供 **5 个平台自动同步**与极佳 CLI | 免绑卡；追求最快 CLI 上手体验 | [详评](../providers/doppler.md) · [官方定价](https://www.doppler.com/pricing) |
| **GCP Secret Manager** | 永久免费 **6 个活跃 Secret 版本** | 原生集成 Cloud Run / GKE IAM 鉴权 | 需绑卡；仅存极少数主密钥的 GCP 项目 | [详评](../providers/google.md) · [GCP Free](https://cloud.google.com/free) |

---

## 4. 代码托管、CI/CD、镜像与安全质量门禁

| 环节 | 推荐免费方案 | 核心免费额度 | 公/私库限制与绑卡要求 | 详评与官方直链 |
| :--- | :--- | :--- | :--- | :--- |
| **代码托管与 CI/CD** | **GitHub** / **GitLab** | GitHub 私有库 2,000 分钟/月；GitLab 400 分钟（**自建 Runner 无限**） | 公开库 Actions 无限免费；GitLab 首次用托管 Runner 需验证 | [GitHub](../providers/github.md)（[定价](https://github.com/pricing)）· [GitLab](../providers/gitlab.md)（[定价](https://about.gitlab.com/pricing/)） |
| **容器镜像仓库** | **GitHub Packages** + **Docker Hub** | Docker Hub 无限公开库 + 登录后 **200 次拉取/6h** | 私有镜像推荐 ghcr.io（500 MB）或 GitLab Registry（10 GiB） | [Docker Hub](../providers/docker-hub.md)（[定价](https://www.docker.com/pricing/)）· [GitHub](../providers/github.md) |
| **静态代码质量 & SAST** | **SonarQube Cloud** | 公开库**不限行数**；私有库 **50,000 行代码** | 免绑卡；支持 PR 自动阻断与异味检查 | [详评](../providers/sonarcloud.md) · [官方定价](https://www.sonarsource.com/plans-and-pricing/sonarcloud/) |
| **依赖、容器与 IaC 安全扫描** | **Snyk** | 不限人数，每月 200 SCA + 100 SAST + 100 容器 + 300 IaC | 免绑卡；覆盖私有与公开库漏洞告警 | [详评](../providers/snyk.md) · [官方方案](https://snyk.io/plans/) |
| **单元测试覆盖率** | **Codecov** | 无限公私仓库 PR 覆盖率报告 | 公开库不限人数；**私有库限 ≤ 5 名提交者** | [详评](../providers/codecov.md) · [官方定价](https://about.codecov.io/pricing/) |

---

## 5. 实战命令与 CI 门禁配置

### A. 一键安全联调与密钥零落盘启动
```bash
# 1. 本地使用 Infisical / Doppler 零 .env 文件注入环境变量启动开发
infisical run --env=dev -- npm run dev
# 或
doppler run -- npm run dev

# 2. 使用 ngrok 绑定永久免费的固定开发域名调试 Webhook
ngrok http --url=your-static-name.ngrok-free.app 3000

# 3. Docker 运行 Cloudflare Tunnel（彻底无需开放公网端口）
docker run -d --restart unless-stopped --name cloudflared \
  cloudflare/cloudflared:latest tunnel --no-autoupdate run --token "$TUNNEL_TOKEN"
```

### B. GitHub Actions 免费安全与覆盖率门禁示例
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

## 6. 安全避坑清单

1. **绝不直接向公网裸露 SSH / 数据库端口**：VPS（如 [Oracle Cloud](../providers/oracle.md)）安全组尽量只开放业务所需端口，SSH（22）与数据库（5432/3306/6379）全部收敛至 [Tailscale](../providers/tailscale.md) 内网访问。
2. **后台管理页加零信任保护**：自托管开源面板（如 n8n、Portainer、数据库管理界面）经 [Cloudflare Tunnel](../providers/cloudflare.md) 暴露时，顺手开启免费的 **Cloudflare Access（Zero Trust 50 用户免费）**，前置邮箱验证码或 GitHub 登录拦截全网扫描器。
3. **CI 拉取 Docker Hub 务必登录**：在 GitHub Actions 中配置 Docker Hub Personal Token 登录，避免共享 Runner 出口触发匿名 10 次/小时限流导致构建失败。

---

## 7. 涉及厂商官方文档速查

| 厂商 | 站内详评 | 官方网站 / 定价 | 官方文档 |
| :--- | :--- | :--- | :--- |
| **Cloudflare Tunnel / Zero Trust** | [cloudflare.md](../providers/cloudflare.md) | [Zero Trust 方案](https://www.cloudflare.com/plans/zero-trust-services/) | [Plans](https://www.cloudflare.com/plans/) |
| **Tailscale / ngrok** | [tailscale.md](../providers/tailscale.md) · [ngrok.md](../providers/ngrok.md) | [Tailscale](https://tailscale.com/pricing) · [ngrok](https://ngrok.com/pricing) | [Tailscale KB](https://tailscale.com/kb) · [ngrok 限额](https://ngrok.com/docs/pricing-limits/) |
| **Infisical / Doppler** | [infisical.md](../providers/infisical.md) · [doppler.md](../providers/doppler.md) | [Infisical](https://infisical.com/pricing) · [Doppler](https://www.doppler.com/pricing) | [Infisical 文档](https://infisical.com/docs/documentation/getting-started/introduction) · [Doppler 文档](https://docs.doppler.com/docs/start) |
| **GitHub / GitLab / Docker Hub** | [github.md](../providers/github.md) · [gitlab.md](../providers/gitlab.md) · [docker-hub.md](../providers/docker-hub.md) | [GitHub](https://github.com/pricing) · [GitLab](https://about.gitlab.com/pricing/) · [Docker](https://www.docker.com/pricing/) | [GitHub Docs](https://docs.github.com/) · [Docker Pull 限额](https://docs.docker.com/docker-hub/usage/pulls/) |
| **SonarQube / Snyk / Codecov** | [sonarcloud.md](../providers/sonarcloud.md) · [snyk.md](../providers/snyk.md) · [codecov.md](../providers/codecov.md) | [Sonar](https://www.sonarsource.com/plans-and-pricing/sonarcloud/) · [Snyk](https://snyk.io/plans/) · [Codecov](https://about.codecov.io/pricing/) | [Sonar 文档](https://docs.sonarsource.com/sonarqube-cloud/) · [Snyk 文档](https://docs.snyk.io/) · [Codecov 文档](https://docs.codecov.com/) |

---

## 相关专题方案
- [无服务器函数、容器托管与免费 VPS 部署方案](./serverless-containers.md)
- [免费日志、错误追踪、存活监控与可观测性方案](./observability-monitoring.md)
- [零成本全栈 Web 应用架构选型指南](./zero-cost-fullstack.md)
