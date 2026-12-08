---
title: 小明 Cloud机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 小明 Cloud档案
description: 小明 Cloud（Xiaoming Cloud）完整品牌档案：总库#14、非顶部13家商业榜在档，2024年运营 / 低价大流量月付5元600GB起 / 365天20元600G与40元2000G为全年总流量（annual_total） / VLESS纯第三方订阅。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 小明 Cloud 在机场塔 13 家商业推荐榜内吗？目前处于什么归档状态？
    a: "不在。机场塔 13 家固定商业推荐顺序仅包含 01 光速云至 13 快狸；小明 Cloud 在总库编号 #14，属于“完整品牌库在档（非顶部 13 家商业名单）”的独立评测实体（active_record），站内保留其完整价格与评测档案以提供透明对比。机场塔与 Telegram @XXFF555333 均非小明 Cloud 官方客服。"
  - q: 小明 Cloud 的“365天-600G（¥20）”和“365天-2000G（¥40）”是每月重置 600G/2000G 吗？
    a: 不是。根据 data/plans.json 严格核查，这两档 365 天套餐的流量重置机制均明确标为 annual_total（全年总流量，非每月重置）。也就是说，¥20 对应整年一共 600GB（均摊每月约 50GB，折合 ¥1.67/月），¥40 对应整年一共 2000GB（均摊每月约 166.7GB，折合 ¥3.33/月），用完即止；只有 ¥5/¥7.9/¥16 月付三档才是每月重置。
  - q: 小明 Cloud 有官方专属客户端吗？支持 Clash 和 Shadowrocket 吗？
    a: 没有官方专属客户端（hasProprietaryClient 为 false，compatibility.json 记为 not_reported）。小明 Cloud 走纯第三方客户端开放订阅路线，品牌资料明确支持 Clash（含 Clash Verge Rev）与 Shadowrocket（vendor_reported_supported），同时支持 v2rayN，sing-box 客户端标为 conditional_sub_format（需以实际订阅下发格式为准）。
  - q: 小明 Cloud 为什么没有 8/11 测速截图？10/19 文字记录能保证晚高峰速度吗？
    a: 不能。小明 Cloud 未收录进 2026-08-11 的 16 家原始测速截图包（screenshotEvidenceIds 为空，0 份截图），也无 7/18-19 晚高峰图或 8/19 MiaoKo 图；仅有的 2026-10-19 五地区文字表（香港 25ms / 429Mbps）属于 user_supplied 且明确标为 non_peak_hours（非晚高峰），缺原图与运营商环境参数。
  - q: 小明 Cloud 在设备限制、流量倍率与 ChatGPT/Gemini 解锁方面有什么风险边界？
    a: 在 data/brands.json 中，小明 Cloud 的设备并发上限、流量倍率与标称带宽均未披露（null），支付方式亦未详列；在 data/availability.json 中，ChatGPT 与 Gemini 均明确标注为 conditional（视节点而定），而非全节点保证可用，且缺逐节点解锁实拍图验证。
---

# 小明 Cloud（Xiaoming Cloud）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：小明 Cloud在机场塔原始总库中编号 <strong>#14</strong>，当前定位为 <strong>完整品牌库在档（非顶部 13 家商业名单）</strong>（即不在 01 光速云至 13 快狸固定商业榜内）。核心特征记录：2024年运营 / 内网穿透专线 + VLESS / 纯第三方客户端支持（Clash、Shadowrocket）/ 月付 ¥5（600GB）至 ¥16（3000GB）/ <strong>365天 ¥20（600G）与 ¥40（2000G）明确为全年总流量（<code>annual_total</code>，非每月重置）</strong>。证据覆盖方面，站内收录 <code>2026-10-19</code> 五地区非晚高峰文字记录，但 <strong>0 份原始测速截图（<code>not_tested</code>）</strong>，且设备限制、流量倍率与支付方式均为空白。所有字段均按来源严格区分品牌自述、历史档案与实测截图，机场塔及 Telegram <code>@XXFF555333</code> 非官方客服。

<InfrastructureSnapshot brand-slug="xiaoming-cloud" />

---

## 一、实体坐标、非商业在档定位与运营来源核查

