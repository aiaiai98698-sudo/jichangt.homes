---
title: 宇宙云深度评测：historical历史归档边界、¥96/年起缺流量考证与21:04 CST晚高峰截图对照｜机场塔
shortTitle: 宇宙云评测
description: 历史归档评测（不作现役推荐）宇宙云（YuzouCloud）：详解为何虽留有2026-08-11 21:04:24 CST晚高峰VLESS原图仍被锁定为historical历史档案（evt-001）、现存¥96/年缺月流量与完整在售表边界、客户端与AI/流媒体全部unknown现状，并给出合规停用推荐与现役替代方案。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 宇宙云在 2026-08-11 资料包里明明有一张 21:04 CST 的晚高峰测速图，为什么还是被列为 historical 历史档案？
    a: 因为在机场塔的合规准入标准中，单靠一张历史截图不足以支撑“现役主力推荐”。根据风险台账 evt-001，宇宙云现存文字资料仅记录 ¥96/年起步、三网优化、VLESS、60+ 节点与历史新用户 8 折码 YUZHOU553，但关键的月流量额度（trafficGb 为 null）、完整在售多档套餐表（planCount 为 0）、客户端开放政策及 AI/流媒体可用性全部无法确定，因此必须锁定为 historical 历史档案，停止作为当前现役推荐。
  - q: 宇宙云历史资料说的“¥96/年起”每月给多少流量？现在还能按这个价格买吗？
    a: "每月给多少流量目前未知（trafficGb: null）。在 data/price-history.json 中，yuzoucloud-entry 明确标为 historical（历史年付起价参考，缺流量与完整表，流量重置未知）。在不知道具体流量配额、不知道当前是否仍在售以及缺乏客户端确认的情况下，绝不能把它当作可比价的现役套餐购买。"
  - q: 宇宙云 2026-08-11 21:04:24 CST 的截图是用什么工具测的？能说明什么？
    a: 依据 data/evidence.json 记录，ev-yuzoucloud-0811 原图（SHA-256 3ABBBFBF0E42F4B01AB0DFCDBB097BCF31EF547953C2875E1FDAFB132892C84A）拍摄于 2026-08-11 21:04:24 CST，采用 main 4.3.3 (696) / miaosu 4.7.0 (A11-32) 测试了 VLESS 节点并保留了完整延迟、吞吐和 UDP/NAT 字段。它能作为“2026 年 8 月 11 日晚 9 点这一刻该测试后端曾抓到宇宙云节点状态”的历史溯源证据，但无法证明当前运营现状、不测试 AI/流媒体解锁、也不代表长期稳定性。
  - q: 宇宙云支持 Clash Verge Rev、Shadowrocket 或官方专属客户端吗？
    a: 全部未知（unknown）。宇宙云历史档案未记载是否有自研专属客户端，也未写明是否开放第三方 Clash/Shadowrocket 通用订阅链接，因此兼容性矩阵五项全为 unknown，不可默认按 Clash 兼容机场选购。
  - q: 如果我想找 ¥96/年 左右、或者同样具备 20:00–23:00 晚高峰实测截图的现役品牌，应该看哪几家？
    a: 若看重晚高峰（20:00–23:00 CST）原始实测截图与完整在售价格表，建议优先查看机场塔现役序列里的商业第 10 位 U1S1（恰好同样提供 ¥96/年·60GB/月 套餐，且留有 8/11 22:33:29 CST 晚高峰图与完整 5 档表）、商业第 07 位极连云（¥18/月 100GB，留有 8/11 22:46:50 CST 晚高峰图且明确支持 Clash）、或非商业在档的无忧链接（7/18 21:40/21:47 晚高峰速度＋解锁双图）；若预算百元级年付且最看重三网与解锁全面披露，可看第一商业主推光速云轻量版（¥99/年·69GB/月）。
---

# 宇宙云（YuzouCloud）独立评测：历史品牌档案归档边界与 21:04 CST 晚高峰截图对照

