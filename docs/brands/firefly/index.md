---
title: Firefly机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: Firefly档案
description: Firefly（Firefly）完整品牌档案：总库#17、非顶部13家商业榜在档，IPLC+VLESS专属客户端（不提供第三方订阅）/ 保留双推广链接与2026-08-09共20条多周期历史价格 / 含10/19文字表（0张实测截图）。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: Firefly 在机场塔的编号与定位是什么？为什么档案里有两个推广链接？
    a: "Firefly 在机场塔总库编号 #17，不在 13 家固定商业推荐榜之内，属于完整品牌库在档的独立评测实体（active_record）。站内 affiliate-links.json 将现行链接 code=2n7VURre 记为主入口，同时在 alternateUrls 完整保留 2026-08-09 历史批次记录的 code=jTp9wSgZ 入口，以保持历史版本可追溯。机场塔与 Telegram @XXFF555333 非其官方客服。"
  - q: Firefly 支持导出订阅链接到 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由吗？
    a: 不支持。根据 data/brands.json 与 data/compatibility.json，Firefly 明确采用专属客户端登录即用（proprietaryClient 为 supported），不提供第三方订阅链接（supportsThirdPartySub 为 false），因此 Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为 not_supported_proprietary_only，sing-box 标为 unknown。
  - q: Firefly 档案里那 20 条“2026-08-09 历史多周期价格（季付至三年付）”现在还能买吗？
    a: 不能默认照旧生效。2026-08-09 收录的 Lite/Plus/Blaze/Nova 四档从季付到三年付共 20 条报价（例如 Lite 年付 ¥240、三年付 ¥540）在 data/price-history.json 中全部标为 historical 历史归档，而现行主表为 4 档月付（¥25–¥150）、¥96 年付版（60GB/月）与 ¥100 不限时（100GB）。当前实际在售周期以官网商城为准。
  - q: Firefly 优惠码 firefly 怎么使用？所有套餐都能用吗？
    a: 根据站内资料记载，优惠码 firefly 为 8 折优惠码，但明确标注“年付不适用”。具体月付四档或 ¥100 一次性不限时包是否均可正常触发 8 折，仍须在结账页面输入优惠码后以系统实付金额为准。
  - q: Firefly 有 8/11 或晚高峰测速截图吗？为什么基础地区列表和 10/19 文字表不一致？
    a: 目前站内没有任何 Firefly 的原始测速截图（0 份截图，not_tested），仅收录有 2026-10-19 非晚高峰文字表（香港 27ms / 547Mbps）。基础品牌字段 regions 列为香港、新加坡、日本、美国 4 地，而 10/19 文字表额外包含台湾（39ms / 135Mbps），跨来源地区差异须以登录后面板实际节点池为准。
---

# Firefly（Firefly）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：Firefly在机场塔原始总库中编号 <strong>#17</strong>，当前定位为 <strong>完整品牌库在档（非顶部 13 家商业名单）</strong>（不在 01 光速云至 13 快狸固定商业榜内，状态为 <code>active_record</code>）。核心特征记录：运营年份未提供 / IPLC专线 + VLESS / <strong>专属客户端登录即用（不提供第三方订阅）</strong> / 不限客户端及设备数量 / 现行 6 档套餐（¥25 Lite 起、¥96 年付版、¥100 不限时，优惠码 <code>firefly</code> 为 8 折但年付不适用）/ <strong>完整保留 <code>code=2n7VURre</code> 与 <code>2026-08-09</code> 历史 <code>code=jTp9wSgZ</code> 双链接及 20 条季付至三年付历史价格时间轴</strong>。证据面仅有 <code>2026-10-19</code> 非晚高峰文字表，<strong>0 份原始测速截图（<code>not_tested</code>）</strong>。所有字段均按来源严格区分品牌自述、历史档案与实测截图，机场塔及 Telegram <code>@XXFF555333</code> 非官方客服。

<InfrastructureSnapshot brand-slug="firefly" />

---

## 一、实体坐标、非商业在档定位与双入口溯源核查

在机场塔（<code>https://jichangt.homes</code>）全库 33 家实体体系中，<strong>Firefly（`firefly`）</strong>编号为 <code>#17</code>，无前 13 家商业排位（<code>commercialRank: null</code>，<code>isPrimaryCommercial: false</code>）。它是全站跨批次历史版本差异最完整的典型档案之一：不仅同时记录现行主链接与 <code>2026-08-09</code> 历史备用链接，还保留了多达 20 条覆盖季付至三年付的 <code>historical</code> 历史价目表，以便审计不同时期官网套餐结构的演进。

