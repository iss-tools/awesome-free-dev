# JPush Free Quota Guide

> [中文](../../zh/providers/jpush.md) | **English**

[JPush](https://www.jiguang.cn/push) is one of the most widely used third-party mobile push notification platforms among Chinese developers, supporting Android, iOS, HarmonyOS, and Quick Apps. It solves message delivery for mainland China Android devices that lack Google Play Services (FCM).

> **Notes**
> - Official product & docs: [JPush Website](https://www.jiguang.cn/push) · [JPush Official Docs](https://docs.jiguang.cn/jpush)
> - **Verification & billing**: Mainland China developer accounts require real-name verification. The free tier requires no credit card and fits personal apps, small-scale beta testing, and early cold-start stages.

---

## 1. Free Tier Quota & Limit Breakdown

| Dimension | Free Tier Quota / Limits | Official Docs |
| :--- | :--- | :--- |
| **Broadcast Push (All Users)** | Up to **10** all-user broadcasts per day per AppKey | [Rate & Quota Docs](https://docs.jiguang.cn/jpush/server/push/server_overview) |
| **API Push Rate Limit** | Up to **600 requests/minute** per AppKey | [API Overview Docs](https://docs.jiguang.cn/jpush/server/push/server_overview) |
| **Delivery Channel** | Uses JPush's public **shared channel** (may experience delays of several seconds during peak traffic) | [JPush Docs](https://docs.jiguang.cn/jpush) |
| **Android OEM System Channels** | The free tier generally **excludes** advanced integration and high offline delivery privileges for OEM system channels (Huawei, Xiaomi, OPPO, vivo, Honor, etc.) | [OEM Channel Docs](https://docs.jiguang.cn/jpush/client/Android/android_3rd_param) |
| **Offline Message Retention** | Limited offline queue count and retention duration (expired messages are automatically discarded) | [JPush Docs](https://docs.jiguang.cn/jpush) |

---

## 2. Important Notes

1. **Offline delivery rates on Chinese Android devices**: The free tier relies solely on the app process staying alive or JPush's persistent connection channel, so offline messages may be delayed once domestic Android ROMs kill background processes. Commercial apps requiring high delivery rates should either integrate each OEM's push platform directly or upgrade to a paid JPush plan.
2. **Use FCM directly for international apps**: If your app targets overseas users, use [Firebase Cloud Messaging (FCM)](https://firebase.google.com/docs/cloud-messaging) and Apple APNs directly—both are completely free, unlimited, and delivered at the OS level.
