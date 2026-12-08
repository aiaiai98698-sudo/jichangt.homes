---
title: 榴莲云深度评测：¥5.6/月低预算集群中唯一未统一标明协议类型的档案｜机场塔
shortTitle: 榴莲云评测
description: 独立评测非顶部在档品牌榴莲云（Liulianyun）：深挖 5.6 元低预算五强集群中唯一缺失协议类型的档案特征、年付折算 ¥9.33/百GB 成本边界、v2rayN 兼容未知风险及缺失实测截图下的自保验机指南。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 榴莲云在 5.6 元/月（60GB）五家同质化品牌中，最核心的资料差异是什么？
    a: 在大佬云（商业第 05 位）、闪电鼠、云界线、榴莲云、环球梯这五家均标为 2024 年运营、年付折合约 ¥5.6/月（60GB/月）、IEPL 专线及双端支持的品牌中，其余四家均在品牌原始资料中明确写出了 VLESS 传输协议，唯独榴莲云在协议字段上保持空白（protocols 为 []）。同时其官方原始注册链接也是五家中唯一在域名后不加斜杠、直接拼接“#/?code=”的条目。
  - q: 榴莲云“年付折合 ¥5.6/月（60GB）”可以直接只买一个月 5.6 元吗？
    a: 不可以。¥5.6/月属于“年付折算月均参考价”，不是单月零售起步价。按 12 个月简单乘算约合 ¥67.2/年（对应每月重置 60GB，每百 GB 折合成本约 ¥9.33）。由于榴莲云目前缺少完整多档套餐价格表（hasFullPlanTable 为 false），后台是否存在独立的低门槛月付试错档、优惠码 ll88 与“季付及以上 7 折”如何叠加，必须注册登录后查看真实结账页才能确认。
  - q: 榴莲云没有写明具体传输协议，会影响 Clash Verge Rev 或 v2rayN 使用吗？
    a: 可能会影响老旧客户端或特定内核的开箱即用率。虽然榴莲云资料记载支持自研客户端和第三方订阅导入，但因为未说明节点究竟下发 VLESS、Trojan、Hysteria 2 还是 Shadowsocks，机场塔在 compatibility.json 中已将 v2rayN 标为 unknown、将 sing-box 客户端标为 conditional_sub_format。如果使用第三方工具，建议优先安装最新 Mihomo 内核的 Clash Verge Rev 或 FlClash，并先买最小周期测试订阅拉取是否成功。
  - q: 为什么机场塔没有收录榴莲云的测速截图或 ChatGPT/Netflix 解锁测试结果？
    a: 因为在 2026-08-11 批次 16 张测速原图、2026-07-18/19 补充测试及 2026-10-19 五地区文字记录中，均未包含榴莲云。根据机场塔“缺失字段零脑补”的评测准则，所有 AI（ChatGPT/Claude/Gemini）与流媒体（Netflix/Disney+/YouTube/TikTok）状态一律如实标为 not_tested，绝不会拿同价位或商业第 05 位大佬云的数据套用过来。
  - q: 既然大佬云排在商业第 5 位而榴莲云不在顶部 13 榜内，这是否说明榴莲云比大佬云慢？
    a: 不能这样推断。机场塔固定商业 13 顺位仅体现透明商业展示排序，不代表客观速度或在线率排名。从当前已归档的技术证据来看，榴莲云与大佬云均缺少 8/11 实测截图与 10/19 文字速率记录，没有任何客观数据能证明两者之间谁更快；两者的区别仅在于商业合作展示位以及榴莲云资料缺失协议明文标示。
---

# 榴莲云（Liulianyun）独立评测：¥5.6/月低预算集群中唯一未统一标明协议类型的档案

> <strong>评测核心（Answer-First）</strong>：<strong>榴莲云（Liulianyun）</strong>位列机场塔（<code>jichangt.homes</code>）全库档案第 27 号（<strong>非顶部 13 家商业榜但在档</strong>），原始资料记载自 2024 年起运营，主打<strong>年付折合约 ¥5.6/月（60GB/月）</strong>的低预算入门参考，标明 <strong>IEPL 专线</strong>、<strong>自研客户端＋第三方订阅双支持</strong>，并附带优惠码 <code>ll88</code> 与“季付及以上 7 折”优惠规则。然而在横向审计中，榴莲云呈现出两项必须严肃指出的独有短板：第一，在站内 5 家同处 <code>¥5.6/月</code> 价格带的镜像品牌里，<strong>榴莲云是唯一未统一在品牌资料中标明具体传输协议类型（<code>protocols: []</code>）的档案</strong>，导致第三方 <code>v2rayN</code> 与 <code>sing-box</code> 兼容边界更不确定；第二，<strong>缺少完整多档价格表、缺少任何 8/11 测速截图与 10/19 文字表，且 9 项 AI/流媒体解锁全部为 <code>not_tested</code></strong>。因此，严禁盲目预付长周期，必须先登后台完成协议与月付可买性核验。

