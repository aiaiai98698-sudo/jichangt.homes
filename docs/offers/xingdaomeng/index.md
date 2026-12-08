---
title: 星岛梦机场转达：固定代表套餐、优惠码与透明注册入口｜机场塔
shortTitle: 星岛梦转达
description: 机场塔「机场转达」商业介绍页（第06位）：星岛梦9档套餐真实单价（含3档不限时包）、2020老牌与1x不限设备特性、优惠码nmw888口径、第三方订阅待核边界与8/11凌晨截图局限。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 星岛梦档案记载 2020 年运营，为什么仍提示需先月付试水且缺晚高峰实测？
    a: “2020 年起运营”属于品牌方提供的背景资料（vendor_reported），代表较早的品牌历史记录，但不等于未来永不停服或晚高峰全速保证。星岛梦在站内仅存 2026-08-11 01:48:13 CST 凌晨单次截图与 2026-10-19 非晚高峰文字表，尚缺 20:00–23:00 CST 晚高峰时间戳截图，因此购前仍应先开 ¥25 超量 150G 月付在本地实测。
  - q: 星岛梦的“永久不限时 100/300/1TB”套餐真的永久不过期、永远不会失联吗？
    a: 不是。这里的“永久不限时”仅属于流量计费周期描述——即购买的 100GB、300GB 或 1000GB 总流量不会在每个月账单日自动清零，用完为止；它绝不构成服务商永久运营或绝不跑路的担保，也不代表机场塔提供任何退款保证。
  - q: 星岛梦支持 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由订阅吗？
    a: 需在官网面板提前核实。星岛梦基础档案中 supportsThirdPartySub 为 null，protocols 文本数组为空（仅 2026-08-11 截图显示测试协议为 Shadowsocks），兼容性矩阵对主流第三方客户端全部标记为 unknown。尽管它标明“不限设备使用”，购买前仍应进后台确认是否直接提供 Clash/Shadowrocket 订阅导出。
  - q: 优惠码 nmw888 对 96 元贴心小包年付和 100/300/600 元不限时套餐都生效吗？
    a: 站内档案收录了优惠码 nmw888，但星岛梦全部 9 档套餐的 discountEligible 字段当前均为 null，未明确说明具体折扣比例及特价/一次性包排除条件。请以官网结账页输入 nmw888 后的实时扣款金额为准，切勿轻信网传失效码。
  - q: 星岛梦与第一主推光速云同样标明 1 倍流量且不限设备，买哪一家更省心？
    a: 若看重 Clash/Shadowrocket 明确支持且希望有更厚实的实拍证据，光速云保有 6 份截图（含三网与解锁细节）且明确记载支持第三方订阅；若您看重韩国/东南亚地区标签或希望在 ¥100–¥600 区间选择 100GB/300GB/1TB 多档不限时备用流量包，星岛梦提供了更细化的不限时梯度（其中 1TB 档单价 ¥0.600/GB 接近光速云 147 套餐 ¥0.595/GB）。
---

# 星岛梦 — 机场转达商业介绍（第 06 位）

> <strong>透明披露</strong>：本页面为机场塔「机场转达」商业合作介绍页，展示顺序（第 06 位）<strong>不代表客观测速或稳定性排名</strong>。页面仅展示固定代表套餐，不提供任何智能化推荐或动态排序。通过本页链接注册可能为本站带来佣金，机场塔及公开联系账号 <code>@XXFF555333</code> <strong>非星岛梦官方客服</strong>，不经手任何充值资金，亦不提供退款保证或长期可用担保。

<BrandOfferCard slug="xingdaomeng" />

## 一、第 06 位商业顺位说明与 2020 老牌档案边界

在机场塔（<code>https://jichangt.homes</code>）确立的 13 家固定商业推荐顺序中，<strong>星岛梦（Xingdaomeng）</strong>位列第 06 位。站方首先明确：第 06 位仅为商业合作展示位序，不代表任何客观性能排行。

在站内全部商业序列品牌中，星岛梦与第 01 位光速云是目前唯二在公开资料中记载自 <strong>2020 年起运营</strong> 的早期档案品牌，且同时标有 <strong>IEPL 专线</strong>、<strong>1 倍流量倍率（<code>1x</code>）</strong> 与 <strong>不限设备使用</strong> 三项高辨识度特征，地区标签还覆盖香港、台湾、日本、美国、新加坡以及韩国和东南亚。不过，按照机场塔实证编辑准则，2020 年份属厂商资料自述（<code>vendor_reported</code>），且星岛梦在站内的实测图数量、协议明示度上仍有留白，读者切勿仅凭“2020 老牌”四个字就直接跳过验证环节。

