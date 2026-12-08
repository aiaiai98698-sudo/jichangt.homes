---
title: 隐形人深度评测：IPLC 专属客户端锁死与旧摘要 100GB/双优惠码冲突｜机场塔
shortTitle: 隐形人评测
description: 独立评测隐形人（Invisible）：核查商业第09位定位、9档完整套餐与一次性高溢价成本、白银纪元144GB与旧摘要100GB冲突、yxr888/moon80双优惠码差异、专属客户端锁死及实测数字全缺真相。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 隐形人在机场塔 13 家商业推荐榜排第几？能用 Clash 或 Shadowrocket 吗？
    a: 隐形人位列 13 家固定商业推荐顺序第 09 位（archiveOrder 9），商业顺位仅代表合作展示位置，不代表客观速度排名。在客户端兼容性上，隐形人明确采用专属客户端登录即用，不提供第三方订阅链接（supportsThirdPartySub 为 false），因此 Clash Verge Rev、Shadowrocket 与 v2rayN 均不支持直接导入。
  - q: 隐形人白银纪元入门月付到底是 100GB 还是 144GB？优惠码 yxr888 和 moon80 怎么用？
    a: 根据风险事件 evt-006（pending_verification）记录，隐形人最新详细套餐表显示“白银纪元”为 ¥24/月 144GB，而早期旧摘要曾记录月付为 100GB/月；同时优惠码存在 yxr888 与候选 8 折码 moon80（适用范围未标明）两份记录。两处冲突均须在下单结算页面以官网实时显示为准。
  - q: 隐形人的三档一次性流量包（¥229/¥549/¥1199）性价比高吗？
    a: 从单位流量数学成本来看非常昂贵。一次性小流量 ¥229/160GB 折合 ¥1.431/GB（¥143.12/100GB），标准包 ¥549/420GB 折合 ¥1.307/GB，精英包 ¥1199/1.0TB 折合 ¥1.171/GB——不仅远高于其自身年付“星耀风暴”（¥109/80GB/月，约 ¥11.35/100GB），也远贵于同站光速云 147 套餐（¥0.595/GB），且高额一次性预付存在较高沉没风险。
  - q: 隐形人 2026-10-19 文字测速表里有具体速度吗？能证明“晚高峰零卡顿”吗？
    a: 不能。虽然 data/performance.json 中保留了隐形人香港、日本、美国、新加坡、台湾五地区的 2026-10-19 记录行，但全部区域的延迟（latencyMs）与下载速度（downloadMbps）数值均为 null（缺失），且站内同样没有任何 8/11 原始测速截图。因此品牌宣称的“晚高峰零卡顿”在站内档案中无任何客观实测支撑，绝不能当作已验证事实。
  - q: 隐形人能解锁 ChatGPT、Claude、Gemini 和 TikTok 吗？
    a: 品牌资料记载支持 ChatGPT、Netflix、Disney+、YouTube、HBO Max 与 Spotify（标为 vendor_reported），但明确标注 Claude、Gemini 与 TikTok 为 conditional（视节点而定），且缺少独立逐节点解锁实拍截图验证。
---

# 隐形人（Invisible）独立评测：IPLC 专属客户端锁死与旧摘要 100GB/双优惠码冲突

> <strong>评测核心（Answer-First）</strong>：<strong>隐形人（Invisible）</strong>位列机场塔 13 家固定商业推荐顺序第 09 位（透明商业顺位，不代表客观测速排名），资料记载自 2024 年起运营，主打 <strong>企业级 IPLC 专线直连、多设备同时在线以及专属客户端登录即用（明确不提供第三方订阅链接）</strong>。其结构化档案包含 <strong>9 档完整套餐</strong>：白银纪元 ¥24/月（144GB）至钻石穹顶 ¥185/月（1.6TB）、王者定制版 ¥680/500GB、年付“星耀风暴”¥109（80GB/月，折合 ¥9.08/月）以及三档一次性流量包（¥229/160GB 起）。审核必须警惕两处原始冲突（`evt-006`）：<strong>其一，详细表月付 144GB 与旧摘要 100GB 不同；其二，优惠码同时存在 `yxr888` 与候选 8 折码 `moon80`（适用范围未标）</strong>。更关键的是，<strong>站内既无隐形人任何 8/11 测速截图，10/19 文字记录中全部五个地区的延迟与下载速率也均为 `null`（空值）</strong>，品牌宣称的“晚高峰零卡顿”绝不能当作已验证事实。

