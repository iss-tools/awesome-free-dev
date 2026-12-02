# OneSignal Free Tier Guide (Free Plan)

> [中文](../../zh/providers/onesignal.md) | **English**

[OneSignal](https://onesignal.com/) is one of the world's most widely used cross-platform user messaging platforms, unifying **iOS / Android mobile push, Web Push browser notifications, In-App messaging, and email delivery**, alongside visual audience segmentation and automated Journeys.

> **Notes**
> - Official pricing and docs: [OneSignal Pricing](https://onesignal.com/pricing) · [Official Developer Docs](https://documentation.onesignal.com/)
> - No credit card required for the Free plan; note that mobile push now enforces a MAU cap.

---

## 1. Free Plan Quota Details

| Channel / Dimension | Free Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Mobile Push & In-App** | Up to **1,000 MAU** per organization (counted by trailing 30-day mobile app monthly active users; exceeding this pauses mobile push and in-app messages until upgraded) | [Pricing Comparison](https://onesignal.com/pricing) |
| **Web Push** | Up to **10,000 subscribers** per notification (not affected by the mobile MAU cap) | [Web Push Docs](https://documentation.onesignal.com/docs/web-push-quickstart) |
| **Email** | **10,000 free emails** per month | [Pricing Comparison](https://onesignal.com/pricing) |
| **Journeys & Segmentation** | Up to **3** active Journeys (unlimited steps); **6** Data Tags and **6** Segments | [Pricing Comparison](https://onesignal.com/pricing) |

---

## 2. Important Notes

1. **Alternatives beyond 1,000 mobile MAU**: If your international mobile app exceeds 1,000 MAU and only needs basic push notifications, integrate completely free, unlimited [Firebase Cloud Messaging (FCM)](https://firebase.google.com/docs/cloud-messaging) (see [Google Guide](./google.md)) alongside Apple APNs.
2. **Strong value for Web Push**: The Free plan covers up to 10,000 Web subscribers per send and includes 10,000 free emails/month, making it very friendly for web apps and content sites.
