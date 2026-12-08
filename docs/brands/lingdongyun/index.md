---
title: 灵动云机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 灵动云档案
description: 灵动云（LingdongYun）历史归档档案：总库#31（historical已停现役推荐），收录2026-08-09历史29档价格、7月测试摘要与台湾ES飘移异常及evt-002风险记录。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 灵动云目前还能作为现役主力推荐购买吗？为什么标为 historical 历史归档？
    a: "不建议作为现役主力购买，且机场塔已明确停止其现役推荐。灵动云（LingdongYun）在总库编号 #31，是全站 4 家 historical 历史归档品牌之一，不在 13 家固定商业推荐榜内。依据风险台账 evt-002，其 29 档价格表与推广入口均源于 2026-08-09 历史资料，缺乏最新在售核验、缺乏原始测试截图，且 2026-07-20/21 测试摘要显示 TikTok 多数失败及台湾落地识别偏欧（ES），因此被严格隔离。机场塔与 Telegram @XXFF555333 均非官方客服。"
  - q: 灵动云 2026-08-09 历史价格表里的 29 条记录包含哪些档位？当前还能按该价格购买吗？
    a: 不能直接按历史价视为现役报价。2026-08-09 历史快照包含拂风（100G，¥20/月起）、驭浪（300G，¥50/月起）、破晓（700G，¥100/月起）、凌霄（1.5T，¥180/月起）各 6 个周期（月/季/半年/年/两年/三年付），外加年付穿云（¥99/70G）、至尊私人定制（¥620/月，流量 null）和闲云/惊云/飞云三档一次性包（¥199/150G、¥499/400G、¥899/800G），合计 29 条（planCount 为 0）。所有条目均标为 historical，严禁用于大额长周期预付参考。
  - q: 灵动云 2026-07-20/21 历史测试摘要记录了哪些关键实测分化？
    a: 该摘要记录显示，灵动云在当时测试环境下速率处于够用区间（20–80MB/s），OpenAI 各区基本全解锁；但同时存在严重偏科与风控瑕疵：TikTok 多数失败（historical_fail_mostly）、新加坡与台湾节点 YouTube 出现送中（CN）、美国 01 整节点失败，且台湾落地 IP 被 Netflix 与 Disney+ 识别为西班牙（ES）。因未保留原始截图，站内仅作历史摘要如实转述。
  - q: 灵动云支持 Clash Verge Rev、Shadowrocket 或官方自研客户端吗？
    a: 均无法确认。data/brands.json 记录其创立于 2025 年、标称 IEPL 专线，但协议呈现“VLESS / Trojan(页面混提)”，且无官方专属客户端（hasProprietaryClient 为 false，not_reported），第三方通用订阅政策为 null。因此 data/compatibility.json 将 Clash Verge Rev、Shadowrocket、v2rayN 与 sing-box 全部标记为 unknown。
  - q: 如果原本看重灵动云历史 ¥20/100G 月付或 ¥99/70G 年付，有哪些现役替代品牌？
    a: 可优先对比具有 active_record 现役状态且留有 2026-08-11 原始测速截图的品牌：月付 20 元上下可看商业第 07 位极连云（¥18/100GB，22:46 晚高峰图）、第 12 位光年梯（¥18/110GB，明确支持 Clash）或第 10 位 U1S1（¥20/120GB，22:33 晚高峰图）；百元级年付可看第 01 位光速云轻量版（¥99/年·69GB/月，6 份实测图且支持 Clash）。
---

# 灵动云（LingdongYun）品牌结构化档案

> <strong>档案摘要与历史隔离声明（Answer-First）</strong>：灵动云（LingdongYun，`lingdongyun`）在机场塔（<code>https://jichangt.homes</code>）原始总库中编号 <strong>#31</strong>，当前定位为 <strong><code>historical</code> 历史归档品牌（不参与在售榜，已停止现役主力推荐）</strong>，与 [宇宙云](/brands/yuzoucloud/)、[浪网](/brands/wavenet/)、[边缘节点](/brands/edgenova/) 同属站内 4 家历史隔离实体。档案完整保留了 <code>2026-08-09</code> 历史价目表 <strong>29 条记录</strong>（现役 <code>planCount: 0</code>），以及一份 <code>2026-07-20/21</code> 历史测试摘要（OpenAI 各区基本全解锁，但 <strong>TikTok 多数失败、新加坡/台湾 YouTube 送中、美国 01 整节点失败、台湾落地被 NF/D+ 识别为 ES</strong>）。由于缺乏最新在售核验、缺少原始测速截图（0 份）、协议混提且第三方订阅政策未明（风险事件 <code>evt-002</code>），本页严格保留历史隔离标识与 <code>:is-historical="true"</code> 锁定态，机场塔及 Telegram <code>@XXFF555333</code> 均非官方客服。