| 实体档案维度 | 结构化字段值 | 资料来源与数据状态 | 审计注解与留白边界 |
|---|---|---|---|
| <strong>实体编号与展示位序</strong> | 总库 #17 / 非顶部 13 家商业名单 | <code>user_supplied</code> | 完整品牌库独立在档，不参与 01–13 商业推荐位序 |
| <strong>运营时间（资料记载）</strong> | 未提供（<code>null</code>） | <code>unknown</code> | 现有档案未写明创立年份，不可主观推算老牌资历 |
| <strong>标称线路、协议与带宽</strong> | IPLC专线 / VLESS / 全节点不限速（官方宣称） | <code>vendor_reported</code> | “全节点不限速”系厂商策略宣称，不等同于全时段满速 |
| <strong>设备与流量倍率</strong> | 不限客户端及设备数量 / 倍率未标明（<code>null</code>） | <code>vendor_reported</code> / <code>unknown</code> | 专属端多设备使用便捷，但仍需入面板核对扣费倍率 |
| <strong>地区覆盖与支付方式</strong> | 香港、新加坡、日本、美国（4地）/ 支付宝、USDT（2026-08-09记录） | <code>vendor_reported</code> | 10/19 文字表另出现“台湾”，说明地区池存在跨批次口径差异 |
| <strong>双入口与优惠码</strong> | 主 <code>2n7VURre</code> + 备 <code>jTp9wSgZ</code> / <code>firefly</code>（8折，年付不适用） | <code>user_supplied</code> | 保留 2026-08-09 历史入口轨迹，日常注册使用主入口 |

---

## 二、线路架构、协议矩阵与纯专属客户端封闭边界

1. <strong>IPLC 专线与 VLESS 架构声明</strong>：Firefly 品牌资料标称为 <strong>IPLC 专线</strong>、<strong>VLESS</strong> 协议与“全节点不限速”，基础字段覆盖 <strong>香港、新加坡、日本、美国</strong>（4 地），而 2026-10-19 文字表还记录了台湾（39ms / 135Mbps）的数据。由于既未披露流量倍率，也未提供任何实测原图，实际节点数量与倍率情况需以专属客户端登录后列表为准。
2. <strong>纯专属客户端封闭生态（严禁假定支持 Clash）</strong>：在 <code>data/brands.json</code> 与 <code>data/compatibility.json</code> 中，Firefly 的客户端策略毫无模糊地带——<code>hasProprietaryClient: true</code>、<code>supportsThirdPartySub: false</code>：
   - <strong>专属客户端</strong>：<code>supported</code>（品牌资料明确采用专属客户端登录即用，不限制客户端安装与设备数量）；
   - <strong>Clash Verge Rev / Shadowrocket / v2rayN</strong>：全部明确标为 <strong><code>not_supported_proprietary_only</code>（不支持，仅专属客户端）</strong>；
   - <strong>sing-box 客户端</strong>（如 [HomeProxy](/clients/homeproxy/)、[OpenClash](/clients/openclash/) 生态）：标为 <code>unknown</code>（无法获取通用订阅链接，实际同样无法直接导入软路由）。
   这种设计与商业榜内的 [飞猫云](/brands/flycat/)（#03）、[隐形人](/brands/invisible/)（#09）以及非商业组的灵猫网络、SOGO云、闪跃、全球云完全一致——免除了新手导入订阅的学习成本，但彻底封堵了路由器透明代理与第三方分流规则自定义空间（详见 [专属客户端与第三方订阅对照](/compare/exclusive-client-vs-subscription/)）。

---

## 三、现行 6 档套餐清单与 2026-08-09 历史多周期考证

按照 <code>data/plans.json</code> 核对，Firefly 现行主表共 <strong>6 档活跃/限量套餐</strong>（<code>hasFullPlanTable: true</code>）：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 折算月均成本 | 折算每 100GB 成本 | 数据状态 |
|---|---|---:|---:|---|---:|---:|---|
| Firefly Lite | 月付 | ¥25.0 | 150.0GB | 每月重置 | ¥25.00 | ¥16.67 | active_record |
| Firefly Plus | 月付 | ¥45.0 | 300.0GB | 每月重置 | ¥45.00 | ¥15.00 | active_record |
| Firefly Blaze | 月付 | ¥85.0 | 600.0GB | 每月重置 | ¥85.00 | ¥14.17 | active_record |
| Firefly Nova | 月付 | ¥150.0 | 1000.0GB | 每月重置 | ¥150.00 | ¥15.00 | active_record |
| Firefly 年付版 | 年付 | ¥96.0 | 60.0GB | 每月重置（年共 720GB） | ¥8.00 | ¥13.33 | active_record |
| Firefly 不限时 | 一次性付费 | ¥100.0 | 100.0GB | 一次性总流量 | — | ¥100.00 | limited |

