# 腾讯位置服务（Tencent LBS）免费额度指南

> **中文** | [English](../../en/providers/tencent-lbs.md)

[腾讯位置服务](https://lbs.qq.com/) 是微信小程序生态原生集成最顺畅的国内地图与位置服务平台，提供 WebService API、微信小程序地图插件、JavaScript API 与逆地址解析服务。

> **说明**
> - 官方入口与配额表：[腾讯位置服务官网](https://lbs.qq.com/) · [配额限制官方文档](https://lbs.qq.com/service/webService/webServiceGuide/webServiceQuota)
> - **实名与商用**：需完成个人实名认证，免费额度为账号下所有 Key 共享，**仅限非商业/个人学习用途**。

---

## 1. 个人开发者 WebService API 免费配额明细

| 接口名称 | 个人免费日额度（PV） | 并发限制（QPS） | 官方文档 |
| :--- | :--- | :--- | :--- |
| **逆地址解析 / 地址解析**（经纬度与地址互转） | **6,000 次 / 日** | 5 QPS | [配额表](https://lbs.qq.com/service/webService/webServiceGuide/webServiceQuota) |
| **关键词输入提示 / 行政区划查询** | **6,000 次 / 日** | 5 QPS | [配额表](https://lbs.qq.com/service/webService/webServiceGuide/webServiceQuota) |
| **地点搜索 / POI 详情 / 周边推荐** | **200 次 / 日** | 5 QPS | [配额表](https://lbs.qq.com/service/webService/webServiceGuide/webServiceQuota) |
| **路线规划（驾车/步行/骑行）** | 按官网最新个人额度表分配（部分重度接口如多边形搜索个人默认 0 额度） | 5 QPS | [配额表](https://lbs.qq.com/service/webService/webServiceGuide/webServiceQuota) |

---

## 2. 使用注意事项

1. **POI 搜索额度较紧**：腾讯位置服务近年收紧了个人开发者免费 POI 搜索配额（仅 200 次/日）；如果个人项目需要更多免费地点搜索，可对比 [高德开放平台](./amap.md)（5,000 次/月）。
2. **商业小程序需办授权**：若小程序涉及商业交易或企业主体运营，请按官方规则办理企业认证与商业授权，并开启 Key 签名校验（SK）与域名白名单防盗刷。