<InfrastructureSnapshot brand-slug="invisible" />

---

## 一、商业顺位、品牌定位与档案真实冲突考证（`evt-006`）

隐形人（`invisible`）在机场塔同时拥有评测页（`/reviews/invisible/`）与商业直达页（`/offers/invisible/`），位于 13 家固定商业序列第 09 位。不过，即使处在商业榜单序列之内，首席编辑部与合规官仍按照站内最严格的档案审计标准，指出其底层数据中存在的四项必须透明披露的边界与矛盾：

1. <strong>基础工程规格缺口较多</strong>：资料记载自 <strong>2024 年</strong>起运营，线路标称为 <strong>企业级 IPLC 专线直连</strong>，地区覆盖 <strong>香港、日本、美国、新加坡、台湾</strong> 五地，设备策略为 <strong>多设备同时在线</strong>；但底层传输协议（`protocols`）、流量计费倍率（`trafficMultiplier`）、标称带宽上限（`nominalBandwidth`）以及付款渠道清单（`paymentMethods`）在档案中全部为空白或 `null`。
2. <strong>入门流量口径冲突（`144GB` vs `100GB`）</strong>：根据 `data/risk-events.json` 中的 `evt-006`（状态为 `pending_verification`），详细套餐表里入门月付 `隐形人 白银纪元` 记载为 <strong>`¥24 / 144GB`</strong>，而早期流出的旧摘要文档却记载其月付为 `100GB/月`。两者相差 `44GB/月`（超过四成配额差异），推测源自品牌改版调增流量或不同渠道整理口径错位，下单时务必以官网购买页当下显示的流量数字为准。
3. <strong>双优惠码冲突（`yxr888` vs `moon80`）</strong>：站内档案同时收录了 `yxr888` 与 `moon80(8折候选)` 两枚优惠码，但未注明 `moon80` 是否限首单、是否排除年付“星耀风暴”或一次性包，也未说明 `yxr888` 的折扣力度，需在结账栏逐一试填核对。
4. <strong>商业顺位不等于性能背书</strong>：虽然隐形人有完整的 9 档价目，但它在实测数据维度的可见度反而低于不少非顶流品牌，消费者切勿仅凭商业序号 #09 就跳过试错步骤。

---

## 二、九档完整套餐拆解：高性价比年付 vs 高溢价一次性包

隐形人在 `data/plans.json` 中收录了 <strong>9 档完整套餐</strong>（`hasFullPlanTable: true`），涵盖了 5 档月付、1 档年付和 3 档一次性总流量包。下表按精确数学换算展示各档真实单位成本：