> <strong>核心评测与历史归档边界声明（Answer-First）</strong>：<strong>宇宙云（YuzouCloud）</strong>在机场塔（`jichangt.homes`）原始总库编号为 <strong>#18</strong>，属于站内明确划定的 <strong>4 家历史归档品牌（<code>historical</code>）之一</strong>（其余三家为[浪网](/reviews/wavenet/)、[灵动云](/reviews/lingdongyun/)与[边缘节点](/reviews/edgenova/)），<strong>不在 13 家商业推荐榜内，亦已停止作为当前现役主力渠道推荐</strong>。在现存文字档案中，宇宙云仅保留了“¥96/年起步、三网优化（历史资料）、<code>VLESS</code>、60+ 节点（历史资料）”与历史新用户 8 折码 <code>YUZHOU553</code>，<strong>但月流量额度（`null`）、完整在售套餐表（`planCount: 0`）、客户端开放政策以及 AI/流媒体数据均无法确定</strong>（风险台账 `evt-001`）。宇宙云最特殊之处，在于它在 `batch-2026-08-11` 资料包中居然留有一张拍摄于 <strong><code>2026-08-11 21:04:24 CST</code>（晚高峰窗内）</strong> 的 `VLESS` 实测截图——本评测将用最严谨的合规框架说明：<strong>为什么即使有这张 21:04 截图，宇宙云依然必须严格锁死在历史归档边界内，绝不破例拉回现役排行榜</strong>。

<InfrastructureSnapshot brand-slug="yuzoucloud" />

---

## 一、历史归档边界（`evt-001`）：为什么有 21:04 晚高峰图也不能列入现役推荐？

在许多商业榜单或论坛口水贴里，只要某家机场流出一张晚高峰高画质测速截图，哪怕价格表残缺不全、连每月多少 GB 流量都写不清，也往往会被直接吹成“宝藏黑马”拿来推年付。但作为机场塔首席品牌评测编辑与商业合规官，我们必须坚守<strong>“完整可核验性优先于单张好看截图”</strong>的底线。

核查 `data/brands.json`、`data/risk-events.json` 与 `data/affiliate-links.json`，宇宙云被锁定为 `historical` 的四大硬性依据非常明确：

| 审计维度 | 宇宙云当前档案状态 | 数据状态 | 合规处理结论 |
|---|---|---|---|
| <strong>全站运营状态</strong> | <code>historical</code>（总库第 18 号） | <code>historical</code> | 彻底隔离出在售排行，<code>&lt;AffiliateCta /&gt;</code> 强制开启 <code>:is-historical="true"</code> |
| <strong>在售套餐与月流量</strong> | <code>planCount: 0</code> / 起价 ¥96/年（<strong>月流量 `null`</strong>） | <code>historical</code> | 缺流量、缺重置规则、缺完整价格表，<strong>无法核算单位成本</strong> |
| <strong>运营年份与倍率/设备</strong> | <code>foundedYear: null</code> / 倍率与设备均 `null` | <code>unknown</code> | 核心消费风险条款全部空白 |
| <strong>客户端与订阅政策</strong> | <code>hasProprietaryClient: null</code> / <code>sub: null</code> | <code>unknown</code> | 兼容矩阵五项全部标为 `unknown`，不可假设 Clash 兼容 |
| <strong>AI 与流媒体矩阵</strong> | 9 大平台全部标为 <code>unknown</code> | <code>unknown</code> | 历史档案未提供任何逐项解锁说明 |
| <strong>风险台账编号</strong> | <strong><code>evt-001</code></strong>（<code>archive_status</code>） | <code>historical</code> | 2026-12-08 审计确认“月流量与完整套餐无法确定，按历史归档” |

<RiskEventTimeline brand-slug="yuzoucloud" />

简而言之，<strong>您不可能连一个套餐每月给 30GB、60GB 还是 100GB 都不知道，连它支持什么客户端都不知道，就仅凭一张历史测速图去掏 96 元买单</strong>。机场塔拒绝用臆测补填 `trafficGb: null`，因此把宇宙云的推荐按钮强制标记为历史归档状态，专供历史溯源查证。

---

## 二、现存 ¥96/年起历史价格考证（为何无法换算每百 GB 成本）

<PriceHistoryTimeline brand-slug="yuzoucloud" />

在 `data/price-history.json` 中，宇宙云仅有 1 条孤立记录 `yuzoucloud-entry`：
- <strong>记录名称</strong>：历史年付起价参考（缺流量与完整表）
- <strong>历史价格</strong>：`¥96`（`billingCycle: yearly` 年付，若按历史新用户 8 折码 `YUZHOU553` 推算约 ¥76.8，但适用条件与当期有效性同样未核实）
- <strong>流量额度（`trafficGb`）</strong>：<strong>`null`</strong>（重置周期 `trafficReset: unknown`）

因为分母（每月实际流量 GB 数）是未知的 `null`，任何关于“宇宙云每百 GB 多少钱”的计算都是无稽之谈。与同样归入历史档案但至少保留了 29 条历史详表的 [灵动云](/reviews/lingdongyun/) 和 [浪网](/reviews/wavenet/)（仅入门档缺字 `null`）相比，宇宙云的报价残缺度更高——连中档、高档月付或一次性包的价格线索都没有留存下来。因此，机场塔严格遵守<strong>“绝不以历史 ¥96/年起价参与任何当前在售百元年付榜单竞争”</strong>的合规铁律。

