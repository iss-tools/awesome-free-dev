# 高德开放平台（AMap）免费额度指南

> **中文** | [English](../../en/providers/amap.md)

[高德开放平台](https://lbs.amap.com/) 是国内覆盖最全、数据更新最及时的地图与 LBS 位置服务平台，为**个人认证开发者**提供了较高的非商用月度免费调用额度，涵盖 JS 地图渲染、地理编码、路径规划与定位服务。

> **说明**
> - 官方文档与配额表：[高德开放平台官网](https://lbs.amap.com/) · [个人/企业配额与流量说明](https://lbs.amap.com/api/webservice/guide/tools/flowlevel)
> - 免费额度**仅限非商业用途**，使用前需完成实名认证。

---

## 1. 个人认证开发者免费配额明细

| 服务类别 | 包含典型接口 | 个人认证月免费额度 | 官方文档 |
| :--- | :--- | :--- | :--- |
| **基础地图定位服务** | JS API 地图加载、在线定位等 | **1,500,000 次 / 月** | [流量限制说明](https://lbs.amap.com/api/webservice/guide/tools/flowlevel) |
| **基础 LBS 服务** | 地理编码 / 逆地理编码、路径规划、坐标转换、行政区划查询、IP 定位、静态地图等（共享池） | **150,000 次 / 月** | [流量限制说明](https://lbs.amap.com/api/webservice/guide/tools/flowlevel) |
| **基础搜索服务** | POI 关键字搜索、周边搜索、多边形搜索、输入提示 | **5,000 次 / 月** | [流量限制说明](https://lbs.amap.com/api/webservice/guide/tools/flowlevel) |

---

## 2. 使用注意事项

1. **严禁未授权商用**：高德免费配额严格限定于个人学习、科研与非盈利项目；任何带盈利性质的企业 App、小程序或商业网站必须购买商业授权，否则面临法律合规与封停风险。
2. **配置安全密钥与域名白名单**：使用 JS API 2.0 需配合 `securityJsCode`（生产环境推荐通过服务端代理转发隐藏密钥）并配置 Referer 域名白名单。
