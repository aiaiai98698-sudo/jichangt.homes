---
title: 闪电鼠机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 闪电鼠档案
description: 闪电鼠（Shandianshu）完整品牌档案：总库#25、非顶部13家商业名单，2024年运营 / IEPL专线+VLESS / 自研端+第三方订阅双支持 / 年付折算约5.6元/月（60GB）低预算参考、季付及以上7折与优惠码sd88 / 缺完整价目表与零原始测速截图。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 闪电鼠在机场塔处于什么定位？它和大佬云（#05）是什么关系？
    a: "闪电鼠（Shandianshu，shandianshu）在机场塔原始总库编号为 #25，属于“完整品牌库在档（非顶部 13 家商业名单）”的 active_record 实体，不在 01 光速云至 13 快狸固定商业榜内。它在建档规格上与商业第 05 位大佬云（以及云界线、环球梯）高度相似：同为 2024 年运营资料、IEPL 专线、VLESS、双端支持、¥5.6/月（60GB）年付折算参考及季付及以上 7 折，但注册域名与优惠码（sd88 vs dly888）彼此独立，本站不臆测底层运营归属。机场塔与 Telegram @XXFF555333 均非其官方客服。"
  - q: 闪电鼠的“5.6元/月（60GB）”能只花 5.6 元买一个月试用吗？
    a: 不能直接这样预设。在 data/plans.json 中，闪电鼠仅有的条目（shandianshu-entry）计费类型标为 yearly_monthly_equiv_ref（年付折算入门参考，状态 entry_reference_only），折合全年理论总额约为 ¥67.2（60GB/月，每百 GB 约 ¥9.33）。由于缺少完整多档价目表（hasFullPlanTable 为 false），是否存在单月试错档以及优惠码 sd88 能否叠加“季付及以上 7 折”，必须注册登录官网后台核实。
  - q: 闪电鼠支持 Clash Verge Rev、Shadowrocket、v2rayN 和官方自研客户端吗？
    a: "档案记载具备双端支持前提。根据 data/brands.json 与 data/compatibility.json，闪电鼠同时提供自研专属客户端（proprietaryClient: supported）与第三方订阅导入（supportsThirdPartySub: true），Clash Verge Rev、Shadowrocket 与 v2rayN 均为 vendor_reported_supported，sing-box 系客户端为 conditional_sub_format。由于采用 VLESS 协议，建议使用最新 Mihomo 或 Xray 内核客户端。"
  - q: 闪电鼠为什么没有 8/11 测速截图，也没有 10/19 文字测速记录？
    a: 闪电鼠未收录在 2026-08-11 16 机场截图包、7/18-19 晚高峰批次以及 2026-10-19 五地区非晚高峰文字表中（screenshotEvidenceIds 为空，hasTextSpeedRecord 为 false）。机场塔严格遵守“无实测绝不造假”原则，因此对其速度表现与 9 项 AI/流媒体可用性全部如实标为 not_tested。
  - q: 购买闪电鼠前，最需要重点核实哪几项未知参数？
    a: 最核心的三项未知参数是：地区与节点清单（regions 为空数组）、流量倍率（trafficMultiplier 为 null，若存在 2x 节点则每月 60GB 净额将缩水为 30GB）以及同时在线设备数上限（deviceLimit 为 null）。此外应先核对控制台是否有短周期月付/季付试错档，避免在零实测截图前提下直接预付整年。
---

# 闪电鼠（Shandianshu）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：闪电鼠在机场塔原始总库中编号 <strong>#25</strong>，当前定位为 <strong>完整品牌库在档（非顶部 13 家商业名单）</strong>（不在 <code>01 光速云</code> 至 <code>13 快狸</code> 固定商业序列内，档案状态为 <code>active_record</code>）。核心特征记录：2024 年运营 / <strong>IEPL 专线 + VLESS 协议</strong> / <strong>自研专属客户端 + 第三方订阅双支持</strong> / <strong>年付折算约 <code>¥5.6/月</code>（60GB/月，折合 <code>¥9.33/100GB</code>）</strong>低预算参考档，记录有“季付及以上 7 折”及优惠码 <code>sd88</code>。但必须直面四项硬性证据缺口：<strong>① 缺完整多档套餐表（<code>hasFullPlanTable: false</code>），<code>¥5.6/月</code> 为年付折算参考而非确定可单月 5.6 元零买；② 零原始测速截图（0 份）且无 10/19 文字测速记录；③ 地区清单、设备限制、流量倍率与支付方式均留白；④ 9 项 AI 与流媒体全部处于 <code>not_tested</code> 状态</strong>。所有字段均按来源严格区分品牌自述、历史档案与实测证据，机场塔（<code>https://jichangt.homes</code>）及 Telegram <code>@XXFF555333</code> 非官方客服。

