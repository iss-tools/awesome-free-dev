---
title: "Open-Source Observability Platforms & Lightweight npm Packages Guide (LLM + Full-Stack)"
description: "Comprehensive comparison of free open-source LLM observability platforms (Langfuse, Opik, Phoenix, Helicone, LiteLLM), lightweight npm/SQLite tools (langfuse-lite, @ai-sdk/devtools, Bifrost), full-stack monitoring (OpenObserve, ClickStack, SigNoz, VictoriaMetrics), and OTel collectors."
pubDate: 2026-12-03
category: "Observability & Monitoring"
tags: ["Observability", "Langfuse", "OpenObserve", "OpenTelemetry", "LLM", "Self-Hosted"]
---

# Open-Source Observability Platforms & Lightweight npm Packages Guide (LLM + Full-Stack)

> [中文](../../zh/posts/open-source-observability-guide.md) | **English**

When you need traces, logs, and metrics **self-hosted on your own servers or local dev machine**—to avoid per-token/per-GB SaaS bills or keep sensitive data inside your VPC—the choice generally spans three tracks: **dedicated LLM observability**, **lightweight npm packages**, and **general-purpose full-stack monitoring**. This guide compares the leading free open-source options, their licenses, resource footprints, collector layers, and minimal quick-start snippets, with direct links to every project and package.

```mermaid
flowchart TD
    START["Open-Source Observability Need"] --> TYPE{"Primary Target?"}
    TYPE -->|"LLM / AI Agents Only"| LLM_SCALE{"Deployment Scope?"}
    TYPE -->|"Infra / Microservices / Frontend (+ LLM)"| SYS_SCALE{"Ops & Resource Budget?"}

    LLM_SCALE -->|"Full Team Tracing & Evals"| LLM_FULL["Langfuse / Opik / Arize Phoenix"]
    LLM_SCALE -->|"Gateway Proxy + Cost Tracking"| LLM_GW["Helicone / LiteLLM / @maximhq/bifrost / @portkey-ai/gateway"]
    LLM_SCALE -->|"Zero-Docker Local / npm Packages"| LLM_LITE["langfuse-lite / @ai-sdk/devtools / @obyflow/node / promptfoo"]

    SYS_SCALE -->|"Low-Ops Single Binary + Object Storage"| SYS_O2["OpenObserve / Parseable / Victoria Stack"]
    SYS_SCALE -->|"OTel + ClickHouse Unified APM"| SYS_CH["ClickStack (HyperDX) / SigNoz / Uptrace"]
    SYS_SCALE -->|"Lightweight Indie Server & Error Tracking"| SYS_MINI["Beszel + Dozzle + Uptime Kuma + GlitchTip"]
```

---

## 1. Open-Source License Cheat Sheet

Before self-hosting or building commercial products on top of an observability tool, verify its license boundary:

