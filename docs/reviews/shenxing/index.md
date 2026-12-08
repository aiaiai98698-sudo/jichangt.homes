---
title: 神行加速深度评测：¥14/月 120GB 中位低预算定位与完整账本核查｜机场塔
shortTitle: 神行加速评测
description: 独立评测非顶部在档品牌神行加速（Shenxing）：拆解年付折合约 ¥14/月（120GB/月）介于 5.6 元档与 20 元档之间的中位卡位、新用户 7 折优惠码 xs0077、IEPL+VLESS 双端支持与缺失截图下的验机清单。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 神行加速“¥14/月 120GB”是月付价格吗？一年总共大概要付多少钱？
    a: 不是独立月付价格。根据机场塔 data/plans.json 标注，¥14/月属于“年付折算入门参考（yearly_monthly_equiv_ref）”，即把年付总价均摊到 12 个月后的参考值（每月重置 120GB，每百 GB 约 ¥11.67）。按 12 个月简单估算年度总额约为 ¥168/年。但由于当前缺少完整多档套餐价格表，后台是否有独立的单月付试错档以及最终含折扣实付总价，必须登录官网结账页核对。
  - q: 相比站内常见的 ¥5.6/月（60GB）低预算机场，神行加速贵出来的钱换来了什么？
    a: 在账面规格上，两者同属 2024 年运营资料、IEPL 专线、VLESS 协议及自研＋第三方双端支持；核心区别是神行加速把每月重置流量从 60GB 翻倍到了 120GB（全年 1440GB vs 720GB），恰好切入“60GB 不够用、但又觉得 20 元月付 120GB 全年花 ¥240 略贵”的中间地带。不过，由于两者目前都缺少 8/11 测速截图，尚无法断言神行加速的节点速度一定优于 5.6 元档。
  - q: 神行加速的优惠码 xs0077（新用户 7 折）怎么用最稳妥？
    a: 档案记载 xs0077 为新用户 7 折优惠码，但未写明“折合约 ¥14/月”是原价直接折算还是已经计入 7 折之后的折后月均价，也未说明单月/季付能否使用该新用户码。最稳妥的方法是注册后先选最短可购周期（若有月付或季付），在付款前输入 xs0077 观察订单金额是否扣减，避免未经试错直接锁死一年或多年。
  - q: 神行加速支持 Clash Verge Rev、Shadowrocket 与 v2rayN 吗？
    a: 根据品牌录入资料与 compatibility.json 记录，神行加速同时支持官方自研客户端与第三方订阅导入，且传输协议明确标明包含 VLESS。因此 Clash Verge Rev、Shadowrocket、v2rayN 均标记为 vendor_reported_supported，sing-box 系客户端标记为 conditional_sub_format。只要客户端使用最新 Mihomo 或 Xray 内核即可对接。
  - q: 为什么神行加速的 ChatGPT、Claude、Netflix 与测速数据都是未测试（not_tested）？
    a: 因为神行加速未包含在 2026-08-11 的 16 家测速截图包及 2026-10-19 五地区文字记录中，且原始资料未附带逐项流媒体或 AI 解锁实拍测试。机场塔坚持不伪造、不代填任何空白字段，因此将其全部标为 not_tested，建议读者务必以最低成本进后台先验后买。
---

# 神行加速（Shenxing）独立评测：¥14/月 120GB：介于 5.6元档与 20元档之间的中位低预算

> <strong>评测核心（Answer-First）</strong>：<strong>神行加速（Shenxing）</strong>收录于机场塔（<code>jichangt.homes</code>）全库档案第 28 号（<strong>非顶部 13 家商业榜但在档</strong>），原始资料记载自 2024 年起运营，提供新用户 7 折优惠码 <code>xs0077</code>，并标明 <strong>IEPL 专线</strong>、<strong>VLESS 协议</strong>与<strong>自研客户端＋第三方订阅双支持</strong>。在整个低预算阵营里，神行加速最大的辨识度在于精准卡位<strong>“年付折合约 ¥14/月、提供 120GB/月”</strong>的中位预算区间——流量正好是 ¥5.6/月（60GB）集群的两倍，而年化月均成本又比 ¥20/月（120GB）标准月付低出 ¥6/月。但必须严格提醒：<strong>神行加速同样缺失完整多档价目表（<code>hasFullPlanTable: false</code>）、缺失 2026-08-11 原始测速截图与 10/19 文字记录，且全部 9 项 AI 与流媒体解锁均标为 <code>not_tested</code></strong>。

<InfrastructureSnapshot brand-slug="shenxing" />

---

## 一、全站坐标定位：为什么要单独看懂“14元 120GB”这档中位定价？

