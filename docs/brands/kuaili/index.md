---
title: 快狸机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 快狸档案
description: 快狸（KuaiLi）完整品牌档案：总库#13、商业展示第13位，月付15元50GB至1TB全6档 / 年付120元30GB重置周期unknown / Clash与Shadowrocket仅限一次性订阅 / 2026-08-11 19:52 VLESS实测。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 快狸在机场塔的商业展示顺位和运营年份情况如何？
    a: "快狸（KuaiLi）在机场塔总库中编号 #13，位于 13 家固定商业推荐顺序的第 13 位（active_record）。其资料记载开业年份字段为 null（未提供），不可自行推算运营时长；第 13 位仅代表商业展示顺序最末席，不代表客观性能排名。"
  - q: 快狸的“Clash 与 Shadowrocket 仅限一次性订阅”具体有什么使用影响？
    a: 根据 data/brands.json 与 data/compatibility.json，快狸支持自研专属客户端与 v2rayN（vendor_reported_supported），但 Clash Verge Rev 与 Shadowrocket 均明确标记为 conditional_one_time_only（仅限一次性订阅），sing-box 标记为 conditional_sub_format。这意味着普通周期性月付/年付套餐可能无法用于长期托管 Clash 或 Shadowrocket 自动更新订阅，购买前务必在面板核实。
  - q: 为什么快狸“年付 30GB 档（¥120）”被标记为重置周期 unknown？
    a: 因为原始资料在列出“年付 120 元 30GB”时，未注明是“每月重置 30GB（年共 360GB）”还是“全年一次性总计 30GB”。两种口径每 GB 成本相差 12 倍（¥0.333/GB vs ¥4.000/GB），按照机场塔零脑补原则，未见结账页明文前严禁代填，风险台账 evt-010 亦将其记为 unknown。
  - q: 快狸 5 档月付套餐里哪一档单价最合理？优惠码有哪些限制？
    a: 快狸月付定价存在明显单价倒挂：250GB 档（¥35，折合 ¥14.00/100GB）是全系单价最低点，反而明显低于 500GB 档（¥95，折合 ¥19.00/100GB）与 1TB 档（¥180，折合 ¥17.58/100GB）。资料记载双优惠码为 kl888（8折）与 kuaili101（三年付6折），但当前在售表未列三年付条目，结账时须核对适用档位。
  - q: 快狸有 8/11 测速截图吗？流媒体和 AI 解锁情况如何？
    a: 有 1 张 2026-08-11 19:52:22 CST 的 VLESS 实测截图（ev-kuaili-0811，珠海联通 9Gbps 喵速 4.7.0 跑测），接近但尚未进入 20:00 晚高峰，且无 10/19 文字测速表；流媒体与 AI 解锁方面，原文仅有整体支持宣传而无逐平台逐节点数据，9 个平台在 availability.json 中全部记为 unknown。
---

# 快狸（KuaiLi）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：快狸在机场塔原始总库中编号 <strong>#13</strong>，当前定位为 <strong>商业展示第 13 位</strong>（13 家固定商业推荐顺序末席）。核心特征记录：运营年份未提供 / 内网穿透专线 + 三网优化 / VLESS 协议 / 8 地区覆盖 / 月付 ¥15（50GB）至 ¥180（1TB）且 250GB 档最划算 / <strong>Clash 与 Shadowrocket 仅限一次性订阅</strong> / <strong>年付 30GB（¥120）重置周期未注明（<code>unknown</code>）</strong> / <code>evt-010</code> 已修正原始注册链接重复 <code>https://</code> 前缀。证据面收录 <code>2026-08-11 19:52:22 CST</code> <code>VLESS</code> 实测图，无 <code>2026-10-19</code> 文字记录。所有字段均按来源严格区分品牌自述、历史档案与实测截图，机场塔及 Telegram <code>@XXFF555333</code> 非官方客服。

<InfrastructureSnapshot brand-slug="kuaili" />

---

## 一、实体坐标、商业位序与运营来源核查

在机场塔（<code>https://jichangt.homes</code>）全库 33 家实体中，<strong>快狸（KuaiLi，`kuaili`）</strong>总库编号 <code>#13</code>，是 13 家固定商业推荐顺序的第 <code>13</code> 位（<code>active_record</code>），也是商业序列中唯一同时存在“Clash 仅限一次性订阅”“年付流量周期未明”“月付单价倒挂”及“<code>evt-010</code> URL 数据清洗记录”的典型样本。