| 套餐名称 | 计费周期 | 标称价格 | 流量额度与重置方式 | 折合月均费用 | 折算每 GB 成本 | 折算每 100GB 成本 | 价格结构与消费点评 |
|---|---|---:|---|---:|---:|---:|---|
| <strong>隐形人 白银纪元</strong> | 月付 | ¥24.00 | 144GB（每月重置） | ¥24.00 / 月 | ¥0.167 / GB | <strong>¥16.67 / 100GB</strong> | 常规月付入门档（需注意旧摘要 100GB 冲突） |
| <strong>隐形人 黄金序列</strong> | 月付 | ¥48.00 | 360GB（每月重置） | ¥48.00 / 月 | ¥0.133 / GB | <strong>¥13.33 / 100GB</strong> | 中高流量月付甜点档，比铂金至臻单位成本更低 |
| <strong>隐形人 铂金至臻</strong> | 月付 | ¥105.00 | 750GB（每月重置） | ¥105.00 / 月 | ¥0.140 / GB | <strong>¥14.00 / 100GB</strong> | 单位成本反略高于黄金序列（多花 ¥57 未降单价） |
| <strong>隐形人 钻石穹顶</strong> | 月付 | ¥185.00 | 1.6TB（1638.4GB/月） | ¥185.00 / 月 | ¥0.113 / GB | <strong>¥11.29 / 100GB</strong> | 常规共享月付最低单价档，适合超大月流量需求 |
| <strong>王者定制版</strong> | 月付 | ¥680.00 | 500GB（每月重置） | ¥680.00 / 月 | ¥1.360 / GB | <strong>¥136.00 / 100GB</strong> | 定制企业级高溢价档，非普通个人用途，须一对一核实 |
| <strong>星耀风暴 365天不熄</strong> | 年付 | ¥109.00 | 80GB/月（年共 960GB） | ¥9.08 / 月 | ¥0.114 / GB | <strong>¥11.35 / 100GB</strong> | 折算单价几乎与 1.6TB 钻石穹顶齐平，仅限轻中度用户 |
| <strong>一次性小流量</strong> | 一次性 | ¥229.00 | 160GB（总流量不重置） | 一次性总价 | ¥1.431 / GB | <strong>¥143.12 / 100GB</strong> | <strong>高溢价一次性包</strong>，单价远高于年付及同行不限时包 |
| <strong>一次性标准流量包</strong> | 一次性 | ¥549.00 | 420GB（总流量不重置） | 一次性总价 | ¥1.307 / GB | <strong>¥130.71 / 100GB</strong> | 预付超 ¥500 且单价仍达 ¥1.31/GB，性价比明显偏弱 |
| <strong>一次性精英流量包</strong> | 一次性 | ¥1199.00 | 1.0TB（1024GB 总流量） | 一次性总价 | ¥1.171 / GB | <strong>¥117.09 / 100GB</strong> | 超千元一次性买断风险极高，仅建议企业评估后谨慎考虑 |

把隐形人这套 9 档价目放到全站同行坐标里对比，可以得出三个非常犀利的财务结论：
1. <strong>月付“黄金序列（¥48/360GB）”优于“铂金至臻（¥105/750GB）”</strong>：黄金序列每 100GB 折算 ¥13.33，而铂金至臻反而微升至 ¥14.00/100GB（因为 48×2=96 元买两份黄金序列就有 720GB，比花 ¥105 买 750GB 更划算）。
2. <strong>年付“星耀风暴”账面极具吸引力，但缺实测前不建议盲目长锁</strong>：¥109/年 给到每月 80GB（折合 ¥9.08/月、¥11.35/100GB），单位流量比 [光速云轻量版](/reviews/guangsuyun/)（¥99/年 69GB/月，¥11.96/100GB）略多 11GB/月且总价仅多 ¥10。然而，光速云开放 Clash/Shadowrocket 订阅并有多批测速实拍，而隐形人锁定专属端且实测数值全空，因此切忌为了省一点单价直接跳过 ¥24 白银纪元月付试水。
3. <strong>三档一次性流量包定价显著偏高</strong>：站内同类一次性包中，光速云 147 永久套餐为 ¥0.595/GB，微风信风为 ¥0.741/GB，全球云不限时三档为 ¥0.875–¥1.000/GB，二猫云与 Firefly 为 ¥0.990–¥1.000/GB；而隐形人的三档一次性包起步就高达 <strong>¥1.431/GB（¥229/160GB）</strong>，最高 ¥1199/1TB 也要 <strong>¥1.171/GB</strong>。花 ¥229 买 160GB 一次性流量，甚至足够买两年零一个月的“星耀风暴”年付（960GB/年 × 2 = 1920GB）。除非有极其特殊的跨多年超低频断续场景，否则一次性包的经济性极低。

