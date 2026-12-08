---
title: 光速云机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 光速云档案
description: "光速云（Guangsuyun）完整品牌档案：实体编号 #01、商业推荐第 01 位（第一商业主推）、2020 年运营记载、7 档全周期套餐、IEPL/IPLC 与 VLESS/SS/AnyTLS 协议核验、6 张实测截图及 AI 流媒体可用性边界。"
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 光速云在机场塔的编号与商业顺位有什么区别？第 01 位是否代表网速全网第一？
    a: "光速云在机场塔原始总库中编号为 #01，在商业展示序列中位列第 01 位（第一商业主推）。商业顺位仅反映透明推广合作排序，绝不代表客观测速、延迟或稳定性排名第一；站内价格榜单与实测截图档案均与商业顺位物理隔离，光速云暴露的河北联通高延迟、新加坡/台湾 YouTube 送中及美国 02 故障样本均如实披露。"
  - q: 光速云 99 元轻量版和 147 元致敬斯诺克永久套餐可以使用优惠码 AMM 吗？
    a: 不适用。根据 data/plans.json 核验记录，光速云·轻量版（年付 ¥99，每月 69GB）与光速云·致敬斯诺克147永久套餐（一次性 ¥147，247GB 总流量）均明确标记为 discountEligible 为 false，不参与优惠码 AMM 或常规多周期折扣；其余常规周期套餐的具体减免以官网结账页面实付计算为准。
  - q: 147 元致敬斯诺克永久套餐中的“不过期/永久”是否代表服务商永远不停止运营？
    a: 不是。此处的“一次性（原文：不过期）”仅指 247GB 流量额度本身不按自然月清零、用完为止，既非每月重置 247GB，也不构成对服务商长期持续运营或永不跑路的保证。按总流量折算每 GB 成本约 ¥0.595，高于常规月付档位，更适合低频备用而非高流量日常消耗。
  - q: 为什么光速云资料主标 VLESS，但实测截图里却出现 Shadowsocks 和 AnyTLS？
    a: 品牌基础资料记载公开协议为 VLESS，但站内归档的 2026-08-11 MAI-TEST-BOT 截图与 2026-08-19 62 节点三网 MiaoKo 截图显示 Shadowsocks 节点，70 节点珠海联通截图则同时包含 VLESS 与 AnyTLS 节点。因此使用 Clash Verge Rev、Shadowrocket 或 v2rayN 导入第三方订阅时，建议升级至近期内核以兼容多协议下发。
  - q: 光速云目前是否已有明确时间戳落在晚高峰（20:00–23:00 CST）的实测截图？
    a: 截至 2026-12-08 尚无确认。2026-08-11 截图拍摄时间为 14:32:56 CST，2026-10-19 五地区文字表原文标注非晚高峰，5 张 MiaoKo 截图则未在图片内打印测试时间（仅有 2026-08-19 文件修改时间）。因此站内如实标注缺失明确晚高峰时间戳截图，建议新用户先用 ¥25 月付极速版自行在晚高峰实测本地宽带表现。
---

# 光速云（Guangsuyun）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：<strong>光速云（Guangsuyun）</strong>在机场塔（<code>jichangt.homes</code>）原始总库中实体编号为 <strong>#01</strong>，在 13 家固定商业推荐序列中位列 <strong>商业展示第 01 位（第一商业主推）</strong>，运营状态为 <code>active_record</code>。品牌资料记载自 <strong>2020 年</strong> 起运营，核心档案特征为「老牌综合型机场 / 7 档全周期套餐 / IEPL 与 IPLC 资料 / 自研与第三方订阅双支持」。本站依据 <strong>Signal Tower</strong> 实体隔离准则，将所有字段严格拆分为厂商披露（<code>vendor_reported</code>）、用户提供记录（<code>user_supplied</code>）与实测采样（<code>measured</code>），绝不将商业第一顺位等同于客观性能最优，亦不提供任何在线率百分比担保或退款承诺。

