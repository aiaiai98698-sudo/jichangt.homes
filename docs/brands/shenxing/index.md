---
title: 神行加速机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 神行加速档案
description: 神行加速（Shenxing）完整品牌档案：总库#28、非顶部13家商业榜在档，2024年运营 / 年付折合约14元/月120GB / 新用户7折优惠码xs0077 / IEPL+VLESS双端支持及0截图未实测边界。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 神行加速在机场塔 13 家商业推荐榜内吗？目前属于什么归档定位？
    a: "不在。机场塔固定商业推荐顺序仅包含 01 光速云至 13 快狸；神行加速（Shenxing）在总库编号 #28，属于“完整品牌库在档（非顶部 13 家商业名单）”的现役记录（active_record，commercialRank 为 null），数据来源为 src-brand-list-2026-12-08。机场塔及 Telegram @XXFF555333 均非神行加速官方客服。"
  - q: 神行加速“年付折合约 ¥14/月 120GB”可以只买单月 ¥14 吗？理论年付与每百 GB 成本是多少？
    a: 不代表单月零售价为 ¥14。根据 data/plans.json，条目 shenxing-entry 标为 yearly_monthly_equiv_ref（年付折算参考，entry_reference_only），对应每月重置 120GB，按 12 个月简单估算理论年总额约 ¥168/年，折合每 100GB 成本约 ¥11.67。后台是否有独立月付试错套餐、以及新用户 7 折优惠码 xs0077 是折前还是折后口径，须登录官方结账页核实。
  - q: 神行加速公开支持哪些代理协议与客户端？兼容 Clash Verge Rev 和 v2rayN 吗？
    a: 在 data/brands.json 中，神行加速明确标注 IEPL 专线与 VLESS 协议，且同时提供官方自研客户端与第三方订阅导入（supportsThirdPartySub 为 true）。在 data/compatibility.json 中，官方自研端为 supported，Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为 vendor_reported_supported，sing-box 系客户端标记为 conditional_sub_format。
  - q: 神行加速为什么被归为“介于 5.6 元档与 20 元档之间”？比 5.6 元档贵在哪？
    a: 站内 ¥5.6/月（如大佬云、榴莲云、环球梯）每月流量均为 60GB，而 ¥20/月 标准档（如 U1S1 普通人包、暮光加速）提供 120GB 但全年需 ¥240。神行加速保留了 120GB/月 配额（是 5.6 元档的两倍），并通过年付折算把月均参考价压到约 ¥14/月（每百 GB 约 ¥11.67）。不过两者均缺乏 8/11 测速截图，尚不能从实测速度上证明谁更快。
  - q: 神行加速有 8/11 测速截图、10/19 文字表或 ChatGPT/Netflix 解锁测试吗？
    a: 均无。神行加速未包含在 2026-08-11 16 家测速截图包（screenshotEvidenceIds 为空，0 份截图），也无 7/18-19 晚高峰图、8/19 MiaoKo 图及 2026-10-19 文字测速记录（hasTextSpeedRecord 为 false）；data/availability.json 中全部 9 项 AI 与流媒体服务一律如实标为 not_tested。
---

# 神行加速（Shenxing）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：神行加速（Shenxing，`shenxing`）在机场塔（<code>https://jichangt.homes</code>）原始总库中编号 <strong>#28</strong>，当前定位为 <strong>完整品牌库在档（非顶部 13 家商业名单）</strong>（不在 01 光速云至 13 快狸固定商业推荐序列内，<code>operationStatus: active_record</code>，<code>commercialRank: null</code>）。核心特征记录：2024 年运营 / 标称 IEPL 专线 / 公开协议 <code>VLESS</code> / <strong>年付折合约 ¥14/月（120GB/月）</strong> / 新用户 7 折优惠码 <code>xs0077</code> / 精准卡位在 5.6 元档（60GB）与 20 元档（120GB）之间的中位低预算区 / 官方自研端与第三方订阅双支持。证据方面，目前缺完整多档价格表，站内 <strong>0 份原始测速截图、无 10/19 文字表、9 项 AI 与流媒体全部为 <code>not_tested</code></strong>。所有字段严格区分品牌自述、历史档案与实测截图，机场塔及 Telegram <code>@XXFF555333</code> 均非官方客服。

<InfrastructureSnapshot brand-slug="shenxing" />

---

## 一、基础实体编号、非商业在档定位与数据来源核查

