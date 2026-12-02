# Google Free Tier Guide (GCP / Firebase / Gemini)

> [中文](../../zh/providers/google.md) | **English**

Google's free developer resources are primarily distributed across four ecosystems: **[Google Cloud (GCP)](https://cloud.google.com/free)**, **[Firebase](https://firebase.google.com/pricing)**, **[Gemini API / Google AI Studio](https://ai.google.dev/)**, and **[Google Colab](https://colab.research.google.com/)**, ideal for building full-stack applications, serverless backends, and AI prototypes.

> **Notes**
> - Official Free Program Overviews: [Google Cloud Free Program](https://cloud.google.com/free) · [Always Free Details](https://cloud.google.com/free/docs/free-cloud-features) · [Firebase Pricing](https://firebase.google.com/pricing) · [Gemini API Pricing](https://ai.google.dev/gemini-api/docs/pricing)
> - **Credit Card Requirements**: GCP Always Free requires linking a credit card to enable a billing account; Firebase Spark plan, Google AI Studio (Gemini API Free Tier), and Google Colab require **no credit card**.
> - New GCP accounts typically receive **$300 in trial credits for 90 days** (note: these credits generally do not apply to separately billed Gemini API usage). The tables below highlight **long-term (Always Free / Spark / Free Tier)** quotas.

---

## 1. Google Cloud (Always Free)

| Service | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **[Compute Engine](https://cloud.google.com/compute)** | 1 non-preemptible `e2-micro` VM per month (US regions only: `us-west1`, `us-central1`, `us-east1`); **30 GB** standard persistent disk; **1 GB/month** North America egress (excluding China and Australia) | [Free Tier Details](https://cloud.google.com/free/docs/free-cloud-features#compute) |
| **[Cloud Run](https://cloud.google.com/run)** | **2 million requests/month**; **360,000 GiB-seconds** memory; **180,000 vCPU-seconds** compute; **1 GB/month** North America egress | [Pricing](https://cloud.google.com/run/pricing) |
| **[Cloud Run Functions](https://cloud.google.com/functions)** | **2 million invocations/month**; **400,000 GB-seconds** memory; **200,000 GHz-seconds** compute; 5 GB egress | [Pricing](https://cloud.google.com/functions/pricing) |
| **[Cloud Storage](https://cloud.google.com/storage)** | **5 GB-month** Standard regional storage (specific US regions only); 5,000 Class A operations & 50,000 Class B operations/month; **5 GB/month** egress | [Pricing](https://cloud.google.com/storage/pricing) |
| **[BigQuery](https://cloud.google.com/bigquery)** | **1 TiB** of query processing/month; **10 GiB** active storage | [Pricing](https://cloud.google.com/bigquery/pricing) |
| **[Cloud Firestore](https://cloud.google.com/firestore)** | **1 GiB** storage; **50,000 reads/day**; **20,000 writes/day**; **20,000 deletes/day**; **10 GiB/month** egress | [Pricing](https://cloud.google.com/firestore/pricing) |
| **[Cloud Pub/Sub](https://cloud.google.com/pubsub)** | **10 GiB** message data per month | [Pricing](https://cloud.google.com/pubsub/pricing) |
| **[Cloud Build](https://cloud.google.com/build)** | **120 build-minutes/day** (or 2,500 build-minutes/month on `e2-standard-2`) | [Pricing](https://cloud.google.com/build/pricing) |
| **[Secret Manager](https://cloud.google.com/secret-manager)** | **6** active secret versions; 10,000 access operations/month | [Pricing](https://cloud.google.com/secret-manager/pricing) |

---

## 2. Firebase (Spark Free Plan)

The Spark plan enforces **hard caps** (services stop when exceeded without automatic billing); using Cloud Functions or newer Cloud Storage buckets requires upgrading to the pay-as-you-go Blaze plan (which retains the same free base quotas).

| Service | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **[Firebase Hosting](https://firebase.google.com/docs/hosting)** | **10 GB** storage; **360 MB/day** data transfer; free custom domain and SSL | [Pricing](https://firebase.google.com/pricing) |
| **[Firebase Authentication](https://firebase.google.com/docs/auth)** | Email/password, anonymous, and major social logins free up to **50,000 MAUs** (phone SMS verification has separate quotas and regional limits) | [Pricing](https://firebase.google.com/pricing) |
| **[Firebase Cloud Messaging (FCM)](https://firebase.google.com/docs/cloud-messaging)** | **Completely free with unlimited messages** across Android / iOS / Web official push channels | [FCM Docs](https://firebase.google.com/docs/cloud-messaging) |
| **[Cloud Firestore](https://firebase.google.com/docs/firestore)** | **1 GiB** storage; **50,000 reads / 20,000 writes / 20,000 deletes (per day)**; 10 GiB/month egress | [Quotas](https://firebase.google.com/docs/firestore/quotas) |
| **[Realtime Database](https://firebase.google.com/docs/database)** | **1 GB** storage; **10 GB/month** downloads; up to **100 concurrent connections** | [Pricing](https://firebase.google.com/pricing) |

---

## 3. AI & Developer Tools (Gemini API / AI Studio / Colab)

| Service | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **[Gemini API](https://ai.google.dev/gemini-api/docs)** (via [Google AI Studio](https://aistudio.google.com/)) | Offers a Free Tier supporting flagship models like Flash / Flash-Lite within rate limits (specific RPM / TPM / RPD adjust dynamically by model) | [Pricing & Limits](https://ai.google.dev/gemini-api/docs/pricing) · [Rate Limits](https://ai.google.dev/gemini-api/docs/rate-limits) |
| **[Google Colab](https://colab.research.google.com/)** | Free cloud Jupyter Notebook environment with dynamically allocated CPU and free GPU (e.g., T4) compute; sessions reclaim after prolonged idle time | [FAQ](https://research.google.com/colaboratory/faq.html) |

---

## 4. Important Notes

1. **Regional Restrictions**: GCP Always Free Compute Engine `e2-micro` and Cloud Storage quotas are strictly limited to **specific US regions** (such as `us-central1`, `us-west1`, `us-east1`). Selecting another region will incur charges.
2. **Data Privacy Notice (Gemini API Free Tier)**: Prompts and data sent via the Gemini API Free Tier **may be used by Google to improve its models** (unless in eligible regions such as the EEA/UK or upgraded to a paid tier). Do not send sensitive business data on the free tier.
3. **Billing & Budget Alerts**: Since GCP Always Free requires a billing account, strongly consider setting up budget alerts in [Cloud Billing Budgets](https://cloud.google.com/billing/docs/how-to/budgets) to prevent unexpected charges from egress or misconfigured resources.
