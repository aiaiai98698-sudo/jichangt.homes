---
title: 环球梯机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 环球梯档案
description: 环球梯（Huanqiuti）完整品牌档案：总库#29、非顶部13家商业榜在档，2024年运营 / 年付折算5.6元/月（60GB） / IEPL+VLESS双端支持 / 原始注册URL不带Hash原样保留及0截图未实测边界。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 环球梯在机场塔 13 家固定商业推荐榜内吗？目前处于什么状态？
    a: "不在。机场塔 13 家商业推荐序列仅包括 01 光速云至 13 快狸；环球梯（Huanqiuti）在总库编号 #29，属于“完整品牌库在档（非顶部 13 家商业名单）”的现役记录（active_record，commercialRank 为 null）。机场塔及 Telegram @XXFF555333 均非环球梯官方客服。"
  - q: 环球梯的“¥5.6/月（60GB）”能按单月 ¥5.6 购买吗？折合每百 GB 单价是多少？
    a: 不能直接认定可按单月 ¥5.6 零售购买。data/plans.json 明确标注 huanqiuti-entry 的计费方式为 yearly_monthly_equiv_ref（年付折算参考，entry_reference_only），代表整年预付后的月均摊算参考（每月重置 60GB，理论年付约 ¥67.2/年，每 100GB 成本约 ¥9.33）。后台是否有独立月付小包以及优惠码 HQ66 的具体折扣规则，须登录官网面板确认。
  - q: "为什么环球梯注册链接 https://qwerty.huanqiutiaff.com/?code=9I4KRNPH 里没有 #/ Hash 符号？"
    a: "依据 data/affiliate-links.json 审计附注“原始URL不带Hash，按原文保留”，环球梯提交入库时的原始注册链接就不含 Vue/SPA 常见的 #/ Hash 路由片段。机场塔严格按原文零改写保留，请勿自行添加 #/，以免导致邀请参数失效或页面路由异常。"
  - q: 环球梯和同为 5.6 元档的榴莲云、大佬云相比，在协议与客户端上有什么差异？
    a: 商业第 05 位大佬云、非商业在档闪电鼠、云界线与环球梯均明确标注了 VLESS 协议，而榴莲云协议留白。因此环球梯在 data/compatibility.json 中除官方自研端（supported）外，Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为 vendor_reported_supported，sing-box 系客户端为 conditional_sub_format，协议明确度高于榴莲云。
  - q: 环球梯有 8/11 测速截图、10/19 文字记录或 AI/流媒体解锁测试吗？
    a: 均无。环球梯未纳入 2026-08-11 16 家测速截图包（0 份截图），也无 7/18-19 晚高峰图、8/19 MiaoKo 图或 2026-10-19 非晚高峰文字表；data/availability.json 中全部 9 项 AI 与流媒体均严格标为 not_tested。
---

# 环球梯（Huanqiuti）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：环球梯（Huanqiuti，`huanqiuti`）在机场塔（<code>https://jichangt.homes</code>）原始总库中编号 <strong>#29</strong>，当前定位为 <strong>完整品牌库在档（非顶部 13 家商业名单）</strong>（不在 01 光速云至 13 快狸固定商业榜内，<code>operationStatus: active_record</code>，<code>commercialRank: null</code>）。核心特征记录：2024 年运营 / 标称 IEPL 专线 / 公开协议 <code>VLESS</code> / 年付折算入门参考 <code>¥5.6/月（60GB/月）</code> / 自研客户端与第三方订阅双支持 / 优惠码 <code>HQ66</code> / <strong>原始注册 URL 不带 <code>#/</code> Hash 符号并按原文保真留存</strong>。证据覆盖方面，目前缺完整多档价格表，站内 <strong>0 份原始测速截图、无 10/19 文字表、9 项 AI 与流媒体全部为 <code>not_tested</code></strong>。所有字段严格区分品牌自述、历史档案与实测截图，机场塔及 Telegram <code>@XXFF555333</code> 均非官方客服。

<InfrastructureSnapshot brand-slug="huanqiuti" />

---

## 一、基础实体编号、非商业在档定位与无 Hash 入口留痕

