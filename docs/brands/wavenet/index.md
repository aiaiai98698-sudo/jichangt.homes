---
title: 浪网机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 浪网档案
description: 浪网（WaveNet）完整历史归档品牌档案：总库#32、historical历史归档（停止现役推荐），完整收录2026-08-09历史库29条价格记录、evt-003入门档流量原文缺字标null、未实测（0截图）与客户端兼容全部unknown边界。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 浪网（WaveNet）在机场塔属于现役推荐吗？为什么被锁定为 historical 历史归档？
    a: "不是现役推荐，已明确停止现役推荐。浪网在机场塔总库编号 #32，属于 4 家 historical 历史归档品牌之一（其余三家为宇宙云、灵动云、边缘节点），不在 13 家固定商业推荐榜内。依据风险台账 evt-003，其价格表源于 2026-08-09 历史记录，不仅入门档流量存在遮挡缺字（标为 null）、标注未实测（0 份截图且无 10/19 文字记录），而且协议、地区与客户端政策全部未知。机场塔与 Telegram @XXFF555333 均非浪网官方客服。"
  - q: 浪网历史价格表里“入门 ¥30/月”的流量为什么不按常见 100GB 填上，而是写成 null？
    a: 依据机场塔严格的数据真实性红线与 evt-003 记录，2026-08-09 历史资料中的“浪网 入门”系列（月付 ¥30 至三年付 ¥810）流量数字带遮挡缺失。编辑部绝不凭行业经验猜测数值，必须如实标为 null 并注明“原文缺字”，防止伪造不存在的规格。
  - q: 浪网 2026-08-09 历史 29 条价格记录包含哪些具体套餐？现在还能按此价买吗？
    a: 不能作为现役报价购买。2026-08-09 历史表包含入门（¥30/月起，流量 null）、进阶（450G，¥70/月起）、高端（800G，¥120/月起）、商业（2000G，¥200/月起）各 6 个周期（月/季/半年/年/两年/三年付），加上年付标准（¥119/80G）、定制线路包（¥640/500G）以及小/标准/精英三档一次性包（¥239/180G、¥569/450G、¥1099/900G），全部标为 historical 历史记录（planCount 为 0）。
  - q: 浪网支持 Clash Verge Rev、Shadowrocket 或开放第三方订阅吗？
    a: 全部未知（unknown）。浪网历史档案仅标明“IEPL 专线”，传输协议数组为空（[]），既未确认自有专属客户端，也未公布是否支持 Clash 或 Shadowrocket 通用订阅，data/compatibility.json 五项指标全部为 unknown，不可默认按 Clash 兼容选购。
  - q: 原本想买类似浪网 450G–800G 月付或 ¥119 年付的用户，有什么现役在档替代方案？
    a: 建议优先在机场塔 active_record 现役序列中挑选具备完整价格表与 2026-08-11 实测截图的品牌：百元级年付可对比商业第 01 位光速云轻量版（¥99/年·69GB/月，含 6 份图且支持 Clash）或第 04 位微风网络清风版（¥137/年·100GB/月）；500G–800G 大流量月付可对比光速云量子版（568GB）、微风网络破风版（¥57/500GB）或唯兔云专业版（¥59.9/500GB）。
---

# 浪网（WaveNet）品牌结构化档案

> <strong>档案摘要与历史隔离声明（Answer-First）</strong>：浪网（WaveNet，`wavenet`）在机场塔（<code>https://jichangt.homes</code>）原始总库中编号 <strong>#32</strong>，当前定位为 <strong><code>historical</code> 历史归档品牌（不参与在售榜，已停止现役主力推荐）</strong>，与 [宇宙云](/brands/yuzoucloud/)、[灵动云](/brands/lingdongyun/)、[边缘节点](/brands/edgenova/) 同属全库 4 家历史隔离实体。档案完整保留了 <code>2026-08-09</code> 历史价目表 <strong>29 条记录</strong>（现役 <code>planCount: 0</code>），其中 <strong>入门档（¥30/月起至三年付 ¥810）因原始资料遮挡缺字，流量额度被严格标为 <code>null</code>（风险事件 <code>evt-003</code>）</strong>；同时原资料明确标注 <strong>未实测</strong>（0 份原始截图、无 10/19 文字记录、AI 与流媒体全部 <code>not_tested</code>），协议、地区与客户端政策均为空白或 <code>unknown</code>。本页严格保留历史隔离标识与 <code>:is-historical="true"</code> 锁定态，机场塔及 Telegram <code>@XXFF555333</code> 均非官方客服。

