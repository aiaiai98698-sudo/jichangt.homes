---
title: 极连云机场转达：固定代表套餐、优惠码与透明注册入口｜机场塔
shortTitle: 极连云转达
description: 机场塔「机场转达」商业介绍页（第07位）：极连云¥18/100GB入门月付核算、与第12位光年梯差异区分、优惠码ji8888口径、自研与第三方双支持及22:46晚高峰截图边界。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 极连云（第 07 位）和光年梯（第 12 位）都是 18 元月付，它们是同一家品牌吗？
    a: 不是。两者是完全独立的两家商业合作机场，不可混淆：极连云固定居第 07 位，资料记载 2024 年起运营、¥18/月（100GB）、优惠码 ji8888，2026-08-11 截图拍于 22:46:50 CST（晚高峰时段）；光年梯固定居第 12 位，资料记载 2025 年起运营、¥18/月（110GB）、优惠码 gnt6666、明文标明 VLESS，2026-08-11 截图拍于 14:38:04 CST（午后时段）。
  - q: 为什么上方的极连云转达卡片只展示 1 档 ¥18/100GB 套餐？
    a: 因为在原始资料中，极连云未提供完整多档套餐价格表（hasFullPlanTable 为 false），数据库内仅录入 1 条标记为 entry_reference_only 的入门月付参考（¥18/月 100GB）。按照机场塔「机场转达」零智能化与零编造规范，卡片只如实展示这 1 档已知规格，更高流量或季/年付价格须进入官网商城核对。
  - q: 极连云 2026-08-11 22:46:50 CST 这张原始测速截图有什么参考价值和局限？
    a: 在 2026-08-11 16 机场实测批次中，大多数品牌测试于凌晨、上午或下午，只有极连云（22:46:50 CST）与 U1S1（22:33:29 CST）等少数现役品牌明确落入 20:00–23:00 CST 晚高峰观测窗，因此具备罕见的晚高峰单次时间窗参考价值。但它依然只是单日、单后端（MAI-TEST-BOT）的 Shadowsocks 快照，不包含 AI/流媒体解锁检测，也不证明所有地区运营商在晚高峰都不会波动。
  - q: 极连云支持 Clash Verge Rev 和 Shadowrocket 第三方导入吗？
    a: 支持度较好。品牌资料明确记载极连云提供自研客户端与第三方客户端双支持（supportsThirdPartySub 为 true），兼容性台账标明 Clash Verge Rev 与 Shadowrocket 为厂商披露支持，sing-box 属有条件兼容订阅格式，v2rayN 待核实；同时 8/11 截图实测了其 Shadowsocks 节点。导入时仍须在后台确认具体订阅协议与设备数限制。
  - q: 优惠码 ji8888 可以保证折减多少？购买后遇到问题能找 @XXFF555333 退款吗？
    a: 优惠码 ji8888 已收录在站内档案中，但当前条目 discountEligible 为 null，具体折扣比例与适用套餐需在官网结账页实时核验，切勿轻信网传失效码。同时，机场塔及 @XXFF555333 非极连云官方客服，不提供任何退款保证或服务担保。
---

# 极连云 — 机场转达商业介绍（第 07 位）

> <strong>透明披露</strong>：本页面为机场塔「机场转达」商业合作介绍页，展示顺序（第 07 位）<strong>不代表客观测速或稳定性排名</strong>。页面仅展示固定已知入门参考规格，不提供任何智能化推荐或动态排序。通过本页链接注册可能为本站带来佣金，机场塔及公开联系账号 <code>@XXFF555333</code> <strong>非极连云官方客服</strong>，不经手任何交易资金，亦不提供退款保证或永久可用担保。

<BrandOfferCard slug="jilianyun" />

## 一、第 07 位商业顺位确立与防混淆说明

在机场塔（<code>https://jichangt.homes</code>）确立的 13 家固定商业推荐顺序中，<strong>极连云（Jilianyun）</strong>固定位居第 07 位（位于第 06 位星岛梦之后、第 08 位速界之前）。站方首先声明：第 07 位属于商业展示位序，<strong>绝不代表性能居第 7 名，也不表示排名靠前的品牌必然优于排名靠后的品牌</strong>。

