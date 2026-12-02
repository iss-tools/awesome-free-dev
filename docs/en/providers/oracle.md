# Oracle Cloud (OCI) Free Quota Guide

> [中文](../../zh/providers/oracle.md) | **English**

[Oracle Cloud Infrastructure (OCI)](https://www.oracle.com/cloud/free/) is renowned for its exceptionally generous **Always Free** VM and outbound bandwidth quotas, making it ideal for self-hosting personal services, always-on lightweight backends, and databases.

> **Notes**
> - Official Free Tier Overview: [Oracle Cloud Free Tier](https://www.oracle.com/cloud/free/) · [Always Free Resources Details](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm)
> - New accounts also receive **$300 in free credits for 30 days**; after the trial ends, Always Free resources remain free indefinitely.

---

## 1. Compute Resources (Always Free)

| Service | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **[Ampere A1 Compute (ARM VMs)](https://www.oracle.com/cloud/compute/arm/)** | **1,500 OCPU hours** and **9,000 GB memory hours** free per month (roughly **2 OCPUs / 12 GB RAM** running 24/7 all month, splittable across multiple instances; the legacy policy offered 4 OCPUs / 24 GB—refer to the current console and official docs) | [Always Free Compute](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm#compute) |
| **[AMD Micro VM (x86 VMs)](https://www.oracle.com/cloud/compute/)** | Up to **2** `VM.Standard.E2.1.Micro` instances (1/8 OCPU / 1 GB RAM each, up to 0.48 Gbps bandwidth) | [Always Free Compute](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm#compute) |

---

## 2. Databases & Storage (Always Free)

| Service | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **[Autonomous Database](https://www.oracle.com/autonomous-database/)** | Up to **2** Autonomous Database instances (ATP / ADW / JSON, etc.), **1 OCPU / 20 GB storage** each, up to 30 concurrent sessions | [Always Free Databases](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm#database) |
| **[Block Volume](https://www.oracle.com/cloud/storage/block-volumes/)** | **200 GB** total per account (includes Boot Volumes and data volumes across all VMs; minimum boot volume per VM is ~47–50 GB); also includes **5** free volume backups | [Always Free Storage](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm#storage) |
| **[Object Storage](https://www.oracle.com/cloud/storage/object-storage/)** | **20 GB** combined across Standard, Infrequent Access, and Archive storage; **50,000** API requests/month | [Always Free Storage](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm#storage) |

---

## 3. Networking & Observability (Always Free)

| Service | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Outbound Data Transfer** | **10 TB/month** free outbound data transfer; unlimited free inbound data transfer | [Networking Pricing](https://www.oracle.com/cloud/networking/pricing/) |
| **[Load Balancer](https://docs.oracle.com/en-us/iaas/Content/Balance/Concepts/balanceoverview.htm)** | **1** 10 Mbps flexible Layer 7 Load Balancer + **1** Layer 4 Flexible Network Load Balancer | [Always Free Networking](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm#networking) |
| **Monitoring & Notifications** | Monitoring: 500 million data point ingestions; Notifications: 1 million HTTPS deliveries + 1,000 emails/month; Vault: 20 software-protected keys | [Always Free Details](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) |

---

## 4. Important Notes

1. **Home Region Binding**: Always Free resources **can only be created in the Home Region selected during registration**, which cannot be changed afterward. Consider network latency and capacity availability before choosing a region (popular regions frequently run out of ARM instance capacity).
2. **Idle Reclamation Policy**:
   - **Compute Instances**: If a Free Tier VM exhibits very low CPU / network / memory utilization for 7 consecutive days (e.g., 95th percentile CPU utilization below 20%), Oracle may flag it as idle and automatically stop or reclaim it (upgrading to a Pay-As-You-Go account while staying strictly within Always Free limits reduces reclamation risk).
   - **Autonomous Database**: Automatically stops after 7 consecutive days of inactivity and may be permanently deleted after remaining stopped for an extended period.
3. **Strict Anti-Abuse & Verification**: Oracle enforces strict signup verification requiring accurate personal details and a valid credit card (a small temporary pre-authorization hold is placed and refunded). Avoid creating multiple accounts to prevent suspension.