---

## 三、`2026-08-11 21:04:24 CST` 晚高峰历史截图深度溯源

<EvidenceLightbox brand-slug="yuzoucloud" />

尽管不能参与现役推荐，宇宙云在 `batch-2026-08-11` 资料包中留存的这张原图（`宇宙云-节点测速实测.png`，SHA-256 `3ABBBFBF0E42F4B01AB0DFCDBB097BCF31EF547953C2875E1FDAFB132892C84A`）依然具有很强的档案学研究价值：

1. <strong>精确落入 20:00–23:00 CST 晚高峰区间</strong>：图内清晰印有测试时间戳 <strong>`2026-08-11 21:04:24 CST`</strong>（周二晚 9 点整刚过）。正如我们在[性能测试方法规范](/methodology/performance/)中梳理的，在 8/11 全批次 16 张原图里，真正处于 `20:00–23:00` 晚高峰时间窗内的只有 3 家：<strong>宇宙云（`21:04:24`，历史归档）</strong>、<strong>[U1S1](/reviews/u1s1/)（`22:33:29`，商业 #10）</strong> 与 <strong>[极连云](/reviews/jilianyun/)（`22:46:50`，商业 #07）</strong>。
2. <strong>测试工具与协议参数</strong>：这张图并非采用 8/11 批次中最常见的 `MAI-TEST-BOT 2.0.0-dev`（Shadowsocks），而是使用了 <strong>`main 4.3.3 (696) / miaosu 4.7.0 (A11-32)`</strong>（与快狸 `19:52:22` 同款的喵速高并发测速端），测试协议显示为 <strong>`VLESS`</strong>，与宇宙云历史文字档案中标明的 `VLESS` 协议相互印证。
3. <strong>历史快照的三大局限</strong>：
   - <strong>时效边界</strong>：2026 年 8 月 11 日晚 9 点的单日节点状态，不代表 2026 年 12 月之后的运营现状或当前路由质量；
   - <strong>功能边界</strong>：截图仅反映该后端对延迟、下载吞吐与 UDP/NAT 的单次探测，完全未测 ChatGPT、Claude、Gemini、Netflix、Disney+ 或 YouTube 送中情况；
   - <strong>非机读边界</strong>：缺乏配套 CSV/JSON 原始测速日志，机场塔绝不凭肉眼估算拼凑均值排名。

---

## 四、技术架构、客户端未知边界与 AI/流媒体现状

<NetworkPathObservatory title="宇宙云历史档案三网优化参考路径（缺完整套餐与现役状态确认）" route-kind="三网优化(历史资料)" upstream-note="历史资料标注 VLESS 与 60+ 节点；8/11 21:04 截图实测 VLESS；订阅政策与地区明细未核验" />

- <strong>订阅与客户端政策</strong>：资料未明确当前第三方订阅开放政策，不可默认归入Clash兼容。在 `data/compatibility.json` 中，宇宙云的 `proprietaryClient`、`clashVergeRev`、`shadowrocket`、`v2rayN` 与 `singBoxClients` 五项全为 `unknown`。
- <strong>AI 与流媒体状态</strong>：见下方平台矩阵（历史档案未提供完整 AI 与流媒体逐项说明，9 大平台全数标为 `unknown`）。

<ServiceAvailabilityMatrix brand-slug="yuzoucloud" />

---

## 五、停止现役推荐后的合规建议与现役平替清单

对于通过历史资料或旧书签查询“宇宙云 YuzouCloud”的读者，我们的编辑建议非常明确：

1. <strong>仅作历史证据留存，不建议现役下单</strong>：由于宇宙云当前处于 `historical` 归档状态、缺失月流量额度、缺失完整多档套餐表、客户端兼容全未知，且缺少 8/11 之后的连续运营核验，<strong>请勿将 ¥96/年 当作可信赖的现役低价年付方案直接购买</strong>。
2. <strong>如需同时兼顾“晚高峰实测证据”与“¥96 级透明在售套餐”，请直接对比以下现役品牌</strong>：
   - <strong>商业第 10 位 [U1S1](/reviews/u1s1/)</strong>：同样提供明确标明每月 `60GB` 的 <strong>¥96/年“就是好用包”</strong>（且有完整 5 档月付至 1500GB 详表、不限设备、IPLC 专线），并留有 `2026-08-11 22:33:29 CST` 晚高峰实测图与 10/19 文字记录；
   - <strong>商业第 07 位 [极连云](/reviews/jilianyun/)</strong>：支持 ¥18/月（100GB）单月低成本试错，明确支持第三方 Clash 订阅，并留有全站最晚的 `2026-08-11 22:46:50 CST` 晚高峰实测截图；
   - <strong>非商业在档 [无忧链接](/reviews/wuyou/)</strong>：提供 ¥79/年（40GB/月）与 ¥19/月（100GB），并且拥有比 8/11 单图更进一步的 `2026-07-18 21:40 / 21:47 CST` 晚高峰测速＋御三家解锁双原图；
   - <strong>商业第 01 位 [光速云](/reviews/guangsuyun/)</strong>：轻量版 ¥99/年（69GB/月），明确 `1x` 倍率与第三方 Clash 支持，附有 6 份涵盖三网与 70 节点流媒体解锁原图，全库透明度最高。