此外，读者在浏览「机场转达」栏目时，切忌将 <strong>第 07 位的极连云</strong> 与同为 18 元月付入门的 <strong>第 12 位光年梯（<code>guangnianti</code>）</strong> 混为一谈：极连云资料记载 <strong>2024 年起运营</strong>、标称 <strong>¥18/月（100GB）</strong>、优惠码 <strong><code>ji8888</code></strong>、8/11 截图拍摄于 <strong>22:46:50 CST 晚高峰时段</strong>；而光年梯资料记载 2025 年起运营、标称 ¥18/月（110GB）、优惠码 <code>gnt6666</code>、明文标示 VLESS、8/11 截图拍摄于 14:38:04 CST 午后时段。两者是各自独立的品牌与后台商城。

---

## 二、核心资料与代表参考规格真实成本核算

<InfrastructureSnapshot brand-slug="jilianyun" />

上方转达卡片仅展示了 <strong>1 档 ¥18/月（100GB）</strong> 套餐，这是因为 <code>data/brands.json</code> 中极连云的 <code>hasFullPlanTable</code> 字段为 <strong><code>false</code></strong>。在 <code>data/plans.json</code> 内，极连云目前仅录入 1 条标记为 <code>entry_reference_only</code>（仅入门参考）的规格记录，严格禁止任何自动推算季付、年付或高流量价格：

| 录入规格名称 | 计费周期 | 标称价格 | 流量额度 | 重置机制 | 折算单 GB 成本 | 数据状态与核对提示 |
|---|---|---:|---:|---|---|---|
| <strong>入门月付参考（缺完整表）</strong> | 月付 | ¥18 | 100GB | 每月重置 | ¥0.180 / GB | <code>entry_reference_only</code>；缺季付、年付及高阶月付完整表 |

围绕极连云的账目结构，有三项核心消费认知需要明确：

1. <strong>真月付 ¥18 门槛在商业序列中具备最低绝对试错现金支出</strong>：排在商业前六位且具备月付表的主流品牌（暮光 ¥20、光速云/飞猫/星岛梦 ¥25、微风 ¥27），月付起步均在 ¥20–¥27 之间（第 05 位大佬云虽有 ¥5.6/月但属年付折算且缺月付标价）。极连云以 <strong>¥18/月</strong> 提供了明确的按月小额试水通道，适合月实际用量 40GB–90GB 且不想一次掏 ¥25 以上的用户。
2. <strong>单 GB 成本（¥0.180/GB）并不占优，核心价值是低门槛月付</strong>：单看每 GB 单价，极连云的 ¥0.180/GB 高于光年梯（¥18/110GB，¥0.164/GB）、光速云极速版（¥25/168GB，¥0.149/GB）以及微风网络乘风版（¥27/200GB，¥0.135/GB）。但对于实际消耗不到 100GB 的轻中度用户，“绝对月开销低 7–9 元”往往比“买用不完的剩余流量”更实在。
3. <strong>缺失字段提示</strong>：极连云完整高阶套餐表（如 300GB/500GB 月付或年付价格）、<code>trafficMultiplier</code>（流量倍率）、<code>deviceLimit</code>（同时在线设备上限）、<code>nominalBandwidth</code>（单节点标称带宽）、<code>regions</code>（节点地区列表）与 <code>paymentMethods</code>（支付方式）在当前档案中均为 <code>null / []</code>，购买前必须在官网后台逐一查看商城详情。

---

## 三、已核实优惠码与折扣口径说明

在 <code>data/affiliate-links.json</code> 与 <code>data/brands.json</code> 中，极连云已录入的核实优惠码为 <strong><code>ji8888</code></strong>。由于当前仅录入单条入门月付参考，<code>data/plans.json</code> 中该参考项的 <code>discountEligible</code> 字段为 <code>null</code>（尚未记录 <code>ji8888</code> 是否适用于 ¥18 入门月付、或仅限季付/年付等长周期套餐）。