在机场塔（<code>https://jichangt.homes</code>）全库 33 家实体分类中，<strong>小明 Cloud（Xiaoming Cloud，`xiaoming-cloud`）</strong>编号为 <code>#14</code>，属于已调出顶部 13 家商业名单、但在完整品牌库与独立评测库中平等建档的 <code>active_record</code> 实体（<code>commercialRank: null</code>，<code>isPrimaryCommercial: false</code>）。之所以仍保留其详尽建档，是为了让预算敏感型用户能够以统一审计口径看清“5 元 600G 月付”与“20 元 365 天 600G”背后的流量重置机制差异及证据缺口。

| 实体档案维度 | 结构化字段值 | 资料来源与数据状态 | 审计注解与留白边界 |
|---|---|---|---|
| <strong>实体编号与展示位序</strong> | 总库 #14 / 非顶部 13 家商业榜 | <code>user_supplied</code> | 仅作完整品牌库在档独立收录，不参与 01–13 商业推荐位序 |
| <strong>运营时间（资料记载）</strong> | 2024 年 | <code>vendor_reported</code> | 覆盖香港、台湾、日本、新加坡、美国五地区节点 |
| <strong>标称线路与协议</strong> | 内网穿透专线 / VLESS | <code>vendor_reported</code> | 无自有专属 App，直接走第三方开放订阅协议导入 |
| <strong>设备限制、倍率与带宽</strong> | 均未详列（<code>null</code>） | <code>unknown</code> | 超低价大流量档下，面板是否设设备数限制或高倍率须实测确认 |
| <strong>支付方式资料</strong> | 未详列（<code>[]</code>） | <code>unknown</code> | 下单前需进入官网收银台确认实际支持的付款渠道 |
| <strong>资料记载优惠码</strong> | <code>xm688</code> | <code>user_supplied</code> | 原档案未明示折扣率与适用周期，需结算页面核对 |

---

## 二、线路架构、协议矩阵与纯第三方客户端边界

1. <strong>线路架构与未独立验证提示</strong>：小明 Cloud 标称采用 <strong>内网穿透专线</strong> 与 <strong>VLESS</strong> 协议，覆盖 <strong>香港、台湾、日本、新加坡、美国</strong> 五个常见落地地区。需要秉持物理带宽经济学常识提醒：在 ¥5/600GB 与 ¥7.9/1500GB 的极端低定价下，原资料本身亦存在“原资料宣传未独立验证”的边界约束，极低单价通常伴随着更高的单节点共享复用率，未实测前不宜替代主力高稳商务专线。
2. <strong>纯第三方开放客户端路线（无官方专属端）</strong>：在 <code>data/brands.json</code> 与 <code>data/compatibility.json</code> 中，小明 Cloud 明确不提供自研专属客户端（<code>hasProprietaryClient: false</code>，<code>proprietaryClient: not_reported</code>），而是明确支持第三方订阅导入（<code>supportsThirdPartySub: true</code>）：
   - <strong>Clash Verge Rev / Shadowrocket / v2rayN</strong>：均标为 <code>vendor_reported_supported</code>（品牌资料记载支持 Clash 与 Shadowrocket）；
   - <strong>sing-box 客户端</strong>（如 [HomeProxy](/clients/homeproxy/)、[Karing](/clients/karing/)）：标为 <code>conditional_sub_format</code>，导入前须确认后台能否输出通用 URI 节点订阅或兼容 JSON，避免直接粘入 Clash YAML 导致解析报错（部署流程可查阅 [第三方订阅导入指南](/academy/subscription-guide/)）。

---

## 三、完整 5 档套餐清单与 `annual_total` 全年总流量精算

按 <code>data/plans.json</code> 逐行校验，小明 Cloud 共计 <strong>5 档活跃套餐</strong>（3 档月付 + 2 档 365 天年付，<code>hasFullPlanTable: true</code>，无历史价格冲突记录）。阅读该表时最关键的一栏是 <strong><code>重置周期</code>（<code>trafficReset</code>）</strong>：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 折算月均成本 | 折算每 100GB 成本 | 数据状态 |
|---|---|---:|---:|---|---:|---:|---|
| 月付-600G | 月付 | ¥5.0 | 600.0GB | 每月重置（<code>monthly_reset</code>） | ¥5.00 | ¥0.83 | active_record |
| 月付-1500G | 月付 | ¥7.9 | 1500.0GB | 每月重置（<code>monthly_reset</code>） | ¥7.90 | ¥0.53 | active_record |
| 月付-3000G | 月付 | ¥16.0 | 3000.0GB | 每月重置（<code>monthly_reset</code>） | ¥16.00 | ¥0.53 | active_record |
| 365天-600G | 1年 | ¥20.0 | 600.0GB | 全年总流量（<code>annual_total</code>，非每月重置） | ¥1.67 | ¥3.33 | active_record |
| 365天-2000G | 1年 | ¥40.0 | 2000.0GB | 全年总流量（<code>annual_total</code>，非每月重置） | ¥3.33 | ¥2.00 | active_record |