<InfrastructureSnapshot brand-slug="liulianyun" />

---

## 一、全站坐标定位：¥5.6 集群里的“协议留白者”

在机场塔归档的 33 家品牌中，存在着一个极为罕见的高度同质化低预算集群：商业第 05 位的[大佬云](/reviews/dalaoyun/)，加上非顶部在档的[闪电鼠](/reviews/shandianshu/)（#25）、[云界线](/reviews/yunjiexian/)（#26）、<strong>榴莲云（#27）</strong>以及[环球梯](/reviews/huanqiuti/)（#29）。这五家品牌（详见[5.6 元低预算五品牌横向对照](/compare/budget-56-tier-comparison/)）在入库简介上几乎共享相同的参数模板，但在逐字段审计时，榴莲云露出了最显眼的“数据差异点”：

| 审计维度 | 榴莲云当前档案记录 | 数据状态 | 与其余 4 家 5.6 元档品牌的差异对比 |
|---|---|---|---|
| <strong>商业榜位置与总库号</strong> | 非顶部在档 / 总库第 27 号 | <code>user_supplied</code> | 仅大佬云在商业 13 榜（#05），榴莲云等 4 家在非顶部库 |
| <strong>资料运营年份与线路</strong> | 2024 年 / IEPL 专线 | <code>vendor_reported</code> | 五家完全一致，均缺少公开机房 ASN 或供应商名录 |
| <strong>传输协议明文记录</strong> | <strong><code>[]</code>（品牌资料未统一提供）</strong> | <code>unknown</code> | <strong>最大差异</strong>：大佬云、闪电鼠、云界线、环球梯均明文标注 VLESS |
| <strong>客户端双端政策</strong> | 自研客户端 ＋ 第三方订阅 | <code>vendor_reported</code> | 标明支持导入，但协议空白拖累 <code>v2rayN</code> 兼容确定性 |
| <strong>入门参考价格口径</strong> | 年付折算约 ¥5.6/月（60GB） | <code>entry_reference_only</code> | 均缺完整多档表，且均写有“季付及以上 7 折” |
| <strong>优惠码与原始链接特征</strong> | 优惠码 <code>ll88</code> | <code>user_supplied</code> | 推广域名后无斜杠直连 <code>#/?code=hS5pvbfE</code>（按原文保留） |
| <strong>设备数、倍率与实测图</strong> | <code>null</code> / 无截图 / 无解锁表 | <code>not_tested</code> | 五家均未入选 8/11 截图包与 10/19 非晚高峰文字表 |

---

## 二、¥5.6/月（60GB）低预算账本与隐性成本估算

尽管宣传口号中经常出现“5.6 元/月”，但只要打开 <code>data/plans.json</code> 中的条目定义（<code>billingCycle: yearly_monthly_equiv_ref</code>），就能立刻看清这组数字的真实财务含义：

1. <strong>每百 GB 单位成本与年度预付总量</strong>：
   - <strong>参考标价口径</strong>：¥5.6/月（年付折算月均），每月重置 60GB（每年理论总配额 720GB）。
   - <strong>单位流量算账</strong>：折合每 GB 约 <strong>¥0.093</strong>，即<strong>每百 GB 单位成本约 ¥9.33</strong>。若按 12 个月直接折算，年度理论支出约为 <strong>¥67.2</strong>。
   - <strong>折扣规则待核实点</strong>：榴莲云同时记载了“季付及以上 7 折”与优惠码 <code>ll88</code>。在实际结账后台中，¥67.2 究竟是年付原价，还是原价约 ¥96/年（¥8/月）叠加 7 折后的折后价，且 <code>ll88</code> 能否在季付/年付上继续折上折，目前因 <code>hasFullPlanTable: false</code> 而无法从外部直接算死。
2. <strong>60GB 配额在不同倍率下的缩水风险</strong>：
   由于榴莲云未披露 <code>trafficMultiplier</code>（流量倍率）与 <code>deviceLimit</code>（同时在线设备数），如果用户将订阅部署在多台设备上或频繁使用高倍率区域节点（假设部分节点后台暗设 `2x` 或 `3x` 倍率），那么账面 60GB 的有效净下载空间将被压缩至 <strong>20GB–30GB/月</strong>。此外，如果设备限制仅为 2–3 台，放到家中软路由或手机/电脑/平板多端并发时也容易触发封号或限流风控。
