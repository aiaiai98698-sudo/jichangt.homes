---
title: 梯子云机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 梯子云档案
description: 梯子云（TiziYun）完整品牌档案：总库#30、非顶部13家商业榜在档，2025年运营 / 年付折算约7.4元/月（60GB） / 2Gbps+独立带宽与60+节点自述 / 全平台自研客户端与通用订阅双支持及0截图边界。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 梯子云在机场塔 13 家商业推荐榜内吗？目前属于什么归档定位？
    a: "不在。机场塔固定商业推荐顺序仅包含 01 光速云至 13 快狸；梯子云（TiziYun）在总库编号 #30，是完整品牌库中现役活跃建档（active_record）的最后一位（紧随其后的 #31–#33 为 historical 历史归档），commercialRank 为 null。机场塔及 Telegram @XXFF555333 均非梯子云官方客服。"
  - q: 梯子云“年付折算约 ¥7.4/月（60GB）”可以直接只买一个月 ¥7.4 吗？实际成本如何？
    a: 不可以。根据 data/plans.json，tiziyun-entry 明确标注为 yearly_monthly_equiv_ref（年付折算参考，entry_reference_only），代表全年一次性预付后折合每月约 ¥7.4（理论年总额约 ¥88.8/年，每月重置 60GB，每 100GB 成本约 ¥12.33）。由于缺完整多档表，是否存在单月付体验档及优惠码 tiziyun 折扣细则，需登录后台查看。
  - q: 梯子云档案里的“2Gbps+ 独立带宽(官方)”和“港/日/新/美/台 60+ 节点”有实测验证吗？
    a: 尚未经过独立实测验证。这两项数值均来自 data/brands.json 中厂商提交的品牌自述（vendor_reported），且 2Gbps+ 指服务端端口或入口容量上限，并非单用户单线程下载速度承诺。站内目前既无梯子云的 8/11 测速截图，也无 10/19 文字速率表。
  - q: 梯子云同时支持官方客户端与 Clash/Shadowrocket 通用订阅吗？
    a: 是的。品牌资料明确记载全平台自研客户端与通用订阅双支持，且公开协议为 VLESS。在 data/compatibility.json 中，官方自研客户端标为 supported，Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为 vendor_reported_supported，sing-box 系客户端标记为 conditional_sub_format。
  - q: 梯子云对 ChatGPT、Claude、Netflix、Disney+、TikTok 的解锁状态如何标注？
    a: 仅属于品牌资料宣传（vendor_reported），尚无独立截图实测。在 data/availability.json 中，ChatGPT、Claude、Netflix、Disney+ 与 TikTok 标为 vendor_reported，而 Gemini、YouTube、HBO Max 与 Spotify 标为 unknown。对特定平台有硬需求的用户建议先以最小试错周期实测。
---

# 梯子云（TiziYun）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：梯子云（TiziYun，`tiziyun`）在机场塔（<code>https://jichangt.homes</code>）原始总库中编号 <strong>#30</strong>，当前定位为 <strong>完整品牌库在档（非顶部 13 家商业名单）</strong>（也是全库现役序列 <code>active_record</code> 中的最后一位，<code>commercialRank: null</code>）。核心特征记录：<strong>2025 年运营</strong> / 标称 IEPL 专线 / 公开协议 <code>VLESS</code> / 年付折算入门参考 <code>¥7.4/月（60GB/月）</code> / 优惠码 <code>tiziyun</code> / 官方资料宣传 <strong>2Gbps+ 独立带宽与港、日、新、美、台 60+ 节点</strong> / <strong>全平台自研客户端与通用订阅双支持</strong>。证据覆盖方面，目前缺完整多档价格表（<code>hasFullPlanTable: false</code>），站内 <strong>0 份原始测速截图、无 10/19 文字记录</strong>，AI 与流媒体部分仅存 <code>vendor_reported</code> 自述而无实拍验证。所有字段严格区分品牌自述、历史档案与实测截图，机场塔及 Telegram <code>@XXFF555333</code> 均非官方客服。

<InfrastructureSnapshot brand-slug="tiziyun" />

---

## 一、基础实体编号、非商业在档定位与数据来源核查