| 实体档案维度 | 结构化字段值 | 资料来源与数据状态 | 审计注解与留白边界 |
|---|---|---|---|
| <strong>实体编号与展示位序</strong> | 总库 #13 / 商业推荐第 13 位 | <code>user_supplied</code> | 商业序列最后一位，不代表节点客观速度垫底 |
| <strong>运营时间（资料记载）</strong> | 未提供（<code>null</code>） | <code>unknown</code> | 原始资料未记载创立或运营年份，不可主观推算 |
| <strong>标称线路类型</strong> | 内网穿透专线 / 三网优化 | <code>vendor_reported</code> | 明确提出针对电信、联通、移动三网优化，但缺分网实测图 |
| <strong>公开协议与地区覆盖</strong> | VLESS / 日本、台湾、美国、香港、新加坡、马来西亚、泰国、德国（8 地） | <code>vendor_reported</code> | 含马来西亚、泰国、德国等非常规冷门地区，实测协议同为 VLESS |
| <strong>设备限制、倍率与支付</strong> | 均未详列（<code>null</code> / 空数组） | <code>unknown</code> | 下单前须核实设备并发限制、流量倍率与可用收银渠道 |
| <strong>资料记载优惠码</strong> | <code>kl888</code>（8折）、<code>kuaili101</code>（三年付6折） | <code>user_supplied</code> | 在售 6 档中暂无三年付套餐记录，<code>kuaili101</code> 适用性待面板确认 |

---

## 二、线路架构、协议矩阵与客户端“一次性订阅”边界

1. <strong>多地区线路布局与 VLESS 一致性</strong>：快狸文字档案标明采用 <strong>内网穿透专线 / 三网优化</strong> 与 <strong>VLESS</strong> 协议，覆盖 <strong>香港、台湾、日本、新加坡、美国、马来西亚、泰国、德国</strong> 共 8 个国家与地区——其中东南亚（马来西亚、泰国）与欧洲（德国）属于较多纯亚洲五地机场未列出的节点范围。值得肯定的是，其 8/11 测速截图实测展示协议同样为 <code>VLESS</code>，与文字档案口径一致。
2. <strong>极其特殊的客户端兼容边界（Clash / Shadowrocket 仅限一次性订阅）</strong>：在 <code>data/brands.json</code> 与 <code>data/compatibility.json</code> 中，快狸虽然记录了 <code>hasProprietaryClient: true</code> 与 <code>supportsThirdPartySub: true</code>，但附加了一项影响极深的限制条件：
   - <strong>自有专属客户端 / v2rayN</strong>：分别标为 <code>supported</code> 与 <code>vendor_reported_supported</code>；
   - <strong>Clash Verge Rev / Shadowrocket</strong>：均明确标为 <strong><code>conditional_one_time_only</code>（仅限一次性订阅）</strong>；
   - <strong>sing-box 客户端</strong>（如 [HomeProxy](/clients/homeproxy/)、[Karing](/clients/karing/)）：标为 <code>conditional_sub_format</code>。
   这意味着如果您习惯将周期性月付或年付机场直接托管进 Clash Verge Rev、OpenClash 软路由或 Shadowrocket 自动定时更新节点列表，快狸在政策上存在受限风险——很可能需要使用官方自研客户端，或仅一次性订阅才允许在 Clash/Shadowrocket 中拉取，买前务必确认官网文档。

---

## 三、完整 6 档套餐清单、倒挂曲线与 `evt-010` 纠偏记录

按 <code>data/plans.json</code> 核算，快狸共有 <strong>6 档结构化记录</strong>（5 档月付 + 1 档年付，<code>hasFullPlanTable: true</code>，无历史价格时间轴条目）：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 折算月均成本 | 折算每 100GB 成本 | 数据状态 |
|---|---|---:|---:|---|---:|---:|---|
| 月付50GB档 | 月付 | ¥15.0 | 50.0GB | 每月重置 | ¥15.00 | ¥30.00 | active_record |
| 月付100GB档 | 月付 | ¥22.0 | 100.0GB | 每月重置 | ¥22.00 | ¥22.00 | active_record |
| 月付250GB档 | 月付 | ¥35.0 | 250.0GB | 每月重置 | ¥35.00 | ¥14.00 | active_record |
| 月付500GB档 | 月付 | ¥95.0 | 500.0GB | 每月重置 | ¥95.00 | ¥19.00 | active_record |
| 月付1TB档 | 月付 | ¥180.0 | 1024.0GB | 每月重置 | ¥180.00 | ¥17.58 | active_record |
| 年付30GB档 | 年付 | ¥120.0 | 30.0GB | 周期未注明（待核实 <code>unknown</code>） | ¥10.00 | 待核（¥33.33 或 ¥400.00） | active_record |