<InfrastructureSnapshot brand-slug="guangsuyun" />

## 一、实体识别、商业隔离边界与客户端兼容体系

在机场塔现行 33 家品牌数据库中，实体编号遵循建档序号（#01 光速云至 #33 边缘节点），其中仅 #01 至 #13 纳入固定商业展示序列（01 光速云 → 02 暮光加速 → 03 飞猫云 → 04 微风网络 → 05 大佬云 → 06 星岛梦 → 07 极连云 → 08 速界 → 09 隐形人 → 10 U1S1 → 11 唯兔云 → 12 光年梯 → 13 快狸），其余 16 家非顶部商业现役品牌（如小明 Cloud、二猫云、无忧链接等）与 4 家 <code>historical</code> 历史归档品牌（宇宙云、灵动云、浪网、边缘节点）均在独立客观库中按同等技术口径审计。光速云虽为本站第一商业主推，但站内公开联络渠道 Telegram <code>@XXFF555333</code> <strong>非光速云官方客服</strong>，不经手任何充值款项或后台售后工单。

<table>
  <thead>
    <tr>
      <th>实体审计维度</th>
      <th>档案核验记录</th>
      <th>来源分类与限制说明</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>实体编号 / 商业顺位</strong></td>
      <td><code>#01</code> / 商业展示第 01 位（<code>isPrimaryCommercial: true</code>）</td>
      <td>站点目录配置；商业顺位不作为速度或稳定性客观排名</td>
    </tr>
    <tr>
      <td><strong>运营年份记载</strong></td>
      <td>2020 年（<code>operationStatus: active_record</code>）</td>
      <td><code>vendor_reported</code> / 品牌资料自述起始年份，非工商连续账单审计</td>
    </tr>
    <tr>
      <td><strong>标称线路与带宽</strong></td>
      <td>IEPL 专线 / 企业级内网专线 / IPLC（部分套餐）；单节点最高 2.5Gbps</td>
      <td><code>vendor_reported</code>；2.5Gbps 为单节点标称上限，非家用宽带保底速率</td>
    </tr>
    <tr>
      <td><strong>协议与节点覆盖</strong></td>
      <td>公开标明 VLESS；截图另见 Shadowsocks 与 AnyTLS；香港×20、台湾×5、日本×10、新加坡×10、美国×10、马来西亚×2 及英法德土泰巴</td>
      <td>多协议跨批次演进；62/70 节点实拍图已验证上述多国节点基数</td>
    </tr>
    <tr>
      <td><strong>设备数与流量倍率</strong></td>
      <td>不限设备（部分套餐） · 流量倍率 <code>1x</code></td>
      <td><code>vendor_reported</code>；具体各档位并发终端细节以官方面板为准</td>
    </tr>
    <tr>
      <td><strong>支付方式与优惠码</strong></td>
      <td>支付宝 / 微信 / USDT · 优惠码 <code>AMM</code></td>
      <td><code>user_supplied</code>；轻量版与 147 永久套餐已标明不参与折扣</td>
    </tr>
  </tbody>
</table>

在客户端兼容性方面，依据 <code>data/compatibility.json</code> 台账，光速云属于站内少数明确记载「自研专属客户端 + 第三方订阅双支持」的实体。其官方资料确认支持 <strong>Clash</strong> 与 <strong>Shadowrocket</strong> 订阅导出，其中 [Clash Verge Rev](/clients/clash-verge-rev/)、[Shadowrocket](/clients/shadowrocket/) 与 [v2rayN](/clients/v2rayn/) 均标记为厂商披露支持（<code>vendor_reported_supported</code>），<code>sing-box</code> 生态客户端（如 [sing-box](/clients/sing-box/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)）标记为有条件兼容订阅格式（<code>conditional_sub_format</code>）。由于实测截图同时出现 Shadowsocks、VLESS 与 AnyTLS 协议形态，若使用第三方客户端导入原生订阅，应确保 Mihomo 或 sing-box 内核已更新至支持 VLESS 与 AnyTLS 的近期版本，并避免将个人订阅地址粘贴至来源不明的在线格式转换工具。