---

## 二、核心资料与全 9 档套餐真实成本核算

<InfrastructureSnapshot brand-slug="xingdaomeng" />

上方的 <code>BrandOfferCard</code> 按固定零智能化规则，从星岛梦共计 <strong>9 档在售结构化套餐</strong> 中固定展示 3 档代表切片（最低月付超量 150G ¥25、中位月付闪光 500G ¥70 与年付贴心小包 ¥96）。下表依据 <code>data/plans.json</code> 完整核算出星岛梦全部 9 档套餐的费用结构与真实单 GB 成本：

| 套餐名称 | 计费周期 | 标称价格 | 流量额度 | 重置机制 | 折算单 GB 成本 | 定位与消费核算提示 |
|---|---|---:|---:|---|---|---|
| <strong>星岛梦·超量150G</strong> | 月付 | ¥25 | 150GB | 每月重置 | ¥0.167 / GB | <strong>推荐首月试水起步档</strong>，门槛低 |
| <strong>星岛梦·进阶300G</strong> | 月付 | ¥50 | 300GB | 每月重置 | ¥0.167 / GB | 与 150G 档单价相同，无升档单价优惠 |
| <strong>星岛梦·闪光500G</strong> | 月付 | ¥70 | 500GB | 每月重置 | ¥0.140 / GB | 中高用量甜点，单价开始明显回落 |
| <strong>星岛梦·旗舰1T版</strong> | 月付 | ¥130 | 1000GB | 每月重置 | <strong>¥0.130 / GB</strong> | 大流量主力月付，单 GB 成本全系月付最低 |
| <strong>星岛梦·定制套餐</strong> | 月付 | ¥680 | 500GB | 每月重置 | ¥1.360 / GB | 含定制属性，具体独享条件需与客服确认 |
| <strong>星岛梦·贴心小包</strong> | 年付 | ¥96 | 60GB/月 | 每月重置 | ¥0.133 / GB | 一次性付 ¥96（折合 ¥8.00/月，年总 720GB） |
| <strong>星岛梦·永久不限时100</strong> | 一次性付费 | ¥100 | 100GB | 一次性总流量 | ¥1.000 / GB | 标为限量；“永久”指流量不过期而非永不倒闭 |
| <strong>星岛梦·永久不限时300</strong> | 一次性付费 | ¥300 | 300GB | 一次性总流量 | ¥1.000 / GB | 标为限量，单价未低于 100G 档（仍为 1 元/G） |
| <strong>星岛梦·永久不限时1TB</strong> | 一次性付费 | ¥600 | 1000GB | 一次性总流量 | <strong>¥0.600 / GB</strong> | 标为限量，1TB 档单价追平光速云 147 套餐 |

这组定价表里藏着三个消费者必须算明白的经济规律：

1. <strong>300G 月付无单价折让，500G 才是降价拐点</strong>：超量 150G（¥25）与进阶 300G（¥50）折算同样是 ¥0.167/GB；只有月需求超过 350GB 选择闪光 500G（¥70，¥0.140/GB）或旗舰 1T 版（¥130，¥0.130/GB），才会享受到阶梯单价下降。
2. <strong>¥96 年付贴心小包与 1x 不限设备组合</strong>：¥96/年（折合 ¥8/月·60GB）在百元内年付市场具有较好总价控制力（低于暮光 ¥109/70GB，接近光速云 ¥99/69GB），且全节点标注 <strong>1 倍流量（1x）</strong> 与 <strong>不限设备使用</strong>，不会像部分高倍率机场那样看几小时高清视频就把 60GB 扣除成双倍消耗。但同时需注意，星岛梦的 <code>paymentMethods</code>（支付方式）与 <code>nominalBandwidth</code>（单节点带宽上限）在基础档案中为 <code>[] / null</code>，需进官网确认。
3. <strong>三档不限时包的单价分化显著</strong>：100GB（¥100）与 300GB（¥300）单价同为 ¥1.000/GB，适合小预算短期留存备用；只有购买到 ¥600/1TB 档，单价才降至 ¥0.600/GB（与光速云 ¥147/247GB 的 ¥0.595/GB 几乎齐平，且总预算少于暮光 ¥959/800GB）。但一次性掏出 ¥600 的沉没资金风险不容忽视，切忌在未做个人实测前直接下单大额一次性包。