## 完整档案与对照工具

- [查看 宇宙云 完整历史结构化档案](/brands/yuzoucloud/)
- [查看 机场塔 4 家历史归档品牌说明与服务记录](/intel/service-records/)
- [进入四品牌横向对比工具](/tools/#brand-compare)

<AffiliateCta
  brand-name="宇宙云"
  brand-slug="yuzoucloud"
  register-url="https://wzjc.yuzoucloud.cc/#/?code=yrThwMP1"
  :coupons="['YUZHOU553']"
  review-url="/reviews/yuzoucloud/" :is-historical="true"
  note=""
/>

<FaqAccordion :items="[
  { q: '宇宙云在 2026-08-11 资料包里明明有一张 21:04 CST 的晚高峰测速图，为什么还是被列为 historical 历史档案？', a: '因为在机场塔的合规准入标准中，单靠一张历史截图不足以支撑“现役主力推荐”。根据风险台账 evt-001，宇宙云现存文字资料仅记录 ¥96/年起步、三网优化、VLESS、60+ 节点与历史新用户 8 折码 YUZHOU553，但关键的月流量额度（trafficGb 为 null）、完整在售多档套餐表（planCount 为 0）、客户端开放政策及 AI/流媒体可用性全部无法确定，因此必须锁定为 historical 历史档案，停止作为当前现役推荐。' },
  { q: '宇宙云历史资料说的“¥96/年起”每月给多少流量？现在还能按这个价格买吗？', a: '每月给多少流量目前未知（trafficGb: null）。在 data/price-history.json 中，yuzoucloud-entry 明确标为 historical（历史年付起价参考，缺流量与完整表，流量重置未知）。在不知道具体流量配额、不知道当前是否仍在售以及缺乏客户端确认的情况下，绝不能把它当作可比价的现役套餐购买。' },
  { q: '宇宙云 2026-08-11 21:04:24 CST 的截图是用什么工具测的？能说明什么？', a: '依据 data/evidence.json 记录，ev-yuzoucloud-0811 原图（SHA-256 3ABBBFBF0E42F4B01AB0DFCDBB097BCF31EF547953C2875E1FDAFB132892C84A）拍摄于 2026-08-11 21:04:24 CST，采用 main 4.3.3 (696) / miaosu 4.7.0 (A11-32) 测试了 VLESS 节点并保留了完整延迟、吞吐和 UDP/NAT 字段。它能作为“2026 年 8 月 11 日晚 9 点这一刻该测试后端曾抓到宇宙云节点状态”的历史溯源证据，但无法证明当前运营现状、不测试 AI/流媒体解锁、也不代表长期稳定性。' },
  { q: '宇宙云支持 Clash Verge Rev、Shadowrocket 或官方专属客户端吗？', a: '全部未知（unknown）。宇宙云历史档案未记载是否有自研专属客户端，也未写明是否开放第三方 Clash/Shadowrocket 通用订阅链接，因此兼容性矩阵五项全为 unknown，不可默认按 Clash 兼容机场选购。' },
  { q: '如果我想找 ¥96/年 左右、或者同样具备 20:00–23:00 晚高峰实测截图的现役品牌，应该看哪几家？', a: '若看重晚高峰（20:00–23:00 CST）原始实测截图与完整在售价格表，建议优先查看机场塔现役序列里的商业第 10 位 U1S1（恰好同样提供 ¥96/年·60GB/月 套餐，且留有 8/11 22:33:29 CST 晚高峰图与完整 5 档表）、商业第 07 位极连云（¥18/月 100GB，留有 8/11 22:46:50 CST 晚高峰图且明确支持 Clash）、或非商业在档的无忧链接（7/18 21:40/21:47 晚高峰速度＋解锁双图）；若预算百元级年付且最看重三网与解锁全面披露，可看第一商业主推光速云轻量版（¥99/年·69GB/月）。' }
]" />