<InfrastructureSnapshot brand-slug="wavenet" />

---

## 一、基础实体编号、历史隔离定位与 `evt-003` 审计边界

在机场塔 Signal Tower 架构 33 家总库编号中，<strong>浪网（WaveNet）</strong>排在倒数第二位 <code>#32</code>（<code>operationStatus: historical</code>，<code>dataStatus: historical</code>，<code>commercialRank: null</code>）。依据 <code>data/risk-events.json</code> 中的 <code>evt-003</code> 风险记录，浪网自 <code>2026-08-09</code> 历史快照留档之后未取得任何当期在售核验或实测补充，加之核心入门档流量存在物理缺字，本站依法将其彻底隔离于现役在售序列之外。

| 实体档案维度 | 结构化字段值 | 资料来源与数据状态 | 审计注解与历史隔离边界 |
|---|---|---|---|
| <strong>实体编号与隔离状态</strong> | 总库 #32 / <strong>历史归档（<code>historical</code>，停止现役推荐）</strong> | <code>historical</code> | 风险台账 <code>evt-003</code>；不参与 13 家商业榜与现役排行 |
| <strong>运营时间（资料记载）</strong> | 未提供（<code>foundedYear: null</code>） | <code>unknown</code> | 缺少创立年份与跨周期连续运营佐证 |
| <strong>标称线路与协议</strong> | IEPL 专线 / 原文未明确标注（<code>protocols: []</code>） | <code>historical</code> / <code>unknown</code> | 仅存“IEPL专线”四字分类，底层传输协议空白 |
| <strong>地区清单、设备与倍率</strong> | 均未详列（<code>regions: []</code>，其余均 <code>null</code>） | <code>unknown</code> | 节点覆盖国家、同时在线设备上限与流量倍率全空白 |
| <strong>支付方式与优惠码</strong> | 支付方式未详列 · 暂无优惠码记录（<code>coupons: []</code>） | <code>unknown</code> | 推广链接 <code>status: historical</code>，页面组件强制锁定历史态 |
| <strong>核心数据残缺标示</strong> | 入门档流量 <code>null</code>（原文带遮挡缺字） | <code>historical</code> | <strong>严禁任何推测补全</strong>，保留 <code>null</code> 作为透明审计示范 |

<RiskEventTimeline brand-slug="wavenet" />

---

## 二、协议留白与客户端兼容性全部未知边界

1. <strong>技术参数高度空白</strong>：除 <code>data/brands.json</code> 中登记的 <code>routeTypes: ["IEPL专线"]</code> 外，浪网并未留下任何关于入口节点城市、落地地区清单（<code>regions: []</code>）、底层传输协议（<code>protocols: []</code>）或节点标称带宽的数据记录，无法在技术上验证其真实路由结构。
2. <strong>客户端开放度全部 <code>unknown</code></strong>：在 <code>data/brands.json</code> 与 <code>data/compatibility.json</code> 中，浪网的 <code>hasProprietaryClient</code> 与 <code>supportsThirdPartySub</code> 均为 <code>null</code>，且明确提示“资料未明确当前第三方订阅开放政策，不可默认归入 Clash 兼容”。因此，<strong>专属客户端（<code>proprietaryClient</code>）、<code>clashVergeRev</code>、<code>shadowrocket</code>、<code>v2rayN</code> 与 <code>singBoxClients</code> 五项指标全部标注为 <code>unknown</code></strong>。

---

## 三、2026-08-09 历史 29 条价格记录考证与 `null` 留白规范

> 该品牌当前无确认在售标准套餐表（<code>planCount: 0</code>），请查看下方历史归档记录。下表全部来自 <code>2026-08-09</code> 历史快照（<code>status: historical</code>），严禁作为现役比价或下单依据。

<PriceHistoryTimeline brand-slug="wavenet" />

按 <code>data/price-history.json</code> 中 <code>wavenet-130</code> 批次逐条核对，浪网共收录 <strong>29 条历史价格记录</strong>（24 条四档六周期阶梯 + 2 条特殊周期档 + 3 条一次性总流量包）：