### 计费口径深度避坑解析

- <strong>切勿混淆 `annual_total` 与 `monthly_reset`</strong>：<code>365天-600G（¥20）</code> 与 <code>365天-2000G（¥40）</code> 并非“每月重置 600G/2000G”，而是 <strong>整整 365 天共用 600GB 或 2000GB 总量池</strong>，耗尽即停止且不会跨月刷新。把总量平摊至 12 个月：365 天 600G 档相当于 <strong>每月约 50GB</strong>（¥1.67/月），365 天 2000G 档相当于 <strong>每月约 166.7GB</strong>（¥3.33/月）。
- <strong>月付单位成本反而是年付的四分之一</strong>：比较单位成本可以看到，月付-600G（¥0.83/100GB）与月付-1500G/3000G（¥0.53/100GB）的每百 GB 单价远低于 365 天-600G（¥3.33/100GB）与 365 天-2000G（¥2.00/100GB）。因此，大流量月度消耗者选月付更划算，且沉没成本最低仅为 ¥5；365 天档仅适合低频轻量、一年总用量天然低于 600GB 的备用需求。横向对照同价带竞品可参考 [5.6 元级低预算专题横评](/compare/budget-56-tier-comparison/)。

---

## 四、原始测试证据空白与流媒体/AI 解锁边界

### 1. 2026-10-19 非晚高峰历史文字记录

<PerformanceMonitoringChart brand-slug="xiaoming-cloud" />

据 <code>data/performance.json</code> 记录（采集日期 <code>2026-10-19</code>，数据状态 <code>user_supplied</code>，明确标注 <code>non_peak_hours</code> 非晚高峰）：
- <strong>香港</strong>：延迟 <code>25ms</code>，下载 <code>429Mbps</code>；
- <strong>新加坡</strong>：延迟 <code>36ms</code>，下载 <code>287Mbps</code>；
- <strong>台湾</strong>：延迟 <code>31ms</code>，下载 <code>104Mbps</code>；
- <strong>日本</strong>：延迟 <code>67ms</code>，下载 <code>105Mbps</code>；
- <strong>美国</strong>：延迟 <code>123ms</code>，下载 <code>12Mbps</code>。

需要明确标注局限：该记录未附带原始测试截图、测速软件版本、并发线程及本地宽带运营商环境参数，且发生在非晚高峰时段，其中美国节点仅 12Mbps。

### 2. 原始测速截图状态（0 份截图空白说明）

> 本品牌暂未提供可公开展示的原始节点测速截图（`not_tested` / 资料待补充），绝不以模拟数值或样式图代替实测。

小明 Cloud 未进入 <code>batch-2026-08-11</code> 的 16 家机场原始测速截图包，亦无 <code>7/18-19</code> 晚高峰或 <code>8/19 MiaoKo</code> 三网测试档案。在缺乏晚高峰（<code>20:00–23:00 CST</code>）原始测速图验证前，任何关于其晚高峰不卡顿的口头宣传均不能视为已实证事实。

### 3. AI 与流媒体资料可用性边界

<ServiceAvailabilityMatrix brand-slug="xiaoming-cloud" />

根据 <code>data/availability.json</code>，小明 Cloud 的 <strong>ChatGPT 与 Gemini 明确标为 <code>conditional</code>（视节点而定）</strong>，其余 Claude、Netflix、Disney+、YouTube、TikTok、HBO Max、Spotify 标为 <code>vendor_reported</code>。由于站内缺少逐节点解锁实拍图验证，若您将 ChatGPT 或 Gemini 作为核心生产力工具，务必以 ¥5 月付先实测可用落地节点后再决定是否续用。

---

## 五、风险提示、关联实体与替代路径