在低预算机场选型中，许多轻中度用户经常陷入一个两难尴尬：
- <strong>往下看（5.6 元–7.4 元年付档）</strong>：不管是[大佬云](/reviews/dalaoyun/)、闪电鼠等 ¥5.6/月档，还是[梯子云](/reviews/tiziyun/)的 ¥7.4/月档，每个月重置流量一律压在 <strong>60GB</strong>（[飞猫云](/reviews/flycat/)学生版甚至只有 50GB）。一旦平日多看几部高码率视频、开着桌面云盘同步或跑几次代码仓库拉取，60GB 往往在月底前 5–7 天就捉襟见肘；
- <strong>往上看（20 元–25 元月付档）</strong>：像[暮光加速](/reviews/twilight/)（¥20/120GB）、[U1S1](/reviews/u1s1/)（¥20/120GB）或[光速云](/reviews/guangsuyun/)（¥25/168GB），月度流量确实给到了 120GB–168GB，但如果按月连续续费，一年下来固定支出需要 ¥240–¥300。

<strong>神行加速（#28）</strong>的入库参考口径正好落在这两堵墙的正中间——<strong>保留 120GB/月的中度宽裕配额，同时通过年付折算将月均参考成本拉到 ¥14/月</strong>。我们先将它的全库基础审计字段整理如下：

| 审计维度 | 神行加速当前档案值 | 数据状态 | 工程与财务解读 |
|---|---|---|---|
| <strong>档案序号与商业状态</strong> | 总库第 28 号（非顶部在档） | <code>user_supplied</code> | 独立活跃档案（<code>active_record</code>），不在 13 商业榜内 |
| <strong>资料运营年份</strong> | 2024 年 | <code>vendor_reported</code> | 与 5.6 元五强集群及极连云、速界同属 2024 年建档批次 |
| <strong>入门折算规格</strong> | <strong>年付折合约 ¥14/月（120GB/月）</strong> | <code>entry_reference_only</code> | <strong>每百 GB 约 ¥11.67</strong>，理论年总额约 ¥168/年 |
| <strong>完整多档套餐表</strong> | <strong>缺失（<code>hasFullPlanTable: false</code>）</strong> | <code>pending</code> | 尚缺独立月付价、季付价及更高容量月付梯队数据 |
| <strong>线路架构与协议</strong> | IEPL 专线 / VLESS | <code>vendor_reported</code> | 协议标明清晰，有利于现代第三方开源客户端适配 |
| <strong>客户端双轨支持</strong> | 自研客户端 ＋ 第三方订阅 | <code>vendor_reported</code> | 兼容 Clash Verge Rev / Shadowrocket / v2rayN |
| <strong>优惠码规则</strong> | 新用户 7 折码 <code>xs0077</code> | <code>user_supplied</code> | 需后台确认 <code>¥14</code> 是 7 折前原价还是折后均价 |
| <strong>设备数、倍率与实测</strong> | 均未披露 / 无图 / 全项未测 | <code>unknown</code> / <code>not_tested</code> | 无 8/11 截图与 10/19 表，AI/流媒体未验证 |

---

## 二、财务对比矩阵：神行加速 vs 同价位与上下邻近档位

为了帮助读者算清这笔中位预算账，我们将神行加速与站内 <strong>60GB 极低年付档</strong>、<strong>100–120GB 月付/年付档</strong>放进同一张表里进行单位流量算账（所有数字均直接提取自 <code>data/plans.json</code>）：