| License Type | Representative Tools | Internal Self-Hosting | Offering as a Modified Paid Cloud Service | Key Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Permissive OSS**<br>(MIT / Apache 2.0) | [Opik](https://github.com/comet-ml/opik), [Helicone](https://github.com/Helicone/helicone), [ClickStack](https://github.com/ClickHouse/ClickStack), [Victoria Stack](https://github.com/VictoriaMetrics/VictoriaMetrics), [Apache SkyWalking](https://github.com/apache/skywalking), [GlitchTip](https://github.com/burke-software/GlitchTip), [Beszel](https://github.com/henrygd/beszel) | Free | **Allowed** (preserve notices) | No feature gating; cleanest legal profile |
| **Open-Core**<br>(MIT / Apache core + commercial `ee/`) | [Langfuse](https://github.com/langfuse/langfuse), [LiteLLM](https://github.com/BerriAI/litellm), [SigNoz](https://github.com/SigNoz/signoz), [LangWatch](https://github.com/langwatch/langwatch), [Agenta](https://github.com/Agenta-AI/agenta), [PostHog](https://github.com/PostHog/posthog) | Core features free | Core allowed; `ee/` / `enterprise/` requires license | SSO, granular RBAC, and audit logs usually live in enterprise folders |
| **Copyleft / Weak Copyleft**<br>(AGPL-3.0 / GPLv3 / MPL-2.0) | [OpenObserve](https://github.com/openobserve/openobserve), [Parseable](https://github.com/parseablehq/parseable), [Uptrace](https://github.com/uptrace/uptrace), [Grafana](https://github.com/grafana/grafana) / [Loki](https://github.com/grafana/loki) / [Tempo](https://github.com/grafana/tempo), [OpenReplay](https://github.com/openreplay/openreplay), [Vector](https://github.com/vectordotdev/vector) *(MPL-2.0)* | Free | AGPL requires **open-sourcing modifications** if served over a network | Safe for internal use; commercial SaaS requires a license |
| **Source-Available**<br>(ELv2 / FSL) | [Arize Phoenix](https://github.com/Arize-ai/phoenix) *(ELv2)*, [Sentry](https://github.com/getsentry/sentry) *(FSL-1.1-MIT)* | Free | **Prohibited** from offering as a competitive managed service | Not OSI-approved OSS, though free for internal production use |

---

## 2. LLM Observability Platforms (Langfuse Alternatives)

### 1. Side-by-Side Comparison

| Platform | License | Positioning | Core Strengths | Main Trade-Offs |
| :--- | :--- | :--- | :--- | :--- |
| [**Langfuse**](https://github.com/langfuse/langfuse) *(Baseline)* | **MIT** (Core) + commercial `ee/` | All-in-one LLMOps | Widest ecosystem integrations; well-balanced tracing, prompts, and evals | Heavy production stack (ClickHouse + Postgres + Redis + S3); SSO/RBAC in `ee/` |
| [**Opik**](https://github.com/comet-ml/opik) *(by Comet)* | **Apache 2.0** | All-in-one LLMOps | Pure Apache 2.0 with no `ee/` gating; strong tracing, agent evals, and prompt optimization | Smaller community footprint than Langfuse; still heavy to self-host |
| [**Arize Phoenix**](https://github.com/Arize-ai/phoenix) | **ELv2** (Source-Available) | Evals & OTel Tracing | OTel-native (OpenInference); top-tier notebook workflows, RAG debugging, and evals | Not OSI open source; lighter prompt collaboration features |
| [**Laminar**](https://github.com/lmnr-ai/lmnr) | **Apache 2.0** | Agent Observability | Built specifically for looping, multi-tool AI agents; OTel-native with trace compression | Smaller third-party plugin ecosystem |
| [**LangWatch**](https://github.com/langwatch/langwatch) | **Apache 2.0** (Core) + `ee/` | Agent Testing & Monitoring | OTel-native; multi-turn agent simulation testing and rich evaluators | Enterprise access controls in `ee/`; smaller community |
| [**Agenta**](https://github.com/Agenta-AI/agenta) | **MIT** (Core) + `ee/` | Prompt Engineering & Evals | Great playground comparison, prompt versioning, and batch evaluation matrices | Production trace analytics less deep than dedicated monitors |
| [**Lunary**](https://github.com/lunary-ai) | **Apache 2.0** | Production Analytics | Chat analytics, user-level tracking, prompt management | Original server repository removed/404; only client SDKs (e.g. `lunary-js`) remain under the GitHub org |
| [**Helicone**](https://github.com/Helicone/helicone) | **Apache 2.0** | AI Gateway + Observability | **Fastest integration** (swap API `base_url`); built-in caching, rate limits, cost tracking | Proxy-centric; misses local non-LLM tool steps without extra instrumentation |
| [**LiteLLM**](https://github.com/BerriAI/litellm) | **MIT** (Core) + `enterprise/` | Unified Gateway + Callbacks | Dominant Python AI proxy; virtual keys with strict budget caps, native callbacks to [Langfuse](https://github.com/langfuse/langfuse) / [Phoenix](https://github.com/Arize-ai/phoenix) / [OpenObserve](https://github.com/openobserve/openobserve) / [OTel](https://opentelemetry.io/) | Proxy layer rather than a standalone dashboard; pair with a backend UI |
| [**OpenLIT**](https://github.com/openlit/openlit) | **Apache 2.0** | Full-Stack OTel AI | Covers LLM tracing, evals, guardrails, plus **GPU metrics** via OTel | Broad scope means shallower individual modules; relies on ClickHouse |
| [**MLflow**](https://github.com/mlflow/mlflow) *(Tracing)* | **Apache 2.0** | MLOps Extension | Hosted by Linux Foundation; integrates cleanly with model experiments and registry | MLOps-oriented UI rather than product-focused prompt collaboration |
| [**OpenObserve**](https://github.com/openobserve/openobserve) *(LLM)* | **AGPL-3.0** + Enterprise | Unified Observability + LLM | Rust single binary + Parquet/S3; correlates LLM traces with infra logs/metrics | Lacks dedicated prompt versioning/annotation UI; some advanced evals in enterprise tier |

### 2. Choosing an LLM Platform
* **Balanced ecosystem & maturity**: Use [**Langfuse**](https://github.com/langfuse/langfuse) for internal teams, or [**Opik**](https://github.com/comet-ml/opik) if you strictly require an unencumbered Apache 2.0 license.
* **Fastest proxy-based cost, budgets & routing**: Choose [**Helicone**](https://github.com/Helicone/helicone) or [**LiteLLM**](https://github.com/BerriAI/litellm).
* **Algorithm / RAG-heavy offline evaluation**: Choose [**Arize Phoenix**](https://github.com/Arize-ai/phoenix), or pair Python CI/CD unit tests with [**DeepEval**](https://github.com/confident-ai/deepeval) (Apache 2.0).
* **Complex multi-step autonomous agents**: Evaluate [**Laminar**](https://github.com/lmnr-ai/lmnr) or [**LangWatch**](https://github.com/langwatch/langwatch).
* **Existing MLOps stack**: Enable [**MLflow Tracing**](https://github.com/mlflow/mlflow).

---

## 3. Zero-Docker Lightweight LLM Tools & npm Packages

For local development, CLI scripts, or lightweight Node.js services where deploying ClickHouse and Postgres is overkill, use single-process SQLite servers or embedded npm libraries:

### 1. Single-Process SQLite Servers (Zero Docker)
* [**`langfuse-lite`**](https://www.npmjs.com/package/langfuse-lite) (**MIT**, [GitHub](https://github.com/langfuse/langfuse-lite))
  * Official [Langfuse](https://github.com/langfuse/langfuse) local emulator backed by SQLite (`./.langfuse/lite.db`) with a small web UI and CLI inspection commands.
  * Start with `npx -y langfuse-lite serve`, point `LANGFUSE_BASE_URL=http://localhost:3000` with placeholder keys, and use standard [Langfuse](https://github.com/langfuse/langfuse) SDKs ([`langfuse`](https://www.npmjs.com/package/langfuse) / [`@langfuse/client`](https://www.npmjs.com/package/@langfuse/client)) unchanged—making future migration to full [Langfuse](https://github.com/langfuse/langfuse) seamless.
* [**Arize Phoenix Local Mode**](https://github.com/Arize-ai/phoenix) (**ELv2**)
  * Uses SQLite by default. One command (`uvx arize-phoenix serve` or `pip install arize-phoenix && phoenix serve`) launches the UI and OTLP receiver at `localhost:6006`.
* [**MLflow Local Mode**](https://github.com/mlflow/mlflow) (**Apache 2.0**)
  * Run `mlflow server --backend-store-uri sqlite:///mlruns.db --port 5000` and connect from Node.js using [`@mlflow/core`](https://www.npmjs.com/package/@mlflow/core) and [`@mlflow/openai`](https://www.npmjs.com/package/@mlflow/openai).
* [**`llm-trace` (`llmtracex`)**](https://github.com/techlab-innov/llmtrace)
  * Zero-infrastructure SQLite tracing (`pip install llmtracex`) with a local dashboard (`llm-trace dashboard` on port `7600`) and OTel support.

### 2. Local Dev & Evaluation Packages
* [**`@ai-sdk/devtools`**](https://www.npmjs.com/package/@ai-sdk/devtools) (**Apache 2.0**)
  * Official local debugger for the [Vercel AI SDK](https://www.npmjs.com/package/ai) (`ai`). Register `DevToolsTelemetry()` at startup and run `npx @ai-sdk/devtools@latest` to inspect prompts, streams, tokens, and tool calls at `localhost:4983`.
* [**`promptfoo`**](https://www.npmjs.com/package/promptfoo) (**MIT**, [GitHub](https://github.com/promptfoo/promptfoo))
  * Popular JS/TS local prompt testing, evaluation, and red-teaming tool (`npx promptfoo`) backed by SQLite, with a built-in OTLP trace receiver and local web UI.
* [**DeepEval**](https://github.com/confident-ai/deepeval) (**Apache 2.0**, Python)
  * Complements [`promptfoo`](https://www.npmjs.com/package/promptfoo) for Python-based LLM unit testing and CI/CD regression suites across 50+ evaluation metrics.
* *Note*: [**`evalite`**](https://www.npmjs.com/package/evalite), a previously popular Vitest-style local TypeScript evaluation package, has been **deprecated** in favor of tools like Langfuse; avoid adopting it for new projects.

### 3. Lightweight Gateways & In-Process npm Packages
* **Single-Package AI Gateways (`npx`)**:
  * [**`@maximhq/bifrost`**](https://www.npmjs.com/package/@maximhq/bifrost) (**Apache 2.0**, [GitHub](https://github.com/maximhq/bifrost)): Launch via `npx -y @maximhq/bifrost` for unified routing across 20+ providers, failover, semantic caching, budgets, and OTel telemetry.
  * [**`@portkey-ai/gateway`**](https://www.npmjs.com/package/@portkey-ai/gateway) (**MIT**, [GitHub](https://github.com/Portkey-AI/gateway)): Runs on Node.js or Cloudflare Workers for multi-provider routing, retries/fallbacks, and basic request logging.
* **Auto-Instrumentation & In-Process Trackers**:
  * [**`openlit`**](https://www.npmjs.com/package/openlit) (**Apache 2.0**, [GitHub](https://github.com/openlit/openlit)): OTel-native auto-instrumentation for OpenAI, Anthropic, LangChain, and vector DBs with built-in token/cost estimation and standard OTLP export.
  * [**`@traceloop/node-server-sdk`**](https://www.npmjs.com/package/@traceloop/node-server-sdk) (**Apache 2.0**, [GitHub `openllmetry-js`](https://github.com/traceloop/openllmetry-js)): Official [OpenLLMetry](https://github.com/traceloop/openllmetry-js) Node.js SDK emitting vendor-neutral OTel spans.
  * [**`@arizeai/phoenix-otel`**](https://www.npmjs.com/package/@arizeai/phoenix-otel): Simplifies Node.js OTel setup with [OpenInference](https://github.com/Arize-ai/openinference) helpers (`withSpan`, `traceAgent`, `observe`).
  * [**`@agentskit/observability`**](https://www.npmjs.com/package/@agentskit/observability): Lightweight telemetry package tailored for ReAct/tool-calling agent loops with [OpenTelemetry](https://opentelemetry.io/) compatibility.
  * [**`@obyflow/node`**](https://www.npmjs.com/package/@obyflow/node) + [**`obyflow`**](https://www.npmjs.com/package/obyflow) ([GitHub](https://github.com/Obyflow/obyflow)): Records LLM calls, vector queries, and HTTP traces in-process to local SQLite, inspectable via the `obyflow` CLI with zero backend server.
  * [**`all-llm-token-tracker`**](https://www.npmjs.com/package/all-llm-token-tracker): Ultra-lightweight in-process token tracker storing input/output token counts in memory or local JSON files.

### 4. Lightweight Stack Cheat Sheet

| Goal | Recommended Combination |
| :--- | :--- |
| **Langfuse workflow without Docker** | [`langfuse-lite`](https://www.npmjs.com/package/langfuse-lite) (`npx -y langfuse-lite serve`) + [`langfuse`](https://www.npmjs.com/package/langfuse) |
| **Local RAG / agent trace debugging** | [Arize Phoenix](https://github.com/Arize-ai/phoenix) (`uvx arize-phoenix serve`) + [`@arizeai/phoenix-otel`](https://www.npmjs.com/package/@arizeai/phoenix-otel) |
| **Multi-provider routing, caching & cost logs** | [`@maximhq/bifrost`](https://www.npmjs.com/package/@maximhq/bifrost) (`npx -y @maximhq/bifrost`) or [`@portkey-ai/gateway`](https://www.npmjs.com/package/@portkey-ai/gateway) |
| **Vendor-neutral OTel instrumentation** | [`openlit`](https://www.npmjs.com/package/openlit) or [`@traceloop/node-server-sdk`](https://www.npmjs.com/package/@traceloop/node-server-sdk) |
| **In-process local logging only (no extra server)** | [`@obyflow/node`](https://www.npmjs.com/package/@obyflow/node) (+ [`obyflow`](https://www.npmjs.com/package/obyflow) CLI) or [`all-llm-token-tracker`](https://www.npmjs.com/package/all-llm-token-tracker) |

---

## 4. Full-Stack System, Container & Application Observability (OpenObserve Alternatives)

When monitoring servers, Docker/Kubernetes logs, distributed microservices, frontend replays, error tracking, and uptime alongside—or independent of—LLMs:

### 1. Modern Unified Full-Stack Platforms (Logs + Metrics + Traces)

| Platform | License | Core Stack / Storage | Highlights & Best Fit |
| :--- | :--- | :--- | :--- |
| [**OpenObserve**](https://github.com/openobserve/openobserve) | **AGPL-3.0** + Enterprise | **Rust** single binary + **Parquet / S3** | Very low ops & storage cost (no heavy inverted indexes); unified Logs/Metrics/Traces/RUM + OTel LLM tracing |
| [**ClickStack**](https://github.com/ClickHouse/ClickStack) *(formerly [HyperDX](https://github.com/hyperdxio/hyperdx))* | **MIT** | OTel Collector + **ClickHouse** + HyperDX UI | Open-source stack maintained by ClickHouse after acquiring HyperDX; covers logs, metrics, traces, and session replay under MIT |
| [**SigNoz**](https://github.com/SigNoz/signoz) | **MIT** (Core) + `ee/` | Go + OTel + **ClickHouse** | Closest UX to Datadog for microservice APM and error aggregation; SSO/RBAC in `ee/` |
| [**Parseable**](https://github.com/parseablehq/parseable) | **AGPL-3.0** (Core) | **Rust** + Parquet / S3 | Similar lakehouse architecture to OpenObserve for low-cost, cloud-native log and event observability |
| [**Uptrace**](https://github.com/uptrace/uptrace) | **AGPL-3.0** | Go + **ClickHouse** | Lightweight OTel-native APM (traces, metrics, logs) with clean UI |
| [**Apache SkyWalking**](https://github.com/apache/skywalking) | **Apache 2.0** | Java / BanyanDB or ES | Battle-tested APM for Java/Go/K8s microservices with service topology maps and low-overhead agents |

### 2. Classic Cloud-Native Stacks & Specialized Storage Engines

* **Grafana LGTM Stack**: [**Grafana**](https://github.com/grafana/grafana) + [**Loki**](https://github.com/grafana/loki) (logs) + [**Tempo**](https://github.com/grafana/tempo) (traces) + [**Prometheus**](https://github.com/prometheus/prometheus) / [**Mimir**](https://github.com/grafana/mimir) (metrics). [Grafana](https://github.com/grafana/grafana), [Loki](https://github.com/grafana/loki), and [Tempo](https://github.com/grafana/tempo) are **AGPLv3** ([Prometheus](https://github.com/prometheus/prometheus) is Apache 2.0). Unmatched plugin and dashboard ecosystem, though heavier to operate as a full suite.
* **Victoria Stack + Grafana**: [**VictoriaMetrics**](https://github.com/VictoriaMetrics/VictoriaMetrics) + [**VictoriaLogs**](https://github.com/VictoriaMetrics/VictoriaLogs) + [**VictoriaTraces**](https://github.com/VictoriaMetrics/VictoriaTraces). **100% Apache 2.0** (both single-node and cluster modes), compiled as lightweight Go binaries with dramatically lower RAM usage than Elasticsearch or ClickHouse stacks.
* [**Jaeger**](https://github.com/jaegertracing/jaeger) (**Apache 2.0**): CNCF-graduated distributed tracing pioneer; v2 builds directly on the OTel Collector and supports lightweight single-process debugging.
* [**Quickwit**](https://github.com/quickwit-oss/quickwit) (**Apache 2.0**): Rust-based distributed log and trace search engine storing indexes directly on S3 object storage with minimal compute overhead.
* [**OpenSearch**](https://github.com/opensearch-project/OpenSearch) (**Apache 2.0**): Classic open-source Elasticsearch fork with rich full-text search and aggregations, at the cost of higher memory usage.

### 3. Telemetry Collectors & Agents (Decoupling Ingestion from Storage)

Collection agents decouple your apps/hosts from your observability backend—buffering, scrubbing PII, and forwarding logs, metrics, and OTLP spans to [OpenObserve](https://github.com/openobserve/openobserve), [ClickStack](https://github.com/ClickHouse/ClickStack), [Grafana](https://github.com/grafana/grafana), or [Langfuse](https://github.com/langfuse/langfuse):

* [**OpenTelemetry Collector**](https://github.com/open-telemetry/opentelemetry-collector) (**Apache 2.0**): Vendor-neutral OTel routing pipeline supported across modern observability backends.
* [**Grafana Alloy**](https://github.com/grafana/alloy) (**Apache 2.0**): Unified collector supporting Prometheus scraping, Loki logs, and OTLP traces.
* [**Vector**](https://github.com/vectordotdev/vector) (**MPL-2.0**): High-performance Rust log/metric router ideal for transforming and redacting sensitive fields before ingestion.
* [**Fluent Bit**](https://github.com/fluent/fluent-bit) (**Apache 2.0**): Ultra-lightweight C-based sidecar collector consuming only tens of MBs of RAM.

### 4. Frontend Errors, Session Replay & Ultra-Lightweight Host Monitoring

* **Error Tracking, Session Replay & Product Analytics**:
  * [**Sentry**](https://github.com/getsentry/sentry) (**FSL-1.1-MIT**): Industry standard for stack traces, source maps, and performance monitoring, though self-hosting requires many heavy services (Kafka, ClickHouse, Postgres, Redis).
  * [**GlitchTip**](https://github.com/burke-software/GlitchTip) (**MIT**): Lightweight [**Sentry**](https://github.com/getsentry/sentry) alternative compatible with [Sentry](https://github.com/getsentry/sentry) SDKs for teams wanting low-ops error tracking and basic APM.
  * [**PostHog**](https://github.com/PostHog/posthog) (**MIT** core + `ee/`): All-in-one product analytics, session replay, feature flags, and error tracking (heavy self-hosted stack).
  * [**OpenReplay**](https://github.com/openreplay/openreplay) (**AGPL-3.0** core): Dedicated self-hosted web session replay and frontend debugging suite.
* **All-MIT Indie Server & Container Suite**:
  * [**Beszel**](https://github.com/henrygd/beszel) (**MIT**): Ultra-lightweight server and Docker resource monitoring hub + agent built on [PocketBase](https://pocketbase.io/).
  * [**Dozzle**](https://github.com/amir20/dozzle) (**MIT**): Zero-storage real-time Docker container log viewer.
  * [**Uptime Kuma**](https://github.com/louislam/uptime-kuma) (**MIT**): Popular self-hosted HTTP/TCP/port uptime monitor and status page with rich webhook notifications.
  * [**Netdata**](https://github.com/netdata/netdata) (Core agent **GPLv3**; some UI/Cloud components under separate terms): Zero-config, per-second host and container diagnostics.

---

## 5. Minimal Quick-Start Snippets

### Snippet A: Vendor-Neutral JS/TS Auto-Instrumentation with `openlit`
With no endpoint set, traces print safely to your console; set `OTEL_EXPORTER_OTLP_ENDPOINT` to ship spans to [`langfuse-lite`](https://www.npmjs.com/package/langfuse-lite), [Arize Phoenix](https://github.com/Arize-ai/phoenix), [OpenObserve](https://github.com/openobserve/openobserve), or [ClickStack](https://github.com/ClickHouse/ClickStack):

```ts
import Openlit from "openlit";
import OpenAI from "openai";

// Reads OTEL_EXPORTER_OTLP_ENDPOINT automatically (defaults to console if unset)
Openlit.init();

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const res = await client.chat.completions.create({
  model: "gpt-4o-mini",
  messages: [{ role: "user", content: "Explain OpenTelemetry in 5 words." }],
});
console.log(res.choices[0].message.content);
```

```bash
export OTEL_EXPORTER_OTLP_ENDPOINT="http://localhost:4318"
npx tsx index.ts
```

### Snippet B: Zero-Docker Local Emulation with `langfuse-lite`
```bash
# 1. Launch single-process SQLite server (default port 3000)
npx -y langfuse-lite serve

# 2. Point Langfuse SDKs locally with placeholder credentials
export LANGFUSE_BASE_URL=http://localhost:3000
export LANGFUSE_PUBLIC_KEY=pk-lf-local
export LANGFUSE_SECRET_KEY=sk-lf-local
```

### Snippet C: Vercel AI SDK Local Debugger (`@ai-sdk/devtools`)
```ts
import { registerTelemetry } from "ai";
import { DevToolsTelemetry } from "@ai-sdk/devtools";

registerTelemetry(DevToolsTelemetry());
```
```bash
# Launch the local trace viewer UI (http://localhost:4983)
npx @ai-sdk/devtools@latest
```

---

## 6. Resource Sizing, Selection & Deployment Tips

### 1. Hardware & Middleware Footprint Reference

| Environment / Host Tier | Core Dependencies | Recommended Options |
| :--- | :--- | :--- |
| **Local Dev (Zero Docker)** | Single process + SQLite | [`langfuse-lite`](https://www.npmjs.com/package/langfuse-lite), [Arize Phoenix](https://github.com/Arize-ai/phoenix), [MLflow](https://github.com/mlflow/mlflow), [`@ai-sdk/devtools`](https://www.npmjs.com/package/@ai-sdk/devtools), [`@obyflow/node`](https://www.npmjs.com/package/@obyflow/node) |
| **Small VPS (1–2 GB RAM)** | Single container / SQLite / Go binary | [Beszel](https://github.com/henrygd/beszel) + [Dozzle](https://github.com/amir20/dozzle) + [Uptime Kuma](https://github.com/louislam/uptime-kuma) + [GlitchTip](https://github.com/burke-software/GlitchTip) / [VictoriaMetrics](https://github.com/VictoriaMetrics/VictoriaMetrics) |
| **Mid Single Node (4 GB+ RAM)** | Rust single binary + S3 or single-node engine | [OpenObserve](https://github.com/openobserve/openobserve), [Parseable](https://github.com/parseablehq/parseable), [Victoria Stack](https://github.com/VictoriaMetrics/VictoriaMetrics) + [Grafana](https://github.com/grafana/grafana) |
| **Production OLAP Stack (8–16 GB+ RAM)** | [ClickHouse](https://clickhouse.com/) + Redis / Postgres / Kafka | [Langfuse](https://github.com/langfuse/langfuse) v3, [Opik](https://github.com/comet-ml/opik), [Helicone](https://github.com/Helicone/helicone), [ClickStack](https://github.com/ClickHouse/ClickStack), [SigNoz](https://github.com/SigNoz/signoz), [Sentry](https://github.com/getsentry/sentry) / [PostHog](https://github.com/PostHog/posthog) |

### 2. Quick Selection Matrix
1. **AI product iteration (prompts, RAG quality, evals)**: Pick [**Langfuse**](https://github.com/langfuse/langfuse) or [**Opik**](https://github.com/comet-ml/opik) (Apache 2.0); start locally with [**`langfuse-lite`**](https://www.npmjs.com/package/langfuse-lite) or [**Arize Phoenix**](https://github.com/Arize-ai/phoenix).
2. **Low-ops unified stack (infra + LLM together)**: Pick [**OpenObserve**](https://github.com/openobserve/openobserve) (internal AGPLv3), or [**VictoriaMetrics**](https://github.com/VictoriaMetrics/VictoriaMetrics) + [**VictoriaLogs**](https://github.com/VictoriaMetrics/VictoriaLogs) + [**VictoriaTraces**](https://github.com/VictoriaMetrics/VictoriaTraces) + [**Grafana**](https://github.com/grafana/grafana) (all Apache 2.0), or [**ClickStack**](https://github.com/ClickHouse/ClickStack) (all MIT, uses ClickHouse).
3. **Datadog-like microservice APM**: Pick [**ClickStack**](https://github.com/ClickHouse/ClickStack) or [**SigNoz**](https://github.com/SigNoz/signoz).
4. **Indie developer / small VPS cluster**: Pick [**Beszel**](https://github.com/henrygd/beszel) + [**Dozzle**](https://github.com/amir20/dozzle) + [**Uptime Kuma**](https://github.com/louislam/uptime-kuma) + [**GlitchTip**](https://github.com/burke-software/GlitchTip) (all MIT, minimal footprint).

### 3. Four Pitfalls to Avoid
1. **Budget RAM for ClickHouse-backed stacks**: [Langfuse](https://github.com/langfuse/langfuse) v3, [Opik](https://github.com/comet-ml/opik), [Helicone](https://github.com/Helicone/helicone), [SigNoz](https://github.com/SigNoz/signoz), and [ClickStack](https://github.com/ClickHouse/ClickStack) rely on **ClickHouse** (often alongside Redis/Postgres), which typically needs 8–16 GB+ RAM for comfortable production headroom. On smaller hosts, favor Rust + S3 ([OpenObserve](https://github.com/openobserve/openobserve) / [Parseable](https://github.com/parseablehq/parseable)) or Go single binaries ([Victoria Stack](https://github.com/VictoriaMetrics/VictoriaMetrics)).
2. **Standardize instrumentation on OpenTelemetry**: Instrument LLM calls with `gen_ai.*` conventions, OpenLLMetry ([`openlit`](https://www.npmjs.com/package/openlit) / [`@traceloop/node-server-sdk`](https://www.npmjs.com/package/@traceloop/node-server-sdk)), or OpenInference ([`@arizeai/phoenix-otel`](https://www.npmjs.com/package/@arizeai/phoenix-otel)) so you can swap observability backends without rewriting app code.
3. **Redact PII, filter health checks, and enforce TTLs**: LLM traces often capture raw user inputs and context. Scrub sensitive fields in your SDK or collector ([Vector](https://github.com/vectordotdev/vector) / [OTel Collector](https://github.com/open-telemetry/opentelemetry-collector)), drop `/health` noise, and configure retention TTLs to keep storage predictable.
4. **Consider zero-ops SaaS free tiers first for MVPs**: If you prefer not to maintain monitoring databases at all, see our [managed free-tier blueprint](../dev/observability-monitoring.md).

---

## 7. Commercial Editions & Closed-Source Benchmarks

Most open-source observability projects offer official **managed Cloud** and **Enterprise self-hosted** tiers alongside strong closed-source competitors. Comparing them side by side reveals the real **Total Cost of Ownership (TCO)** across team stages.

### 1. Official Commercial Editions of Open-Source Projects

| Open-Source Project | Commercial Offering | Cloud Free Tier | Paid Starting Price / Model | Key Commercial-Only Capabilities |
| :--- | :--- | :--- | :--- | :--- |
| [**Langfuse**](https://github.com/langfuse/langfuse) | [Langfuse Cloud / Enterprise](https://langfuse.com/pricing) | **50k units/mo**, 30-day retention, 2 users (no card) | Core **$29/mo**, Pro **$199/mo** (unlimited users); Enterprise **$2,499/mo+** | SOC 2 / ISO 27001 / HIPAA alignment, 3-year to custom retention, SSO/RBAC/audit logs, FIPS builds & SLAs |
| [**Opik**](https://github.com/comet-ml/opik) | [Comet Opik Cloud / Enterprise](https://www.comet.com/site/products/opik/) | **25k spans/mo**, 60-day retention, 10 users | Pro **$19/mo** (100k spans, 50 users); $5 per 100k overage | Unlimited seats, SSO, service accounts, SOC 2 / HIPAA / GDPR & uptime SLAs |
| [**Arize Phoenix**](https://github.com/Arize-ai/phoenix) | [**Arize AX**](https://arize.com/pricing) | **25k spans/mo**, 1 GB, 15-day retention (no card) | Pro **$50/mo**; Enterprise custom quote | Automated *Signal* / *Alyx* root-cause agents, Data Fabric sync (Snowflake/Databricks/BigQuery), enterprise SSO & VPC |
| [**Helicone**](https://github.com/Helicone/helicone) | [Helicone Cloud](https://www.helicone.ai/pricing) | Free starter request quota | Tiered monthly + request volume | Managed edge proxy HA, team governance, compliance & SLAs |
| [**`@maximhq/bifrost`**](https://www.npmjs.com/package/@maximhq/bifrost) | [**Maxim AI**](https://www.getmaxim.ai/pricing) | Developer free tier | Seat / usage-based tiers | Bifrost is the gateway only; Maxim adds full multimodal agent evaluation, simulation & team workspace |
| [**`@portkey-ai/gateway`**](https://www.npmjs.com/package/@portkey-ai/gateway) | [**Portkey Platform**](https://portkey.ai/pricing) | Free starter quota | Usage + team governance tiers | Centralized prompt management, virtual key budget enforcement & enterprise audit logs on top of the gateway |
| [**OpenObserve**](https://github.com/openobserve/openobserve) | [OpenObserve Cloud / Enterprise](https://openobserve.ai/pricing) | Self-hosted Enterprise **free ≤ 50 GB/day** | Cloud pay-as-you-go: $0.50/GB ingest + $0.01/GB query (**no host/seat fees**) | Super Cluster federated search, BYOB (Bring Your Own Bucket), SAML/OIDC SSO, RBAC & audit trails |
| [**SigNoz**](https://github.com/SigNoz/signoz) | [SigNoz Cloud / Enterprise](https://signoz.io/pricing) | Cloud free trial | Teams **$49/mo+** ($0.30/GB logs/traces, $0.10/M metric samples, **no seat fees**); Enterprise ~$4,000/mo+ | Managed high-concurrency ClickHouse ops, SAML SSO, RBAC & enterprise SLAs |
| [**Victoria Stack**](https://github.com/VictoriaMetrics/VictoriaMetrics) | [VictoriaMetrics Enterprise](https://victoriametrics.com/products/enterprise/) / [Cloud](https://victoriametrics.com/products/cloud/) | Single-node & cluster OSS 100% free | Custom enterprise license; managed Cloud | Automated downsampling/rollups, multi-tenant quotas, `vmanomaly` anomaly detection & CVE SLAs |
| [**Grafana LGTM**](https://github.com/grafana/grafana) | [Grafana Cloud / Enterprise](../providers/grafana-cloud.md) | **10k metrics + 50 GB logs/traces** (forever free) | Tiered overage by metrics/GB | Zero-ops managed LGTM, fine-grained RBAC, reporting & HA enterprise plugins |

---

### 2. Notable Closed-Source Benchmarks

Even when leaning open source, two closed-source LLM tools and two full-stack giants serve as important pricing and feature benchmarks:

1. **Closed-Source LLM Leaders**:
   * [**LangSmith**](https://www.langchain.com/pricing) (by LangChain): Free tier covers **5,000 traces/mo** (14-day retention); Plus starts at **$39/seat/mo** plus trace usage; **self-hosting is gated behind custom Enterprise contracts**. Unmatched if you live inside LangGraph.
   * [**Braintrust**](https://braintrust.dev/pricing): Renowned for its dataset/eval grid UI and CI/CD gating, with **zero per-seat charges across all tiers** (free Starter includes unlimited users + 1 GB/mo + 10k scores; Pro is **$249/mo**). Enterprise supports **BYOC (Bring Your Own Cloud)**—managed control plane, data plane inside your own AWS/GCP/Azure account.
2. **Closed-Source Full-Stack Giants**:
   * [**Datadog**](https://www.datadoghq.com/pricing/) (includes LLM Observability): Gold standard for breadth and UX, but **layered billing (per host + container + log ingest/indexing + spans + seats)** can spike sharply at scale—the primary reason teams migrate to [SigNoz](https://github.com/SigNoz/signoz), [OpenObserve](https://github.com/openobserve/openobserve), or [ClickStack](https://github.com/ClickHouse/ClickStack).
   * [**New Relic**](https://newrelic.com/pricing): Offers one of the most generous perpetual free tiers among legacy giants—**100 GB/month ingest + 1 full-platform user + unlimited basic users** (no credit card), with overages around **$0.30–$0.40/GB**.

---

### 3. What Commercial Editions Actually Sell

Across nearly every Open-Core and commercial offering, the paywall follows four predictable lines—**open source gives you the technical engine; commercial editions sell governance, saved ops hours, and compliance**:

1. **Identity, Access & Compliance**: SAML/OIDC SSO, SCIM provisioning, granular RBAC, audit trails, and SOC 2 / ISO 27001 / HIPAA BAA attestations. Small teams rarely need them, while enterprise security reviews require them ([Langfuse](https://github.com/langfuse/langfuse), [SigNoz](https://github.com/SigNoz/signoz), [LiteLLM](https://github.com/BerriAI/litellm), [PostHog](https://github.com/PostHog/posthog)).
2. **Eliminating Hidden DevOps Labor**: Software licenses cost $0, but keeping ClickHouse + Postgres + Redis + Kafka + backups healthy takes real engineering hours. Paying **$19–$49/mo** for [Opik Pro](https://www.comet.com/site/products/opik/), [Langfuse Core](https://langfuse.com/pricing), or [SigNoz Cloud](https://signoz.io/pricing)—or staying inside free Cloud tiers—is often cheaper than maintaining OLAP clusters for a small startup.
3. **Multi-Cluster Scale & Cost-Saving Automation**: Federated search and BYOB ([OpenObserve](https://openobserve.ai/pricing)), automated rollups/downsampling ([VictoriaMetrics](https://victoriametrics.com/products/enterprise/)), or automated root-cause agents and warehouse sync ([Arize AX](https://arize.com/pricing)) become decisive once volume reaches multi-TB/month.
4. **Data Sovereignty Options (Self-Hosted vs. BYOC)**: Strict finance/healthcare teams either self-host permissive OSS ([**Opik**](https://github.com/comet-ml/opik), [**Langfuse**](https://github.com/langfuse/langfuse) MIT, [**ClickStack**](https://github.com/ClickHouse/ClickStack), [**Victoria Stack**](https://github.com/VictoriaMetrics/VictoriaMetrics)) or buy **Enterprise self-hosted / BYOC** contracts (such as [**Braintrust**](https://braintrust.dev/pricing) or [**Arize AX Enterprise**](https://arize.com/pricing)).

### 4. Three-Stage TCO Playbook

* **Stage 1 — Solo / Early MVP (0–2 devs, low traffic)**: Start on **managed Cloud free tiers** ([Langfuse Cloud](https://langfuse.com/pricing) 50k units/mo, [Opik Cloud](https://www.comet.com/site/products/opik/) 25k spans/mo, [New Relic](https://newrelic.com/pricing) 100 GB/mo, [Grafana Cloud](../providers/grafana-cloud.md) 50 GB/mo) or [`langfuse-lite`](https://www.npmjs.com/package/langfuse-lite) locally—**$0 cost, zero ops**.
* **Stage 2 — Scaling & Cost/Privacy-Sensitive Growth (~10 devs, 10M+ traces or 100s GB logs)**: Move to **self-hosted open source**. A single 8–16 GB node running [**Langfuse**](https://github.com/langfuse/langfuse) / [**Opik**](https://github.com/comet-ml/opik) / [**ClickStack**](https://github.com/ClickHouse/ClickStack), or a 4 GB node running [**OpenObserve**](https://github.com/openobserve/openobserve) / [**Victoria Stack**](https://github.com/VictoriaMetrics/VictoriaMetrics), typically cuts observability spend to **10–20% of commercial SaaS bills**.
* **Stage 3 — Mid-to-Large Enterprise (Multi-team isolation, SSO, SLAs)**: Weigh dedicated SRE headcount against [**OpenObserve Enterprise**](https://openobserve.ai/pricing), [**Langfuse Enterprise**](https://langfuse.com/pricing), [**SigNoz Cloud**](https://signoz.io/pricing), or [**Braintrust BYOC**](https://braintrust.dev/pricing), where vendor SLAs and compliance packages often yield the lower total cost.

---

## Further Reading

* [Free Logging, Error Tracking, Uptime & Observability Guide (SaaS Free Tiers)](../dev/observability-monitoring.md)
* [Free AI APIs, Compute & Agent Tools Guide](../dev/free-ai-api-guide.md)
* [Serverless Functions, Containers & Free VPS Guide](../dev/serverless-containers.md)