在机场塔 Signal Tower 全库 33 家品牌目录中，第 <code>#01–#13</code> 位为固定商业展示序列，第 <code>#14–#30</code> 位为非顶部商业但在档的活跃评测品牌（<code>active_record</code>），第 <code>#18</code> 及 <code>#31–#33</code> 则为 <code>historical</code> 历史归档。<strong>梯子云（TiziYun）</strong>排在第 <code>#30</code> 号，建档于 <code>src-brand-list-2026-12-08</code>（<code>dataStatus: user_supplied</code>），以其 <code>2025 年</code> 较新的运营周期与“双端开放”特征作为百元内年付梯度样本收录。

| 实体档案维度 | 结构化字段值 | 资料来源与数据状态 | 审计注解与留白边界 |
|---|---|---|---|
| <strong>实体编号与展示位序</strong> | 总库 #30 / 非顶部 13 家商业榜 | <code>user_supplied</code> | 现役活跃记录（<code>active_record</code>），不占商业主推位 |
| <strong>运营时间（资料记载）</strong> | 2025 年 | <code>vendor_reported</code> | 运营期较新，暂无跨年度长周期稳定追踪台账 |
| <strong>标称线路与协议</strong> | IEPL 专线 / <code>VLESS</code> | <code>vendor_reported</code> | 协议明确标示 <code>VLESS</code>，适配现代开源客户端 |
| <strong>宣传节点地区与带宽</strong> | 香港、日本、新加坡、美国、台湾（60+ 节点）/ <code>2Gbps+</code> 独立带宽(官方) | <code>vendor_reported</code> | <strong>属官方自述指标</strong>，尚未经过独立实测或核查 |
| <strong>设备限制与流量倍率</strong> | 设备限制未详列 · 流量倍率未标明（均 <code>null</code>） | <code>unknown</code> | 60GB/月 若遇高倍扣费或严苛设备数限制将显著缩水 |
| <strong>支付方式资料</strong> | 未详列（<code>paymentMethods: []</code>） | <code>unknown</code> | 具体付款渠道（如支付宝/微信/USDT）须进收银台确认 |
| <strong>资料记载优惠码</strong> | <code>tiziyun</code>（主入口 <code>status: active</code>） | <code>user_supplied</code> | 注册入口为 <code>https://tiziyun3.ladderaff.com/#/?code=7EmnpHs0</code> |

---

## 二、线路架构、带宽声明边界与双轨客户端兼容性

1. <strong>“2Gbps+ 独立带宽”与“60+ 节点”的客观阅读口径</strong>：梯子云是 <code>#25–#30</code> 低预算区间中罕见明确写出节点地区（<strong>香港、日本、新加坡、美国、台湾</strong>）和端口带宽参数（<strong>2Gbps+ 独立带宽(官方)</strong>）的品牌。但需要参照 [带宽与真实下载速度辨析](/academy/bandwidth-vs-download-speed/) 的工程常识加以区隔：服务端宣称的 <code>2Gbps+</code> 指机房入口或节点集群总端口容量，并不代表个人用户在晚高峰时段能获得 2Gbps 的单线程速率，在缺乏 8/11 截图佐证前，该数值只能作为架构宣传上限参考。
2. <strong>全平台自研一键端 ＋ 通用订阅双轨模式</strong>：在 <code>data/brands.json</code> 与 <code>data/compatibility.json</code> 中，梯子云在低预算生态里具有较强的客户端自由度：
   - <strong>官方自研客户端</strong>：<code>supported</code>（<code>hasProprietaryClient: true</code>），宣传覆盖全平台一键端，适合零基础用户免配置登录；
   - <strong>第三方开放订阅</strong>（<code>supportsThirdPartySub: true</code>，<code>thirdPartyClients: ["通用订阅"]</code>）：配合 <code>VLESS</code> 协议，<strong>Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为 <code>vendor_reported_supported</code></strong>，意味着进阶用户可在 [Clash Verge Rev](/clients/clash-verge-rev/)、[Shadowrocket](/clients/shadowrocket/)、[v2rayN](/clients/v2rayn/) 或桌面端 [FlClash](/clients/flclash/) 中直接拉取通用订阅做自定义分流；
   - <strong>sing-box 客户端</strong>：标记为 <code>conditional_sub_format</code>，导入 [sing-box](/clients/sing-box/) 或软路由 [OpenClash](/clients/openclash/)/[HomeProxy](/clients/homeproxy/) 前需核对后台是否直接下发兼容格式（参考 [第三方订阅导入指南](/academy/subscription-guide/)）。

---

## 三、结构化套餐参考记录与百元级年付单位成本解析