在机场塔 Signal Tower 全库 33 家实体编号中，<strong>神行加速（Shenxing）</strong>排在第 <code>#28</code> 号，归属 <code>src-brand-list-2026-12-08</code>（<code>dataStatus: user_supplied</code>）的活跃建档品牌。虽然未在 13 家固定商业推荐名单内分配展示顺位（<code>isPrimaryCommercial: false</code>），但站点仍依据统一审计维度保留其结构化字段、优惠码与客户端矩阵，方便读者将“14 元 120GB 中位档”与上下价位机场做透明对比。

| 实体档案维度 | 结构化字段值 | 资料来源与数据状态 | 审计注解与留白边界 |
|---|---|---|---|
| <strong>实体编号与展示位序</strong> | 总库 #28 / 非顶部 13 家商业榜 | <code>user_supplied</code> | 现役建档（<code>active_record</code>），不占用 01–13 商业展示席位 |
| <strong>运营时间（资料记载）</strong> | 2024 年 | <code>vendor_reported</code> | 与 5.6 元集群及极连云、速界同属 2024 年建档年份 |
| <strong>标称线路与协议</strong> | IEPL 专线 / <code>VLESS</code> | <code>vendor_reported</code> | 协议标示清晰，利于主流开源客户端识别与分流 |
| <strong>地区清单与标称带宽</strong> | 均未详列（<code>regions: []</code> / <code>nominalBandwidth: null</code>） | <code>unknown</code> | 具体覆盖多少国家/地区及冷门节点数须登录后看面板 |
| <strong>设备限制与流量倍率</strong> | 设备限制未详列 · 流量倍率未标明（均 <code>null</code>） | <code>unknown</code> | 120GB/月 是否全节点 <code>1x</code> 倍率与设备数上限尚待实核 |
| <strong>支付方式资料</strong> | 未详列（<code>paymentMethods: []</code>） | <code>unknown</code> | 下单前须进官网收银台确认支付宝/微信/USDT 通道 |
| <strong>资料记载优惠码</strong> | <code>xs0077</code>（新用户 7 折） | <code>user_supplied</code> | 需核实 <code>¥14/月</code> 为折后均价还是折前原价年付折算 |

---

## 二、线路架构、VLESS 协议矩阵与客户端兼容边界

1. <strong>专线与协议基线</strong>：神行加速在 <code>data/brands.json</code> 中标称提供 <strong>IEPL 专线</strong>，并在 <code>protocols</code> 字段明确写入 <strong><code>VLESS</code></strong>。相较于同样源自 2024 年资料、但协议字段完全留白的 [榴莲云](/brands/liulianyun/)（#27），神行加速明确的 <code>VLESS</code> 协议声明显著降低了第三方开源客户端内核选型的盲区。但需如实指出，其节点区域列表（<code>regions</code>）、入口城市与落地 IP 属性（家宽/广播/机房）目前仍为空白，未获独立实证。
2. <strong>全生态客户端双轨兼容状态</strong>：在 <code>data/brands.json</code> 与 <code>data/compatibility.json</code> 中，神行加速同时支持官方自研客户端（<code>hasProprietaryClient: true</code>，<code>proprietaryClient: supported</code>）与第三方开放订阅导入（<code>supportsThirdPartySub: true</code>）：
   - <strong>Clash Verge Rev / Shadowrocket / v2rayN</strong>：三项主流第三方工具均标注为 <strong><code>vendor_reported_supported</code></strong>，意味着习惯使用 [Clash Verge Rev](/clients/clash-verge-rev/)（Desktop/Mihomo 内核）、iOS [Shadowrocket](/clients/shadowrocket/) 或 Windows [v2rayN](/clients/v2rayn/) 的用户可直接拉取订阅链接；
   - <strong>sing-box 系客户端</strong>（如 [sing-box](/clients/sing-box/)、[FlClash](/clients/flclash/) 或 OpenWrt [HomeProxy](/clients/homeproxy/)）：标注为 <strong><code>conditional_sub_format</code></strong>，具体节点参数（如 Reality 公钥、TLS 指纹或 Flow 字段）需以官方订阅实际下发格式或订阅转换后为准（可参阅 [第三方订阅导入指南](/academy/subscription-guide/)）。

---

## 三、结构化套餐参考记录与“14元 120GB”成本精算

