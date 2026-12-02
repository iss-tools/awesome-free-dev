# Codecov 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/codecov.md)

[Codecov](https://about.codecov.io/)（Sentry 旗下）是开源与商业项目最常用的**单元测试代码覆盖率统计与 PR 反馈工具**，可在每次提交 PR 时自动生成逐行覆盖率变化报告与徽章（Badge）。

> **说明**
> - 官方定价与文档：[Codecov Pricing](https://about.codecov.io/pricing/) · [官方文档](https://docs.codecov.com/)
> - **绑卡与商用**：无需绑定信用卡即可使用；公开开源项目永久免费，私有仓库面向 **5 人及以下小团队免费开放**（支持商用）。

---

## 1. Free 计划额度明细

| 维度 | 免费额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **仓库数量** | **不限公开与私有仓库** | [定价对比](https://about.codecov.io/pricing/) |
| **团队人数限制** | 开源公开仓库不限贡献者；私有仓库面向 **5 名及以下提交者（Users）免费** | [定价对比](https://about.codecov.io/pricing/) |
| **核心功能** | GitHub / GitLab / Bitbucket PR 覆盖率评论、覆盖率徽章、CI/CD 集成（支持 LCOV / Cobertura / JaCoCo 等全语言格式） | [快速入门文档](https://docs.codecov.com/docs/quick-start) |

---

## 2. 使用注意事项

1. **公开仓库免 Token 上传（部分场景）**：配合官方 `codecov/codecov-action` 即可在 GitHub Actions 中几行 YAML 完成覆盖率上报（私有库或高频率开源库建议配置 `CODECOV_TOKEN` 防限流）。
2. **开源自托管备选**：Codecov 也提供基于 Docker Compose 的开源自托管版本，供大团队内部部署。
