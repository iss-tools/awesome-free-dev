# Docker Hub 免费额度指南（Docker Personal）

> **中文** | [English](../../en/providers/docker-hub.md)

[Docker Hub](https://hub.docker.com/) 是全球最大的容器镜像分发仓库，**Docker Personal** 免费计划面向个人开发者、开源项目与学习用途，提供不限量的公开镜像托管与免费拉取配额。

> **说明**
> - 官方定价与文档：[Docker Pricing](https://www.docker.com/pricing/) · [拉取速率限制文档](https://docs.docker.com/docker-hub/usage/pulls/)
> - **绑卡与商用**：无需绑定信用卡即可注册 Docker Personal；个人开发者、教育及小微企业（受员工数与营收门槛限制，详见官方条款）可免费使用。

---

## 1. Docker Personal 免费额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **公开镜像仓库（Public Repos）** | **不限数量** | [定价](https://www.docker.com/pricing/) |
| **私有镜像仓库（Private Repos）** | **1 个**私有仓库 | [定价](https://www.docker.com/pricing/) |
| **镜像拉取限速（已登录免费账号）** | 每 **6 小时最多 200 次拉取**（执行 `docker login` 后生效） | [拉取速率文档](https://docs.docker.com/docker-hub/usage/pulls/) |
| **镜像拉取限速（未登录匿名 IP）** | 每小时约 **10 次拉取**（按 IPv4 地址统计，CI 或共享出口极易触发限流） | [拉取速率文档](https://docs.docker.com/docker-hub/usage/pulls/) |
| **[Docker Scout](https://docs.docker.com/scout/)** | 包含基础镜像漏洞分析（免费版最多启用少数仓库的持续扫描） | [Scout 文档](https://docs.docker.com/scout/) |

---

## 2. 使用注意事项

1. **CI/CD 务必先登录**：在 GitHub Actions 或云服务器上拉取 Docker Hub 镜像时，匿名 IP 极易触发 `toomanyrequests` 限流错误，务必配置个人 Access Token 登录以获取 200 次/6 小时额度。
2. **多私有镜像免费替代**：如果免费 1 个私有仓库不够用，可搭配使用 [GitHub Container Registry（ghcr.io）](./github.md) 或 [GitLab Container Registry](./gitlab.md) 托管更多私有镜像。