## 二、结构化套餐矩阵、单位成本核算与版本考证

光速云在 <code>data/plans.json</code> 中拥有完整 7 档结构化价格表（<code>hasFullPlanTable: true</code>），涵盖 5 档月付、1 档年付及 1 档一次性总流量包。以下严格按数据库原始数字核算单 GB 成本与折扣边界：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 单位流量成本 | 数据与折扣状态 |
|---|---|---:|---:|---|---:|---|
| <strong>光速云·极速版</strong> | 月付 | ¥25.0 | 168.0GB | 每月重置 | ¥0.149 / GB | <code>active_record</code> · 适用常规优惠边界 |
| <strong>光速云·流光版</strong> | 月付 | ¥34.0 | 268.0GB | 每月重置 | ¥0.127 / GB | <code>active_record</code> · 适用常规优惠边界 |
| <strong>光速云·量子版</strong> | 月付 | ¥68.0 | 568.0GB | 每月重置 | <strong>¥0.120 / GB</strong> | <code>active_record</code> · 月付单位成本最低 |
| <strong>光速云·无界版</strong> | 月付 | ¥138.0 | 900.0GB | 每月重置 | ¥0.153 / GB | <code>active_record</code> · 适用常规优惠边界 |
| <strong>光速云·定制套餐</strong> | 月付 | ¥680.0 | 500.0GB | 每月重置 | ¥1.360 / GB | <code>active_record</code> · 含定制与 IPLC 属性 |
| <strong>光速云·轻量版</strong> | 年付 | ¥99.0 | 69.0GB | 每月重置 | <strong>¥0.120 / GB</strong> | <code>active_record</code> · <code>discountEligible: false</code> |
| <strong>光速云·致敬斯诺克147永久套餐</strong> | 一次性付费 | ¥147.0 | 247.0GB | 一次性总流量 | ¥0.595 / GB | <code>active_record</code> · <code>discountEligible: false</code> |

从单位成本结构分析，光速云的月付阶梯并非“总价越高单价越便宜”：极速版（¥0.149/GB）递减至流光版（¥0.127/GB）与量子版（¥0.120/GB），但 900GB 无界版因月费跳升至 ¥138，单位成本反而回升到 ¥0.153/GB，因此月用量 300GB–550GB 的用户选择量子版在纯流量数学成本上更具优势。年付轻量版折合每月仅 ¥8.25（提供 69GB/月），同样达到 ¥0.120/GB 的低单价，但其必须一次性支付 ¥99 全年款项且不参与折扣，不建议未经月付实测的新用户直接购买。

在历史价格与版本冲突考证维度，经检索 <code>data/price-history.json</code> 与 <code>data/risk-events.json</code>，光速云当前 <strong>无历史价格冲突或数据篡改记录</strong>。但需特别澄清 147 永久套餐的文本边界：数据库 <code>trafficResetRaw</code> 原文记载为「一次性（原文：不过期）」，这仅表示 247GB 流量总额不按月清零，而非每月发放 247GB 或永久运维承诺；其 ¥0.595/GB 的单价明显高于月付套餐，定位仅适合低频备用容灾。

## 三、原始测试证据分层、2026-10-19 文字记录与可用性矩阵

光速云是站内多源证据最丰富的实体，共计归档 6 张原始截图与 5 条非晚高峰文字测速记录，但不同批次的测试工具、并发线程、后端宽带及时间属性完全不同，必须分层解读而不可直接混合排名：