3. <strong>与站内有完整表低价年付的横向对照</strong>：
   - 对比[小明 Cloud](/brands/xiaoming-cloud/)（365 天 ¥20 / 600GB <strong>全年总流量</strong>，折合 ¥3.33/百GB）：小明 Cloud 总价更低但属于全年总额不重置，且同样缺少 8/11 截图；
   - 对比[飞猫云](/reviews/flycat/)学生版（¥84/年，50GB/月，折合 ¥14.00/百GB）：飞猫云价格略高但完整 6 档表透明且含 8/11 08:52 截图（限专属端）；
   - 对比[星岛梦](/reviews/xingdaomeng/)贴心小包（¥96/年，60GB/月，折合 ¥13.33/百GB）与[光速云](/reviews/guangsuyun/)轻量版（¥99/年，69GB/月，折合 ¥11.96/百GB）：这两家每百 GB 比榴莲云账面口径贵约 ¥2.6–¥4.0，但换来的是<strong>完整多档价格表、明确 1x 倍率/不限设备（光速云）以及 8/11 实拍原图与可用月付试错档</strong>。

---

## 三、技术架构与“协议未标明”带来的客户端适配边界

<NetworkPathObservatory title="榴莲云标称 IEPL 专线理论路径（协议类型待后台实核）" route-kind="IEPL" upstream-note="未提供地区节点清单与具体协议声明，落地与分流能力需登录面板实测" />

之所以反复强调“未统一标明协议类型”，是因为它直接影响您的代理客户端选型与排障难度：

1. <strong><code>compatibility.json</code> 的严苛分级</strong>：在机场塔客户端兼容数据库中，与另外 4 家明确标注 <code>VLESS</code> 的同档品牌不同，榴莲云在 <code>v2rayN</code> 列被降级标为 <strong><code>unknown</code></strong>，在 <code>singBoxClients</code>（如 [Hiddify](/clients/hiddify/)、[sing-box](/clients/sing-box/)、[Karing](/clients/karing/)）列标为 <code>conditional_sub_format</code>，仅在自研客户端标 <code>supported</code>、在 [Clash Verge Rev](/clients/clash-verge-rev/) 与 [Shadowrocket](/clients/shadowrocket/) 标 <code>vendor_reported_supported</code>。
2. <strong>为什么协议未标明容易在老旧工具上报错？</strong>：如果榴莲云后台实际下发的是带 <code>Reality</code> 或 <code>Vision</code> 参数的 VLESS 节点，或者是 <code>Hysteria 2</code> / <code>AnyTLS</code> 等较新协议，老版本 v2rayN 核心或停更的 Clash for Windows 原版内核将完全无法解析订阅节点（直接表现为“导入节点数为 0”或全部节点超时）。因此，<strong>如果您坚持用第三方客户端测试榴莲云，请务必使用基于最新 Mihomo 内核的工具（如 Clash Verge Rev、FlClash）或最新版 Shadowrocket，并在注册后先看后台订阅转换说明</strong>。

---

## 四、性能与解锁证据现状：零截图环境下的自保验机方案

> 该品牌暂无原始测试截图，绝不靠推测或模版文本补造速度结论。

<ServiceAvailabilityMatrix brand-slug="liulianyun" />

如上方平台可用性矩阵所示，榴莲云的全部 9 项 AI 与流媒体服务当前均处于 <strong><code>not_tested</code></strong> 状态。鉴于站内此前在实测中多次出现过“同为专线却出现局部节点 0B 断流或 YouTube 送中”的真实记录，对于任何没有 8/11 截图且缺少协议明文披露的低价年付参考档，我们强烈建议您执行以下<strong>四步零脑补自保验机清单</strong>：

