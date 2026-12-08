---
title: Firefly深度评测：双推广入口保留、IPLC 专属客户端与 2026-08-09 历史多周期对比｜机场塔
shortTitle: Firefly评测
description: 独立评测Firefly（萤火虫）：核查现行6档套餐与2026-08-09历史20档季/半年/年/两年/三年付价目时间轴、双推广链接保留、firefly 8折码适用边界、专属客户端锁死及10/19文字测速边界。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: Firefly 为什么在机场塔留有两个不同的注册推广链接（code=2n7VURre 与 code=jTp9wSgZ）？
    a: 站内数据注册表在整合不同批次资料时，同时收录了现行主入口（code=2n7VURre）与 2026-08-09 历史批次保留入口（code=jTp9wSgZ）。按机场塔透明溯源规范，两处原始地址均予以登记保留，避免抹去历史档案轨迹，日常访问优先使用主入口即可。
  - q: Firefly 2026-08-09 档案里的季付、半年付、两年付和三年付现在还能按那个价格买吗？
    a: 不应默认照旧生效。2026-08-09 收录的 Lite/Plus/Blaze/Nova 四档多周期价格（共 20 条，例如 Lite 年付 ¥240、三年付 ¥540）在 data/price-history.json 中全部标为 historical（历史价格时间轴），而当前现行主档结构则聚焦月付（Lite/Plus/Blaze/Nova）、¥96 年付版与 ¥100 不限时版。具体在售周期应以登录官网商城后实时页面为准。
  - q: Firefly 优惠码 firefly 打几折？年付套餐可以使用吗？
    a: 根据站内资料记载，优惠码 firefly 为 8 折优惠码，但明确标注“年付不适用”。具体月付四档或一次性不限时包能否正常抵扣 8 折，仍须在结账界面输入后核对实付金额。
  - q: Firefly 支持导出订阅链接到 Clash Verge Rev、Shadowrocket 或软路由吗？
    a: 不支持。品牌档案与兼容性矩阵明确指出 Firefly 采用专属客户端登录即用，不提供第三方订阅链接（supportsThirdPartySub 为 false），因此 Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为不支持（not_supported_proprietary_only）。
  - q: Firefly 没有 8/11 测速截图，10/19 文字表显示的香港 547Mbps 可信度边界在哪里？
    a: Firefly 确实缺少 2026-08-11 原始测速截图；10/19 文字表（香港 27ms / 547Mbps、新加坡 42ms / 445Mbps）属于 user_supplied 非晚高峰文字汇总，缺少原图校验与本地运营商/并发线程参数。同时品牌基础字段仅列 4 个地区（港/新/日/美），而 10/19 文字表额外包含台湾（39ms / 135Mbps），跨来源数据边界须实测验证。
---

# Firefly（Firefly）独立评测：双推广入口保留、IPLC 专属客户端与 2026-08-09 历史多周期对比

> <strong>评测核心（Answer-First）</strong>：<strong>Firefly（萤火虫）</strong>在机场塔完整档案库中位列第 17 号，<strong>不在 13 家固定商业推荐榜之内</strong>，以独立建档品牌（`active_record`）身份接受核验。品牌资料主打 <strong>IPLC 专线、VLESS 协议、不限客户端及设备数量、全节点宣称不限速以及专属客户端登录即用（不提供第三方订阅链接）</strong>。现行核心套餐共 6 档：Lite 月付 ¥25/150GB 起，年付版 ¥96/60GB/月，不限时 ¥100/100GB（优惠码 `firefly` 为 8 折但年付不适用）。其档案最突出的审计特征在于：<strong>完整保留了现行入口 `code=2n7VURre` 与 `2026-08-09` 历史入口 `code=jTp9wSgZ` 双链接</strong>，以及 <strong>`2026-08-09` 时期覆盖季付至三年付的 20 条历史多周期价目表</strong>。目前站内无 8/11 原始测速截图，仅留 10/19 非晚高峰文字记录，选购需特别注意客户端封闭性与长周期历史价格边界。

<InfrastructureSnapshot brand-slug="firefly" />

---

## 一、品牌背景、双入口历史溯源与资料差异核查

