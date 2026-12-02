# Snyk 免费额度指南（Free Plan）

> **中文** | [English](../../en/providers/snyk.md)

[Snyk](https://snyk.io/) 是面向开发者的云原生应用安全扫描平台，集成 **开源依赖漏洞检测（SCA）、静态代码安全扫描（SAST）、Docker 容器镜像扫描与 IaC（Terraform/K8s）配置审计**，并能自动提交依赖安全修复 PR。

> **说明**
> - 官方定价与文档：[Snyk Pricing](https://snyk.io/plans/) · [官方使用限额文档](https://docs.snyk.io/)
> - 无需绑定信用卡，Free 计划不限开发者人数，按每月各产品扫描测试次数计量。

---

## 1. Free 计划月度扫描额度明细

| 扫描模块 | 免费额度 / 月 | 官方文档 |
| :--- | :--- | :--- |
| **Snyk Open Source（依赖漏洞 SCA）** | **200 次测试/月** | [套餐对比](https://snyk.io/plans/) |
| **Snyk Code（静态安全扫描 SAST）** | **100 次测试/月** | [套餐对比](https://snyk.io/plans/) |
| **Snyk Container（容器镜像扫描）** | **100 次测试/月** | [套餐对比](https://snyk.io/plans/) |
| **Snyk IaC（基础设施代码扫描）** | **300 次测试/月** | [套餐对比](https://snyk.io/plans/) |
| **活跃监控项目数** | 免费租户受限于少量活跃监控项目数（如 5 个活跃项目） | [限额说明](https://docs.snyk.io/) |

---

## 2. 使用注意事项

1. **60 天零活动清理政策**：免费租户如果超过 60 天没有任何扫描或登录活动，可能面临账号/数据清理风险。
2. **配合 IDE 插件使用**：安装 VS Code / JetBrains 的 Snyk 插件即可在写代码时实时提示第三方依赖 CVE 漏洞与不安全代码片段。
