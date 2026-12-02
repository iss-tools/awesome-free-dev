# Grafana Cloud Free Tier Guide (Forever Free Tier)

> [中文](../../zh/providers/grafana-cloud.md) | **English**

[Grafana Cloud](https://grafana.com/products/cloud/) is Grafana's official managed full-stack observability platform with built-in **Prometheus metrics, Loki logs, Tempo distributed tracing, Pyroscope continuous profiling, and k6 load testing**. Its **Forever Free** tier is permanently free with generous quotas, ideal for personal servers, homelabs, and small microservices.

> **Notes**
> - Official Pricing & Docs: [Grafana Cloud Pricing](https://grafana.com/pricing/) · [Billing & Usage Docs](https://grafana.com/docs/grafana-cloud/platform/cost-management-and-billing/)
> - No credit card required; provides 1 complete Grafana Cloud Stack free forever.

---

## 1. Forever Free Quota Breakdown

| Telemetry Pillar | Free Quota / Limits (Monthly) | Official Docs |
| :--- | :--- | :--- |
| **Metrics (Prometheus)** | **10,000** active time series | [Grafana Cloud Pricing](https://grafana.com/pricing/) |
| **Logs (Loki)** | **50 GB** log ingestion | [Grafana Cloud Pricing](https://grafana.com/pricing/) |
| **Traces (Tempo)** | **50 GB** trace data | [Grafana Cloud Pricing](https://grafana.com/pricing/) |
| **Profiles (Pyroscope)** | **50 GB** profiling data | [Grafana Cloud Pricing](https://grafana.com/pricing/) |
| **k6 Load Testing** | **500 VUh** (Virtual User Hours) per month of cloud load testing | [k6 Docs](https://grafana.com/docs/k6/latest/) |
| **Data Retention & Seats** | **14 days** retention across metrics, logs, traces, and profiles; up to **3** active users | [Billing & Limits](https://grafana.com/docs/grafana-cloud/platform/cost-management-and-billing/) |

---

## 2. Important Notes

1. **Avoid High-Cardinality Labels**: Prometheus metrics are metered by active series (10,000 series limit). Never put `user_id`, `request_id`, or full URL paths into metric labels, as this can instantly exhaust the 10k series cap.
2. **Use Grafana Alloy / OpenTelemetry for Ingestion**: Running lightweight [Grafana Alloy](https://grafana.com/docs/alloy/latest/) on a personal VPS (such as [Oracle Cloud](./oracle.md)) or container lets you push host metrics, Docker logs, and OTLP traces to Grafana Cloud in one step—avoiding the memory overhead of self-hosting Prometheus + Loki.