### 1. 现行 6 档单位成本与 `firefly` 8折码边界

- <strong>月付四档中 Blaze 600GB 档单价最优</strong>：Lite（¥25/150GB，¥16.67/100GB）与 Plus（¥45/300GB，¥15.00/100GB）步步递减至 Blaze（¥85/600GB，<strong>¥14.17/100GB</strong>），但 Nova 1000GB 档（¥150）微回升至 ¥15.00/100GB。
- <strong>优惠码 `firefly` 的适用限制</strong>：资料明确标注 <code>firefly（8折，年付不适用）</code>。这意味着 ¥96 年付版（60GB/月，折合 ¥8.00/月）无法叠加该 8 折码；月付 Lite 若能成功应用 8 折则实付 ¥20，购买时需在收银台实际验证。至于「Firefly 不限时」（¥100/100GB，<code>limited</code>），定价与 [唯兔云](/brands/weituyun/)、[星岛梦](/brands/xingdaomeng/) 的 ¥100/100GB 档处于同一水平。

### 2. 2026-08-09 历史多周期价格时间轴考证（20 条 `historical` 记录）

<PriceHistoryTimeline brand-slug="firefly" />

在 <code>data/price-history.json</code> 中，Firefly 保留了多达 <strong>20 条来自 <code>2026-08-09</code> 历史批次的多周期报价</strong>（全部标记为 <code>historical</code>，不自动视作当前在售）：分别对应 <code>Lite (150G/月)</code>、<code>Plus (300G/月)</code>、<code>Blaze (600G/月)</code>、<code>Nova (1000G/月)</code> 四档的季付（¥67 / ¥121 / ¥229 / ¥400）、半年付（¥127 / ¥229 / ¥433 / ¥750）、年付（¥240 / ¥432 / ¥816 / ¥1360）、两年付（¥420 / ¥756 / ¥1428 / ¥2399）以及三年付（¥540 / ¥972 / ¥1836 / ¥3119）。这些历史档案忠实记录了 2026 年 8 月时的长周期定价阶梯，但如今现行主表已聚焦月付四档加 ¥96 年付版，切忌直接按历史三年付价格（如 ¥540）制定购买计划。

---

## 四、原始测试证据空白与流媒体/AI 解锁边界

### 1. 2026-10-19 非晚高峰历史文字记录

<PerformanceMonitoringChart brand-slug="firefly" />

据 <code>data/performance.json</code> 录入（<code>2026-10-19</code>，<code>user_supplied</code>，明确标注 <code>non_peak_hours</code> 非晚高峰）：
- <strong>香港</strong>：延迟 <code>27ms</code>，下载 <code>547Mbps</code>；
- <strong>新加坡</strong>：延迟 <code>42ms</code>，下载 <code>445Mbps</code>；
- <strong>台湾</strong>：延迟 <code>39ms</code>，下载 <code>135Mbps</code>；
- <strong>日本</strong>：延迟 <code>57ms</code>，下载 <code>147Mbps</code>；
- <strong>美国</strong>：延迟 <code>143ms</code>，下载 <code>30Mbps</code>。

在 10/19 文字汇总中，Firefly 香港 547Mbps、新加坡 445Mbps 与美国 30Mbps 的账面值在同批非晚高峰文字表里偏高，但缺少原始测速截图及本地宽带运营商参数，且与基础字段地区列表存在“多出台湾”的跨来源差异。

### 2. 原始测速截图状态（0 份截图空白说明）

> 本品牌暂未提供可公开展示的原始节点测速截图（`not_tested` / 资料待补充），绝不以模拟数值或样式图代替实测。

Firefly 未被收录进 <code>batch-2026-08-11</code> 16 家测速截图包，也没有 <code>7/18-19</code> 晚高峰或 <code>8/19 MiaoKo</code> 三网图——在很大程度上这也与专属客户端品牌不开放第三方订阅给外部测速机器人跑测有关。无论如何，站内遵循“无图即如实标为未测图”，不以 10/19 文字记录代替晚高峰截图。

### 3. AI 与流媒体资料可用性边界

<ServiceAvailabilityMatrix brand-slug="firefly" />