<InfrastructureSnapshot brand-slug="lingdongyun" />

---

## 一、基础实体编号、历史归档定位与风险台账核查

在机场塔 Signal Tower 架构 33 家总库目录中，<strong>灵动云（LingdongYun）</strong>排在第 <code>#31</code> 号，是第 31–33 号连续历史归档队列的首家实体（<code>operationStatus: historical</code>，<code>dataStatus: historical</code>，<code>commercialRank: null</code>）。依据 <code>data/risk-events.json</code> 登记的 <code>evt-002</code>（事件日期 <code>2026-08-09</code>，审计日期 <code>2026-12-08</code>），其价格表与推广入口均停留在旧批次快照且未获当期在售与原图验证，因此严格排除在现役推荐列表之外。

| 实体档案维度 | 结构化字段值 | 资料来源与数据状态 | 审计注解与历史隔离边界 |
|---|---|---|---|
| <strong>实体编号与隔离状态</strong> | 总库 #31 / <strong>历史归档（<code>historical</code>，停止现役推荐）</strong> | <code>historical</code> | 风险台账 <code>evt-002</code>；不参与 13 家商业榜与现役排行 |
| <strong>运营时间（资料记载）</strong> | 2025 年 | <code>historical</code> | 历史档案登记年份，无后续跨年运营核验 |
| <strong>标称线路与协议混提</strong> | IEPL 专线 / <strong><code>VLESS</code>、<code>Trojan(页面混提)</code></strong> | <code>historical</code> | 协议口径不一致，缺少实际订阅样本确认 |
| <strong>节点地区（历史资料）</strong> | 香港、日本、新加坡、台湾、美国 | <code>historical</code> | 7 月摘要中美国 01 曾全节点失败，台湾落地识别偏欧 |
| <strong>设备与流量倍率</strong> | 不限速不限设备(历史) · 流量倍率未标明（<code>null</code>） | <code>historical</code> / <code>unknown</code> | 历史口头不限设备，倍率与最新限流规则未核实 |
| <strong>支付方式资料</strong> | 支付宝 / USDT / 微信需客服 | <code>historical</code> | “微信需客服”通常反映第三方通道受限 |
| <strong>优惠码与入口状态</strong> | 暂无记录（<code>coupons: []</code>，入口 <code>status: historical</code>） | <code>historical</code> | 组件强制启用 <code>:is-historical="true"</code> 历史隔离标记 |

<RiskEventTimeline brand-slug="lingdongyun" />

---

## 二、协议混提矛盾与客户端兼容未知边界

1. <strong>协议页面混提问题</strong>：在 <code>data/brands.json</code> 中，灵动云虽然写明了 <code>IEPL 专线</code> 与港、日、新、台、美 5 个主流区域，但在协议栏却出现 <strong><code>VLESS</code> 与 <code>Trojan(页面混提)</code></strong> 并存的表述，且未标注加密方式（如 Vision / Reality 或 WS/TLS）。对于多客户端兼容而言，不同协议对内核版本要求差异明显。
2. <strong>全项未知的客户端边界（不可默认 Clash 兼容）</strong>：据 <code>data/brands.json</code> 与 <code>data/compatibility.json</code>，灵动云明确未确认自研客户端（<code>hasProprietaryClient: false</code>，<code>proprietaryClient: not_reported</code>），且资料未明确当前第三方订阅开放政策，不可默认归入 Clash 兼容。因此，<strong><code>clashVergeRev</code>、<code>shadowrocket</code>、<code>v2rayN</code> 与 <code>singBoxClients</code> 四项第三方指标全部严谨标为 <code>unknown</code></strong>。

---

## 三、2026-08-09 历史 29 档价格全表考证与单位成本解析

> 该品牌当前无确认在售标准套餐表（<code>planCount: 0</code>），请查看下方历史归档记录。下表全部来自 <code>2026-08-09</code> 历史价目快照（<code>status: historical</code>），绝不代表当前有效售价。

<PriceHistoryTimeline brand-slug="lingdongyun" />

核对 <code>data/price-history.json</code> 中 <code>lingdongyun-130</code> 批次，灵动云共有 <strong>29 条历史价格记录</strong>（24 条四档六周期矩阵 + 2 条特殊月/年付 + 3 条一次性流量包）：

### 1. 主力四档六周期历史定价矩阵（共 24 条）

