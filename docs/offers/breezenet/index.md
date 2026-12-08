---
title: 微风网络机场转达：固定代表套餐、优惠码与透明注册入口｜机场塔
shortTitle: 微风网络转达
description: 机场塔「机场转达」商业介绍页（第04位）：微风网络6档现行套餐与旧7元价格冲突考证（evt-005）、优惠码flat888边界、IEPL+VLESS导入核实、7/19 50节点实测与异常披露。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 网上看到微风网络有“7元/月 50GB”套餐，为什么转达卡片里显示乘风 27 元起？
    a: 现行详细套餐表明确记录微风网络入门月付为乘风（27元/月 200GB）与清风年付（137元/年，100GB/月）。早期旧摘要中的“7元/月 50GB”已被机场塔归入历史价格档案（price-history.json）与冲突台账（risk-events.json evt-005），不再作为现行在售标价。
  - q: 微风网络支持导入 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由吗？
    a: 需在官网面板先行核实。尽管微风网络档案标明 VLESS 协议，且 2026-07-19 测速图显示主端/喵速拉取了 50 条 Vless 节点，但截至 2026-12-08 品牌资料未在公开文本中写明第三方通用订阅开放政策（supportsThirdPartySub 为 null），兼容性台账标记为 unknown，不可未经核实默认归入 Clash 兼容。
  - q: 微风网络 2026-07-19 18:38 实测图里的台湾 02（0.00B）和日本 05（8.00KB）是怎么回事？
    a: 在 2026-07-19 18:38:20 CST 珠海联通 9Gbps 32线程 50节点 Vless 实测原图中，香港 01–15 均值跑出 468.91–546.20 MB/s（最高 570–619MB），但同时客观记录了台湾 02 节点传输中断（0.00 B/s）、日本 05 节点均值仅 8.00 KB/s 以及美国 10 节点均速 9.90–21.03 MB/s。机场塔完整保留所有异常样本而不做剔除美化。
  - q: 优惠码 flat888 可以保证在清风年付或信风/长风不限时包上打折吗？
    a: 不能直接保证。站内档案收录的优惠码为 flat888，但微风网络 6 档套餐的 discountEligible 字段当前均为 null，未明确说明具体折扣比例或适用排除条款。请在官网结账页面输入 flat888 核实实时扣减金额，切勿轻信网传过期优惠码或所谓 7 元复购密令。
  - q: 通过本页链接注册微风网络后遇到节点异常或退款需求，可以找 @XXFF555333 协助退款吗？
    a: 不能。机场塔及 Telegram 账号 @XXFF555333 并非微风网络官方客服，不参与服务商的资金结算、工单处理或服务器维护，也不承担任何退款保证。账户与售后事宜请直接登录微风网络官网工单系统联系官方支持。
---

# 微风网络 — 机场转达商业介绍（第 04 位）

> <strong>透明披露</strong>：本页面为机场塔「机场转达」商业合作介绍页，展示顺序（第 04 位）<strong>不代表客观测速或稳定性排名</strong>。页面仅展示固定代表套餐，不提供任何智能化推荐或动态排序。通过本页链接注册可能为本站带来佣金，机场塔及公开联系账号 <code>@XXFF555333</code> <strong>非微风网络官方客服</strong>，不经手任何交易资金，亦不提供退款保证或长期可用担保。

<BrandOfferCard slug="breezenet" />

## 一、第 04 位商业顺位与“旧 7 元价格冲突”合规披露

在机场塔（<code>https://jichangt.homes</code>）的 13 家固定商业展示序列中，<strong>微风网络（BreezeNet）</strong>固定处于第 04 位。站方首先明确：第 04 位仅代表透明商业合作展示位序，不构成任何意义上的“速度前四名”或“稳定性担保”。

在引导您了解微风网络的套餐入口之前，必须先合规披露一笔站内记录在案的<strong>历史价格冲突台账（<code>risk-events.json</code> 编号 <code>evt-005</code> 与 <code>price-history.json</code> 编号 <code>hist-breezenet-old</code>）</strong>：在部分早期外部摘要或旧帖中，曾流传“微风网络 7 元/月（50GB）”的低价描述；然而依据本次 <code>2026-12-08</code> 核实入库的微风网络详细套餐表，<strong>其现行入门月付已为 27 元/月（乘风 200GB），入门年付为 137 元/年（清风 100GB/月）</strong>。机场塔严格遵循历史隔离准则，将旧 7 元记录标为 <code>historical</code> 历史差异档案，绝不用失效低价误导读者点击注册。