### 1. 主力四档六周期历史定价矩阵（共 24 条）

| 历史套餐系列 | 月流量额度 | 月付 (百GB单价) | 季付 95折 | 半年付 9折 | 年付 85折 (百GB单价) | 两年付 8折 | 三年付 75折 |
|---|---:|---:|---:|---:|---:|---:|---:|
| <strong>浪网·入门</strong> | <strong><code>null</code>（原文缺字）</strong> | ¥30.0 (无法核算) | ¥85.5 | ¥162.0 | ¥306.0 (无法核算) | ¥576.0 | ¥810.0 |
| <strong>浪网·进阶</strong> | 450G / 月 | ¥70.0 (¥15.56) | ¥199.5 | ¥378.0 | ¥714.0 (¥13.22) | ¥1344.0 | ¥1890.0 |
| <strong>浪网·高端</strong> | 800G / 月 | ¥120.0 (¥15.00) | ¥342.0 | ¥648.0 | ¥1224.0 (¥12.75) | ¥2304.0 | ¥3240.0 |
| <strong>浪网·商业</strong> | 2000G / 月 | ¥200.0 (¥10.00) | ¥570.0 | ¥1080.0 | ¥2040.0 (¥8.50) | ¥3840.0 | ¥5400.0 |

### 2. 特殊单档与一次性流量包（其余 5 条）

- <strong>浪网·年付标准</strong>：年付 <strong>¥119.0</strong>，每月重置 <code>80G</code>（全年 960G，折合月均 ¥9.92，每百 GB 历史成本约 <strong>¥12.40</strong>）；
- <strong>浪网·定制线路包</strong>：月付 <strong>¥640.0</strong>，每月重置 <code>500G</code>（折合每百 GB 高达 <strong>¥128.00</strong>）；
- <strong>三档一次性总流量包（<code>total_one_time</code>）</strong>：<code>浪网·小流量包</code> <strong>¥239.0 / 180G</strong>（¥132.78/百GB）、<code>浪网·标准流量包</code> <strong>¥569.0 / 450G</strong>（¥126.44/百GB）、<code>浪网·精英流量包</code> <strong>¥1099.0 / 900G</strong>（¥122.11/百GB）。

需要着重提醒两点财务审计事实：第一，<strong><code>浪网·入门</code> 6 个周期的流量字段全部因原文遮挡缺字而保留 <code>null</code></strong>，本站严禁像部分非正规清单那样臆测补填成 100G 或 150G；第二，该历史表最高存在 <strong>¥5,400 的三年付</strong>与 <strong>¥1,099 的一次性包</strong>，恰恰印证了未获持续实测核验前绝不可向历史档案进行多年大额预付的底线（参阅 [长期订阅与预付风险分析](/intel/long-term-risk/)）。

---

## 四、原始测试证据空白与 AI/流媒体可用性边界

### 1. 原始测速截图与文字表状态（未实测）

> 本品牌暂未提供可公开展示的原始节点测速截图（<code>not_tested</code> / 资料待补充），绝不以模拟数值或样式图代替实测。

浪网在原始入库说明中即自注为“未实测”。核查全库四大批次（<code>7/18-19</code>、<code>8/11</code>、<code>8/19 MiaoKo</code> 与 <code>10/19</code> 文字表），浪网在所有测速维度上均为 <strong>零记录</strong>（<code>screenshotEvidenceIds: []</code>，<code>hasTextSpeedRecord: false</code>）。

### 2. AI 与流媒体资料可用性边界

<ServiceAvailabilityMatrix brand-slug="wavenet" />

据 <code>data/availability.json</code> 记录，浪网的 <strong>ChatGPT、Claude、Gemini、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 全部 9 项均标记为 <code>not_tested</code></strong>（备注：“历史档案标注未实测”）。

---

## 五、历史隔离警示、关联实体与现役替代路径