<InfrastructureSnapshot brand-slug="shandianshu" />

---

## 一、实体坐标、非商业在档定位与“5.6 元镜像集群”核查

在机场塔（<code>https://jichangt.homes</code>）全库 33 家实体分类中，<strong>闪电鼠（Shandianshu，<code>shandianshu</code>）</strong>原始总库编号为 <code>#25</code>，无商业推荐顺位（<code>commercialRank: null</code>，<code>isPrimaryCommercial: false</code>）。站在全库对比视角下，闪电鼠最值得读者注意的特征在于：它并非孤立样本，而是站内“2024 年 ¥5.6/月年付折算五品牌集群”的一员——与商业第 05 位 [大佬云](/brands/dalaoyun/)（#05）、以及同为非顶部在档的 [云界线](/brands/yunjiexian/)（#26）、[榴莲云](/brands/liulianyun/)（#27）、[环球梯](/brands/huanqiuti/)（#29）在公开建档字段上呈高度镜像重合（详见 [5.6 元级低预算全面横评](/compare/budget-56-tier-comparison/)）。

| 实体档案维度 | 结构化字段值 | 资料来源与数据状态 | 审计注解与留白边界 |
|---|---|---|---|
| <strong>实体编号与展示位序</strong> | 总库 #25 / 非顶部 13 家商业名单 | <code>user_supplied</code> | 独立在档活跃记录（<code>active_record</code>），无历史价格冲突记录 |
| <strong>运营时间（资料记载）</strong> | 2024 年 | <code>vendor_reported</code> | 与同集群五品牌同年建档，缺少跨年多轮大样本测速留档 |
| <strong>标称线路与地区覆盖</strong> | IEPL专线 / 地区数组为空（<code>[]</code>） | <code>vendor_reported</code> / <code>unknown</code> | 未公布涵盖哪些具体国家/地区及单区节点数量 |
| <strong>公开协议与客户端政策</strong> | VLESS / 自研客户端 + 第三方订阅双支持 | <code>vendor_reported</code> | 比未单列协议的榴莲云多出明确 <code>VLESS</code> 协议声明 |
| <strong>设备数、倍率与带宽</strong> | 均未详列（<code>null</code>） | <code>unknown</code> | 60GB 小配额前提下，<strong>流量倍率未知（是否全 1x）</strong>风险需优先核查 |
| <strong>优惠政策与优惠码</strong> | 季付及以上7折（标语）/ <code>sd88</code> | <code>user_supplied</code> | 7 折与 <code>sd88</code> 究竟互斥抑或叠加，须进购物车实付页校验 |

---

## 二、协议架构与“自研 + 第三方订阅”双端兼容边界

1. <strong>双端开放模式带来的工程弹性</strong>：与强制锁定自家闭源软件的 [灵猫网络](/brands/civetnet/)（#19）、[SOGO云](/brands/sogoyun/)（#21）、[闪跃](/brands/shanyue/)（#23）、[全球云](/brands/globalcloud/)（#24）不同，闪电鼠在 <code>data/brands.json</code> 与 <code>data/compatibility.json</code> 中同时具备 <code>hasProprietaryClient: true</code> 与 <code>supportsThirdPartySub: true</code> 两项记录：
   - <strong>自研专属客户端（<code>proprietaryClient</code>）</strong>：<code>supported</code>（适合希望快速登录上手的非技术用户）；
   - <strong>Clash Verge Rev / Shadowrocket / v2rayN</strong>：全部标记为 <code>vendor_reported_supported</code>（品牌资料记载支持第三方订阅导入）；
   - <strong>sing-box 系列客户端（SFI / SFA / SFM）</strong>：标记为 <code>conditional_sub_format</code>（视控制台是否直接提供 sing-box 格式或通用转换链接而定）。