| 历史套餐系列 | 月流量额度 | 月付 (百GB单价) | 季付 95折 | 半年付 9折 | 年付 85折 (百GB单价) | 两年付 8折 | 三年付 75折 |
|---|---:|---:|---:|---:|---:|---:|---:|
| <strong>灵动·拂风</strong> | 100G / 月 | ¥20.0 (¥20.00) | ¥57.0 | ¥108.0 | ¥204.0 (¥17.00) | ¥384.0 | ¥540.0 |
| <strong>灵动·驭浪</strong> | 300G / 月 | ¥50.0 (¥16.67) | ¥142.5 | ¥270.0 | ¥510.0 (¥14.17) | ¥960.0 | ¥1350.0 |
| <strong>灵动·破晓</strong> | 700G / 月 | ¥100.0 (¥14.29) | ¥285.0 | ¥540.0 | ¥1020.0 (¥12.14) | ¥1920.0 | ¥2700.0 |
| <strong>灵动·凌霄</strong> | 1.5T（1536G）/ 月 | ¥180.0 (¥11.72) | ¥513.0 | ¥972.0 | ¥1836.0 (¥9.96) | ¥3456.0 | ¥4860.0 |

### 2. 特殊单档与一次性流量包（其余 5 条）

- <strong>灵动·穿云</strong>：年付 <strong>¥99.0</strong>，每月重置 <code>70G</code>（全年 840G，折合月均 ¥8.25，每百 GB 历史成本约 <strong>¥11.79</strong>）；
- <strong>灵动云·至尊私人定制</strong>：月付 <strong>¥620.0</strong>，每月重置，但<strong>历史档案未记录具体流量额度（<code>trafficGb: null</code>）</strong>；
- <strong>三档一次性总流量包（<code>total_one_time</code>）</strong>：<code>灵动·闲云（小流量包）</code> <strong>¥199.0 / 150G</strong>（¥132.67/百GB）、<code>灵动·惊云（标准流量包）</code> <strong>¥499.0 / 400G</strong>（¥124.75/百GB）、<code>灵动·飞云（精英流量包）</code> <strong>¥899.0 / 800G</strong>（¥112.38/百GB）。

需要警示的是：当年该历史表把凌霄三年付标到 <strong>¥4,860</strong>、破晓三年付标到 <strong>¥2,700</strong>，一旦机场后续停更或陷入历史归档状态，长周期预付带来的沉没本金损失将远超区区 15%–25% 的多周期折扣（延伸参考 [长期订阅与预付风险分析](/intel/long-term-risk/)）。

---

## 四、原始测试证据覆盖度与 7 月历史摘要中的异常实录

### 1. 原始测速截图空白与 <code>2026-07-20/21</code> 历史摘要

> 本品牌暂未提供可公开展示的原始节点测速截图（<code>not_tested</code> / 资料待补充），绝不以模拟数值或样式图代替实测。

灵动云未留下任何 <code>2026-08-11</code> 实测截图、<code>10/19</code> 文字速率记录或 <code>8/19 MiaoKo</code> 三网图（<code>screenshotEvidenceIds: []</code>，<code>hasTextSpeedRecord: false</code>）。不过，其历史档案中附带了一段 <strong><code>2026-07-20/21</code></strong> 测试摘要：在当时测试环境下，整体速率表现位于 <strong><code>20–80MB/s</code></strong> 够用区间，但暴露出 <strong>美国 01 整节点失败</strong> 及明显的解锁区域分化问题。

### 2. AI 与流媒体资料可用性边界与历史异常

<ServiceAvailabilityMatrix brand-slug="lingdongyun" />

依据 <code>data/availability.json</code>，灵动云在历史档案中如实记录了极端割裂的平台可用性：
- <strong><code>historical_partial</code>（历史部分可用，含异常）</strong>：<strong>ChatGPT（OpenAI 各区基本全解锁）、Netflix、Disney+、YouTube</strong>——其中突出异常在于 <strong>新加坡与台湾节点 YouTube 均出现送中（CN）</strong>，且 <strong>台湾落地节点被 Netflix 与 Disney+ 识别为西班牙（<code>ES</code>）</strong>，说明广播 IP 地理归属（GeoIP）严重漂移（原理可看 [原生 IP 与广播 IP 辨析](/academy/native-vs-shared-ip/)）；
- <strong><code>historical_fail_mostly</code>（历史多数失败）</strong>：<strong>TikTok</strong> 大面积无法使用；
- <strong><code>unknown</code>（无历史资料）</strong>：<strong>Claude、Gemini、HBO Max、Spotify</strong>。

---

## 五、历史隔离警示、关联实体与现役替代路径