在机场塔 Signal Tower 全库 33 家实体架构中，<strong>环球梯（Huanqiuti）</strong>编号为 <code>#29</code>，信息来源于 <code>src-brand-list-2026-12-08</code>（<code>dataStatus: user_supplied</code>）。它虽处于非顶部 13 家商业序列之外（<code>isPrimaryCommercial: false</code>），但作为 5.6 元低预算五品牌集群（大佬云、闪电鼠、云界线、榴莲云、环球梯）的成员之一，本站仍对其全部实体字段与链接保真要求做完整建档。

| 实体档案维度 | 结构化字段值 | 资料来源与数据状态 | 审计注解与留白边界 |
|---|---|---|---|
| <strong>实体编号与展示位序</strong> | 总库 #29 / 非顶部 13 家商业榜 | <code>user_supplied</code> | 活跃建档（<code>active_record</code>），不占商业主推排序 |
| <strong>运营时间（资料记载）</strong> | 2024 年 | <code>vendor_reported</code> | 与 5.6 元集群及神行加速同批 2024 年资料 |
| <strong>标称线路与协议</strong> | IEPL 专线 / <code>VLESS</code> | <code>vendor_reported</code> | 协议明确标注 <code>VLESS</code>，优于协议空白条目 |
| <strong>地区清单与标称带宽</strong> | 均未详列（<code>regions: []</code> / <code>nominalBandwidth: null</code>） | <code>unknown</code> | 具体地区分布与节点数量须登录后进面板核实 |
| <strong>设备限制与流量倍率</strong> | 设备限制未详列 · 流量倍率未标明（均 <code>null</code>） | <code>unknown</code> | 未披露是否全部节点 <code>1x</code> 扣费或限制在线终端数 |
| <strong>支付方式资料</strong> | 未详列（<code>paymentMethods: []</code>） | <code>unknown</code> | 付款渠道须以官网结算收银台实显为准 |
| <strong>优惠码与原始入口特征</strong> | <code>HQ66</code>（<code>status: active</code>） | <code>user_supplied</code> | <strong>原始 URL <code>https://qwerty.huanqiutiaff.com/?code=9I4KRNPH</code> 不带 <code>#/</code> Hash</strong>，按原文保留 |

---

## 二、线路类型、VLESS 协议矩阵与客户端兼容边界

1. <strong>IEPL 专线定位与已知留白</strong>：环球梯在 <code>data/brands.json</code> 中标称提供 <strong>IEPL 专线</strong> 并明确使用 <strong><code>VLESS</code></strong> 协议，但与同价位其余低预算参考档相似，其节点地区列表（<code>regions</code>）、标称带宽、流量倍率与设备数限制均处于未填报状态（<code>null</code> / <code>[]</code>）。在缺乏公开节点列表的前提下，消费者不可先行假定其包含特定冷门区或原生住宅 IP。
2. <strong>全生态双端支持矩阵</strong>：根据 <code>data/brands.json</code> 与 <code>data/compatibility.json</code>，环球梯既提供官方自研客户端（<code>hasProprietaryClient: true</code>，<code>proprietaryClient: supported</code>），又支持第三方订阅导入（<code>supportsThirdPartySub: true</code>）：
   - <strong>Clash Verge Rev / Shadowrocket / v2rayN</strong>：全部标记为 <strong><code>vendor_reported_supported</code></strong>。相比协议字段留白的 [榴莲云](/brands/liulianyun/)（<code>v2rayN: unknown</code>），环球梯因写明了 <code>VLESS</code>，在桌面端 [Clash Verge Rev](/clients/clash-verge-rev/)、[v2rayN](/clients/v2rayn/) 及移动端 [Shadowrocket](/clients/shadowrocket/) 上的理论适配确定性更高；
   - <strong>sing-box 客户端</strong>（如 [sing-box](/clients/sing-box/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)）：标记为 <strong><code>conditional_sub_format</code></strong>，表示需视后台订阅导出格式或转换规则而定，建议使用最新 Mihomo/Xray 核心或遵循 [第三方订阅导入指南](/academy/subscription-guide/) 完成导入。
3. <strong>无 Hash 原始链接保真说明</strong>：机场塔绝大多数同架构推广地址带有 <code>/#/?code=</code> 结构，而环球梯原始地址为 <code>https://qwerty.huanqiutiaff.com/?code=9I4KRNPH</code>（纯查询参数直连，不带 Hash）。<code>data/affiliate-links.json</code> 特意加注“原始URL不带Hash，按原文保留”，避免人工改写 URL 破坏邀请参数绑定。

