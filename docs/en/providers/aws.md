# AWS (Amazon Web Services) Free Tier Guide

> [中文](../../zh/providers/aws.md) | **English**

[AWS Free Tier](https://aws.amazon.com/free/) offers two core categories of free benefits: **Free Plan / Trial Credits** for new accounts (up to **$200 in credits**, valid for up to **6 months**), and **Always Free** services available to all accounts with no expiration date.

> **Note**
> - Official Free Tier Overview: [AWS Free Tier](https://aws.amazon.com/free/) · [User Guide](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/billing-free-tier.html)
> - **Card & Commercial Use**: Registering an AWS account requires a valid credit card and phone verification; commercial use is permitted.
> - The tables below focus on **Always Free** quotas, with new-account trial credits summarized at the end.

---

## 1. Compute & Serverless (Always Free)

| Service | Free Quota / Limits (Monthly) | Official Docs |
| :--- | :--- | :--- |
| **[AWS Lambda](https://aws.amazon.com/lambda/)** | **1,000,000 requests/month**; **400,000 GB-seconds** of compute time (approx. 400,000 seconds at 1 GB memory, or 3.2 million seconds at 128 MB memory) | [Pricing](https://aws.amazon.com/lambda/pricing/) |
| **[AWS Step Functions](https://aws.amazon.com/step-functions/)** | **4,000 state transitions/month** for Standard Workflows (note that retries also count toward transitions; Express Workflows have no Always Free tier) | [Pricing](https://aws.amazon.com/step-functions/pricing/) |

---

## 2. Databases, Storage & Delivery (Always Free)

| Service | Free Quota / Limits (Monthly) | Official Docs |
| :--- | :--- | :--- |
| **[Amazon DynamoDB](https://aws.amazon.com/dynamodb/)** | **25 GB** storage; **25 WCU** write capacity and **25 RCU** read capacity (enough to handle roughly 200 million requests/month in provisioned mode) | [Pricing](https://aws.amazon.com/dynamodb/pricing/) |
| **[Amazon CloudFront](https://aws.amazon.com/cloudfront/)** | **50 GB/month** data transfer out; **2,000,000** HTTP/HTTPS requests/month; 2,000,000 CloudFront Functions invocations | [Pricing](https://aws.amazon.com/cloudfront/pricing/) |
| **[Amazon S3 Glacier](https://aws.amazon.com/s3/storage-classes/glacier/)** | **10 GB** of standard archive retrieval per month (Note: the 5 GB of standard S3 storage is a new-account introductory tier, not Always Free) | [S3 Pricing](https://aws.amazon.com/s3/pricing/) |

---

## 3. Messaging, Notifications, Identity & Monitoring (Always Free)

| Service | Free Quota / Limits (Monthly) | Official Docs |
| :--- | :--- | :--- |
| **[Amazon SQS](https://aws.amazon.com/sqs/)** | **1,000,000 requests/month** (applies to both Standard and FIFO queues; each 64 KB chunk of payload counts as 1 request) | [Pricing](https://aws.amazon.com/sqs/pricing/) |
| **[Amazon SNS](https://aws.amazon.com/sns/)** | **1,000,000 publishes**; 100,000 HTTP/S deliveries; 1,000,000 mobile push deliveries; 1,000 email notifications; deliveries to SQS/Lambda incur no delivery fee | [Pricing](https://aws.amazon.com/sns/pricing/) |
| **[Amazon Cognito](https://aws.amazon.com/cognito/)** | User Pools (Lite / Essentials tiers): **10,000 MAU** (direct or social login); SAML/OIDC federated login: **50 MAU**; Identity Pools are free | [Pricing](https://aws.amazon.com/cognito/pricing/) |
| **[Amazon CloudWatch](https://aws.amazon.com/cloudwatch/)** | **10** custom metrics and alarms; **3** dashboards; **1,000,000** API requests; **5 GB** log ingestion/archiving/querying; 1,800 minutes of Live Tail | [Pricing](https://aws.amazon.com/cloudwatch/pricing/) |
| **[Amazon SES](https://aws.amazon.com/ses/)** | **3,000 messages/month** when sent from an EC2-hosted application (introductory new-account tier; see official pricing page for details) | [Pricing](https://aws.amazon.com/ses/pricing/) |

---

## 4. New Account Free Plan & Credits

| Item | Free Benefit Description | Official Docs |
| :--- | :--- | :--- |
| **New Account Free Plan / Credits** | Newly registered AWS accounts can choose the Free Plan (up to **6 months**, up to **$200 in trial credits** covering on-demand resources like EC2, RDS, and S3), with no automatic overage charges until credits are exhausted or expire | [AWS Free Tier](https://aws.amazon.com/free/) |

---

## 5. Important Notes

1. **Always Set Up Budget Alerts**: If you upgrade to a Paid Plan, usage exceeding free quotas is billed automatically. Configure zero-spend or low-threshold email alerts via [AWS Budgets](https://aws.amazon.com/aws-cost-management/aws-budgets/) immediately.
2. **Watch for Associated Hidden Costs**: Resources such as public IPv4 addresses, NAT Gateways, un-deleted EBS snapshots, and cross-region data transfer are typically excluded from the Always Free tier.
3. **Know What Is Always Free**: Services like DynamoDB, Lambda, CloudFront, SQS, SNS, Cognito, and CloudWatch have permanent Always Free tiers, whereas EC2, RDS, and S3 Standard storage rely on new-account trial periods or credits.
