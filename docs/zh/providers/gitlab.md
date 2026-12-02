# GitLab 免费额度指南（GitLab.com Free）

> **中文** | [English](../../en/providers/gitlab.md)

[GitLab](https://about.gitlab.com/) 是一体化 DevSecOps 平台，在单一界面内集成 Git 代码托管、CI/CD 流水线、容器镜像仓库（Container Registry）、软件包仓库与静态站点托管（GitLab Pages）。

> **说明**
> - 官方定价与文档：[GitLab Pricing](https://about.gitlab.com/pricing/) · [CI/CD 计算分钟数文档](https://docs.gitlab.com/ci/pipelines/compute_minutes/)
> - 个人与小型团队（≤ 5 人）可免费使用 GitLab.com 云端托管，同时也支持下载 CE 社区版完整自托管。

---

## 1. GitLab.com Free 计划额度明细

| 服务 / 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **仓库与团队人数** | 无限公开与私有仓库；私有顶级群组（Top-level Group）最多 **5 名用户** | [定价对比](https://about.gitlab.com/pricing/) |
| **项目存储空间** | 每个项目 **10 GiB**（含 Git 仓库、LFS、制品与容器镜像） | [存储限制文档](https://docs.gitlab.com/user/storage_usage_quotas/) |
| **[GitLab CI/CD](https://docs.gitlab.com/ci/)** | 官方托管 Shared Runners 每月 **400 计算分钟**（**自建 Self-Hosted Runner 完全免费不限时**） | [计算分钟说明](https://docs.gitlab.com/ci/pipelines/compute_minutes/) |
| **[GitLab Pages](https://docs.gitlab.com/user/project/pages/)** | 公开与私有项目均支持静态站点托管与免费 Let's Encrypt HTTPS 证书 | [Pages 文档](https://docs.gitlab.com/user/project/pages/) |
| **[Container Registry](https://docs.gitlab.com/user/packages/container_registry/)** | 内置私有/公开 Docker 容器镜像仓库（计入项目 10 GiB 存储配额） | [镜像仓库文档](https://docs.gitlab.com/user/packages/container_registry/) |

---

## 2. 使用注意事项

1. **绑定自建 Runner 解锁无限 CI**：相比 GitHub Actions 私有仓库的 2,000 分钟/月，GitLab 官方托管 Runner 免费仅 400 分钟/月；但将空闲 VPS（如 [Oracle Cloud](./oracle.md)）注册为 GitLab Self-Hosted Runner 后即可**无限免费跑 CI**。
2. **验证防滥用**：首次使用 GitLab.com 托管共享 Runner 时，可能需要验证信用卡或手机号（仅用于防挖矿验证，不扣费）。