在机场塔 `data/brands.json` 与 `data/affiliate-links.json` 中，Firefly（`firefly`）是一份典型的“跨批次档案并存”样本。对其基础信息进行逐项核查，可以发现以下关键事实与边界：
1. <strong>创立年份未报与商业位序</strong>：Firefly 的 `foundedYear` 字段为空（`null`），现有档案未提供明确开业年份，不可自行推断为多年老店；在站内处于第 17 号在档评测位置，无前 13 家商业展示排位。
2. <strong>双推广入口原样留痕</strong>：站内 `affiliate-links.json` 主入口记录为 `https://vip02.fireflyaff.com/#/?code=2n7VURre`，同时在 `alternateUrls` 中完整保留了 `2026-08-09` 历史批次曾记录的推广入口 `https://vip02.fireflyaff.com/#/?code=jTp9wSgZ`。保持历史路径透明存档有助于读者识别不同时期的文档来源，也符合站方“不篡改历史原始记录”的编辑纪律。
3. <strong>线路、协议、设备与地区细节</strong>：资料记载 Firefly 采用 <strong>IPLC 专线</strong> 与 <strong>VLESS 协议</strong>，官方宣称“全节点不限速”且“不限客户端及设备数量”；地区列表在基础字段 `regions` 中登记为 <strong>香港、新加坡、日本、美国</strong>（共 4 地），但 `2026-10-19` 文字测速表中则多出了“台湾”一条记录，说明不同时期节点池或整理口径略有出入。支付方式在 `2026-08-09` 档案中记录支持 <strong>支付宝与 USDT</strong>，流量倍率（`trafficMultiplier`）未标明。

---

## 二、现行六档核心套餐拆解与单位成本核算

根据 `data/plans.json`，Firefly 当前归档的现行结构化套餐共 <strong>6 档</strong>（`hasFullPlanTable: true`），分别是 4 档月付阶梯、1 档年付轻量版以及 1 档一次性不限时限量包：

| 套餐名称 | 计费周期 | 标称价格 | 流量额度与重置方式 | 折合月均费用 | 折算每 GB 成本 | 折算每 100GB 成本 | 优惠码与定位评估 |
|---|---|---:|---|---:|---:|---:|---|
| <strong>Firefly Lite</strong> | 月付 | ¥25.00 | 150GB（每月重置） | ¥25.00 / 月 | ¥0.167 / GB | <strong>¥16.67 / 100GB</strong> | 月付试错入门，与灵猫 Small/可信云同价同量 |
| <strong>Firefly Plus</strong> | 月付 | ¥45.00 | 300GB（每月重置） | ¥45.00 / 月 | ¥0.150 / GB | <strong>¥15.00 / 100GB</strong> | 中度主力档，单价降幅约 10% |
| <strong>Firefly Blaze</strong> | 月付 | ¥85.00 | 600GB（每月重置） | ¥85.00 / 月 | ¥0.142 / GB | <strong>¥14.17 / 100GB</strong> | 全系月付单价最优档，适合较大流量消耗 |
| <strong>Firefly Nova</strong> | 月付 | ¥150.00 | 1000GB（每月重置） | ¥150.00 / 月 | ¥0.150 / GB | <strong>¥15.00 / 100GB</strong> | 超大月付档，单位成本反略高于 Blaze |
| <strong>Firefly 年付版</strong> | 年付 | ¥96.00 | 60GB/月（年共 720GB） | ¥8.00 / 月 | ¥0.133 / GB | <strong>¥13.33 / 100GB</strong> | 轻量年付档，<strong>优惠码 `firefly` 明确不适用</strong> |
| <strong>Firefly 不限时</strong> | 一次性 | ¥100.00 | 100GB（总流量不重置） | 一次性总价 | ¥1.000 / GB | <strong>¥100.00 / 100GB</strong> | 状态标 `limited`，仅适合超低频长期备用 |

这 6 档套餐中有两点算术细节值得提醒消费者：
- <strong>Blaze 与 Nova 的微妙价格拐点</strong>：月付 600GB 的 Blaze 折算 ¥14.17/100GB，而升至 1000GB 的 Nova（¥150）反而折算回到 ¥15.00/100GB（相当于买 1000GB 比买 600GB 边际单价更贵一丁点）。若非确实需要单号月均接近 1TB 流量，Blaze 反而是边际效率最高的月付档。
- <strong>年付版与优惠码边界</strong>：优惠码 `firefly` 虽标为 8 折，但明确排除“年付不适用”，因此年付版实际折算为 ¥8.00/月（¥13.33/100GB）。相比之下，若月付 Lite（¥25）能成功叠加 `firefly` 8 折，折后为 ¥20/150GB（约 ¥13.33/100GB），单价即可追平年付版且无需锁定 12 个月资金（具体是否首月或全周期可用 8 折，以结账页面实际展示为准）。

---

## 三、2026-08-09 历史多周期价格时间轴考证（20 条已归档记录）

在 `data/price-history.json` 中，Firefly 保留了多达 <strong>20 条 `2026-08-09` 历史多周期价格记录</strong>（全部标记为 `status: "historical"` / `dataStatus: "historical"`）。它们记录了 Lite（150G/月）、Plus（300G/月）、Blaze（600G/月）与 Nova（1000G/月）在季付、半年付、年付、两年付和三年付周期上的历史报价：