| 对比品牌 | 对应参考套餐 | 折算月均成本 | 月度流量 | 每百 GB 单位成本 | 客户端自由度与证据完整度 |
|---|---|---:|---:|---:|---|
| [大佬云](/reviews/dalaoyun/) / [闪电鼠](/reviews/shandianshu/) | 年付折算参考 | 约 ¥5.6 / 月 | 60GB/月 | ¥9.33 / 百GB | 双端支持；均缺完整表与实测截图 |
| [梯子云](/reviews/tiziyun/) (#30) | 年付折算参考 | 约 ¥7.4 / 月 | 60GB/月 | ¥12.33 / 百GB | 双端支持；缺完整表与实测截图（2025 年） |
| [光速云](/reviews/guangsuyun/) (#01) | 轻量版年付（¥99/年） | ¥8.25 / 月 | 69GB/月 | ¥11.96 / 百GB | <strong>明确开放 Clash</strong>；<strong>完整 7 档＋6 份实测图</strong> |
| [星岛梦](/reviews/xingdaomeng/) (#06) | 贴心小包（¥96/年） | ¥8.00 / 月 | 60GB/月 | ¥13.33 / 百GB | 完整 9 档表＋1x 倍率不限设备＋8/11 截图 |
| <strong>神行加速 (#28)</strong> | <strong>年付折算参考</strong> | <strong>约 ¥14.0 / 月</strong> | <strong>120GB/月</strong> | <strong>¥11.67 / 百GB</strong> | <strong>双端支持；缺完整表与任何实测截图</strong> |
| [极连云](/reviews/jilianyun/) (#07) | 入门月付参考 | <strong>¥18.0 / 月（真月付）</strong> | 100GB/月 | ¥18.00 / 百GB | 双端支持；<strong>含 8/11 22:46 CST 晚高峰截图</strong> |
| [光年梯](/reviews/guangnianti/) (#12) | 入门月付参考 | <strong>¥18.0 / 月（真月付）</strong> | 110GB/月 | ¥16.36 / 百GB | 双端支持（VLESS）；含 8/11 14:38 截图 |
| [U1S1](/reviews/u1s1/) (#10) | 普通人包（¥20/月） | ¥20.0 / 月（真月付） | 120GB/月 | ¥16.67 / 百GB | <strong>完整 5 档表＋8/11 22:33 晚高峰截图</strong> |

### 从对比矩阵读出的三条账目与风险权衡

1. <strong>每百 GB 成本控制在 ¥11.67，但代价是“疑似年付起购门槛”</strong>：神行加速的账面每百 GB 单位成本（<code>¥11.67</code>）不仅低于梯子云（<code>¥12.33</code>）和星岛梦年付（<code>¥13.33</code>），而且几乎追平了光速云轻量年付（<code>¥11.96</code>），同时流量总量多出了近一倍（120GB vs 60–69GB）。不过，按照 <code>¥14 × 12 = ¥168</code> 计算，如果官网后台没有低门槛月付试错包、强制一年起购，那么<strong>¥168 的单次试错沉没成本明显高于 ¥67 的 5.6 元档，也远高于 ¥18/月的极连云与光年梯</strong>。
2. <strong>警惕“新用户 7 折码 <code>xs0077</code>”的算术基数</strong>：如果是原价 `¥20/月`（正好与同为 120GB 的暮光、U1S1 对齐）打完新用户 7 折之后恰好等于 `¥14/月`（`20 × 0.7 = 14`），那意味着<strong>第二年原价续费时可能会回到 ¥240/年（¥20/月）</strong>！这是一条极其重要的财务常识推演——在进入神行加速官网结算页时，一定要看清 `¥14/月` 究竟是“首年 7 折后的均价”，还是“原价年付再打 7 折”。
3. <strong>倍率留白会影响 120GB 的实际净配额</strong>：神行加速当前 <code>trafficMultiplier</code> 与 <code>deviceLimit</code> 均为 <code>null</code>。若后台节点均为 `1x` 倍率，120GB 足够大多数个人用户高强度办公与中度流媒体观影；但若热门晚高峰专线存在 `2x` 扣费倍率，实际可用净流量将立刻退回 60GB 水平。

---

## 三、技术架构与客户端兼容性解析

<NetworkPathObservatory title="神行加速标称 IEPL 专线与 VLESS 理论链路" route-kind="IEPL" upstream-note="未公开节点地区数量与落地 ASN，需登录后核查节点表" />

神行加速在基础档案里提供了两项对技术用户友好的确定信息：<strong>IEPL 专线定位</strong> 与 <strong>VLESS 协议＋自研/第三方双端支持</strong>。
- <strong>全主流第三方客户端理论打通</strong>：在 <code>data/compatibility.json</code> 中，神行加速的自研客户端为 <code>supported</code>，[Clash Verge Rev](/clients/clash-verge-rev/)、[Shadowrocket](/clients/shadowrocket/) 与 [v2rayN](/clients/v2rayn/) 均标记为 <code>vendor_reported_supported</code>，[sing-box](/clients/sing-box/) 系列工具为 <code>conditional_sub_format</code>。这使它比那些锁死专属端、不给订阅链接的同价位产品更具工程灵活性（可导入 OpenWrt 软路由或自定义 AI 分流规则集）。
- <strong>VLESS 内核配置建议</strong>：由于 VLESS 协议对客户端内核版本较为敏感，Windows/macOS/Linux 用户推荐使用基于最新 <strong>Mihomo</strong> 内核的 Clash Verge Rev 或 FlClash，iOS 用户将 Shadowrocket 更新至 App Store 最新版后再行拉取订阅。

---

## 四、证据现状与缺乏截图条件下的决策指引

> 该品牌暂无原始测试截图，绝不靠推测或模版文本补造速度结论。

<ServiceAvailabilityMatrix brand-slug="shenxing" />

如上方全部 <code>not_tested</code> 的可用性矩阵所示，神行加速在机场塔目前处于“有价目参考与基础协议描述、缺实测截图与解锁验证”的半公开状态。为了避免把近 170 元的年度预算押在未知体验上，我们建议采用以下<strong>先验后买对照路线</strong>：

1. <strong>零付款侦察后台商店</strong>：使用下方注册链接登录后，先查看商品列表里是否提供 <strong>15–20 元的单月付或季付体验套餐</strong>，并亲自试填优惠码 <code>xs0077</code>，核实 <code>¥14/月</code> 是否为“首单 7 折价”（续费是否恢复 ¥20/月）以及节点面板里是否标注倍率与设备数限制。
2. <strong>如果存在单月付且价格合理</strong>：先买一个月，重点在当地宽带晚高峰 <code>20:00–23:00 CST</code> 测试 3–5 晚 4K 视频起播与 ChatGPT/Claude/Gemini 网页端连通性。
3. <strong>如果强制年付（无月付试错）且看重独立测速截图</strong>：如果您不想承担盲买全年套餐的风险，不妨先花 ¥18–¥25 在拥有 <code>2026-08-11</code> 晚高峰原图或完整价格表的品牌里做月付起步（例如商业第 07 位的[极连云](/reviews/jilianyun/) ¥18/100GB、第 10 位的[U1S1](/reviews/u1s1/) ¥20/120GB，或第 01 位[光速云](/reviews/guangsuyun/) ¥25/168GB），用最低的沉没成本建立起自己的本地实测基线。

---

## 五、完整档案与对照工具

- [查看 神行加速 完整结构化档案与套餐明细表](/brands/shenxing/)
- [前往预算筛选与单位流量算账工具](/tools/#unit-cost)
- [进入四品牌横向对比工具](/tools/#brand-compare)

<AffiliateCta
  brand-name="神行加速"
  brand-slug="shenxing"
  register-url="https://qwerty.shenxingaff.com/#/?code=gawDQqVE"
  :coupons="['xs0077']"
  review-url="/reviews/shenxing/"
  note=""
/>

<FaqAccordion :items="[
  { q: '神行加速“¥14/月 120GB”是月付价格吗？一年总共大概要付多少钱？', a: '不是独立月付价格。根据机场塔 data/plans.json 标注，¥14/月属于“年付折算入门参考（yearly_monthly_equiv_ref）”，即把年付总价均摊到 12 个月后的参考值（每月重置 120GB，每百 GB 约 ¥11.67）。按 12 个月简单估算年度总额约为 ¥168/年。但由于当前缺少完整多档套餐价格表，后台是否有独立的单月付试错档以及最终含折扣实付总价，必须登录官网结账页核对。' },
  { q: '相比站内常见的 ¥5.6/月（60GB）低预算机场，神行加速贵出来的钱换来了什么？', a: '在账面规格上，两者同属 2024 年运营资料、IEPL 专线、VLESS 协议及自研＋第三方双端支持；核心区别是神行加速把每月重置流量从 60GB 翻倍到了 120GB（全年 1440GB vs 720GB），恰好切入“60GB 不够用、但又觉得 20 元月付 120GB 全年花 ¥240 略贵”的中间地带。不过，由于两者目前都缺少 8/11 测速截图，尚无法断言神行加速的节点速度一定优于 5.6 元档。' },
  { q: '神行加速的优惠码 xs0077（新用户 7 折）怎么用最稳妥？', a: '档案记载 xs0077 为新用户 7 折优惠码，但未写明“折合约 ¥14/月”是原价直接折算还是已经计入 7 折之后的折后月均价，也未说明单月/季付能否使用该新用户码。最稳妥的方法是注册后先选最短可购周期（若有月付或季付），在付款前输入 xs0077 观察订单金额是否扣减，避免未经试错直接锁死一年或多年。' },
  { q: '神行加速支持 Clash Verge Rev、Shadowrocket 与 v2rayN 吗？', a: '根据品牌录入资料与 compatibility.json 记录，神行加速同时支持官方自研客户端与第三方订阅导入，且传输协议明确标明包含 VLESS。因此 Clash Verge Rev、Shadowrocket、v2rayN 均标记为 vendor_reported_supported，sing-box 系客户端标记为 conditional_sub_format。只要客户端使用最新 Mihomo 或 Xray 内核即可对接。' },
  { q: '为什么神行加速的 ChatGPT、Claude、Netflix 与测速数据都是未测试（not_tested）？', a: '因为神行加速未包含在 2026-08-11 的 16 家测速截图包及 2026-10-19 五地区文字记录中，且原始资料未附带逐项流媒体或 AI 解锁实拍测试。机场塔坚持不伪造、不代填任何空白字段，因此将其全部标为 not_tested，建议读者务必以最低成本进后台先验后买。' }
]" />
