# Pipedream Free Quota Guide (Free Plan)

> [中文](../../zh/providers/pipedream.md) | **English**

[Pipedream](https://pipedream.com/) is a developer-oriented, event-driven API integration and automation platform. Its standout feature is the ability to insert **Node.js / Python / Go / Bash code steps** anywhere in visual workflows, alongside built-in managed OAuth authentication for 2,500+ third-party apps (Pipedream Connect).

> **Notes**
> - Official Pricing & Docs: [Pipedream Pricing](https://pipedream.com/pricing) · [Official Limits Docs](https://pipedream.com/docs/limits/)
> - No credit card required; the Free workspace provides daily free credits for lightweight integrations and prototyping.

---

## 1. Free Plan Quotas

| Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Compute Credits** | Credits are consumed based on compute duration (typically 1 Credit = 256 MB memory running for 30 seconds); Free workspaces include a **daily free credit allowance** | [Pricing & Credits](https://pipedream.com/pricing) |
| **Active Workflows & Code Steps** | Supports deploying event, webhook, and scheduled workflows, with direct `import` support for npm / PyPI packages inside code steps | [Limits Docs](https://pipedream.com/docs/limits/) |
| **Third-Party OAuth Connections (Connect)** | Provides a managed third-party OAuth authorization layer for AI agents and SaaS products (includes a free development quota) | [Pipedream Connect](https://pipedream.com/docs/connect/) |

---

## 2. Important Notes

1. **Testing Does Not Consume Production Credits**: Single-step testing inside the visual editor generally does not consume deployed production credits (free testing is subject to daily test runtime limits); credits only count against your daily free allowance once a workflow is deployed and active.
2. **Product Direction Notice**: Pipedream is shifting its primary focus toward **Pipedream Connect**, a third-party auth and tool layer for AI agents, and free quotas or policies for traditional general-purpose workflows may tighten as the product evolves. If you want pure open-source automation free from platform policy shifts, consider self-hosting **n8n** on your own VPS, or using [Make](./make.md) / [Inngest](./inngest.md).
