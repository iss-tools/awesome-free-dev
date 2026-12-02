# Grafana Cloud 免费额度指南（Forever Free Tier）

> **中文** | [English](../../en/providers/grafana-cloud.md)

[Grafana Cloud](https://grafana.com/products/cloud/) 是 Grafana 官方托管的全栈可观测性平台，内置 **Prometheus 指标、Loki 日志、Tempo 链路追踪、Pyroscope 持续性能分析与 k6 压测**。其 **Forever Free** 套餐永久免费且额度非常充裕，适合个人服务器、家庭实验室与中小微服务的统一监控。

> **说明**
> - 官方定价与文档：[Grafana Cloud Pricing](https://grafana.com/pricing/) · [计费与用量文档](https://grafana.com/docs/grafana-cloud/platform/cost-management-and-billing/)
> - 无需绑定信用卡，提供 1 套完整的 Grafana Cloud Stack 永久免费使用。

---

## 1. Forever Free 额度明细

| 监控维度 | 免费额度 / 限制（每月） | 官方文档 |
| :--- | :--- | :--- |
| **Metrics（Prometheus 指标）** | **10,000 条**活跃时间序列（Active Series） | [Grafana Cloud 定价](https://grafana.com/pricing/) |
| **Logs（Loki 日志）** | **50 GB** 日志摄取量 | [Grafana Cloud 定价](https://grafana.com/pricing/) |
| **Traces（Tempo 链路追踪）** | **50 GB** 链路追踪数据 | [Grafana Cloud 定价](https://grafana.com/pricing/) |
| **Profiles（Pyroscope 性能剖析）** | **50 GB** 剖析数据 | [Grafana Cloud 定价](https://grafana.com/pricing/) |
| **k6 性能压测** | 每月 **500 VUh**（Virtual User Hours）云端压测额度 | [k6 文档](https://grafana.com/docs/k6/latest/) |
| **数据保留期与席位** | 指标、日志、追踪与剖析数据统一保留 **14 天**；最多 **3 名**活跃用户 | [计费与限额](https://grafana.com/docs/grafana-cloud/platform/cost-management-and-billing/) |

---

## 2. 使用注意事项

1. **避免高基数标签（High Cardinality）**：Prometheus 指标按「活跃序列数（10,000 条）」计费，切勿将 `user_id`、`request_id` 或完整 URL 路径放入 Metric Label，否则极易瞬间打满 10k 序列上限。
2. **推荐使用 Grafana Alloy / OpenTelemetry 接入**：在个人 VPS（如 [Oracle Cloud](./oracle.md)）或容器上运行轻量级 [Grafana Alloy](https://grafana.com/docs/alloy/latest/) 即可一键将主机指标、Docker 日志和 OTLP 链路推送至 Grafana Cloud，免去自建 Prometheus + Loki 的内存开销。