---

## 二、核心资料与全 6 档现行套餐真实成本核算

<InfrastructureSnapshot brand-slug="breezenet" />

上方的 <code>BrandOfferCard</code> 按固定规则从微风网络 <strong>6 档现行结构化套餐</strong> 中固定展示 3 档代表切片（最低月付乘风 27 元、中位月付破风 57 元、年付清风 137 元）。下表依据 <code>data/plans.json</code> 完整列出 6 档现行套餐与 1 档已归档旧记录的真实价格与单位流量成本：

| 套餐名称 | 计费周期 | 标称价格 | 流量额度 | 重置机制 | 折算单 GB 成本 | 现行状态与消费评估 |
|---|---|---:|---:|---|---|---|
| <strong>乘风 (Riding)</strong> | 月付 | ¥27 | 200GB | 每月重置 | ¥0.135 / GB | 现行入门月付，比常见 ¥25/150GB 档多 50GB |
| <strong>破风 (Breaking)</strong> | 月付 | ¥57 | 500GB | 每月重置 | ¥0.114 / GB | 中高用量主力月付，单价步入 1 角 1 分区 |
| <strong>御风 (Mastery)</strong> | 月付 | ¥127 | 1200GB | 每月重置 | <strong>¥0.106 / GB</strong> | 商业前四位中常规月付最低单 GB 成本 |
| <strong>清风 (Breeze)</strong> | 年付 | ¥137 | 100GB/月 | 每月重置 | ¥0.114 / GB | 年付总价 ¥137（折合 ¥11.42/月，年总 1200GB） |
| <strong>信风·不限时</strong> | 一次性付费 | ¥200 | 270GB | 一次性总流量 | ¥0.741 / GB | 标为限量，中小容量不限时备用选择 |
| <strong>长风·不限时</strong> | 一次性付费 | ¥370 | 570GB | 一次性总流量 | ¥0.649 / GB | 标为限量，中大容量不限时备用选择 |
| <em>旧摘要入门记录（已归档）</em> | <em>historical</em> | <em>¥7</em> | <em>50GB</em> | <em>每月重置</em> | <em>¥0.140 / GB</em> | <em>已失效历史差异记录，参见 <code>evt-005</code></em> |

结合站内其他商业品牌横向算账，微风网络的定价结构呈现出以下三点鲜明特征：

1. <strong>中高月流量区间单价优势突出</strong>：乘风（¥27/200GB，¥0.135/GB）、破风（¥57/500GB，¥0.114/GB）到御风（¥127/1200GB，¥0.106/GB），单位流量成本均低于光速云同级月付（¥0.120–¥0.153/GB）与飞猫云月付（¥0.142–¥0.167/GB）。但前提是您的月消耗确实需要 200GB 以上；若每月只用 50GB，花 ¥27 买乘风反而多出冗余支出。
2. <strong>年付清风版总价门槛高于百元档竞品</strong>：清风（¥137/年·100GB/月）虽然单 GB 仅 ¥0.114，但一次性年付现金门槛比光速云轻量版（¥99/年·69GB/月）高 38 元、比星岛梦贴心小包（¥96/年·60GB/月）高 41 元。只有每月刚性流量稳定落在 75–100GB 的老用户，在月付验证稳定后才值得考虑清风年付。
3. <strong>双档一次性包处于中等偏优水平，但仍需警惕未标参数</strong>：信风（¥200/270GB，¥0.741/GB）与长风（¥370/570GB，¥0.649/GB）虽略高于光速云 147 永久套餐（¥0.595/GB），却比暮光不限时包（¥1.199–¥1.460/GB）便宜近半。需要提醒的是，微风网络当前的 <code>deviceLimit</code>（设备并发上限）、<code>trafficMultiplier</code>（流量倍率）与 <code>paymentMethods</code>（支付方式）在档案中均处于未详列状态（<code>null / []</code>），是否含高倍率专线节点必须进面板确认。

---

## 三、已核实优惠码与折扣口径说明