---

## 三、结构化套餐参考记录与单位成本精算

按 <code>data/plans.json</code> 核对，环球梯当前 <code>hasFullPlanTable: false</code>，<code>planCount: 1</code>，无历史价格冲突记录（<code>historicalPlanCount: 0</code>），仅录入 1 条类型为 <code>entry_reference_only</code> 的年付折算参考条目：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 折算理论年总额 | 折算每 100GB 成本 | 数据状态 |
|---|---|---:|---:|---|---:|---:|---|
| 年付折算入门参考（缺完整表） | 年付折算参考（<code>yearly_monthly_equiv_ref</code>） | ¥5.6 | 60GB | 每月重置（<code>monthly_reset</code>） | 约 ¥67.2 / 年 | ¥9.33 | <code>entry_reference_only</code>（<code>vendor_reported</code>） |

### 计费口径误区与同价带横向算账

- <strong>严格区分“年付折算 ¥5.6/月”与“单月付 ¥5.6”</strong>：该参考条目计费周期为 <code>yearly_monthly_equiv_ref</code>，意味着账面 <code>¥5.6/月</code> 是整年预付成本（约 ¥67.2/年级别）摊算到 12 个月的结果，对应每月重置 <code>60GB</code>（全年总流量 720GB，每 100GB 约 <strong>¥9.33</strong>），而非支持只买一个月 ¥5.6。至于官网商城是否有低门槛单月付体验包，以及优惠码 <code>HQ66</code>（及常见季付/年付折扣）如何叠加计算，须登录后台查看实际价目表。
- <strong>与全年总流量包及透明年付的差异对照</strong>：部分读者容易把同在非顶部库的小明 Cloud 与环球梯混为一谈，其实两者计费模型截然不同——[小明 Cloud](/brands/xiaoming-cloud/) 的 <code>¥20/365天 600G</code> 与 <code>¥40/365天 2000G</code> 明确为 <strong>全年总流量包（<code>annual_total</code>）</strong>，耗尽即止；环球梯则记录为 <strong>每月重置 60GB（<code>monthly_reset</code>）</strong>。若对比站内保有完整价格表与 <code>2026-08-11</code> 实测截图的百元内年付，商业第 01 位 [光速云](/brands/guangsuyun/) 轻量版（¥99/年·69GB/月，每百 GB ¥11.96）与第 10 位 [U1S1](/brands/u1s1/) 就是好用包（¥96/年·60GB/月，每百 GB ¥13.33，含 22:33 晚高峰截图）提供了更高的账单与实测透明度。

---

## 四、原始测试证据覆盖度与 AI/流媒体可用性边界

### 1. 原始测速截图与文字表覆盖状态（0 截图未实测）

> 本品牌暂未提供可公开展示的原始节点测速截图（<code>not_tested</code> / 资料待补充），绝不以模拟数值或样式图代替实测。

在机场塔四大证据批处理档案中（<code>7/18-19</code> 晚高峰、<code>8/11</code> 16 家实验室截图包、<code>8/19</code> MiaoKo 三网图、<code>10/19</code> 非晚高峰文字表），环球梯均未留下任何原始测试记录（<code>screenshotEvidenceIds: []</code>，<code>hasTextSpeedRecord: false</code>）。本站坚决不凭“IEPL 专线”标签主观推测延迟或下载速率，也不从其他 5.6 元档机场平移测速结论。

### 2. AI 与流媒体资料可用性边界

<ServiceAvailabilityMatrix brand-slug="huanqiuti" />

据 <code>data/availability.json</code> 记载，环球梯在 <strong>ChatGPT、Claude、Gemini、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 全部 9 项服务中均标记为 <code>not_tested</code></strong>（备注：“现有资料未提供统一逐项 AI 或流媒体实测数据”）。若有海外 AI 工具高频刚需或流媒体原生区要求，购前无法仅靠当前公开档案确认可用性。

---

## 五、风险提示、关联实体与替代路径

