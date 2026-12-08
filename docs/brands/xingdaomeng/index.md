---
title: 星岛梦机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 星岛梦档案
description: "星岛梦（Xingdaomeng）完整品牌档案：实体编号 #06、商业展示第 06 位、2020 年运营记载、IEPL 专线 1 倍流量不限设备、9 档全周期含 3 档不限时包及 8/11 凌晨测速截图核验。"
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 星岛梦资料写的“1倍流量、不限设备”，在第三方客户端上是否可以直接用 Clash 导入？
    a: 不可默认归入 Clash 兼容。虽然品牌资料记载“不限设备使用”与“1x 流量倍率”，但 data/brands.json 与 data/compatibility.json 均显示其未明确当前第三方订阅开放政策，proprietaryClient 记为 not_reported，Clash Verge Rev、Shadowrocket、v2rayN 与 singBoxClients 均记为 unknown。需注册登录官网确认实际订阅下发形式。
  - q: 星岛梦的 2026-08-11 截图和 2026-10-19 文字表能否反映晚高峰稳定度？
    a: 都不能。2026-08-11 原始截图（ev-xingdaomeng-0811）明确拍摄于凌晨 01:48:13 CST（early_morning），2026-10-19 文字记录则明确标注非晚高峰（non_peak_hours）。截至 2026-12-08，站内尚无星岛梦在 20:00–23:00 CST 晚高峰时段的实测截图。
  - q: 星岛梦贴心小包 ¥96/年（60GB/月）和三档永久不限时包怎么选？
    a: 贴心小包年付 ¥96 折合 ¥8.00/月、单价约 ¥0.133/GB，低于光速云 ¥99 年付的总价但每月少 9GB；而永久不限时 100/300/1TB 包单价为 ¥0.600–¥1.000/GB，标为 limited 状态，只适合低频备用容灾。初次试水仍建议优先选择 ¥25 超量 150G 月付验证本地网络后再考虑年付。
  - q: 星岛梦的“永久不限时”套餐是否表示服务器永久不会停运或提供退款保证？
    a: 不是。“永久不限时”仅描述所购 100GB、300GB 或 1000GB 一次性总流量不会按自然月清零，绝不构成对服务商永不停止运营的担保；本站及关联账号 @XXFF555333 非星岛梦官方客服，亦不提供任何退款保证。
---

# 星岛梦（Xingdaomeng）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：<strong>星岛梦（Xingdaomeng）</strong>在机场塔（<code>jichangt.homes</code>）原始总库中实体编号为 <strong>#06</strong>，位列 13 家商业推荐序列 <strong>商业展示第 06 位</strong>，当前状态为 <code>active_record</code>。品牌资料记载自 <strong>2020 年</strong> 起运营，核心特征为「IEPL 专线 / 1 倍流量不限设备 / 9 档完整套餐含 3 档不限时包 / 覆盖香港、台湾、日本、美国、新加坡、韩国与东南亚」。站内保留 1 张 2026-08-11 凌晨测速截图与 1 组 2026-10-19 非晚高峰文字表，同时明确标注协议未详列与第三方订阅政策未公开等边界。

<InfrastructureSnapshot brand-slug="xingdaomeng" />

## 一、基础实体属性、多地区覆盖与客户端边界

在机场塔的实体隔离体系中，#01 至 #13 商业序列仅决定「机场转达」目录的固定展示位次，绝不代表第 06 位在速率或解锁上强于第 07–33 号品牌（包括非顶部商业库品牌与 4 家 <code>historical</code> 历史归档品牌）。同时需要明确，机场塔及公开联络账号 Telegram <code>@XXFF555333</code> <strong>非星岛梦官方客服</strong>，不经手任何用户资金、订阅修改或退款请求。

<table>
  <thead>
    <tr>
      <th>实体审计维度</th>
      <th>档案核验记录</th>
      <th>来源分类与审计备注</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>实体编号 / 商业顺位</strong></td>
      <td><code>#06</code> / 商业展示第 06 位</td>
      <td>商业顺位与客观评测排序物理隔离</td>
    </tr>
    <tr>
      <td><strong>运营年份记载</strong></td>
      <td>2020 年（<code>operationStatus: active_record</code>）</td>
      <td><code>vendor_reported</code> / 与光速云同为 2020 年早年运营记载</td>
    </tr>
    <tr>
      <td><strong>标称线路与地区</strong></td>
      <td>IEPL 专线 · 香港、台湾、日本、美国、新加坡、韩国、东南亚</td>
      <td><code>vendor_reported</code>；亚太近邻与东南亚覆盖较完整</td>
    </tr>
    <tr>
      <td><strong>公开协议与实拍对照</strong></td>
      <td>原文未明确标注（<code>protocols: []</code>）；8/11 截图显示 Shadowsocks</td>
      <td>实际订阅中是否同时提供 VLESS/Trojan 节点待后台核实</td>
    </tr>
    <tr>
      <td><strong>设备数、倍率与支付</strong></td>
      <td>不限设备使用 · 流量倍率 <code>1x</code> · 支付方式未详列</td>
      <td><code>vendor_reported</code>；1x 倍率有助于避免高倍扣费损耗</td>
    </tr>
    <tr>
      <td><strong>资料记载优惠码</strong></td>
      <td><code>nmw888</code></td>
      <td><code>user_supplied</code>；减免比例与年付/不限时包适用性以结账为准</td>
    </tr>
  </tbody>