请在注册进入极连云官网商城后，先选好对应套餐并在结账栏实际填入 <code>ji8888</code>，以订单页面实时核算出的应付总额为准；同时<strong>切勿轻信任何第三方网页或社群流传的所谓“极连云内部永久 5 折码”“免费白嫖兑换码”</strong>等未核实失效码。

---

## 四、客户端导入边界：双端支持与实测协议对照

在客户端兼容性上，极连云提供了相对清晰的实用前提，但仍有一处细节需要核对：

- <strong>自研端 + 第三方客户端双支持（<code>supportsThirdPartySub: true</code>）</strong>：依据 <code>data/brands.json</code> 与 <code>data/compatibility.json</code>，极连云明确标注采用 <strong>IEPL 专线</strong>，同时提供自研客户端与第三方客户端支持。兼容性矩阵中，<code>Clash Verge Rev</code> 与 <code>Shadowrocket</code> 标为厂商披露支持（<code>vendor_reported_supported</code>），<code>sing-box</code> 生态客户端标为有条件兼容订阅格式（<code>conditional_sub_format</code>），<code>v2rayN</code> 标为 <code>unknown</code>。
- <strong>文字协议为空 vs 截图实测 Shadowsocks</strong>：品牌基础文字简介中 <code>protocols</code> 数组为空（<code>[]</code>），未单独写明协议类型；但在 <code>2026-08-11</code> 实测截图中，<code>MAI-TEST-BOT</code> 实际识别并测试了极连云的 <strong><code>Shadowsocks</code></strong> 节点。这印证了极连云确实可以输出能被第三方代理内核解析的订阅。如果您习惯使用 Clash Verge Rev、OpenClash/Nikki 或 Shadowrocket，购前仍建议在官网面板确认当前订阅是否包含 VLESS 等其他新协议，并确认是否有同时在线设备数量限制。

---

## 五、原始测试证据覆盖说明与真实局限

在站内证据库中，极连云目前共归档有 <strong>1 张原始测试截图</strong>，无 2026-10-19 文字测速记录，且 AI/流媒体全项为未测试状态：

1. <strong>2026-08-11 晚高峰时间窗原始截图（<code>ev-jilianyun-0811</code>）</strong>：该截图拍摄于 <strong>2026-08-11 22:46:50 CST</strong>，明确落入 <strong><code>peak_hours</code>（20:00–23:00 CST 晚高峰观测窗）</strong>，测试工具为 <code>MAI-TEST-BOT 2.0.0-dev</code>（Shadowsocks 节点，数据状态 <code>measured / review-required</code>）。在 2026-08-11 批次的 16 家机场中，绝大多数品牌测于凌晨、上午或下午，仅有极连云（22:46:50）与 U1S1（22:33:29）等极少数现役品牌留下晚高峰时段内的快照，这一点使极连云在 ¥18 低门槛档位里拥有罕见的晚高峰时间窗参考价值。
2. <strong>必须严守的四项证据局限</strong>：第一，<code>ev-jilianyun-0811</code> 仍是 <strong>2026-08-11 单日单测试后端快照</strong>，不同地域的电信、联通、移动宽带跨省路由表现无法由此单图打包票；第二，截图未提供机读 CSV/JSON 原始数据，不得目测美化均值；第三，<code>MAI-TEST-BOT</code> 该图未包含 AI 或流媒体解锁模块；第四，极连云 <strong>没有 2026-10-19 五地区文字表（<code>hasTextSpeedRecord: false</code>）</strong>，且 <code>data/availability.json</code> 中 ChatGPT、Claude、Gemini、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 全部标注为 <strong><code>not_tested</code></strong>。

---

## 六、「月付试水 → 节点核验 → 备用容灾」三步购买前确认清单

在点击极连云透明推广入口前往官网注册下单前，建议严格执行以下三步确认流程：

1. <strong>第一步：月付试水（核对商城全表并选 ¥18 入门月付）</strong>
   注册登录极连云官网后，先在商店页面补看基础档案缺失的“完整套餐表”（确认除 ¥18/100GB 外是否有更大流量档或季/年付选项）与可用支付渠道；首次下单务必只买最低的 <strong>¥18/月（100GB）入门档</strong>，并在结账界面测试优惠码 <code>ji8888</code> 是否产生折扣。不要在未测速前直接购买长周期大额订单。