1. <strong>四大风控与合规提醒</strong>：第一，<strong>警惕年付盲买风险</strong>，在既无完整多档价目表又无任何测速图的前提下，如果官网缺乏短期月付试用档，直接预付整年款项存在较高试错不确定性；第二，<strong>设备数与高倍率未披露（<code>null</code>）</strong>，如部分高速节点设高倍率扣费，60GB 月配额会大幅缩水；第三，<strong>保留原始无 Hash 链接访问习惯</strong>，勿自行修改推广链接路径；第四，当前无核实的退款保证条款，消费前须自查官网服务协议（延伸阅读 [退款与售后政策核查](/intel/refund-policies/)）。
2. <strong>关联实体内链与竞品对照路径</strong>：
   - <strong>同品牌深度评测</strong>：[阅读 环球梯 独立深度评测文章](/reviews/huanqiuti/)
   - <strong>5.6 元低预算集群互比</strong>：[5.6 元级低预算五品牌专题横评](/compare/budget-56-tier-comparison/) ｜ [大佬云档案](/brands/dalaoyun/)（#05） ｜ [闪电鼠档案](/brands/shandianshu/)（#25） ｜ [云界线档案](/brands/yunjiexian/)（#26） ｜ [榴莲云档案](/brands/liulianyun/)（#27）
   - <strong>有实测截图替代参照</strong>：[U1S1 档案](/brands/u1s1/)（#10，¥96/年·60GB/月＋8/11 22:33 晚高峰截图） ｜ [极连云档案](/brands/jilianyun/)（#07，¥18/月·100GB＋8/11 22:46 晚高峰截图） ｜ [光速云档案](/brands/guangsuyun/)（#01，¥99/年·69GB/月＋6 份实测原图）
   - <strong>站内工具与总库</strong>：[前往品牌横向比较工具](/tools/#brand-compare) ｜ [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="环球梯"
  brand-slug="huanqiuti"
  register-url="https://qwerty.huanqiutiaff.com/?code=9I4KRNPH"
  :coupons="['HQ66']"
  review-url="/reviews/huanqiuti/"
  note="原始URL不带Hash，按原文保留"
/>

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '环球梯在机场塔 13 家固定商业推荐榜内吗？目前处于什么状态？', a: '不在。机场塔 13 家商业推荐序列仅包括 01 光速云至 13 快狸；环球梯（Huanqiuti）在总库编号 #29，属于“完整品牌库在档（非顶部 13 家商业名单）”的现役记录（active_record，commercialRank 为 null）。机场塔及 Telegram @XXFF555333 均非环球梯官方客服。' },
  { q: '环球梯的“¥5.6/月（60GB）”能按单月 ¥5.6 购买吗？折合每百 GB 单价是多少？', a: '不能直接认定可按单月 ¥5.6 零售购买。data/plans.json 明确标注 huanqiuti-entry 的计费方式为 yearly_monthly_equiv_ref（年付折算参考，entry_reference_only），代表整年预付后的月均摊算参考（每月重置 60GB，理论年付约 ¥67.2/年，每 100GB 成本约 ¥9.33）。后台是否有独立月付小包以及优惠码 HQ66 的具体折扣规则，须登录官网面板确认。' },
  { q: '为什么环球梯注册链接 https://qwerty.huanqiutiaff.com/?code=9I4KRNPH 里没有 #/ Hash 符号？', a: '依据 data/affiliate-links.json 审计附注“原始URL不带Hash，按原文保留”，环球梯提交入库时的原始注册链接就不含 Vue/SPA 常见的 #/ Hash 路由片段。机场塔严格按原文零改写保留，请勿自行添加 #/，以免导致邀请参数失效或页面路由异常。' },
  { q: '环球梯和同为 5.6 元档的榴莲云、大佬云相比，在协议与客户端上有什么差异？', a: '商业第 05 位大佬云、非商业在档闪电鼠、云界线与环球梯均明确标注了 VLESS 协议，而榴莲云协议留白。因此环球梯在 data/compatibility.json 中除官方自研端（supported）外，Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为 vendor_reported_supported，sing-box 系客户端为 conditional_sub_format，协议明确度高于榴莲云。' },
  { q: '环球梯有 8/11 测速截图、10/19 文字记录或 AI/流媒体解锁测试吗？', a: '均无。环球梯未纳入 2026-08-11 16 家测速截图包（0 份截图），也无 7/18-19 晚高峰图、8/19 MiaoKo 图或 2026-10-19 非晚高峰文字表；data/availability.json 中全部 9 项 AI 与流媒体均严格标为 not_tested。' }
]" />