在 <code>data/affiliate-links.json</code> 与 <code>data/brands.json</code> 中，微风网络已录入的核实优惠码为 <strong><code>flat888</code></strong>。目前微风网络全部 6 档套餐的 <code>discountEligible</code> 字段均为 <code>null</code>（尚未记录各档位具体折扣百分比或排除清单）。

请读者在通过本页入口注册并选定套餐后，直接在官方订单结算框内输入 <code>flat888</code> 验证实际应付金额变化；同时<strong>切勿轻信外部网页流传的“7 元专享复活码”“全年 5 折无效优惠码”</strong>，凡未在官方结账界面实时扣减的代码均不可采信。

---

## 四、客户端导入边界：IEPL+VLESS 架构下的待核实细节

在技术架构上，微风网络明确标注采用 <strong>IEPL 专线 + VLESS 协议</strong>（资料记载 2023 年起运营，地区覆盖香港、新加坡、日本、美国，且 7/19 实测图中包含台湾节点）。但在客户端导入政策上，读者购前必须注意一道关键核查边界：

- <strong>第三方订阅政策标记为待核实（<code>unknown</code>）</strong>：在 <code>data/brands.json</code> 与 <code>data/compatibility.json</code> 中，微风网络的 <code>supportsThirdPartySub</code> 为 <code>null</code>，<code>proprietaryClient</code> 为 <code>not_reported</code>，<code>Clash Verge Rev</code>、<code>Shadowrocket</code>、<code>v2rayN</code> 与 <code>singBoxClients</code> 均记为 <code>unknown</code>。
- <strong>为什么有 50 节点 Vless 测速图仍标 <code>unknown</code>？</strong>：虽然 <code>2026-07-19</code> 测速截图由 <code>主端 4.3.3 / 喵速 4.7.0</code> 拉取了 50 条 Vless 节点，证明其服务端在测试时具备标准节点下发能力；但机场塔合规准则严禁将单次测速端拉取行为直接等同于“面向所有新用户长期开放 Clash/Shadowrocket 通用订阅”。有软路由或 Clash/小火箭导入刚需的用户，务必在注册进官网后先检查订阅导出按钮与客服说明，切勿先买年付后发现格式受限。

---

## 五、原始测试证据覆盖说明与真实局限（含异常样本披露）

微风网络虽未进入 2026-08-11 16 机场实测压缩包，但站内归档有 <strong>1 张高密度 50 节点实测截图</strong> 与 <strong>5 条 2026-10-19 文字记录</strong>，完整保留了优点与缺陷：

1. <strong>2026-07-19 傍晚 50 节点实测原图（<code>ev-breezenet-0719</code>）</strong>：拍摄于 <strong>2026-07-19 18:38:20 CST</strong>（<code>evening_pre_peak</code> 傍晚晚高峰前夕），测试工具为 <code>主端 4.3.3 (696) / 喵速 4.7.0</code>（珠海联通 9Gbps 32 线程），显示协议为 <code>Vless</code>，数据状态为 <code>measured / review-required</code>。
   - <strong>高吞吐样本</strong>：香港 01–15 节点录得均值 <strong>468.91–546.20 MB/s</strong>（最高 570–619MB），TLS RTT 为 97–211ms，HTTPS 延迟为 490–1172ms；
   - <strong>如实保留的异常与短板</strong>：同一张图中，<strong>台湾 02 节点出现 0.00 B/s 完全传输中断</strong>（TLS RTT 213ms / HTTPS 1453ms），<strong>日本 05 节点均值暴跌至 8.00 KB/s</strong>，<strong>美国 10 条节点均值仅为 9.90–21.03 MB/s</strong>。可见高带宽实验室环境下香港节点虽强，但非港区域存在明显的单点故障与跨洋落差，且测试后端为珠海联通 9Gbps，不能等同于所有家用宽带 20:00–23:00 CST 晚高峰表现。
2. <strong>2026-10-19 五地区文字记录（<code>user_supplied</code>，非晚高峰）</strong>：<code>data/performance.json</code> 记录香港 <code>25 ms / 546 Mbps</code>、台湾 <code>40 ms / 115 Mbps</code>、新加坡 <code>43 ms / 384 Mbps</code>、日本 <code>54 ms / 131 Mbps</code>、美国 <code>167 ms / 17 Mbps</code>，同样标明非晚高峰且缺少截图与环境参数，仅作辅助参考。
3. <strong>AI 与流媒体解锁边界</strong>：据 <code>data/availability.json</code>，ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 均属于品牌资料自述（<code>vendor_reported</code>），Gemini 标注视节点而定（<code>conditional</code>），缺少独立逐节点解锁截图验证。