### 1. 月付“250GB 洼地”与“500GB 单价倒挂”解析

- <strong>250GB 档（¥35）是结构最优解</strong>：从 ¥15/50GB（¥30.00/100GB）→ ¥22/100GB（¥22.00/100GB）→ ¥35/250GB（<strong>¥14.00/100GB</strong>），每百 GB 成本一路腰斩以上；但再往上跨到 ¥95/500GB 时，单价反而骤然反弹至 <strong>¥19.00/100GB</strong>，甚至 ¥180/1TB 档（¥17.58/100GB）仍明显贵于 ¥35/250GB 档！对于需要 500GB 的用户来说，购买 2 份 ¥35/250GB（仅 ¥70）账面上远比单买 ¥95/500GB 划算（前提是确认无单账号限制）。
- <strong>年付 30GB（¥120）<code>unknown</code> 风险警示</strong>：原始资料未说明这 30GB 是“每月重置 30GB（年共 360GB，折合 ¥33.33/100GB）”还是“全年总流量仅 30GB（折合 ¥400.00/100GB）”。若属于后者，则年付单位成本极其高昂，因此未在官网结账页亲眼确认重置规则前切勿盲目购买年付。

### 2. 风险台账 `evt-010` 数据修正记录

<RiskEventTimeline brand-slug="kuaili" />

在 <code>data/risk-events.json</code> 中，快狸留有一条编号为 <strong><code>evt-010</code>（类型 <code>data_correction</code>，状态 <code>resolved_in_audit</code>，日期 <code>2026-12-08</code>）</strong> 的编辑部审计记录：原始采集清单中的注册 URL 曾存在重复的 <code>https://https://</code> 前缀拼写错误，编辑部已于 2026-12-08 将其修正为有效的 <code>https://work.kuailicloud.cc/#/?code=AiqyM8oG</code>（完整保留推广码 <code>AiqyM8oG</code>），同时同步将年付 120 元 30GB 的重置周期显式锁定为 <code>unknown</code>。

---

## 四、原始测试证据覆盖度与流媒体/AI 解锁边界

### 1. 2026-08-11 19:52 VLESS 实测截图（`ev-kuaili-0811`）

<EvidenceLightbox brand-slug="kuaili" />

- <strong>证据现状</strong>：快狸收录有 1 张 <code>batch-2026-08-11</code> 批次原始测速截图（<code>快狸-节点测速实测.png</code>，SHA-256 <code>B1246A178F89965A787538E3474650B1219CF0D8DDAB84C7E5289D74DD179EDD</code>），<strong>没有 <code>2026-10-19</code> 五地区文字测速表</strong>（<code>hasTextSpeedRecord: false</code>），也没有 <code>7/18-19</code> 或 <code>8/19 MiaoKo</code> 三网图。
- <strong>时间戳与后端详情</strong>：图片记录测试时间为 <strong><code>2026-08-11 19:52:22</code>（CST）</strong>，距离 20:00 晚高峰窗口仅差 8 分钟，站内归类为 <code>daytime_or_evening</code>；运行环境为珠海联通 9Gbps 后端下的 <code>main 4.3.3 (696) / miaosu 4.7.0 (A11-32)</code>，展示协议为 <code>VLESS</code>。截图完整保留各节点延迟、下载速度及 UDP/NAT 字段，当前标为 <code>review-required</code>，缺机读 CSV/JSON 与流媒体检测项。

### 2. AI 与流媒体资料可用性边界

<ServiceAvailabilityMatrix brand-slug="kuaili" />

在 <code>data/availability.json</code> 中，快狸是少数将 <strong>ChatGPT、Claude、Gemini、Netflix、Disney+、YouTube、TikTok、HBO Max、Spotify 全部 9 项均标为 <code>unknown</code></strong> 的商业在档品牌——原因是原始推广文案仅做了笼统的“支持流媒体/AI”整体宣传，既未按平台逐一声明，也未提供任何地区、节点及实拍解锁截图，审计时严禁替其补标为 <code>vendor_reported</code>。

---

## 五、风险提示、关联实体与替代路径