1. <strong>2026-08-11 批次快照（<code>ev-guangsuyun-0811</code>）</strong>：测试时间戳明确打印为 <code>2026-08-11 14:32:56 CST</code>（午后非晚高峰），使用 <code>MAI-TEST-BOT 2.0.0-dev</code>（珠海联通 5Gbps 32 线程）测试 Shadowsocks 节点，状态标记为 <code>measured / review-required</code>。该图保留了延迟、吞吐及 UDP/NAT 字段，但未包含 AI 或流媒体解锁测试，亦无原始机读 CSV/JSON 文件。
2. <strong>2026-08-19 批次 MiaoKo 三网与 70 节点补充截图（5 张）</strong>：由用户提供（<code>user_supplied / review-required</code>），<strong>图片内部未打印测试时间戳（仅文件修改时间为 2026-08-19 12:13–12:20 CST）</strong>，无法据此推断晚高峰表现。四组测速采样（<code>data/measurements.json</code>）精确显示出跨省跨网落差与单点异常：
   - <strong>长沙电信 2Gbps（6 线程 SS，62 节点）</strong>：香港专线 TLS RTT 为 20–31ms，HTTPS 延迟 81–111ms，平均速度 35.35–42.57 MB/s；德国节点 4.32 MB/s。
   - <strong>广西移动 2Gbps（6 线程 SS，62 节点）</strong>：新加坡均值 50.13–53.12 MB/s（TLS RTT 59–69ms，HTTPS 180–206ms），香港专线 33–52 MB/s，但德国 01 节点跌至 43.08 KB/s（最高 199.08 KB/s）。
   - <strong>河北联通 2Gbps（6 线程 SS，62 节点）</strong>：香港专线 TLS RTT 升至 53–102ms，HTTPS 延迟跳升至 210–1347ms（多数节点位于 1000–1800ms 区间），均速回落至 18.90–35.93 MB/s，充分体现跨省运营商互联差异。
   - <strong>珠海联通 9Gbps（32 线程 VLESS，70 节点）</strong>：香港多节点均速达 375.35–424.21 MB/s（TLS RTT 108–217ms，HTTPS 433–1172ms），新加坡 219–315 MB/s，美国多节点 313–370 MB/s；但 <strong>美国 02 异常样本</strong> 录得 TLS RTT 280ms、HTTPS 1142ms、平均速度仅 1.60 KB/s（最高 16.00 KB/s）。

<HistoricalMeasurementChart brand-slug="guangsuyun" />

## 2026-10-19 非晚高峰历史文字记录

在 <code>data/performance.json</code> 中，光速云收录了用户整理的 2026-10-19 五地区文字速率记录（明确标注 <code>non_peak_hours / user_supplied</code>，缺少原始截图与并发参数）：香港 22ms / 529Mbps、台湾 41ms / 114Mbps、新加坡 46ms / 387Mbps、日本 57ms / 135Mbps、美国 143ms / 18Mbps。这组数据仅作非晚高峰地理延迟梯度参考。

<PerformanceMonitoringChart brand-slug="guangsuyun" />

## 原始测速与解锁截图证据

<EvidenceLightbox brand-slug="guangsuyun" />

## 四、AI 与流媒体资料可用性边界

依据 <code>data/availability.json</code> 与 70 节点解锁实拍图（<code>ev-gsy-miaoko-unlock</code>），光速云并不存在“全绿通吃”的虚假状态：新加坡、日本与美国节点对 OpenAI 多可解锁，但香港专线多仅显示 <code>APP(HK)</code>；Gemini 在新加坡与马来西亚部分节点解锁，而在日本与美国节点实测失败；70 节点图中新加坡与台湾 YouTube 几乎全部显示 <code>送中(CN)</code>，香港 TikTok 多节点失败（仅部分 <code>ALISG</code> 可用），日本 Abema 多失败且电信-英国 01/02 请求失败，巴哈姆特动画多节点解锁；Claude、HBO Max 与 Spotify 仍属厂商自述口径（<code>vendor_reported</code>）。

<ServiceAvailabilityMatrix brand-slug="guangsuyun" />

## 五、风险提示、替代路径与关联研究入口