---

## 三、性能证据现状：10-19 全空值记录与实拍截图零记录

<PerformanceMonitoringChart brand-slug="invisible" />

## 性能证据现状

> 该品牌暂无原始测试截图，绝不靠推测或模版文本补造速度结论。

这是隐形人评测中最需要重点提醒消费者的硬核事实——在 `data/performance.json` 与 `data/evidence.json` 的真实数据库里，隐形人呈现出 <strong>“有占位记录、无实测数值、无实拍截图”</strong> 的完全实证真空：
1. <strong>截图档案为 0（`screenshotEvidenceIds: []`）</strong>：隐形人未出现在 `2026-08-11` 的 `MAI-TEST-BOT` 16 机场压缩包中，也无 `2026-07-18/19` 或 `MiaoKo` 三网补测图。
2. <strong>10-19 文字测速表全项为 `null`</strong>：细查 `data/performance.json` 可以看到，虽然隐形人存在香港、日本、美国、新加坡、台湾 5 条 `2026-10-19`（`non_peak_hours` / `user_supplied`）记录行，但 <strong>每一行的 `latencyMs`（延迟）和 `downloadMbps`（下载速率）全部是 `null`</strong>！也就是说，站内并不存在任何一条隐形人的真实测速数字。
3. <strong>驳斥宣传话术边界</strong>：鉴于上述客观现状，品牌宣传材料中关于“晚高峰零卡顿”等表述均属于未验证的厂商营销话术，<strong>在没有实际测速图与晚高峰监控数据支撑前，机场塔绝不将其当作事实背书</strong>。

---

## 四、客户端兼容与可用性边界

- <strong>订阅与客户端政策</strong>：品牌资料明确采用专属客户端登录即用，不提供第三方订阅链接。
- <strong>AI 与流媒体状态</strong>：见下方平台矩阵（品牌资料声明不等于独立逐节点实拍验证）。

<ServiceAvailabilityMatrix brand-slug="invisible" />

在端侧自由度与内容解锁维度，隐形人具备两大强约束条件：
1. <strong>专属客户端完全锁死</strong>：隐形人明确不向用户提供第三方订阅链接（`supportsThirdPartySub: false`）。在兼容矩阵中，<strong>Clash Verge Rev、Shadowrocket 与 v2rayN 全部为 `not_supported_proprietary_only`</strong>，`sing-box` 系客户端标为 `unknown`。如果您习惯在 OpenWrt 软路由、macOS Clash Verge Rev 或 iPhone 小火箭上自己写分流规则，或者习惯把多机场做自动测速故障转移，隐形人无法融入这套工作流。
2. <strong>Claude / Gemini / TikTok 均标为条件支持（`conditional`）</strong>：与仅标注 Gemini 条件支持的同行相比，隐形人在品牌资料中就把 <strong>Claude、Gemini 和 TikTok 三项均标为 `conditional`（视节点而定）</strong>，仅 ChatGPT、Netflix、Disney+、YouTube、HBO Max 与 Spotify 标为 `vendor_reported`，同样缺乏独立逐节点解锁截图验证。

---

## 五、适用人群、避坑清单与常见问答

<strong>可能适合测试隐形人的用户</strong>：
- 对“多设备同时在线”和专属客户端一键连接有偏好、不想配置任何第三方规则软件、且月付预算 ¥24–¥48 愿意自担风险月付实测的个人用户。

<strong>强烈建议先三思或绕行的用户</strong>：
- 依赖 Clash Verge Rev、Shadowrocket、v2rayN 或 OpenWrt 软路由管理订阅的极客与家庭网关用户；
- 坚持“没有公开带时间戳测速图与流媒体逐项实拍就不下单”的证据优先型消费者；
- 打算购买 ¥229/¥549/¥1199 高单价一次性包，或直接冲着“晚高峰零卡顿”口号购买 ¥109 年付的新手。