1. <strong>结构性使用避坑建议</strong>：第一，<strong>Clash / Shadowrocket 用户风险最高</strong>，若您依赖软路由或第三方订阅自动更新，请先确认快狸当前规则是否仍限制为“仅限一次性订阅”；第二，<strong>年付 30GB 周期未知</strong>，在官网核清前建议避开年付，仅用 ¥15/50GB 或 ¥35/250GB 月付配合 8 折码 <code>kl888</code> 试错；第三，<strong>9 项流媒体/AI 全为 <code>unknown</code></strong>，若核心用途是解锁 ChatGPT、Netflix 或 Disney+，购买月付后应第一时间实测。
2. <strong>关联实体内链与竞品对照</strong>：
   - <strong>同品牌深研</strong>：[阅读 快狸 独立深度评测文章](/reviews/kuaili/) ｜ [进入「机场转达」快狸 商业介绍页](/offers/kuaili/)
   - <strong>同类及替代路径</strong>：需要无限制开放第三方订阅与完整 7 档价格表可对比 [光速云档案](/brands/guangsuyun/)（#01）或 [星岛梦档案](/brands/xingdaomeng/)（#06）；若单纯找 ¥15–¥20 区间且明确 <code>1x</code> 倍率可对比 [唯兔云档案](/brands/weituyun/)（#11）；若对“专属客户端 vs 开放订阅”架构有疑虑，建议延伸阅读 [专属客户端与第三方订阅对照专题](/compare/exclusive-client-vs-subscription/)。
   - <strong>站内工具与总库</strong>：[前往品牌横向比较工具](/tools/#brand-compare) ｜ [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="快狸"
  brand-slug="kuaili"
  register-url="https://work.kuailicloud.cc/#/?code=AiqyM8oG"
  :coupons="['kl888', 'kuaili101']"
  review-url="/reviews/kuaili/"
  note="已按清单指示修正原文重复的 https://https:// 前缀"
/>

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '快狸在机场塔的商业展示顺位和运营年份情况如何？', a: '快狸（KuaiLi）在机场塔总库中编号 #13，位于 13 家固定商业推荐顺序的第 13 位（active_record）。其资料记载开业年份字段为 null（未提供），不可自行推算运营时长；第 13 位仅代表商业展示顺序最末席，不代表客观性能排名。' },
  { q: '快狸的“Clash 与 Shadowrocket 仅限一次性订阅”具体有什么使用影响？', a: '根据 data/brands.json 与 data/compatibility.json，快狸支持自研专属客户端与 v2rayN（vendor_reported_supported），但 Clash Verge Rev 与 Shadowrocket 均明确标记为 conditional_one_time_only（仅限一次性订阅），sing-box 标记为 conditional_sub_format。这意味着普通周期性月付/年付套餐可能无法用于长期托管 Clash 或 Shadowrocket 自动更新订阅，购买前务必在面板核实。' },
  { q: '为什么快狸“年付 30GB 档（¥120）”被标记为重置周期 unknown？', a: '因为原始资料在列出“年付 120 元 30GB”时，未注明是“每月重置 30GB（年共 360GB）”还是“全年一次性总计 30GB”。两种口径每 GB 成本相差 12 倍（¥0.333/GB vs ¥4.000/GB），按照机场塔零脑补原则，未见结账页明文前严禁代填，风险台账 evt-010 亦将其记为 unknown。' },
  { q: '快狸 5 档月付套餐里哪一档单价最合理？优惠码有哪些限制？', a: '快狸月付定价存在明显单价倒挂：250GB 档（¥35，折合 ¥14.00/100GB）是全系单价最低点，反而明显低于 500GB 档（¥95，折合 ¥19.00/100GB）与 1TB 档（¥180，折合 ¥17.58/100GB）。资料记载双优惠码为 kl888（8折）与 kuaili101（三年付6折），但当前在售表未列三年付条目，结账时须核对适用档位。' },
  { q: '快狸有 8/11 测速截图吗？流媒体和 AI 解锁情况如何？', a: '有 1 张 2026-08-11 19:52:22 CST 的 VLESS 实测截图（ev-kuaili-0811，珠海联通 9Gbps 喵速 4.7.0 跑测），接近但尚未进入 20:00 晚高峰，且无 10/19 文字测速表；流媒体与 AI 解锁方面，原文仅有整体支持宣传而无逐平台逐节点数据，9 个平台在 availability.json 中全部记为 unknown。' }
]" />