按 <code>data/plans.json</code> 核对，梯子云当前 <code>hasFullPlanTable: false</code>，<code>planCount: 1</code>，无历史价格冲突记录（<code>historicalPlanCount: 0</code>），仅保留 1 条 <code>entry_reference_only</code> 参考记录：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 折算理论年总额 | 折算每 100GB 成本 | 数据状态 |
|---|---|---:|---:|---|---:|---:|---|
| 年付折算入门参考（缺完整表） | 年付折算参考（<code>yearly_monthly_equiv_ref</code>） | ¥7.4 | 60GB | 每月重置（<code>monthly_reset</code>） | 约 ¥88.8 / 年 | ¥12.33 | <code>entry_reference_only</code>（<code>vendor_reported</code>） |

### 计费口径与同价带单位成本精细比较

- <strong>非单月 ¥7.4 零售价，折算年付约 ¥88.8/年</strong>：<code>tiziyun-entry</code> 明确为 <code>yearly_monthly_equiv_ref</code>（年付折算入门参考），对应每月重置 <code>60GB</code>（全年合计 720GB），折合每 100GB 成本约 <strong>¥12.33</strong>。由于缺少完整多档价目表，官网是否另设月付/季付试错档、优惠码 <code>tiziyun</code> 的实际减免力度与适用周期，均须登录后台商城核实。
- <strong>与 5.6 元集群及百元级年付主力横比</strong>：
  - 向下对比 [大佬云](/brands/dalaoyun/)、[闪电鼠](/brands/shandianshu/)、[环球梯](/brands/huanqiuti/) 的 <code>¥5.6/月（60GB）</code>：梯子云年付贵出约 ¥21.6，但补充了五地区 60+ 节点与全平台自研端宣传；
  - 向上对比商业第 01 位 [光速云](/brands/guangsuyun/) 轻量版（<strong>¥99/年·69GB/月</strong>，全年 828GB，每 100GB 成本仅 <strong>¥11.96</strong>）：光速云虽然年付总价多出约 ¥10，但因月流量多出 9GB，<strong>光速云每百 GB 单位成本反而比梯子云更低</strong>，且具备完整 7 档价格表、明确 <code>1x</code> 无倍率不限设备及 6 份三网实测原图；
  - 对比商业第 03 位 [飞猫云](/brands/flycat/) 学生版（¥84/年·50GB/月，每百 GB ¥14.00）与第 06 位 [星岛梦](/brands/xingdaomeng/) 贴心小包（¥96/年·60GB/月，每百 GB ¥13.33）：梯子云的主要优势在于“官方自研＋第三方通用订阅双支持”，不像飞猫云那样锁定专属客户端，也不像星岛梦那样第三方订阅政策标为未知。

---

## 四、原始测试证据覆盖度与 AI/流媒体可用性边界

### 1. 原始测速截图与文字表覆盖状态（0 截图空白）

> 本品牌暂未提供可公开展示的原始节点测速截图（<code>not_tested</code> / 资料待补充），绝不以模拟数值或样式图代替实测。

核查 <code>data/evidence.json</code> 与 <code>data/performance.json</code>，梯子云未进入 <code>2026-08-11</code> 批次 16 家测速截图包（<code>screenshotEvidenceIds: []</code>），亦无 <code>7/18-19</code> 晚高峰图、<code>8/19</code> MiaoKo 图及 <code>2026-10-19</code> 五地区非晚高峰文字表（<code>hasTextSpeedRecord: false</code>）。缺乏独立测速样本意味着“2Gbps+ 独立带宽”与晚高峰延迟稳定性均处于待验证状态。

### 2. AI 与流媒体资料可用性边界

<ServiceAvailabilityMatrix brand-slug="tiziyun" />

据 <code>data/availability.json</code> 记录，梯子云呈现出 <strong>“部分自述支持、其余未知、无实拍验证”</strong> 的分层状态：
- <strong><code>vendor_reported</code>（品牌资料宣传支持，但缺逐项实拍测试）</strong>：<strong>ChatGPT、Claude、Netflix、Disney+、TikTok</strong>（5 项）；
- <strong><code>unknown</code>（未提供资料亦无测试）</strong>：<strong>Gemini、YouTube、HBO Max、Spotify</strong>（4 项）。

需要特别提醒：厂商文字宣传“支持解锁”并不等于所有节点全区可用，也不排除 YouTube 送中或特定落地 IP 触发风控的可能。若强依赖 Gemini 或高净值原生 IP，购前必须先寻最小试错周期实测。