1. <strong>四重风险提示</strong>：第一，<strong>警惕把 365 天全年总流量误算为每月重置</strong>；第二，<strong>0 份原始测速截图</strong>，晚高峰抗拥塞能力尚未在站内得到实证；第三，<strong>设备上限与流量倍率未披露（<code>null</code>）</strong>，极端低价往往对并发或高倍节点更敏感；第四，无自研一键客户端，纯新手需自行安装 Clash Verge Rev 或 Shadowrocket。
2. <strong>关联实体内链与竞品对照</strong>：
   - <strong>同品牌深研</strong>：[阅读 小明 Cloud 独立深度评测文章](/reviews/xiaoming-cloud/)
   - <strong>同价位与同类对照</strong>：[5.6 元级低预算与年付横评](/compare/budget-56-tier-comparison/) ｜ [大佬云档案](/brands/dalaoyun/)（#05，同为 2024 年且 0 截图，¥5.6/月折算） ｜ [二猫云档案](/brands/ermaoyun/)（#15，非顶部在档，含 8/11 截图与 ¥89 年付小包） ｜ [光速云档案](/brands/guangsuyun/)（#01，含 6 张原图与双端全兼容）
   - <strong>站内工具与总库</strong>：[前往品牌横向比较工具](/tools/#brand-compare) ｜ [专属端 vs 第三方订阅对照](/compare/exclusive-client-vs-subscription/) ｜ [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="小明 Cloud"
  brand-slug="xiaoming-cloud"
  register-url="https://gs.xiaomingtg.com"
  :coupons="['xm688']"
  review-url="/reviews/xiaoming-cloud/"
  note=""
/>

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '小明 Cloud 在机场塔 13 家商业推荐榜内吗？目前处于什么归档状态？', a: '不在。机场塔 13 家固定商业推荐顺序仅包含 01 光速云至 13 快狸；小明 Cloud 在总库编号 #14，属于“完整品牌库在档（非顶部 13 家商业名单）”的独立评测实体（active_record），站内保留其完整价格与评测档案以提供透明对比。机场塔与 Telegram @XXFF555333 均非小明 Cloud 官方客服。' },
  { q: '小明 Cloud 的“365天-600G（¥20）”和“365天-2000G（¥40）”是每月重置 600G/2000G 吗？', a: '不是。根据 data/plans.json 严格核查，这两档 365 天套餐的流量重置机制均明确标为 annual_total（全年总流量，非每月重置）。也就是说，¥20 对应整年一共 600GB（均摊每月约 50GB，折合 ¥1.67/月），¥40 对应整年一共 2000GB（均摊每月约 166.7GB，折合 ¥3.33/月），用完即止；只有 ¥5/¥7.9/¥16 月付三档才是每月重置。' },
  { q: '小明 Cloud 有官方专属客户端吗？支持 Clash 和 Shadowrocket 吗？', a: '没有官方专属客户端（hasProprietaryClient 为 false，compatibility.json 记为 not_reported）。小明 Cloud 走纯第三方客户端开放订阅路线，品牌资料明确支持 Clash（含 Clash Verge Rev）与 Shadowrocket（vendor_reported_supported），同时支持 v2rayN，sing-box 客户端标为 conditional_sub_format（需以实际订阅下发格式为准）。' },
  { q: '小明 Cloud 为什么没有 8/11 测速截图？10/19 文字记录能保证晚高峰速度吗？', a: '不能。小明 Cloud 未收录进 2026-08-11 的 16 家原始测速截图包（screenshotEvidenceIds 为空，0 份截图），也无 7/18-19 晚高峰图或 8/19 MiaoKo 图；仅有的 2026-10-19 五地区文字表（香港 25ms / 429Mbps）属于 user_supplied 且明确标为 non_peak_hours（非晚高峰），缺原图与运营商环境参数。' },
  { q: '小明 Cloud 在设备限制、流量倍率与 ChatGPT/Gemini 解锁方面有什么风险边界？', a: '在 data/brands.json 中，小明 Cloud 的设备并发上限、流量倍率与标称带宽均未披露（null），支付方式亦未详列；在 data/availability.json 中，ChatGPT 与 Gemini 均明确标注为 conditional（视节点而定），而非全节点保证可用，且缺逐节点解锁实拍图验证。' }
]" />