</table>

在客户端兼容性审查中，星岛梦与 [暮光加速](/brands/twilight/)、[微风网络](/brands/breezenet/) 属于同一信息边界类型：依据 <code>data/compatibility.json</code> 台账，其 <code>proprietaryClient</code> 标记为 <code>not_reported</code>，<code>supportsThirdPartySub</code> 为 <code>null</code>，而 [Clash Verge Rev](/clients/clash-verge-rev/)、[Shadowrocket](/clients/shadowrocket/)、[v2rayN](/clients/v2rayn/) 与 <code>singBoxClients</code> 四项全部标为 <code>unknown</code>。尽管「不限设备使用」的特征在多终端家庭或工作室场景下十分实用，但 <strong>资料未明确当前第三方订阅开放政策，不可默认归入 Clash 兼容</strong>。计划导入 [OpenClash](/clients/openclash/)、[Nikki](/clients/nikki/) 或桌面端 Mihomo 客户端的用户，应在购买前先注册进入控制面板核实订阅链接格式。

## 二、九档结构化套餐清单与单位成本核算

星岛梦在 <code>data/plans.json</code> 中收录了完整的 9 档套餐（<code>hasFullPlanTable: true</code>），覆盖 5 档月付、1 档年付及 3 档标注为 <code>limited</code> 的永久不限时流量包：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 单位流量成本 | 数据状态 |
|---|---|---:|---:|---|---:|---|
| <strong>星岛梦·超量150G</strong> | 月付 | ¥25.0 | 150.0GB | 每月重置 | ¥0.167 / GB | <code>active_record</code> |
| <strong>星岛梦·进阶300G</strong> | 月付 | ¥50.0 | 300.0GB | 每月重置 | ¥0.167 / GB | <code>active_record</code> |
| <strong>星岛梦·闪光500G</strong> | 月付 | ¥70.0 | 500.0GB | 每月重置 | ¥0.140 / GB | <code>active_record</code> |
| <strong>星岛梦·旗舰1T版</strong> | 月付 | ¥130.0 | 1000.0GB | 每月重置 | <strong>¥0.130 / GB</strong> | <code>active_record</code> |
| <strong>星岛梦·定制套餐</strong> | 月付 | ¥680.0 | 500.0GB | 每月重置 | ¥1.360 / GB | <code>active_record</code> |
| <strong>星岛梦·贴心小包</strong> | 年付 | ¥96.0 | 60.0GB | 每月重置 | ¥0.133 / GB | <code>active_record</code> |
| <strong>星岛梦·永久不限时100</strong> | 一次性付费 | ¥100.0 | 100.0GB | 一次性总流量 | ¥1.000 / GB | <code>limited</code> |
| <strong>星岛梦·永久不限时300</strong> | 一次性付费 | ¥300.0 | 300.0GB | 一次性总流量 | ¥1.000 / GB | <code>limited</code> |
| <strong>星岛梦·永久不限时1TB</strong> | 一次性付费 | ¥600.0 | 1000.0GB | 一次性总流量 | ¥0.600 / GB | <code>limited</code> |

核算上述九档价格表可见：在常规月付区间，150G 与 300G 两档保持 ¥0.167/GB 的线性单价，从闪光 500G（¥0.140/GB）至旗舰 1T 版（¥0.130/GB）开始提供批量折让。在年付入门段，星岛梦·贴心小包（¥96/年·60GB/月）折合每月 ¥8.00、单价 ¥0.133/GB，与第 10 位 [U1S1](/brands/u1s1/) 年付处于相近价位段，但对比同为 2020 年运营记载的 [光速云轻量版](/brands/guangsuyun/)（¥99/年·69GB/月，单价 ¥0.120/GB），星岛梦年付总价便宜 3 元而每月少 9GB。在一次性不限时系列中，星岛梦提供了从 ¥100/100GB 到 ¥600/1000GB 的三档阶梯选择，起购门槛（¥100）低于光速云（¥147/247GB）与暮光加速（¥219/150GB），但单位成本（¥1.000/GB 起）显著高于月付，仅建议作为备用容灾通道。经查询 <code>data/price-history.json</code> 与 <code>data/risk-events.json</code>，星岛梦当前无历史价格冲突记录。

## 2026-10-19 非晚高峰历史文字记录

在 <code>data/performance.json</code> 中，星岛梦保存了 2026-10-19 五地区文字汇总数据（<code>non_peak_hours / user_supplied</code>）：香港 27ms / 504Mbps、台湾 41ms / 103Mbps、新加坡 44ms / 411Mbps、日本 57ms / 136Mbps、美国 177ms / 18Mbps。因缺失原始测试图、并发数及运营商标识，此组数据只反映非晚高峰时段的文字记录，不能用作晚高峰或跨品牌排序依据。