| 历史套餐档位（每月重置） | 季付（月均 / 每百GB） | 半年付（月均 / 每百GB） | 年付（月均 / 每百GB） | 两年付（月均 / 每百GB） | 三年付（月均 / 每百GB） |
|---|---|---|---|---|---|
| <strong>Lite (150G/月)</strong> | ¥67（¥22.33 / ¥14.89） | ¥127（¥21.17 / ¥14.11） | ¥240（¥20.00 / ¥13.33） | ¥420（¥17.50 / ¥11.67） | ¥540（¥15.00 / ¥10.00） |
| <strong>Plus (300G/月)</strong> | ¥121（¥40.33 / ¥13.44） | ¥229（¥38.17 / ¥12.72） | ¥432（¥36.00 / ¥12.00） | ¥756（¥31.50 / ¥10.50） | ¥972（¥27.00 / ¥9.00） |
| <strong>Blaze (600G/月)</strong> | ¥229（¥76.33 / ¥12.72） | ¥433（¥72.17 / ¥12.03） | ¥816（¥68.00 / ¥11.33） | ¥1428（¥59.50 / ¥9.92） | ¥1836（¥51.00 / ¥8.50） |
| <strong>Nova (1000G/月)</strong> | ¥400（¥133.33 / ¥13.33） | ¥750（¥125.00 / ¥12.50） | ¥1360（¥113.33 / ¥11.33） | ¥2399（¥99.96 / ¥10.00） | ¥3119（¥86.64 / ¥8.66） |

<strong>合规与风控警示</strong>：
1. <strong>已归入历史价格轴，不默认现行有效</strong>：这些多周期阶梯价格反映的是 `2026-08-09` 时期的快照存档，是否仍全部在后台上架售卖、是否能叠加优惠码，均不得直接推定。
2. <strong>严防长周期高额预付陷阱</strong>：哪怕后台依然售卖两年付或三年付（如 Nova 三年付曾标价 ¥3119），在缺乏工商资质公开、缺乏多年连续测速日志以及缺乏可控第三方退款保障的机场行业中，<strong>任何超过 1 年以上的预付订单（尤其是上千元的 2–3 年付套餐）都存在极高的“跑路/停服/断更沉没成本风险”</strong>，详细剖析见 [长期订阅风险研究](/intel/long-term-risk/)。

---

## 四、性能证据现状与 10-19 文字测速表

<PerformanceMonitoringChart brand-slug="firefly" />

## 性能证据现状

> 该品牌暂无原始测试截图，绝不靠推测或模版文本补造速度结论。

把文字表与截图状态放在一起审视，Firefly 的性能证据边界非常清晰：
1. <strong>无原始测试截图（`screenshotEvidenceIds: []`）</strong>：Firefly 未出现在 `2026-08-11` 的 `MAI-TEST-BOT` 16 机场实测压缩包中，也无 `2026-07-18/19` 或 `MiaoKo` 三网补测图。这意味着站内没有任何带 SHA-256 哈希和测速软件截图时间戳的独立客观图像证据。
2. <strong>仅存 2026-10-19 非晚高峰文字记录</strong>：在 `data/performance.json` 中，Firefly 的 10-19 文字记录显示：<strong>香港 `27ms / 547Mbps`、新加坡 `42ms / 445Mbps`、日本 `57ms / 147Mbps`、台湾 `39ms / 135Mbps`、美国 `143ms / 30Mbps`</strong>。表面上看，港新两地吞吐分别达到 547Mbps 和 445Mbps、美国也有 30Mbps，数值在同批次文字记录中属于较好水平；但该数据明确标注为 `user_supplied` 且为 <strong>`non_peak_hours`（非晚高峰）</strong>，无测速客户端、线程数与测试所在运营商说明，且比品牌基础字段多出一个“台湾”地区。因此，它只能作为非高峰期潜力参考，绝不可用来背书“晚高峰也稳定跑 500Mbps”。

---

## 五、客户端兼容与可用性边界

- <strong>订阅与客户端政策</strong>：品牌资料明确采用专属客户端登录即用，不提供第三方订阅链接。
- <strong>AI 与流媒体状态</strong>：见下方平台矩阵（品牌资料声明不等于独立逐节点实拍验证）。

<ServiceAvailabilityMatrix brand-slug="firefly" />

在工程与实用兼容性层面，Firefly 与灵猫网络、隐形人、全球云属于同一类 <strong>“专属客户端封闭生态”</strong>：
1. <strong>完全无法接入第三方开源客户端</strong>：虽然 Firefly 在资料中标注采用 VLESS 协议且不限设备数量，但 `supportsThirdPartySub` 明确为 `false`。在 `data/compatibility.json` 中，<strong>Clash Verge Rev、Shadowrocket 与 v2rayN 均被明确标注为不支持（`not_supported_proprietary_only`）</strong>，`sing-box` 系客户端为 `unknown`。如果您需要用 OpenWrt 软路由统一代理全屋终端，或在 iPhone 上习惯用 Shadowrocket 分流规则，Firefly 无法满足此类工作流。
2. <strong>AI 与流媒体解锁仍欠缺独立实拍</strong>：品牌资料宣称支持 ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify，但 <strong>Gemini 标为 `conditional`（视节点而定）</strong>，且整张矩阵缺少机场塔独立逐节点解锁截图验证，实际解锁可用率需在月付试错期自行验证。