2. <strong>VLESS 协议对客户端内核的约束</strong>：闪电鼠明文标出了 <code>VLESS</code> 协议。在实际机场部署中，VLESS 往往搭配 Reality、XTLS-Vision 或 WebSocket+TLS 传输配置，老旧版本的 Clash（已归档旧核）或过期 v2rayN 无法正常解析。因此若选择导入第三方客户端，务必采用官方活跃维护的最新版 <strong>Mihomo（Clash Verge Rev / FlClash / Clash Mi）或 Xray 内核</strong>；兼容性备注亦提示“具体节点新协议兼容性仍以订阅下发格式为准”（参考 [第三方客户端百科全书](/clients/)）。

---

## 三、入门参考价格账本与“缺完整价目表”审计

在 <code>data/plans.json</code> 中，闪电鼠属于 <code>hasFullPlanTable: false</code>（缺少完整多档套餐价格表）的品牌，当前仅录入一条入门折算参考（<code>shandianshu-entry</code>）：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 折算年约总价 | 折算每 100GB 成本 | 数据状态 |
|---|---|---:|---|---|---:|---:|---|
| 年付折算入门参考（缺完整表） | 年付折算参考 | ¥5.6 | 60GB | 每月重置 | 约 ¥67.2/年（720GB） | ¥9.33 | entry_reference_only |

### 价格口径拆解与预算风险提醒

- <strong>切勿把 <code>yearly_monthly_equiv_ref</code> 当成 5.6 元单月付</strong>：<code>¥5.6/月</code> 是年付总额摊薄到 12 个月的折算参考价（`5.6 × 12 = 67.2`），并非承诺只需掏 5.6 元即可体验 30 天。按照“季付及以上 7 折”线索推算，该年付价位可能对应原价约 ¥96/年叠 7 折后的结果（`96 × 0.7 = 67.2`），而是否还支持叠加优惠码 <code>sd88</code>、以及官网后台是否存在单月付/季付入门体验包，由于缺少完整价格表，必须注册登录后查看真实结算账单。
- <strong>倍率缺失下的净流量敏感度</strong>：每月 60GB（年总 720GB）账面折合 <strong>¥9.33 / 100GB</strong>，在 IEPL 标称线路中属于极低价档；但 60GB 本身容错空间有限——一旦后台部分优质地区节点设为 <code>2x</code> 甚至 <code>3x</code> 流量倍率，净可用流量会立刻缩水至 20–30GB/月，实际每百 GB 成本就会变成 ¥18.67–¥28.00。同时，物理 IEPL 专线存在固定带宽成本，过低年均价格在缺乏实测图的情况下也往往伴随更高的超售或晚高峰竞争风险。

---

## 四、原始测试证据空白与流媒体/AI 解锁边界

> 本品牌暂未提供可公开展示的原始节点测速截图（<code>not_tested</code> / 资料待补充），绝不以模拟数值或样式图代替实测。

<ServiceAvailabilityMatrix brand-slug="shandianshu" />

闪电鼠在 <code>data/evidence.json</code>（0 份截图）与 <code>data/performance.json</code>（无 10/19 文字记录）中均为完全空白；而在 <code>data/availability.json</code> 中，<strong>ChatGPT、Claude、Gemini、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 全部 9 项均标记为 <code>not_tested</code></strong>，并明注“现有资料未提供统一逐项 AI 或流媒体实测数据”。因此，在没有客观截图支撑的情况下，不能预判其香港/新加坡/美西节点的真实延迟、晚高峰吞吐及流媒体/AI 解锁率。

---

## 五、风险提示、关联实体与替代路径