综上审计，选择光速云时需重点防范三项现实边界：第一，目前尚无明确印有 20:00–23:00 CST 晚高峰时间戳的测速截图；第二，北方联通等跨省跨网用户可能遭遇首包 HTTPS 延迟升高（如河北联通样本），务必以 ¥25 极速版月付优先试水；第三，YouTube 送中与 AI 地区限制会随上游 IP 轮换动态波动。若需对照同价位备选或不同架构路线，可参考同在商业序列中的 [暮光加速档案](/brands/twilight/)（¥20/120GB 入门月付）、[星岛梦档案](/brands/xingdaomeng/)（¥96/60GB 年付且不限设备），或非顶部商业库中附带 7/18 晚高峰双截图的 [无忧链接档案](/brands/wuyou/)。

- [阅读 光速云 独立深度评测文章](/reviews/guangsuyun/)
- [进入「机场转达」光速云 商业介绍页](/offers/guangsuyun/)
- [查看 光速云 套餐与单价专页](/pricing/guangsuyun/)
- [前往客观价格排行榜](/pricing/ranking/) 与 [品牌横向比较工具](/tools/#brand-compare)
- [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="光速云"
  brand-slug="guangsuyun"
  register-url="https://sahude.gsyvipaff.com/#/?code=keqgvT5Y"
  :coupons="['AMM']"
  review-url="/reviews/guangsuyun/"
  note="核对 7 档套餐折扣边界后建议优先月付试水；站内联络 @XXFF555333 非官方客服。"
/>

<FaqAccordion :items="[
  { q: '光速云在机场塔的编号与商业顺位有什么区别？第 01 位是否代表网速全网第一？', a: '光速云在机场塔原始总库中编号为 #01，在商业展示序列中位列第 01 位（第一商业主推）。商业顺位仅反映透明推广合作排序，绝不代表客观测速、延迟或稳定性排名第一；站内价格榜单与实测截图档案均与商业顺位物理隔离，光速云暴露的河北联通高延迟、新加坡/台湾 YouTube 送中及美国 02 故障样本均如实披露。' },
  { q: '光速云 99 元轻量版和 147 元致敬斯诺克永久套餐可以使用优惠码 AMM 吗？', a: '不适用。根据 data/plans.json 核验记录，光速云·轻量版（年付 ¥99，每月 69GB）与光速云·致敬斯诺克147永久套餐（一次性 ¥147，247GB 总流量）均明确标记为 discountEligible 为 false，不参与优惠码 AMM 或常规多周期折扣；其余常规周期套餐的具体减免以官网结账页面实付计算为准。' },
  { q: '147 元致敬斯诺克永久套餐中的“不过期/永久”是否代表服务商永远不停止运营？', a: '不是。此处的“一次性（原文：不过期）”仅指 247GB 流量额度本身不按自然月清零、用完为止，既非每月重置 247GB，也不构成对服务商长期持续运营或永不跑路的保证。按总流量折算每 GB 成本约 ¥0.595，高于常规月付档位，更适合低频备用而非高流量日常消耗。' },
  { q: '为什么光速云资料主标 VLESS，但实测截图里却出现 Shadowsocks 和 AnyTLS？', a: '品牌基础资料记载公开协议为 VLESS，但站内归档的 2026-08-11 MAI-TEST-BOT 截图与 2026-08-19 62 节点三网 MiaoKo 截图显示 Shadowsocks 节点，70 节点珠海联通截图则同时包含 VLESS 与 AnyTLS 节点。因此使用 Clash Verge Rev、Shadowrocket 或 v2rayN 导入第三方订阅时，建议升级至近期内核以兼容多协议下发。' },
  { q: '光速云目前是否已有明确时间戳落在晚高峰（20:00–23:00 CST）的实测截图？', a: '截至 2026-12-08 尚无确认。2026-08-11 截图拍摄时间为 14:32:56 CST，2026-10-19 五地区文字表原文标注非晚高峰，5 张 MiaoKo 截图则未在图片内打印测试时间（仅有 2026-08-19 文件修改时间）。因此站内如实标注缺失明确晚高峰时间戳截图，建议新用户先用 ¥25 月付极速版自行在晚高峰实测本地宽带表现。' }
]" />