---

## 五、风险提示、关联实体与替代路径

1. <strong>四大核验与风控提示</strong>：第一，<strong>勿将 <code>2Gbps+</code> 端口宣传当作个人单线程测速保证</strong>，且当前 <strong>0 份测速截图</strong>；第二，<strong>缺完整套餐表、设备限制与倍率字段（<code>null</code>）</strong>，如部分节点含高倍扣费，60GB 月配额会快速耗尽；第三，<strong>2025 年较新运营年份</strong>，缺乏跨年长周期存续与售后记录核验（参阅 [退款与售后政策核查](/intel/refund-policies/)）；第四，无月付试错档前，谨慎直接锁死近 ¥90 年付。
2. <strong>关联实体内链与竞品对照路径</strong>：
   - <strong>同品牌深度评测</strong>：[阅读 梯子云 独立深度评测文章](/reviews/tiziyun/)
   - <strong>相近价带与双端生态对照</strong>：[5.6 元级低预算专题横评](/compare/budget-56-tier-comparison/) ｜ [专属端 vs 第三方订阅对照](/compare/exclusive-client-vs-subscription/) ｜ [光速云档案](/brands/guangsuyun/)（#01，¥99/年·69GB/月＋6 份实测原图） ｜ [飞猫云档案](/brands/flycat/)（#03，¥84/年学生版·仅专属端） ｜ [U1S1 档案](/brands/u1s1/)（#10，¥96/年·60GB/月＋8/11 晚高峰图） ｜ [神行加速档案](/brands/shenxing/)（#28，¥14/月折算·120GB）
   - <strong>站内工具与总库</strong>：[前往品牌横向比较工具](/tools/#brand-compare) ｜ [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="梯子云"
  brand-slug="tiziyun"
  register-url="https://tiziyun3.ladderaff.com/#/?code=7EmnpHs0"
  :coupons="['tiziyun']"
  review-url="/reviews/tiziyun/"
  note=""
/>

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '梯子云在机场塔 13 家商业推荐榜内吗？目前属于什么归档定位？', a: '不在。机场塔固定商业推荐顺序仅包含 01 光速云至 13 快狸；梯子云（TiziYun）在总库编号 #30，是完整品牌库中现役活跃建档（active_record）的最后一位（紧随其后的 #31–#33 为 historical 历史归档），commercialRank 为 null。机场塔及 Telegram @XXFF555333 均非梯子云官方客服。' },
  { q: '梯子云“年付折算约 ¥7.4/月（60GB）”可以直接只买一个月 ¥7.4 吗？实际成本如何？', a: '不可以。根据 data/plans.json，tiziyun-entry 明确标注为 yearly_monthly_equiv_ref（年付折算参考，entry_reference_only），代表全年一次性预付后折合每月约 ¥7.4（理论年总额约 ¥88.8/年，每月重置 60GB，每 100GB 成本约 ¥12.33）。由于缺完整多档表，是否存在单月付体验档及优惠码 tiziyun 折扣细则，需登录后台查看。' },
  { q: '梯子云档案里的“2Gbps+ 独立带宽(官方)”和“港/日/新/美/台 60+ 节点”有实测验证吗？', a: '尚未经过独立实测验证。这两项数值均来自 data/brands.json 中厂商提交的品牌自述（vendor_reported），且 2Gbps+ 指服务端端口或入口容量上限，并非单用户单线程下载速度承诺。站内目前既无梯子云的 8/11 测速截图，也无 10/19 文字速率表。' },
  { q: '梯子云同时支持官方客户端与 Clash/Shadowrocket 通用订阅吗？', a: '是的。品牌资料明确记载全平台自研客户端与通用订阅双支持，且公开协议为 VLESS。在 data/compatibility.json 中，官方自研客户端标为 supported，Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为 vendor_reported_supported，sing-box 系客户端标记为 conditional_sub_format。' },
  { q: '梯子云对 ChatGPT、Claude、Netflix、Disney+、TikTok 的解锁状态如何标注？', a: '仅属于品牌资料宣传（vendor_reported），尚无独立截图实测。在 data/availability.json 中，ChatGPT、Claude、Netflix、Disney+ 与 TikTok 标为 vendor_reported，而 Gemini、YouTube、HBO Max 与 Spotify 标为 unknown。对特定平台有硬需求的用户建议先以最小试错周期实测。' }
]" />
