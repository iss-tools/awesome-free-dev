# 内网穿透、远程组网、密钥管理与代码安全方案

> **中文** | [English](../../en/dev/networking-tunnel-security.md)

从本地联调、家用 NAS/内网服务暴露，到团队 `.env` 密钥同步与 CI/CD 安全门禁，这套完全免费的工程基础设施组合能让个人与小团队具备接近大厂的研发与运维安全标准。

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

## 2. 内网穿透与远程组网选型

| 需求场景 | 首选方案 | 核心免费能力 | 为什么选它 | 详细文档 |
| :--- | :--- | :--- | :--- | :--- |
| **公开暴露 Web 站点/API（无公网 IP）** | **Cloudflare Tunnel** | 每账号最多 1,000 Tunnel，**不限流量**，自动 HTTPS + CDN + WAF | 无需路由器端口映射、隐藏真实源站 IP、可叠加 Zero Trust 50 人登录门禁 | [cloudflare.md](../providers/cloudflare.md) |
| **自己/小团队私密访问 SSH、NAS、内网库** | **Tailscale** | 最多 **6 用户、无限个人设备**、50 标签节点、MagicDNS | 基于 WireGuard P2P 加密直连，支持任意 TCP/UDP 协议，不暴露公网端口 | [tailscale.md](../providers/tailscale.md) |
| **本地快速调试 Webhook 回调** | **ngrok** | **1 个免费固定静态开发域名**、3 并发端点、2 万请求/月 | 一行命令给 Stripe / 微信 / GitHub 回调调试 | [ngrok.md](../providers/ngrok.md) |

---

## 3. 环境变量与密钥托管（告别 `.env` 明文满天飞）

| 平台 | 免费额度 | 选型建议 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **Infisical** | 免费 **5 个身份**、**无限项目**、100+ 集成，**MIT 开源可无限自托管** | 项目多、或未来计划自托管到自有 VPS 的首选 | [infisical.md](../providers/infisical.md) |
| **Doppler** | 免费 **5 用户**、10 项目、每项目 4 环境、5 个平台同步 | 追求开箱即用 CLI 体验与快速同步至 Vercel/GitHub Actions | [doppler.md](../providers/doppler.md) |
| **GCP Secret Manager** | 永久免费 6 个活跃 Secret 版本 | 仅需存极少数核心主密钥的 GCP 原生项目 | [google.md](../providers/google.md) |

---

## 4. 代码托管、CI/CD、镜像与安全质量门禁

| 环节 | 推荐免费方案 | 核心免费额度 | 详细文档 |
| :--- | :--- | :--- | :--- |
| **代码托管与 CI/CD** | **GitHub** / **GitLab** | GitHub 公开库 Actions 无限、私有库 2,000 分钟/月；GitLab 自建 Runner 无限免费 | [github.md](../providers/github.md) · [gitlab.md](../providers/gitlab.md) |
| **容器镜像仓库** | **GitHub Packages（ghcr.io）** + **Docker Hub** | Docker Hub 无限公开库 + 登录后 200 次拉取/6h；私有镜像优先 ghcr.io / GitLab Registry | [docker-hub.md](../providers/docker-hub.md) · [github.md](../providers/github.md) |
| **静态代码质量 & SAST** | **SonarQube Cloud** | 公开库**不限行数**，私有库免费 **50,000 行代码**，自动 PR 评论 | [sonarcloud.md](../providers/sonarcloud.md) |
| **依赖、容器与 IaC 安全扫描** | **Snyk** | 不限人数，每月 200 SCA + 100 SAST + 100 容器 + 300 IaC 测试 | [snyk.md](../providers/snyk.md) |
| **单元测试覆盖率** | **Codecov** | 无限公私仓库，公开库不限人数，私有库 ≤ 5 人免费 | [codecov.md](../providers/codecov.md) |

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

## 相关专题方案
- [无服务器函数、容器托管与免费 VPS 部署方案](./serverless-containers.md)
- [免费日志、错误追踪、存活监控与可观测性方案](./observability-monitoring.md)
- [零成本全栈 Web 应用架构选型指南](./zero-cost-fullstack.md)
