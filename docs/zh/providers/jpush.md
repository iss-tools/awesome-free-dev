# 极光推送（JPush）免费额度指南

> **中文** | [English](../../en/providers/jpush.md)

[极光推送（JPush）](https://www.jiguang.cn/push) 是国内移动开发者最常用的第三方 App 推送平台，支持 Android、iOS、HarmonyOS 与快应用推送，解决国内 Android 设备无 Google Play（FCM）服务的消息下发难题。

> **说明**
> - 官方产品与文档：[极光推送官网](https://www.jiguang.cn/push) · [JPush 官方文档](https://docs.jiguang.cn/jpush)
> - **实名与费用**：国内开发者账号需完成实名认证，免费版无需绑卡，适合个人 App、小规模内测与初期冷启动阶段使用。

---

## 1. 免费版额度与限制明细

| 维度 | 免费版额度 / 限制 | 官方文档 |
| :--- | :--- | :--- |
| **广播推送（全员推送）** | 每个 AppKey 每天最多 **10 条**全员广播 | [频率与限额文档](https://docs.jiguang.cn/jpush/server/push/server_overview) |
| **API 推送频率** | 每个 AppKey 最高 **600 次/分钟** | [API 概览文档](https://docs.jiguang.cn/jpush/server/push/server_overview) |
| **下发通道** | 使用极光公共**共享通道**（高峰期可能存在数秒级下发延迟） | [JPush 文档](https://docs.jiguang.cn/jpush) |
| **Android 厂商系统通道** | 免费版通常**不包含**华为、小米、OPPO、vivo、荣耀等系统级厂商通道的高级封装与离线高到达率特权 | [厂商通道文档](https://docs.jiguang.cn/jpush/client/Android/android_3rd_param) |
| **离线消息保留** | 离线保留条数与保存时长受限（超期自动丢弃） | [JPush 文档](https://docs.jiguang.cn/jpush) |

---

## 2. 使用注意事项

1. **国内 Android 离线到达率问题**：免费版仅依赖应用进程存活或极光长连接通道，国产手机后台杀进程后离线消息易延迟；对到达率要求高的正式商业 App，需自行分别对接各手机厂商开放平台推送通道或升级极光付费版。
2. **出海 App 优先直连 FCM**：如果 App 面向海外用户，建议直接使用完全免费、不限额且系统级直达的 [Firebase Cloud Messaging（FCM）](https://firebase.google.com/docs/cloud-messaging) 与 Apple APNs。