1. <strong>只注册、先不付，查清三件套</strong>：通过下方原生链接进入后台后，第一时间核实三项信息——（1）是否有 <strong>15–20 元以内的单月付体验档</strong>，还是强制年付起购；（2）优惠码 <code>ll88</code> 在购物车输入后的真实折扣比例，以及是否可与季付/年付 7 折叠加；（3）面板内是否有明确的节点列表页，看清到底包含哪些地区、是否标出 <code>x2</code> 倍率与同时在线设备数。
2. <strong>若无月付试错档，慎锁全年预算</strong>：如果后台仅支持直接购买年付（约 ¥67–¥96），这意味着在没有任何独立第三方晚高峰图的前提下，您要一次性承担 100% 的试错成本。此时不妨对比带有 8/11 截图的[极连云](/reviews/jilianyun/)（¥18/月，22:46 晚高峰图）或[光年梯](/reviews/guangnianti/)（¥18/月），用不到 20 元先完成本地宽带检验。
3. <strong>若存在月付或可试用，重点测 20:00–23:00 CST 晚高峰</strong>：订阅导入后先在您常用的电信/联通/移动宽带下连续 3 晚测试 4K 视频起播速度与丢包重连情况，切勿只看白天的测速结果。
4. <strong>按需逐项自测 AI 与流媒体</strong>：连接具体落地节点后，亲自登录 ChatGPT / Claude / Gemini 检查是否触发 Cloudflare 拦截或地区受限，打开 YouTube 核查定位是否异常回流中国内地。

---

## 五、完整档案与对照工具

- [查看 榴莲云 完整结构化档案与套餐明细表](/brands/liulianyun/)
- [查看 5.6 元低预算五品牌专题横向对照](/compare/budget-56-tier-comparison/)
- [进入四品牌横向对比工具](/tools/#brand-compare)

<AffiliateCta
  brand-name="榴莲云"
  brand-slug="liulianyun"
  register-url="https://qwerty.liulianyunaff.com#/?code=hS5pvbfE"
  :coupons="['ll88']"
  review-url="/reviews/liulianyun/"
  note="原始URL域名后无斜杠直接#/?code=，按原文保留"
/>

<FaqAccordion :items="[
  { q: '榴莲云在 5.6 元/月（60GB）五家同质化品牌中，最核心的资料差异是什么？', a: '在大佬云（商业第 05 位）、闪电鼠、云界线、榴莲云、环球梯这五家均标为 2024 年运营、年付折合约 ¥5.6/月（60GB/月）、IEPL 专线及双端支持的品牌中，其余四家均在品牌原始资料中明确写出了 VLESS 传输协议，唯独榴莲云在协议字段上保持空白（protocols 为 []）。同时其官方原始注册链接也是五家中唯一在域名后不加斜杠、直接拼接“#/?code=”的条目。' },
  { q: '榴莲云“年付折合 ¥5.6/月（60GB）”可以直接只买一个月 5.6 元吗？', a: '不可以。¥5.6/月属于“年付折算月均参考价”，不是单月零售起步价。按 12 个月简单乘算约合 ¥67.2/年（对应每月重置 60GB，每百 GB 折合成本约 ¥9.33）。由于榴莲云目前缺少完整多档套餐价格表（hasFullPlanTable 为 false），后台是否存在独立的低门槛月付试错档、优惠码 ll88 与“季付及以上 7 折”如何叠加，必须注册登录后查看真实结账页才能确认。' },
  { q: '榴莲云没有写明具体传输协议，会影响 Clash Verge Rev 或 v2rayN 使用吗？', a: '可能会影响老旧客户端或特定内核的开箱即用率。虽然榴莲云资料记载支持自研客户端和第三方订阅导入，但因为未说明节点究竟下发 VLESS、Trojan、Hysteria 2 还是 Shadowsocks，机场塔在 compatibility.json 中已将 v2rayN 标为 unknown、将 sing-box 客户端标为 conditional_sub_format。如果使用第三方工具，建议优先安装最新 Mihomo 内核的 Clash Verge Rev 或 FlClash，并先买最小周期测试订阅拉取是否成功。' },
  { q: '为什么机场塔没有收录榴莲云的测速截图或 ChatGPT/Netflix 解锁测试结果？', a: '因为在 2026-08-11 批次 16 张测速原图、2026-07-18/19 补充测试及 2026-10-19 五地区文字记录中，均未包含榴莲云。根据机场塔“缺失字段零脑补”的评测准则，所有 AI（ChatGPT/Claude/Gemini）与流媒体（Netflix/Disney+/YouTube/TikTok）状态一律如实标为 not_tested，绝不会拿同价位或商业第 05 位大佬云的数据套用过来。' },
  { q: '既然大佬云排在商业第 5 位而榴莲云不在顶部 13 榜内，这是否说明榴莲云比大佬云慢？', a: '不能这样推断。机场塔固定商业 13 顺位仅体现透明商业展示排序，不代表客观速度或在线率排名。从当前已归档的技术证据来看，榴莲云与大佬云均缺少 8/11 实测截图与 10/19 文字速率记录，没有任何客观数据能证明两者之间谁更快；两者的区别仅在于商业合作展示位以及榴莲云资料缺失协议明文标示。' }
]" />