按 <code>data/plans.json</code> 核对，神行加速当前 <code>hasFullPlanTable: false</code>，<code>planCount: 1</code>，无历史价格冲突记录（<code>historicalPlanCount: 0</code>），仅保留 1 条 <code>entry_reference_only</code> 参考记录：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 折算理论年总额 | 折算每 100GB 成本 | 数据状态 |
|---|---|---:|---:|---|---:|---:|---|
| 年付折算入门参考（缺完整表） | 年付折算参考（<code>yearly_monthly_equiv_ref</code>） | ¥14 | 120GB | 每月重置（<code>monthly_reset</code>） | 约 ¥168 / 年 | ¥11.67 | <code>entry_reference_only</code>（<code>vendor_reported</code>） |

### 价格带卡位与财务边界剖析

- <strong>为什么定位“介于 5.6 元档与 20 元档之间”？</strong>：全站横向对比可见，<code>¥5.6/月</code> 集群（大佬云、闪电鼠、云界线、榴莲云、环球梯）以及 <code>¥7.4/月</code> 的 [梯子云](/brands/tiziyun/) 月流量均止步于 <strong>60GB/月</strong>；而常规月付 120GB 档位的 [U1S1](/brands/u1s1/) 普通人包（¥20/月）与 [暮光加速](/brands/twilight/) 基础版（¥20/月）全年支出达 ¥240。神行加速通过年付折算把 <strong>120GB/月</strong> 的月均门槛降至约 <strong>¥14/月</strong>（每 100GB 成本约 <strong>¥11.67</strong>），恰好解决“60GB 不够用但 ¥20 月付全年略贵”的中间痛点。
- <strong>警惕优惠码 <code>xs0077</code>（新用户 7 折）的算术基数</strong>：注意 <code>¥20 × 0.7 = ¥14</code>！这意味着一种常见可能：神行加速标准套餐的原始月均基准可能就是 ¥20 级别（年付约 ¥240），使用新用户 7 折码 <code>xs0077</code> 后首年折合 ¥14/月（约 ¥168/年），但<strong>第二年续费若无新用户折扣则可能回到原价</strong>。另一种可能是原价年付折算即 ¥14/月，叠加 <code>xs0077</code> 后更低。因 <code>hasFullPlanTable: false</code> 且 <code>discountEligible: null</code>，究竟属于哪种口径，必须在官网下单页亲自输入 <code>xs0077</code> 核验实付金额与续费说明。
- <strong>对比有完整表与实测图的邻近方案</strong>：对比商业第 01 位 [光速云](/brands/guangsuyun/) 轻量版（¥99/年·69GB/月，每百 GB 约 ¥11.96），神行加速账面每百 GB 单价（¥11.67）与之相近、月流量多 51GB，但光速云多出完整 7 档价格表、明确 <code>1x</code> 无倍率及 6 份三网实测图；若预算看重“真月付先试错”，商业第 07 位 [极连云](/brands/jilianyun/)（¥18/月·100GB）与第 12 位 [光年梯](/brands/guangnianti/)（¥18/月·110GB VLESS）均支持 18 元单月低沉没成本起步。

---

## 四、原始测试证据覆盖度与 AI/流媒体可用性边界

### 1. 原始测速截图与文字表覆盖状态

> 本品牌暂未提供可公开展示的原始节点测速截图（<code>not_tested</code> / 资料待补充），绝不以模拟数值或样式图代替实测。

经查 <code>data/evidence.json</code> 与 <code>data/performance.json</code>，神行加速未进入 <code>2026-08-11</code> 的 16 家 <code>MAI-TEST-BOT</code> 测速截图包（<code>screenshotEvidenceIds: []</code>），亦无 <code>2026-07-18/19</code> 晚高峰图、<code>2026-08-19</code> MiaoKo 三网图或 <code>2026-10-19</code> 五地区非晚高峰文字记录（<code>hasTextSpeedRecord: false</code>）。按照机场塔审计规范，任何晚高峰吞吐、延迟波动或丢包表现当前均属未知数。

### 2. AI 与流媒体资料可用性边界

<ServiceAvailabilityMatrix brand-slug="shenxing" />

在 <code>data/availability.json</code> 中，神行加速的 <strong>ChatGPT、Claude、Gemini、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 全部 9 项均标为 <code>not_tested</code></strong>（备注：“现有资料未提供统一逐项 AI 或流媒体实测数据”）。若用户核心刚需是稳定访问 Claude、Gemini 或特定原生区流媒体，切忌在未看到实测的情况下直接锁定一年期大额预算。

---

## 五、风险提示、关联实体与替代路径

