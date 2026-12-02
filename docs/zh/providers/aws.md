# AWS（Amazon Web Services）免费额度指南

> **中文** | [English](../../en/providers/aws.md)

[AWS Free Tier](https://aws.amazon.com/free/) 提供两类核心免费权益：面向新账号的**免费套餐 / 试用赠金（Free Plan / 最高 $200 赠金，最长 6 个月）**，以及面向所有账号、无到期时间的 **Always Free（永久免费）** 服务。

> **说明**
> - 官方免费套餐总览：[AWS Free Tier](https://aws.amazon.com/free/) · [使用文档](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/billing-free-tier.html)
> - **绑卡与商用**：注册 AWS 账号需绑定有效信用卡并完成手机号验证；允许商业项目使用。
> - 下表重点汇总**永久免费（Always Free）**额度，并在末尾补充新账号常见试用资源。

---

## 1. 计算与无服务器（Always Free）

| 服务 | 免费额度 / 限制（每月） | 官方文档 |
| :--- | :--- | :--- |
| **[AWS Lambda](https://aws.amazon.com/lambda/)** | **100 万次请求/月**；**400,000 GB-秒** 计算时间（约合 1 GB 内存运行 40 万秒，或 128 MB 内存运行 320 万秒） | [定价](https://aws.amazon.com/lambda/pricing/) |
| **[AWS Step Functions](https://aws.amazon.com/step-functions/)** | 标准工作流（Standard）**4,000 次状态转换/月**（注意重试也计入次数；Express 工作流无永久免费额度） | [定价](https://aws.amazon.com/step-functions/pricing/) |

---

## 2. 数据库、存储与分发（Always Free）

| 服务 | 免费额度 / 限制（每月） | 官方文档 |
| :--- | :--- | :--- |
| **[Amazon DynamoDB](https://aws.amazon.com/dynamodb/)** | **25 GB** 存储空间；**25 WCU** 写入容量与 **25 RCU** 读取容量（预置模式下约可支撑 2 亿次请求/月） | [定价](https://aws.amazon.com/dynamodb/pricing/) |
| **[Amazon CloudFront](https://aws.amazon.com/cloudfront/)** | **50 GB/月** 公网出站流量；**200 万次/月** HTTP/HTTPS 请求；200 万次 CloudFront Functions 调用 | [定价](https://aws.amazon.com/cloudfront/pricing/) |
| **[Amazon S3 Glacier](https://aws.amazon.com/s3/storage-classes/glacier/)** | 每月 **10 GB** 标准归档检索数据量（注：常规 S3 标准存储 5 GB 属于新账号前期额度，非永久免费） | [S3 定价](https://aws.amazon.com/s3/pricing/) |

---

## 3. 消息队列、通知、身份与监控（Always Free）

| 服务 | 免费额度 / 限制（每月） | 官方文档 |
| :--- | :--- | :--- |
| **[Amazon SQS](https://aws.amazon.com/sqs/)** | **100 万次请求/月**（标准队列与 FIFO 队列均适用；消息体每 64 KB 计为 1 次请求） | [定价](https://aws.amazon.com/sqs/pricing/) |
| **[Amazon SNS](https://aws.amazon.com/sns/)** | **100 万次发布请求**；10 万次 HTTP/S 推送；100 万次移动推送；1,000 封邮件通知；推送至 SQS/Lambda 免推送费 | [定价](https://aws.amazon.com/sns/pricing/) |
| **[Amazon Cognito](https://aws.amazon.com/cognito/)** | User Pools（Lite / Essentials 层）**10,000 MAU**（直接登录或社交登录）；SAML/OIDC 联合登录 **50 MAU**；Identity Pools 免费 | [定价](https://aws.amazon.com/cognito/pricing/) |
| **[Amazon CloudWatch](https://aws.amazon.com/cloudwatch/)** | **10 个**自定义指标与告警；**3 个**仪表盘；**100 万次** API 请求；**5 GB** 日志摄取/归档/查询；1,800 分钟 Live Tail | [定价](https://aws.amazon.com/cloudwatch/pricing/) |
| **[Amazon SES](https://aws.amazon.com/ses/)** | 从 EC2 托管应用发信可享每月 **3,000 封**（新账号阶段性额度，详见官方定价页） | [定价](https://aws.amazon.com/ses/pricing/) |

---

## 4. 新账号免费计划与赠金

| 项目 | 免费权益说明 | 官方文档 |
| :--- | :--- | :--- |
| **新账号 Free Plan / 赠金** | 新注册 AWS 账号可选择 Free Plan（最长 **6 个月**、最高 **$200 试用赠金**，覆盖 EC2、RDS、S3 等按量资源），额度耗尽或到期前不会自动超额扣费 | [AWS Free Tier](https://aws.amazon.com/free/) |

---

## 5. 使用注意事项

1. **务必配置预算告警**：若升级为按量付费账号（Paid Plan），超出免费额度会自动计费，强烈建议第一时间配置 [AWS Budgets](https://aws.amazon.com/aws-cost-management/aws-budgets/) 零消费/低阈值邮件告警。
2. **注意关联隐性费用**：如公网 IPv4 地址、NAT Gateway、未删除的 EBS 快照或跨区域流量往往不在永久免费范围内。
3. **Always Free 范围区分**：DynamoDB、Lambda、CloudFront、SQS、SNS、Cognito、CloudWatch 等属于无期限永久免费；而 EC2、RDS、S3 标准存储等需依赖新账号试用期或赠金。