<strong>下单前 4 步核查清单</strong>：
1. 注册登录后，立即核实入门月付 `白银纪元`（¥24）的后台实际标注流量究竟是 144GB 还是 100GB，并查看各节点倍率；
2. 结算栏分别尝试 `yxr888` 与 `moon80`，确认实际减免幅度与可用周期；
3. 务必先只买 1 个月白银纪元，在本地宽带晚高峰（20:00–23:00）实测专属客户端在各地区及 Claude/Gemini/TikTok 上的真实连通率；
4. 完整档案入口：[查看 隐形人 完整结构化档案与套餐明细表](/brands/invisible/) · [查看 隐形人商业直达页](/offers/invisible/) · [进入四品牌横向对比工具](/tools/#brand-compare)。

<AffiliateCta
  brand-name="隐形人"
  brand-slug="invisible"
  register-url="https://yinxingren1.invisibleaff.com/#/?code=kcyEeoJT"
  :coupons="['yxr888', 'moon80']"
  review-url="/reviews/invisible/"
  note=""
/>

<FaqAccordion :items="[
  { q: '隐形人在机场塔 13 家商业推荐榜排第几？能用 Clash 或 Shadowrocket 吗？', a: '隐形人位列 13 家固定商业推荐顺序第 09 位（archiveOrder 9），商业顺位仅代表合作展示位置，不代表客观速度排名。在客户端兼容性上，隐形人明确采用专属客户端登录即用，不提供第三方订阅链接（supportsThirdPartySub 为 false），因此 Clash Verge Rev、Shadowrocket 与 v2rayN 均不支持直接导入。' },
  { q: '隐形人白银纪元入门月付到底是 100GB 还是 144GB？优惠码 yxr888 和 moon80 怎么用？', a: '根据风险事件 evt-006（pending_verification）记录，隐形人最新详细套餐表显示“白银纪元”为 ¥24/月 144GB，而早期旧摘要曾记录月付为 100GB/月；同时优惠码存在 yxr888 与候选 8 折码 moon80（适用范围未标明）两份记录。两处冲突均须在下单结算页面以官网实时显示为准。' },
  { q: '隐形人的三档一次性流量包（¥229/¥549/¥1199）性价比高吗？', a: '从单位流量数学成本来看非常昂贵。一次性小流量 ¥229/160GB 折合 ¥1.431/GB（¥143.12/100GB），标准包 ¥549/420GB 折合 ¥1.307/GB，精英包 ¥1199/1.0TB 折合 ¥1.171/GB——不仅远高于其自身年付“星耀风暴”（¥109/80GB/月，约 ¥11.35/100GB），也远贵于同站光速云 147 套餐（¥0.595/GB），且高额一次性预付存在较高沉没风险。' },
  { q: '隐形人 2026-10-19 文字测速表里有具体速度吗？能证明“晚高峰零卡顿”吗？', a: '不能。虽然 data/performance.json 中保留了隐形人香港、日本、美国、新加坡、台湾五地区的 2026-10-19 记录行，但全部区域的延迟（latencyMs）与下载速度（downloadMbps）数值均为 null（缺失），且站内同样没有任何 8/11 原始测速截图。因此品牌宣称的“晚高峰零卡顿”在站内档案中无任何客观实测支撑，绝不能当作已验证事实。' },
  { q: '隐形人能解锁 ChatGPT、Claude、Gemini 和 TikTok 吗？', a: '品牌资料记载支持 ChatGPT、Netflix、Disney+、YouTube、HBO Max 与 Spotify（标为 vendor_reported），但明确标注 Claude、Gemini 与 TikTok 为 conditional（视节点而定），且缺少独立逐节点解锁实拍截图验证。' }
]" />