1. <strong>消费边界与风险提醒</strong>：第一，<strong>零截图、零文字测速、缺完整价格表、缺地区与倍率信息</strong>，属于高信息不对称档案，强烈建议先注册查看后台是否有短周期月付或季付试错档，<strong>避免在零测试前提下一次性预付整年</strong>；第二，<strong>核实折扣与码值规则</strong>，结账时确认 <code>sd88</code> 与“季付及以上 7 折”是否互斥，以及是否含隐藏手续费；第三，<strong>不要混淆全年总流量与每月重置口径</strong>，若需要对比更透明的低价年付，可对照写明 <code>annual_total</code> 口径的 [小明 Cloud档案](/brands/xiaoming-cloud/)（#14，365天 20元 600G / 40元 2000G 均为全年总流量，不在 13 家商业榜内）。
2. <strong>关联实体内链与竞品对照</strong>：
   - <strong>同品牌深研</strong>：[阅读 闪电鼠 独立深度评测文章](/reviews/shandianshu/)
   - <strong>“5.6 元折算集群”内部对照</strong>：商业序列内同规格样本为 [大佬云档案](/brands/dalaoyun/)（#05）；非顶部库同集群样本包括 [云界线档案](/brands/yunjiexian/)（#26，保留双无 Hash 注册码）、[榴莲云档案](/brands/liulianyun/)（#27，协议未明）与 [环球梯档案](/brands/huanqiuti/)（#29）；横向深度剖析请见 [5.6 元级低预算全面横评](/compare/budget-56-tier-comparison/)。
   - <strong>有实测截图的低预算替代</strong>：若希望在 60GB 年付或 18–25 元月付中优先看到原始测速图，可对比非商业组含 8/11 截图的 [二猫云档案](/brands/ermaoyun/)（#15，¥89/年·每月 60GB）与商业组含 22:46 晚高峰截图的 [极连云档案](/brands/jilianyun/)（#07，¥18/月·100GB）。
   - <strong>站内工具与总库</strong>：[前往品牌横向比较工具](/tools/#brand-compare) ｜ [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="闪电鼠"
  brand-slug="shandianshu"
  register-url="https://qwerty.shandianshuaff.com/#/?code=rUE75iYh"
  :coupons="['sd88']"
  review-url="/reviews/shandianshu/"
  note=""
/>

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '闪电鼠在机场塔处于什么定位？它和大佬云（#05）是什么关系？', a: '闪电鼠（Shandianshu，shandianshu）在机场塔原始总库编号为 #25，属于“完整品牌库在档（非顶部 13 家商业名单）”的 active_record 实体，不在 01 光速云至 13 快狸固定商业榜内。它在建档规格上与商业第 05 位大佬云（以及云界线、环球梯）高度相似：同为 2024 年运营资料、IEPL 专线、VLESS、双端支持、¥5.6/月（60GB）年付折算参考及季付及以上 7 折，但注册域名与优惠码（sd88 vs dly888）彼此独立，本站不臆测底层运营归属。机场塔与 Telegram @XXFF555333 均非其官方客服。' },
  { q: '闪电鼠的“5.6元/月（60GB）”能只花 5.6 元买一个月试用吗？', a: '不能直接这样预设。在 data/plans.json 中，闪电鼠仅有的条目（shandianshu-entry）计费类型标为 yearly_monthly_equiv_ref（年付折算入门参考，状态 entry_reference_only），折合全年理论总额约为 ¥67.2（60GB/月，每百 GB 约 ¥9.33）。由于缺少完整多档价目表（hasFullPlanTable 为 false），是否存在单月试错档以及优惠码 sd88 能否叠加“季付及以上 7 折”，必须注册登录官网后台核实。' },
  { q: '闪电鼠支持 Clash Verge Rev、Shadowrocket、v2rayN 和官方自研客户端吗？', a: '档案记载具备双端支持前提。根据 data/brands.json 与 data/compatibility.json，闪电鼠同时提供自研专属客户端（proprietaryClient: supported）与第三方订阅导入（supportsThirdPartySub: true），Clash Verge Rev、Shadowrocket 与 v2rayN 均为 vendor_reported_supported，sing-box 系客户端为 conditional_sub_format。由于采用 VLESS 协议，建议使用最新 Mihomo 或 Xray 内核客户端。' },
  { q: '闪电鼠为什么没有 8/11 测速截图，也没有 10/19 文字测速记录？', a: '闪电鼠未收录在 2026-08-11 16 机场截图包、7/18-19 晚高峰批次以及 2026-10-19 五地区非晚高峰文字表中（screenshotEvidenceIds 为空，hasTextSpeedRecord 为 false）。机场塔严格遵守“无实测绝不造假”原则，因此对其速度表现与 9 项 AI/流媒体可用性全部如实标为 not_tested。' },
  { q: '购买闪电鼠前，最需要重点核实哪几项未知参数？', a: '最核心的三项未知参数是：地区与节点清单（regions 为空数组）、流量倍率（trafficMultiplier 为 null，若存在 2x 节点则每月 60GB 净额将缩水为 30GB）以及同时在线设备数上限（deviceLimit 为 null）。此外应先核对控制台是否有短周期月付/季付试错档，避免在零实测截图前提下直接预付整年。' }
]" />