据 <code>data/availability.json</code>，Firefly 对 ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 均标为 <strong><code>vendor_reported</code></strong>，<strong>Gemini 标为 <code>conditional</code>（视节点而定）</strong>，同样尚未经过站内独立逐节点解锁实拍图核验。

---

## 五、风险提示、关联实体与替代路径

1. <strong>消费边界与风险提示</strong>：第一，<strong>彻底不支持 Clash / Shadowrocket / 软路由第三方订阅</strong>，购买后只能运行其专属客户端，对开源客户端生态有刚性需求者请勿误买；第二，<strong>0 份原始测速截图与运营年份空白</strong>，建议最多先用月付 Lite（结合 <code>firefly</code> 8 折码实测）验证，切勿跨入未经面板核实的多年长周期；第三，<strong>跨来源数据口径差异</strong>（基础 4 地区 vs 10/19 5 地区、历史 20 条多周期 vs 现行 6 档），所有最终在售规则以登录官网商城后页面为准。
2. <strong>关联实体内链与竞品对照</strong>：
   - <strong>同品牌深研</strong>：[阅读 Firefly 独立深度评测文章](/reviews/firefly/)
   - <strong>同类专属端及开放订阅替代</strong>：若同样接受专属客户端但希望同时对比公开多图实测，可查看商业第 01 位双端全兼容主推 [光速云档案](/brands/guangsuyun/)（#01，支持支付宝/微信/USDT 与 6 张原图）；若仅比对“专属端免配置”阵营，可横向对比 [飞猫云档案](/brands/flycat/)（#03）、[隐形人档案](/brands/invisible/)（#09）或 [SOGO云档案](/brands/sogoyun/)（#21，含 8/11 实测图）。
   - <strong>站内工具与总库</strong>：[前往品牌横向比较工具](/tools/#brand-compare) ｜ [专属端 vs 第三方订阅对照](/compare/exclusive-client-vs-subscription/) ｜ [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="Firefly"
  brand-slug="firefly"
  register-url="https://vip02.fireflyaff.com/#/?code=2n7VURre"
  :coupons="['firefly']"
  review-url="/reviews/firefly/"
  note=""
/>

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: 'Firefly 在机场塔的编号与定位是什么？为什么档案里有两个推广链接？', a: 'Firefly 在机场塔总库编号 #17，不在 13 家固定商业推荐榜之内，属于完整品牌库在档的独立评测实体（active_record）。站内 affiliate-links.json 将现行链接 code=2n7VURre 记为主入口，同时在 alternateUrls 完整保留 2026-08-09 历史批次记录的 code=jTp9wSgZ 入口，以保持历史版本可追溯。机场塔与 Telegram @XXFF555333 非其官方客服。' },
  { q: 'Firefly 支持导出订阅链接到 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由吗？', a: '不支持。根据 data/brands.json 与 data/compatibility.json，Firefly 明确采用专属客户端登录即用（proprietaryClient 为 supported），不提供第三方订阅链接（supportsThirdPartySub 为 false），因此 Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为 not_supported_proprietary_only，sing-box 标为 unknown。' },
  { q: 'Firefly 档案里那 20 条“2026-08-09 历史多周期价格（季付至三年付）”现在还能买吗？', a: '不能默认照旧生效。2026-08-09 收录的 Lite/Plus/Blaze/Nova 四档从季付到三年付共 20 条报价（例如 Lite 年付 ¥240、三年付 ¥540）在 data/price-history.json 中全部标为 historical 历史归档，而现行主表为 4 档月付（¥25–¥150）、¥96 年付版（60GB/月）与 ¥100 不限时（100GB）。当前实际在售周期以官网商城为准。' },
  { q: 'Firefly 优惠码 firefly 怎么使用？所有套餐都能用吗？', a: '根据站内资料记载，优惠码 firefly 为 8 折优惠码，但明确标注“年付不适用”。具体月付四档或 ¥100 一次性不限时包是否均可正常触发 8 折，仍须在结账页面输入优惠码后以系统实付金额为准。' },
  { q: 'Firefly 有 8/11 或晚高峰测速截图吗？为什么基础地区列表和 10/19 文字表不一致？', a: '目前站内没有任何 Firefly 的原始测速截图（0 份截图，not_tested），仅收录有 2026-10-19 非晚高峰文字表（香港 27ms / 547Mbps）。基础品牌字段 regions 列为香港、新加坡、日本、美国 4 地，而 10/19 文字表额外包含台湾（39ms / 135Mbps），跨来源地区差异须以登录后面板实际节点池为准。' }
]" />