2. <strong>第二步：节点核验（核查倍率/协议＋本地晚高峰与 AI/流媒体自测）</strong>
   成功订阅并在 Clash Verge Rev、Shadowrocket 或自研客户端导入后，第一时间确认节点列表覆盖地区、是否存在 2x 高倍率节点以及设备同时在线上限；随后在你常用的 <strong>20:00–23:00 CST 晚高峰</strong> 实际测试本地宽带的网页打开延迟、4K 视频流畅度，并逐一实测你刚需的 ChatGPT / Gemini / Netflix / TikTok 解锁表现（因为站内该项当前全部为 <code>not_tested</code>）。
3. <strong>第三步：备用容灾（善用低成本试错定位，构建双线保险）</strong>
   即便 22:46 晚高峰截图给了我们较好的初步参照，任何单一机场都可能面临节点维护或阶段性路由调整。建议将极连云 ¥18 月付作为轻中度主力或低成本备用通道，同时对照站内 [极连云独立深度评测](/reviews/jilianyun/) 与 [极连云完整档案](/brands/jilianyun/)，并常备另一家不同上游或一次性按量计费的通道实现双线容灾。

<FaqAccordion :items="[
  { q: '极连云（第 07 位）和光年梯（第 12 位）都是 18 元月付，它们是同一家品牌吗？', a: '不是。两者是完全独立的两家商业合作机场，不可混淆：极连云固定居第 07 位，资料记载 2024 年起运营、¥18/月（100GB）、优惠码 ji8888，2026-08-11 截图拍于 22:46:50 CST（晚高峰时段）；光年梯固定居第 12 位，资料记载 2025 年起运营、¥18/月（110GB）、优惠码 gnt6666、明文标明 VLESS，2026-08-11 截图拍于 14:38:04 CST（午后时段）。' },
  { q: '为什么上方的极连云转达卡片只展示 1 档 ¥18/100GB 套餐？', a: '因为在原始资料中，极连云未提供完整多档套餐价格表（hasFullPlanTable 为 false），数据库内仅录入 1 条标记为 entry_reference_only 的入门月付参考（¥18/月 100GB）。按照机场塔「机场转达」零智能化与零编造规范，卡片只如实展示这 1 档已知规格，更高流量或季/年付价格须进入官网商城核对。' },
  { q: '极连云 2026-08-11 22:46:50 CST 这张原始测速截图有什么参考价值和局限？', a: '在 2026-08-11 16 机场实测批次中，大多数品牌测试于凌晨、上午或下午，只有极连云（22:46:50 CST）与 U1S1（22:33:29 CST）等少数现役品牌明确落入 20:00–23:00 CST 晚高峰观测窗，因此具备罕见的晚高峰单次时间窗参考价值。但它依然只是单日、单后端（MAI-TEST-BOT）的 Shadowsocks 快照，不包含 AI/流媒体解锁检测，也不证明所有地区运营商在晚高峰都不会波动。' },
  { q: '极连云支持 Clash Verge Rev 和 Shadowrocket 第三方导入吗？', a: '支持度较好。品牌资料明确记载极连云提供自研客户端与第三方客户端双支持（supportsThirdPartySub 为 true），兼容性台账标明 Clash Verge Rev 与 Shadowrocket 为厂商披露支持，sing-box 属有条件兼容订阅格式，v2rayN 待核实；同时 8/11 截图实测了其 Shadowsocks 节点。导入时仍须在后台确认具体订阅协议与设备数限制。' },
  { q: '优惠码 ji8888 可以保证折减多少？购买后遇到问题能找 @XXFF555333 退款吗？', a: '优惠码 ji8888 已收录在站内档案中，但当前条目 discountEligible 为 null，具体折扣比例与适用套餐需在官网结账页实时核验，切勿轻信网传失效码。同时，机场塔及 @XXFF555333 非极连云官方客服，不提供任何退款保证或服务担保。' }
]" />