---

## 六、「月付试水 → 节点核验 → 备用容灾」三步购买前确认清单

在通过本页入口前往微风网络官网注册下单前，建议严格按以下三步完成购前核对：

1. <strong>第一步：月付试水（核实现行价格与折扣，不找旧 7 元）</strong>
   进入微风网络后台后，确认现行商城最低月付为 <strong>乘风 (Riding) ¥27/月·200GB</strong>（不再寻找已归档的旧 7 元套餐），试填优惠码 <code>flat888</code> 核对最终实付金额并确认支持的支付方式。首次购买严禁直接锁定 ¥137 清风年付或 ¥200–¥370 不限时包。
2. <strong>第二步：节点核验（订阅导入、倍率与台/日/美实地测速）</strong>
   购买月付后先确认控制台是否开放标准 VLESS/Clash/Shadowrocket 订阅导出，以及节点列表是否存在 2x 以上流量倍率或设备在线上限；随后在本地网络 <strong>20:00–23:00 CST 晚高峰</strong> 重点测试除香港之外你实际要用到的台湾、日本、新加坡与美国节点（7/19 截图曾暴露台湾 02 中断与日本 05 限速），并亲自验证 ChatGPT 与流媒体解锁情况。
3. <strong>第三步：备用容灾（建立跨品牌冗余与交叉参考）</strong>
   鉴于微风网络仅有单次 18:38 傍晚快照而缺 21:00–23:00 晚高峰复测，且第三方订阅政策尚未完全书面明示，即使首月大流量表现满意，也建议同时保留一套明确支持第三方订阅的备用节点方案，并前往 [微风网络独立深度评测](/reviews/breezenet/) 与 [微风网络完整档案](/brands/breezenet/) 查阅 50 节点逐区详细数据。

<FaqAccordion :items="[
  { q: '网上看到微风网络有“7元/月 50GB”套餐，为什么转达卡片里显示乘风 27 元起？', a: '现行详细套餐表明确记录微风网络入门月付为乘风（27元/月 200GB）与清风年付（137元/年，100GB/月）。早期旧摘要中的“7元/月 50GB”已被机场塔归入历史价格档案（price-history.json）与冲突台账（risk-events.json evt-005），不再作为现行在售标价。' },
  { q: '微风网络支持导入 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由吗？', a: '需在官网面板先行核实。尽管微风网络档案标明 VLESS 协议，且 2026-07-19 测速图显示主端/喵速拉取了 50 条 Vless 节点，但截至 2026-12-08 品牌资料未在公开文本中写明第三方通用订阅开放政策（supportsThirdPartySub 为 null），兼容性台账标记为 unknown，不可未经核实默认归入 Clash 兼容。' },
  { q: '微风网络 2026-07-19 18:38 实测图里的台湾 02（0.00B）和日本 05（8.00KB）是怎么回事？', a: '在 2026-07-19 18:38:20 CST 珠海联通 9Gbps 32线程 50节点 Vless 实测原图中，香港 01–15 均值跑出 468.91–546.20 MB/s（最高 570–619MB），但同时客观记录了台湾 02 节点传输中断（0.00 B/s）、日本 05 节点均值仅 8.00 KB/s 以及美国 10 节点均速 9.90–21.03 MB/s。机场塔完整保留所有异常样本而不做剔除美化。' },
  { q: '优惠码 flat888 可以保证在清风年付或信风/长风不限时包上打折吗？', a: '不能直接保证。站内档案收录的优惠码为 flat888，但微风网络 6 档套餐的 discountEligible 字段当前均为 null，未明确说明具体折扣比例或适用排除条款。请在官网结账页面输入 flat888 核实实时扣减金额，切勿轻信网传过期优惠码或所谓 7 元复购密令。' },
  { q: '通过本页链接注册微风网络后遇到节点异常或退款需求，可以找 @XXFF555333 协助退款吗？', a: '不能。机场塔及 Telegram 账号 @XXFF555333 并非微风网络官方客服，不参与服务商的资金结算、工单处理或服务器维护，也不承担任何退款保证。账户与售后事宜请直接登录微风网络官网工单系统联系官方支持。' }
]" />