---

## 三、已核实优惠码与折扣口径说明

在 <code>data/affiliate-links.json</code> 与 <code>data/brands.json</code> 中，星岛梦已录入的核实优惠码为 <strong><code>nmw888</code></strong>。需要如实说明的是，<code>data/plans.json</code> 内星岛梦全部 9 档套餐的 <code>discountEligible</code> 字段目前均为 <code>null</code>——即原始资料未明确说明 <code>nmw888</code> 的具体折扣比例，也未标明 ¥96 年付贴心小包或三档一次性不限时包是否排除在折扣之外。

读者在官网结账页务必亲自输入 <code>nmw888</code> 查看订单应付金额是否发生变化；同时<strong>切勿轻信第三方网站、过时帖子中流传的所谓“星岛梦 5 折内部代码”等网传失效码</strong>，以免遭遇失效代码或非官方充值欺诈。

---

## 四、客户端导入边界：虽不限设备但第三方订阅政策待核

虽然星岛梦以“不限设备使用”著称，但在客户端技术规格上，读者购前必须正视一项重要的公开留白：

- <strong>第三方订阅政策标记为 <code>unknown</code>（<code>supportsThirdPartySub: null</code>）</strong>：依据 <code>data/brands.json</code> 与 <code>data/compatibility.json</code>，星岛梦基础文字档案没有明确写出是否开放 Clash/Shadowrocket 第三方通用订阅链接，<code>proprietaryClient</code> 标为 <code>not_reported</code>，<code>Clash Verge Rev</code>、<code>Shadowrocket</code>、<code>v2rayN</code> 与 <code>singBoxClients</code> 均处于 <strong><code>unknown</code></strong> 状态，且 <code>protocols</code> 数组在文字档案中为空（<code>[]</code>）。
- <strong>与实测截图的交叉线索</strong>：在 <code>2026-08-11</code> 截图档案中，<code>MAI-TEST-BOT</code> 测试工具成功跑测了星岛梦的 <code>Shadowsocks</code> 节点，这说明其底层当时存在可被测试端识别的 Shadowsocks 节点形态。但“测速工具曾跑通”不等于“当前官网商城对全部套餐开放标准 Clash YAML 或 Shadowrocket 订阅导出”。如果您计划把账号挂在 <strong>OpenWrt 软路由（OpenClash/Nikki）</strong> 或多台终端的 Clash Verge Rev 上使用“不限设备”红利，购买前务必先注册进入官网后台，确认订阅中心是否提供对应的第三方导入链接。

---

## 五、原始测试证据覆盖说明与真实局限

星岛梦在机场塔站内共归档有 <strong>1 张原始测试截图</strong> 与 <strong>5 条 2026-10-19 文字记录</strong>，其观测时段与信息局限必须清晰披露：

1. <strong>2026-08-11 凌晨单日快照（<code>ev-xingdaomeng-0811</code>）</strong>：该截图拍摄于 <strong>2026-08-11 01:48:13 CST</strong>（<code>early_morning</code> 凌晨时段），由 <code>MAI-TEST-BOT 2.0.0-dev</code> 测试 <code>Shadowsocks</code> 节点（数据状态 <code>measured / review-required</code>）。图内如实保留延迟、吞吐及异常样本，但凌晨 01:48 属于国内家庭宽带与国际出口的最低负载窗口，<strong>绝对不能直接外推为 20:00–23:00 CST 晚高峰的抗拥塞成绩</strong>；此外，该图未测试 AI 或流媒体解锁，亦无原始机读 CSV/JSON 文件。
2. <strong>2026-10-19 五地区文字记录（<code>user_supplied</code>，非晚高峰）</strong>：<code>data/performance.json</code> 收录了星岛梦五地区非晚高峰文字参考：香港延迟 <code>27 ms</code> / 下载 <code>504 Mbps</code>、台湾 <code>41 ms</code> / <code>103 Mbps</code>、新加坡 <code>44 ms</code> / <code>411 Mbps</code>、日本 <code>57 ms</code> / <code>136 Mbps</code>、美国 <code>177 ms</code> / <code>18 Mbps</code>。由于原文明确标注非晚高峰且缺少截图和运营商环境参数，只能作为亚太/北美闲时延迟梯度参照。
3. <strong>AI 与流媒体解锁状态</strong>：据 <code>data/availability.json</code>，星岛梦对 ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 均属品牌资料自述支持（<code>vendor_reported</code>），Gemini 标注视节点而定（<code>conditional</code>），站内暂无独立逐节点解锁截图验证。