1. <strong>停止现役推荐明确提示</strong>：由于灵动云已归入 <code>historical</code> 历史归档、缺乏 2026 年 8 月之后的持续运营与在售套餐核验、缺乏原始截图且历史上已暴露出明显的 TikTok 失败与 GeoIP 漂移瑕疵，<strong>请勿将其当作现役主力机场购买</strong>，更切忌尝试多年期或高价一次性包。
2. <strong>关联实体内链与现役替代路径</strong>：
   - <strong>同品牌深度考证</strong>：[阅读 灵动云 独立历史考证评测](/reviews/lingdongyun/)
   - <strong>其余 3 家历史归档对照</strong>：[宇宙云档案](/brands/yuzoucloud/)（#18） ｜ [浪网档案](/brands/wavenet/)（#32） ｜ [边缘节点档案](/brands/edgenova/)（#33）
   - <strong>同价位现役替代参考</strong>：[极连云档案](/brands/jilianyun/)（#07，¥18/月·100GB＋8/11 22:46 晚高峰原图） ｜ [U1S1 档案](/brands/u1s1/)（#10，¥20/月·120GB＋8/11 22:33 晚高峰原图） ｜ [光速云档案](/brands/guangsuyun/)（#01，¥99/年·69GB/月＋6 份三网及 70 节点解锁图）
   - <strong>站内工具与历史规范</strong>：[历史归档与服务记录总览](/intel/service-records/) ｜ [前往品牌横向比较工具](/tools/#brand-compare) ｜ [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="灵动云"
  brand-slug="lingdongyun"
  register-url="https://varnexa.lingdongaff.com/#/?code=wZvEhEoI"
  :coupons="[]"
  review-url="/reviews/lingdongyun/"
  :is-historical="true"
  note=""
/>

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '灵动云目前还能作为现役主力推荐购买吗？为什么标为 historical 历史归档？', a: '不建议作为现役主力购买，且机场塔已明确停止其现役推荐。灵动云（LingdongYun）在总库编号 #31，是全站 4 家 historical 历史归档品牌之一，不在 13 家固定商业推荐榜内。依据风险台账 evt-002，其 29 档价格表与推广入口均源于 2026-08-09 历史资料，缺乏最新在售核验、缺乏原始测试截图，且 2026-07-20/21 测试摘要显示 TikTok 多数失败及台湾落地识别偏欧（ES），因此被严格隔离。机场塔与 Telegram @XXFF555333 均非官方客服。' },
  { q: '灵动云 2026-08-09 历史价格表里的 29 条记录包含哪些档位？当前还能按该价格购买吗？', a: '不能直接按历史价视为现役报价。2026-08-09 历史快照包含拂风（100G，¥20/月起）、驭浪（300G，¥50/月起）、破晓（700G，¥100/月起）、凌霄（1.5T，¥180/月起）各 6 个周期（月/季/半年/年/两年/三年付），外加年付穿云（¥99/70G）、至尊私人定制（¥620/月，流量 null）和闲云/惊云/飞云三档一次性包（¥199/150G、¥499/400G、¥899/800G），合计 29 条（planCount 为 0）。所有条目均标为 historical，严禁用于大额长周期预付参考。' },
  { q: '灵动云 2026-07-20/21 历史测试摘要记录了哪些关键实测分化？', a: '该摘要记录显示，灵动云在当时测试环境下速率处于够用区间（20–80MB/s），OpenAI 各区基本全解锁；但同时存在严重偏科与风控瑕疵：TikTok 多数失败（historical_fail_mostly）、新加坡与台湾节点 YouTube 出现送中（CN）、美国 01 整节点失败，且台湾落地 IP 被 Netflix 与 Disney+ 识别为西班牙（ES）。因未保留原始截图，站内仅作历史摘要如实转述。' },
  { q: '灵动云支持 Clash Verge Rev、Shadowrocket 或官方自研客户端吗？', a: '均无法确认。data/brands.json 记录其创立于 2025 年、标称 IEPL 专线，但协议呈现“VLESS / Trojan(页面混提)”，且无官方专属客户端（hasProprietaryClient 为 false，not_reported），第三方通用订阅政策为 null。因此 data/compatibility.json 将 Clash Verge Rev、Shadowrocket、v2rayN 与 sing-box 全部标记为 unknown。' },
  { q: '如果原本看重灵动云历史 ¥20/100G 月付或 ¥99/70G 年付，有哪些现役替代品牌？', a: '可优先对比具有 active_record 现役状态且留有 2026-08-11 原始测速截图的品牌：月付 20 元上下可看商业第 07 位极连云（¥18/100GB，22:46 晚高峰图）、第 12 位光年梯（¥18/110GB，明确支持 Clash）或第 10 位 U1S1（¥20/120GB，22:33 晚高峰图）；百元级年付可看第 01 位光速云轻量版（¥99/年·69GB/月，6 份实测图且支持 Clash）。' }
]" />
