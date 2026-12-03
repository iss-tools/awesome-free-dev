# 用户认证（Auth）与事务性邮件零成本方案

> **中文** | [English](../../en/dev/auth-and-email.md)

用户注册登录、找回密码、社交 OAuth 授权与事务性邮件发送是几乎所有 SaaS 和独立应用的标配。本文从**用户上限、MFA/SSO 能力、休眠与绑卡门槛、日/月发信配额与自定义域名能力**等维度梳理主流免费方案，并给出 DNS 模板与防刷代码实践。

---

## 1. 零成本域名邮箱收发与防刷链路

```mermaid
flowchart LR
    IN["外部发信给 hi@yourdomain.com"] --> CFR["Cloudflare Email Routing (免费无限转发)"]
    CFR --> GMAIL["个人邮箱 / Email Workers 自动处理"]

    USER["用户点击发送验证码"] --> TURN["Cloudflare Turnstile (免费人机校验)"]
    TURN --> RL["Upstash Redis (单 IP / 单邮箱限频)"]
    RL --> MAIL["Resend / Brevo (SPF + DKIM + DMARC 认证发信)"]
```

---

## 2. 用户认证（Auth）免费方案多维对比

| 方案 | 免费用户额度 | 特色与社交 / SSO 能力 | 休眠与核心限制 | 绑卡与迁出成本 | 详评与官方直链 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Clerk** | **50,000 MRU / 应用** | React/Next.js 预制组件最精致，内置社交 OAuth | 带 "Secured by Clerk" 标识；免费无 MFA / Passkeys / SSO | 免绑卡；用户可导出 | [详评](../providers/clerk.md) · [官方定价](https://clerk.com/pricing) |
| **Auth0** | **25,000 MAU** | 免费含 **1 个企业级 SSO（SAML/OIDC）** 与 5 个 Orgs | Management API 限 2 req/s；M2M Token 有月限额 | 免绑卡；标准 OIDC | [详评](../providers/auth0.md) · [官方定价](https://auth0.com/pricing) |
| **Appwrite Auth** | **75,000 MAU** | 开源 BaaS 一体化，支持团队权限与多端 SDK | 免费项目连续 **7 天无活动自动暂停** | 免绑卡；可自托管迁出 | [详评](../providers/appwrite.md) · [官方定价](https://appwrite.io/pricing) |
| **Supabase Auth** | **50,000 MAU** | 与 PostgreSQL 行级安全策略（RLS）原生深度联动 | 免费项目连续 **7 天无活动自动暂停** | 免绑卡；标准 PG 用户表 | [详评](../providers/supabase.md) · [官方定价](https://supabase.com/pricing) |
| **Firebase Auth** | **50,000 MAU** | 移动端（iOS/Android/Flutter）接入最成熟，免休眠 | 手机短信（SMS）登录受地区与低免费配额限制 | 基础免卡（SMS 需绑卡） | [详评](../providers/google.md) · [Firebase 定价](https://firebase.google.com/pricing) |
| **AWS Cognito** | **10,000 MAU**（永久免费） | 深度集成 AWS IAM / API Gateway，企业合规性强 | 控制台配置较繁琐，前端 UI 定制成本高 | 需绑卡 | [详评](../providers/aws.md) · [AWS 免费套餐](https://aws.amazon.com/free/) |

> **零锁定自建备选**：如果希望用户表完全掌控在自己手里、彻底规避未来 MAU 账单，推荐使用开源库 **Better Auth** 或 **Auth.js**，直接把用户与会话存在 [Neon](../providers/neon.md)、[Turso](../providers/turso.md) 或 [Cloudflare D1](../providers/cloudflare.md) 中。

---

## 3. 邮件收发免费方案多维对比

| 场景 / 平台 | 免费额度 | 自定义域名与协议支持 | 主要限制与品牌标识 | 绑卡要求 | 详评与官方直链 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Resend**（发信 API） | **3,000 封/月**，3 个域名 | REST API + SMTP + React Email，送达率极高 | **每日 100 封硬上限**（超额报错不排队）；数据保留 1 天 | 免绑卡 | [详评](../providers/resend.md) · [官方定价](https://resend.com/pricing) |
| **Brevo**（SMTP / API） | **300 封/天**（约 9,000 封/月） | 同时支持 **SMTP 中继** 与 REST API，不限联系人（10 万） | 营销模板带 "Sent with Brevo" 标识 | 免绑卡 | [详评](../providers/brevo.md) · [官方定价](https://www.brevo.com/pricing/) |
| **OneSignal Email** | **10,000 封/月** | 适合与 Web Push / 营销旅程统一编排 | 偏营销触达，验证码等事务性建议用 Resend/Brevo | 免绑卡 | [详评](../providers/onesignal.md) · [官方定价](https://onesignal.com/pricing) |
| **Cloudflare Email Routing**（收信转发） | **不限**入站邮件与转发规则 | 零成本打造 `hi@yourdomain.com`，支持 Email Workers | 免费仅做入站转发与自动化处理，不可对外群发 | 免绑卡 | [详评](../providers/cloudflare.md) · [官方方案](https://www.cloudflare.com/plans/) |

---

## 4. 关键落地配置与防刷实战

### A. 自定义发件域名 DNS 必配三件套（以子域名隔离信誉）
建议将事务性邮件放在独立子域名（如 `mail.yourdomain.com`），避免营销群发影响登录验证码到达率：
```text
# 1. SPF（按实际使用的 Resend / Brevo 控制台提示填写）
TXT   send.mail.yourdomain.com   "v=spf1 include:amazonses.com ~all"

# 2. DKIM（由发信平台生成的公钥记录，防止邮件被篡改）
TXT   resend._domainkey.mail     "p=MIGfMA0GCSqGSIb3DQEBAQUAA4..."

# 3. DMARC（开启基础监控策略，提升 Gmail / Outlook 信任度）
TXT   _dmarc.yourdomain.com      "v=DMARC1; p=none; rua=mailto:dmarc@yourdomain.com"
```

### B. 验证码接口防刷逻辑（Turnstile + Upstash Ratelimit）
```ts
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(3, "10 m"), // 每 10 分钟最多发 3 封
});

export async function sendOtpHandler(ip: string, email: string, turnstileToken: string) {
  // 1. 校验 Cloudflare Turnstile 人机凭证
  const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret: process.env.TURNSTILE_SECRET!, response: turnstileToken }),
  }).then((r) => r.json());
  if (!verify.success) throw new Error("人机验证未通过");

  // 2. IP + 邮箱双维度限频，守住每日 100/300 封免费邮件额度
  const { success } = await ratelimit.limit(`otp:${ip}:${email}`);
  if (!success) throw new Error("发送过于频繁，请稍后再试");

  // 3. 调用 Resend / Brevo 发送验证码邮件...
}
```

---

## 5. 升级与避坑建议

1. **每日 100 封突发流量兜底**：当项目遇推广爆量、单日注册超过 Resend 的 100 封硬上限时，可在发信封装层捕获限流错误并自动降级切到 **[Brevo](../providers/brevo.md)**（300 封/天），将免费日发信能力平滑扩容至 400 封/天。
2. **避免在开发测试期消耗真实额度**：本地开发时邮件发送层应支持输出到控制台或使用 Mailpit / Resend 测试地址，避免自动化测试跑光生产配额。

---

## 6. 涉及厂商官方文档速查

| 厂商 | 站内详评 | 官方网站 / 定价 | 官方文档 |
| :--- | :--- | :--- | :--- |
| **Clerk** | [clerk.md](../providers/clerk.md) | [官网与定价](https://clerk.com/pricing) | [Auth 文档](https://clerk.com/docs/authentication/overview) |
| **Auth0** | [auth0.md](../providers/auth0.md) | [官网与定价](https://auth0.com/pricing) | [Identity 文档](https://auth0.com/docs/authenticate/identity-providers) |
| **Appwrite / Supabase** | [appwrite.md](../providers/appwrite.md) · [supabase.md](../providers/supabase.md) | [Appwrite](https://appwrite.io/pricing) · [Supabase](https://supabase.com/pricing) | [Appwrite Auth](https://appwrite.io/docs/products/auth) · [Supabase 计费](https://supabase.com/docs/guides/platform/billing-on-supabase) |
| **Google Firebase / AWS** | [google.md](../providers/google.md) · [aws.md](../providers/aws.md) | [Firebase](https://firebase.google.com/pricing) · [AWS Free](https://aws.amazon.com/free/) | [AWS Free 文档](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/billing-free-tier.html) |
| **Resend / Brevo** | [resend.md](../providers/resend.md) · [brevo.md](../providers/brevo.md) | [Resend](https://resend.com/pricing) · [Brevo](https://www.brevo.com/pricing/) | [Resend 文档](https://resend.com/docs/introduction) · [Brevo 文档](https://developers.brevo.com/docs/getting-started) |
| **OneSignal / Cloudflare / Upstash** | [onesignal.md](../providers/onesignal.md) · [cloudflare.md](../providers/cloudflare.md) · [upstash.md](../providers/upstash.md) | [OneSignal](https://onesignal.com/pricing) · [Cloudflare](https://www.cloudflare.com/plans/) · [Upstash](https://upstash.com/pricing) | [OneSignal 文档](https://documentation.onesignal.com/) · [Upstash 文档](https://upstash.com/docs/introduction) |

---

## 相关专题方案
- [零成本全栈 Web 应用架构选型指南](./zero-cost-fullstack.md)
- [消息推送、实时通信与音视频（RTC）零成本方案](./messaging-push-rtc.md)
- [内网穿透、远程组网、密钥管理与代码安全方案](./networking-tunnel-security.md)