1. <strong>停止现役推荐明确界线</strong>：浪网因 <code>historical</code> 历史归档状态、入门流量缺字（<code>null</code>）、零实测证据及客户端兼容全未知，<strong>严禁作为当前现役主力渠道推荐或购买</strong>。历史推广入口在 <code>&lt;AffiliateCta /&gt;</code> 中已强制开启 <code>:is-historical="true"</code>，仅供档案对照与溯源查验。
2. <strong>关联实体内链与现役替代方案</strong>：
   - <strong>同品牌深度考证</strong>：[阅读 浪网 独立历史考证评测](/reviews/wavenet/)
   - <strong>其余 3 家历史归档对照</strong>：[宇宙云档案](/brands/yuzoucloud/)（#18） ｜ [灵动云档案](/brands/lingdongyun/)（#31） ｜ [边缘节点档案](/brands/edgenova/)（#33）
   - <strong>同价位现役替代参考</strong>：若寻 ¥100 上下年付小包，可看 [光速云档案](/brands/guangsuyun/)（#01，轻量版 ¥99/年·69GB/月＋6 份原图且支持 Clash）、[U1S1 档案](/brands/u1s1/)（#10，¥96/年·60GB/月＋8/11 晚高峰截图）或 [微风网络档案](/brands/breezenet/)（#04，清风版 ¥137/年·100GB/月）；若寻 500G 级中高流量月付，可看微风网络破风版（¥57/500GB）或 [唯兔云档案](/brands/weituyun/)（#11，专业版 ¥59.9/500GB）
   - <strong>站内工具与历史规范</strong>：[历史归档与服务记录总览](/intel/service-records/) ｜ [前往品牌横向比较工具](/tools/#brand-compare) ｜ [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="浪网"
  brand-slug="wavenet"
  register-url="https://varnexa.wavenetaff.com/#/?code=xwAM4tTd"
  :coupons="[]"
  review-url="/reviews/wavenet/"
  :is-historical="true"
  note=""
/>

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '浪网（WaveNet）在机场塔属于现役推荐吗？为什么被锁定为 historical 历史归档？', a: '不是现役推荐，已明确停止现役推荐。浪网在机场塔总库编号 #32，属于 4 家 historical 历史归档品牌之一（其余三家为宇宙云、灵动云、边缘节点），不在 13 家固定商业推荐榜内。依据风险台账 evt-003，其价格表源于 2026-08-09 历史记录，不仅入门档流量存在遮挡缺字（标为 null）、标注未实测（0 份截图且无 10/19 文字记录），而且协议、地区与客户端政策全部未知。机场塔与 Telegram @XXFF555333 均非浪网官方客服。' },
  { q: '浪网历史价格表里“入门 ¥30/月”的流量为什么不按常见 100GB 填上，而是写成 null？', a: '依据机场塔严格的数据真实性红线与 evt-003 记录，2026-08-09 历史资料中的“浪网 入门”系列（月付 ¥30 至三年付 ¥810）流量数字带遮挡缺失。编辑部绝不凭行业经验猜测数值，必须如实标为 null 并注明“原文缺字”，防止伪造不存在的规格。' },
  { q: '浪网 2026-08-09 历史 29 条价格记录包含哪些具体套餐？现在还能按此价买吗？', a: '不能作为现役报价购买。2026-08-09 历史表包含入门（¥30/月起，流量 null）、进阶（450G，¥70/月起）、高端（800G，¥120/月起）、商业（2000G，¥200/月起）各 6 个周期（月/季/半年/年/两年/三年付），加上年付标准（¥119/80G）、定制线路包（¥640/500G）以及小/标准/精英三档一次性包（¥239/180G、¥569/450G、¥1099/900G），全部标为 historical 历史记录（planCount 为 0）。' },
  { q: '浪网支持 Clash Verge Rev、Shadowrocket 或开放第三方订阅吗？', a: '全部未知（unknown）。浪网历史档案仅标明“IEPL 专线”，传输协议数组为空（[]），既未确认自有专属客户端，也未公布是否支持 Clash 或 Shadowrocket 通用订阅，data/compatibility.json 五项指标全部为 unknown，不可默认按 Clash 兼容选购。' },
  { q: '原本想买类似浪网 450G–800G 月付或 ¥119 年付的用户，有什么现役在档替代方案？', a: '建议优先在机场塔 active_record 现役序列中挑选具备完整价格表与 2026-08-11 实测截图的品牌：百元级年付可对比商业第 01 位光速云轻量版（¥99/年·69GB/月，含 6 份图且支持 Clash）或第 04 位微风网络清风版（¥137/年·100GB/月）；500G–800G 大流量月付可对比光速云量子版（568GB）、微风网络破风版（¥57/500GB）或唯兔云专业版（¥59.9/500GB）。' }
]" />