---

## 六、「月付试水 → 节点核验 → 备用容灾」三步购买前确认清单

在通过本页透明注册入口前往星岛梦官网下单前，建议按以下三步把关：

1. <strong>第一步：月付试水（核清订阅政策后选 ¥25 超量 150G）</strong>
   注册进入星岛梦官网后台后，先看两项核心信息：支付渠道是否可用、订阅中心是否支持导出 Clash/Shadowrocket 链接。确认后首次购买仅选 <strong>星岛梦·超量150G（¥25/月）</strong> 单月试水，并在结账页测试优惠码 <code>nmw888</code> 实际折扣。切勿在未验证晚高峰与协议前直接购入 ¥96 年付或 ¥300/¥600 不限时包。
2. <strong>第二步：节点核验（20:00–23:00 晚高峰复测＋1x 与直连规则核对）</strong>
   因为现有截图拍于凌晨 01:48、文字表属非晚高峰，买下首月套餐后必须在本地运营商 <strong>20:00–23:00 CST 晚高峰</strong> 连续实测香港、台湾、日本、新加坡、美国及韩国/东南亚节点的真实起播与丢包情况；同时核查节点实际是否严格按 1x 计费、国内直连（DIRECT）规则是否生效（防止多设备同时挂机时系统更新偷跑流量），并亲自实测 ChatGPT / Gemini / Netflix 解锁状态。
3. <strong>第三步：备用容灾（善用小额备胎，拒绝单线押注）</strong>
   确认星岛梦适合你的家庭多终端场景后，如果要考虑它的不限时包作为备用容灾通道，更推荐先从小额 ¥100/100GB 起步或与其他品牌做双线搭配，不要把全部日常工作流量单押在一款产品上。更多多品牌横向算账与细节，可前往 [星岛梦独立深度评测](/reviews/xingdaomeng/) 与 [星岛梦完整档案](/brands/xingdaomeng/) 查阅。

<FaqAccordion :items="[
  { q: '星岛梦档案记载 2020 年运营，为什么仍提示需先月付试水且缺晚高峰实测？', a: '“2020 年起运营”属于品牌方提供的背景资料（vendor_reported），代表较早的品牌历史记录，但不等于未来永不停服或晚高峰全速保证。星岛梦在站内仅存 2026-08-11 01:48:13 CST 凌晨单次截图与 2026-10-19 非晚高峰文字表，尚缺 20:00–23:00 CST 晚高峰时间戳截图，因此购前仍应先开 ¥25 超量 150G 月付在本地实测。' },
  { q: '星岛梦的“永久不限时 100/300/1TB”套餐真的永久不过期、永远不会失联吗？', a: '不是。这里的“永久不限时”仅属于流量计费周期描述——即购买的 100GB、300GB 或 1000GB 总流量不会在每个月账单日自动清零，用完为止；它绝不构成服务商永久运营或绝不跑路的担保，也不代表机场塔提供任何退款保证。' },
  { q: '星岛梦支持 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由订阅吗？', a: '需在官网面板提前核实。星岛梦基础档案中 supportsThirdPartySub 为 null，protocols 文本数组为空（仅 2026-08-11 截图显示测试协议为 Shadowsocks），兼容性矩阵对主流第三方客户端全部标记为 unknown。尽管它标明“不限设备使用”，购买前仍应进后台确认是否直接提供 Clash/Shadowrocket 订阅导出。' },
  { q: '优惠码 nmw888 对 96 元贴心小包年付和 100/300/600 元不限时套餐都生效吗？', a: '站内档案收录了优惠码 nmw888，但星岛梦全部 9 档套餐的 discountEligible 字段当前均为 null，未明确说明具体折扣比例及特价/一次性包排除条件。请以官网结账页输入 nmw888 后的实时扣款金额为准，切勿轻信网传失效码。' },
  { q: '星岛梦与第一主推光速云同样标明 1 倍流量且不限设备，买哪一家更省心？', a: '若看重 Clash/Shadowrocket 明确支持且希望有更厚实的实拍证据，光速云保有 6 份截图（含三网与解锁细节）且明确记载支持第三方订阅；若您看重韩国/东南亚地区标签或希望在 ¥100–¥600 区间选择 100GB/300GB/1TB 多档不限时备用流量包，星岛梦提供了更细化的不限时梯度（其中 1TB 档单价 ¥0.600/GB 接近光速云 147 套餐 ¥0.595/GB）。' }
]" />