<PerformanceMonitoringChart brand-slug="xingdaomeng" />

## 原始测速与解锁截图证据

星岛梦在 <code>data/evidence.json</code> 中归档有 1 张 2026-08-11 批次原始截图（<code>ev-xingdaomeng-0811</code>，原文件 <code>星岛梦-节点测速实测.png</code>）。图内打印测试时间为 <code>2026-08-11 01:48:13+08:00</code>，属于 <strong>凌晨非晚高峰时段（<code>early_morning</code>）</strong>，采用 <code>MAI-TEST-BOT 2.0.0-dev</code>（珠海联通 5Gbps 32 线程）测试 Shadowsocks 协议节点，状态标记为 <code>measured / review-required</code>。该图如实保留了延迟、吞吐、UDP/NAT 字段与异常样本，但凌晨时段公网与专线负载普遍低于晚高峰，且截图未测试流媒体或 AI 解锁，亦无原始 CSV/JSON。

<EvidenceLightbox brand-slug="xingdaomeng" />

## 三、AI 与流媒体资料可用性边界

根据 <code>data/availability.json</code> 记录，星岛梦在 ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 栏位均为 <code>vendor_reported</code>，Gemini 为 <code>conditional</code>（视节点而定），备注明确说明「缺少机场塔独立逐节点解锁截图验证」。在无独立解锁实拍图核验前，实际网页端风控及 YouTube 送中情况需通过月付试水自行检测。

<ServiceAvailabilityMatrix brand-slug="xingdaomeng" />

## 四、风险提示、替代路径与关联入口

购买星岛梦前应重点注意以下三项边界：第一，公开协议与第三方订阅支持政策尚不明确，依赖 Clash 或软路由的用户须先核验面板订阅类型；第二，站内唯一截图为凌晨 01:48 CST 样本，缺乏 20:00–23:00 CST 晚高峰实测图与跨省三网对照；第三，缺少独立流媒体与 AI 解锁截图。若您需要明确的双端第三方订阅支持与多省三网实拍参考，可优先对照 [光速云档案](/brands/guangsuyun/)；若关注夜间晚高峰原始测速图且预算更低，可查看 [极连云档案](/brands/jilianyun/)（含 22:46 CST 截图）或非顶部商业库的 [无忧链接档案](/brands/wuyou/)。

- [阅读 星岛梦 独立深度评测文章](/reviews/xingdaomeng/)
- [进入「机场转达」星岛梦 商业介绍页](/offers/xingdaomeng/)
- [前往客观价格排行榜](/pricing/ranking/) 与 [品牌横向比较工具](/tools/#brand-compare)
- [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="星岛梦"
  brand-slug="xingdaomeng"
  register-url="https://guangs.xingdaomeng.com/#/?code=1TynBYnR"
  :coupons="['nmw888']"
  review-url="/reviews/xingdaomeng/"
  note="核实第三方订阅格式后再用 ¥25 超量 150G 月付验证晚高峰表现；@XXFF555333 非官方客服。"
/>

<FaqAccordion :items="[
  { q: '星岛梦资料写的“1倍流量、不限设备”，在第三方客户端上是否可以直接用 Clash 导入？', a: '不可默认归入 Clash 兼容。虽然品牌资料记载“不限设备使用”与“1x 流量倍率”，但 data/brands.json 与 data/compatibility.json 均显示其未明确当前第三方订阅开放政策，proprietaryClient 记为 not_reported，Clash Verge Rev、Shadowrocket、v2rayN 与 singBoxClients 均记为 unknown。需注册登录官网确认实际订阅下发形式。' },
  { q: '星岛梦的 2026-08-11 截图和 2026-10-19 文字表能否反映晚高峰稳定度？', a: '都不能。2026-08-11 原始截图（ev-xingdaomeng-0811）明确拍摄于凌晨 01:48:13 CST（early_morning），2026-10-19 文字记录则明确标注非晚高峰（non_peak_hours）。截至 2026-12-08，站内尚无星岛梦在 20:00–23:00 CST 晚高峰时段的实测截图。' },
  { q: '星岛梦贴心小包 ¥96/年（60GB/月）和三档永久不限时包怎么选？', a: '贴心小包年付 ¥96 折合 ¥8.00/月、单价约 ¥0.133/GB，低于光速云 ¥99 年付的总价但每月少 9GB；而永久不限时 100/300/1TB 包单价为 ¥0.600–¥1.000/GB，标为 limited 状态，只适合低频备用容灾。初次试水仍建议优先选择 ¥25 超量 150G 月付验证本地网络后再考虑年付。' },
  { q: '星岛梦的“永久不限时”套餐是否表示服务器永久不会停运或提供退款保证？', a: '不是。“永久不限时”仅描述所购 100GB、300GB 或 1000GB 一次性总流量不会按自然月清零，绝不构成对服务商永不停止运营的担保；本站及关联账号 @XXFF555333 非星岛梦官方客服，亦不提供任何退款保证。' }
]" />