---

## 六、适用人群建议、选购清单与常见问答

<strong>适合考虑 Firefly 的用户</strong>：
- 能够接受官方专属客户端一站式登录，不依赖 Clash / Shadowrocket / 软路由，且设备数量较多（不限设备）；
- 看重 IPLC 专线与 VLESS 资料标签，希望用 Lite 月付（¥25，可试 `firefly` 8 折码）或 ¥100 不限时轻量包做初步试水或备用。

<strong>不建议优先选择 Firefly 的用户</strong>：
- 对 OpenWrt 软路由、Clash Verge Rev、Shadowrocket 自定义规则有硬性依赖的用户；
- 需要购买前先查验带时间戳的晚高峰实测截图、逐节点 AI 解锁图以及公开创始运营年限的审慎型买家；
- 考虑按照 2026-08-09 历史表动辄预付两年或三年的大额长周期消费者。

<strong>选购前 4 项核对动作</strong>：
1. 优先通过主入口注册并核实面板实际在售周期，切勿直接假设 2026-08-09 的两年/三年历史表全部有效且划算；
2. 先购入 1 个月 `Firefly Lite`（¥25）实测本地三网在 20:00–23:00 的实际表现及 `firefly` 8 折优惠码扣减情况；
3. 在专属客户端内逐一测试常用地区的 ChatGPT、Claude 与 Gemini 连通性，核实是否存在未公示的高倍率节点；
4. 延伸核对站内档案：[查看 Firefly 完整结构化档案与套餐明细表](/brands/firefly/) · [进入四品牌横向对比工具](/tools/#brand-compare) · [专属客户端 vs 第三方订阅深度对比](/compare/exclusive-client-vs-subscription/)。

<AffiliateCta
  brand-name="Firefly"
  brand-slug="firefly"
  register-url="https://vip02.fireflyaff.com/#/?code=2n7VURre"
  :coupons="['firefly']"
  review-url="/reviews/firefly/"
  note=""
/>

<FaqAccordion :items="[
  { q: 'Firefly 为什么在机场塔留有两个不同的注册推广链接（code=2n7VURre 与 code=jTp9wSgZ）？', a: '站内数据注册表在整合不同批次资料时，同时收录了现行主入口（code=2n7VURre）与 2026-08-09 历史批次保留入口（code=jTp9wSgZ）。按机场塔透明溯源规范，两处原始地址均予以登记保留，避免抹去历史档案轨迹，日常访问优先使用主入口即可。' },
  { q: 'Firefly 2026-08-09 档案里的季付、半年付、两年付和三年付现在还能按那个价格买吗？', a: '不应默认照旧生效。2026-08-09 收录的 Lite/Plus/Blaze/Nova 四档多周期价格（共 20 条，例如 Lite 年付 ¥240、三年付 ¥540）在 data/price-history.json 中全部标为 historical（历史价格时间轴），而当前现行主档结构则聚焦月付（Lite/Plus/Blaze/Nova）、¥96 年付版与 ¥100 不限时版。具体在售周期应以登录官网商城后实时页面为准。' },
  { q: 'Firefly 优惠码 firefly 打几折？年付套餐可以使用吗？', a: '根据站内资料记载，优惠码 firefly 为 8 折优惠码，但明确标注“年付不适用”。具体月付四档或一次性不限时包能否正常抵扣 8 折，仍须在结账界面输入后核对实付金额。' },
  { q: 'Firefly 支持导出订阅链接到 Clash Verge Rev、Shadowrocket 或软路由吗？', a: '不支持。品牌档案与兼容性矩阵明确指出 Firefly 采用专属客户端登录即用，不提供第三方订阅链接（supportsThirdPartySub 为 false），因此 Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为不支持（not_supported_proprietary_only）。' },
  { q: 'Firefly 没有 8/11 测速截图，10/19 文字表显示的香港 547Mbps 可信度边界在哪里？', a: 'Firefly 确实缺少 2026-08-11 原始测速截图；10/19 文字表（香港 27ms / 547Mbps、新加坡 42ms / 445Mbps）属于 user_supplied 非晚高峰文字汇总，缺少原图校验与本地运营商/并发线程参数。同时品牌基础字段仅列 4 个地区（港/新/日/美），而 10/19 文字表额外包含台湾（39ms / 135Mbps），跨来源数据边界须实测验证。' }
]" />