1. <strong>四大消费风控要点</strong>：第一，<strong>年付试错沉没成本较高</strong>，若后台无独立月付或季付体验包，直接按 ¥168 上下年付购入一个 0 实测截图的品牌风险明显高于 ¥18–¥20 月付试水；第二，<strong>核实新用户 7 折码 <code>xs0077</code> 的续费价格落差</strong>；第三，<strong>设备并发数与流量倍率未知（<code>null</code>）</strong>，若核心专线节点存在 <code>2x</code> 倍率，120GB 实际仅等同于 60GB；第四，支付方式与售后条款未在公开档案详列，下单前应在面板查看清楚（延伸参考 [长期订阅与预付风险分析](/intel/long-term-risk/)）。
2. <strong>关联实体内链与替代对照</strong>：
   - <strong>同品牌深度评测</strong>：[阅读 神行加速 独立深度评测文章](/reviews/shenxing/)
   - <strong>上下相邻价带对照</strong>：[5.6 元级低预算专题横评](/compare/budget-56-tier-comparison/) ｜ [梯子云档案](/brands/tiziyun/)（#30，¥7.4/月·60GB） ｜ [U1S1 档案](/brands/u1s1/)（#10，¥20/月·120GB 真月付＋8/11 晚高峰截图） ｜ [极连云档案](/brands/jilianyun/)（#07，¥18/月·100GB＋22:46 晚高峰图） ｜ [光速云档案](/brands/guangsuyun/)（#01，¥99/年·69GB/月＋¥25/月·168GB）
   - <strong>站内工具与总库</strong>：[前往品牌横向比较工具](/tools/#brand-compare) ｜ [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="神行加速"
  brand-slug="shenxing"
  register-url="https://qwerty.shenxingaff.com/#/?code=gawDQqVE"
  :coupons="['xs0077']"
  review-url="/reviews/shenxing/"
  note=""
/>

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '神行加速在机场塔 13 家商业推荐榜内吗？目前属于什么归档定位？', a: '不在。机场塔固定商业推荐顺序仅包含 01 光速云至 13 快狸；神行加速（Shenxing）在总库编号 #28，属于“完整品牌库在档（非顶部 13 家商业名单）”的现役记录（active_record，commercialRank 为 null），数据来源为 src-brand-list-2026-12-08。机场塔及 Telegram @XXFF555333 均非神行加速官方客服。' },
  { q: '神行加速“年付折合约 ¥14/月 120GB”可以只买单月 ¥14 吗？理论年付与每百 GB 成本是多少？', a: '不代表单月零售价为 ¥14。根据 data/plans.json，条目 shenxing-entry 标为 yearly_monthly_equiv_ref（年付折算参考，entry_reference_only），对应每月重置 120GB，按 12 个月简单估算理论年总额约 ¥168/年，折合每 100GB 成本约 ¥11.67。后台是否有独立月付试错套餐、以及新用户 7 折优惠码 xs0077 是折前还是折后口径，须登录官方结账页核实。' },
  { q: '神行加速公开支持哪些代理协议与客户端？兼容 Clash Verge Rev 和 v2rayN 吗？', a: '在 data/brands.json 中，神行加速明确标注 IEPL 专线与 VLESS 协议，且同时提供官方自研客户端与第三方订阅导入（supportsThirdPartySub 为 true）。在 data/compatibility.json 中，官方自研端为 supported，Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为 vendor_reported_supported，sing-box 系客户端标记为 conditional_sub_format。' },
  { q: '神行加速为什么被归为“介于 5.6 元档与 20 元档之间”？比 5.6 元档贵在哪？', a: '站内 ¥5.6/月（如大佬云、榴莲云、环球梯）每月流量均为 60GB，而 ¥20/月 标准档（如 U1S1 普通人包、暮光加速）提供 120GB 但全年需 ¥240。神行加速保留了 120GB/月 配额（是 5.6 元档的两倍），并通过年付折算把月均参考价压到约 ¥14/月（每百 GB 约 ¥11.67）。不过两者均缺乏 8/11 测速截图，尚不能从实测速度上证明谁更快。' },
  { q: '神行加速有 8/11 测速截图、10/19 文字表或 ChatGPT/Netflix 解锁测试吗？', a: '均无。神行加速未包含在 2026-08-11 16 家测速截图包（screenshotEvidenceIds 为空，0 份截图），也无 7/18-19 晚高峰图、8/19 MiaoKo 图及 2026-10-19 文字测速记录（hasTextSpeedRecord 为 false）；data/availability.json 中全部 9 项 AI 与流媒体服务一律如实标为 not_tested。' }
]" />
