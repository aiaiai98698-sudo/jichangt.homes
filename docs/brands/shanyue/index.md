---
title: 闪跃机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 闪跃档案
description: 闪跃（FlashLeap）完整品牌档案：总库#23、非顶部13家商业名单，IPLC纯专线 / 专属客户端（不提供第三方订阅链接）/ 5档完整套餐（24元150GB起，含96元年付版）/ 含2026-10-19非晚高峰文字记录、零原始测速截图状态与shanyue 8折码边界。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 闪跃在机场塔的商业排名是多少？不在前 13 名还能在站内查到完整资料吗？
    a: "闪跃（FlashLeap，shanyue）不占前 13 家固定商业推荐顺序（01 光速云至 13 快狸），它在机场塔原始总库中编号为 #23，当前定位为“完整品牌库在档（非顶部 13 家商业名单）”的 active_record 活跃品牌。站内完整收录其 5 档套餐、客户端限制、10/19 非晚高峰文字表与风险提示。机场塔与 Telegram @XXFF555333 均非其官方客服。"
  - q: 闪跃支持 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由吗？
    a: 不支持。根据 data/brands.json 与 data/compatibility.json 明确记录，闪跃采用专属客户端登录即用（hasProprietaryClient 为 true），明确不提供第三方订阅链接（supportsThirdPartySub 为 false）。因此 Clash Verge Rev、Shadowrocket 与 v2rayN 全部标记为 not_supported_proprietary_only，sing-box 系客户端标记为 unknown，无法导入路由器或第三方开源客户端。
  - q: 闪跃的 5 档套餐与优惠码 shanyue（8折）怎么搭配更划算？
    a: 闪跃共收录 4 档月付（闪动 ¥24/150GB、飞跃 ¥44/300GB、瞬移 ¥84/600GB、跃迁 ¥134/1000GB）与 1 档年付（闪跃年付版 ¥96/年·每月 60GB，无一次性不限时包）。资料明确注明优惠码 shanyue 为“8折，年付不适用”，即仅能尝试用于月付档位（如闪动折后约 ¥19.2、飞跃约 ¥35.2，以收银台实付为准），不适用于 ¥96 年付版。
  - q: 闪跃标称“IPLC纯专线”，但为什么既没有公开协议也没有 8/11 原始测速截图？
    a: 在原始建档资料中，闪跃未写明具体代理协议（protocols 为空数组），也未被收录进 2026-08-11 16 机场实测截图包或 7/18-19 晚高峰批次（screenshotEvidenceIds 为空，状态为 not_tested）。虽然 10/19 非晚高峰文字表记录了香港 23ms/548Mbps 等数据，但无原始截图与运营商环境参数，无法验证其晚高峰真实吞吐与丢包表现。
  - q: 闪跃能保证稳定解锁 ChatGPT、Claude、Netflix 和 Gemini 吗？
    a: 不能直接作为实测保证。根据 data/availability.json，闪跃在 ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 8 项平台上均为 vendor_reported（品牌自述支持），Gemini 为 conditional（视节点而定），但机场塔尚未对其进行逐节点独立解锁截图测试。
---

# 闪跃（FlashLeap）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：闪跃在机场塔原始总库中编号 <strong>#23</strong>，当前定位为 <strong>完整品牌库在档（非顶部 13 家商业名单）</strong>（不在 <code>01 光速云</code> 至 <code>13 快狸</code> 固定商业序列内，档案状态为 <code>active_record</code>）。核心特征记录：运营年份未提供 / <strong>IPLC 纯专线</strong> / 覆盖香港、台湾、新加坡、日本、美国五区 / <strong>仅专属客户端登录即用（明确不提供第三方订阅链接）</strong> / 5 档完整结构化套餐（<code>¥24.0</code>/150GB 起，无一次性不限时包，优惠码 <code>shanyue</code> 标明 8 折且年付不适用）。证据边界须重点注意：<strong>闪跃无任何 8/11 或 7/18-19 原始测速截图（0 份，<code>not_tested</code>）</strong>，仅保留一份 <code>2026-10-19</code> 非晚高峰五地区文字表；同时公开协议、设备数上限、流量倍率与支付方式均未披露。所有字段严格区分品牌自述、历史档案与实测证据，机场塔（<code>https://jichangt.homes</code>）及 Telegram <code>@XXFF555333</code> 非官方客服。

<InfrastructureSnapshot brand-slug="shanyue" />

---

## 一、实体坐标、非商业在档定位与运营来源核查

在机场塔（<code>https://jichangt.homes</code>）全库 33 家实体分类中，<strong>闪跃（FlashLeap，<code>shanyue</code>）</strong>原始总库编号为 <code>#23</code>，商业推荐顺位为 <code>null</code>（<code>isPrimaryCommercial: false</code>）。在同组“仅专属客户端”品牌中，闪跃的特点是以 <strong>IPLC 纯专线</strong> 作为单一线路标签且月付定价（¥24 起）比常规 ¥25 起步线微降 ¥1，但同时它也是非顶部库中信息留白较多的一家——既未公布创立年份和底层协议，也未留下任何原始测速截图文件。

| 实体档案维度 | 结构化字段值 | 资料来源与数据状态 | 审计注解与留白边界 |
|---|---|---|---|
| <strong>实体编号与展示位序</strong> | 总库 #23 / 非顶部 13 家商业名单 | <code>user_supplied</code> | 独立在档活跃记录（<code>active_record</code>），无历史价格冲突记录 |
| <strong>运营时间（资料记载）</strong> | 未提供（<code>null</code>） | <code>unknown</code> | 缺少运营起始年份记录，无法评估长期存续周期 |
| <strong>标称线路与地区覆盖</strong> | IPLC纯专线 · 香港、台湾、新加坡、日本、美国 | <code>vendor_reported</code> | 聚焦亚洲主力与美西五大地区，未单列各地区节点数 |
| <strong>公开协议与测速口径</strong> | 原文未明确标注（<code>[]</code>） | <code>unknown</code> | 无 8/11 截图可交叉印证底层协议，全凭专属端封装调度 |
| <strong>设备数、倍率与带宽</strong> | 均未详列（<code>null</code>） | <code>unknown</code> | <strong>设备同时在线上限与流量倍率未知</strong>，买前须进控制台核实 |
| <strong>支付方式与优惠码</strong> | 支付未详列 / <code>shanyue</code>（8折，年付不适用） | <code>user_supplied</code> | 优惠码明确排除年付版，仅限在月付套餐结算时核验可用性 |

---

## 二、IPLC 纯专线定位、协议留白与“仅专属客户端”边界

1. <strong>IPLC 纯专线标签的合理预期与未知项</strong>：相比走公网 BGP 中转或普通国际出口的方案，IPLC（国际私有租用线路）理论上在跨境传输段通过内网专线直连海外落地机房，有助于缓解晚间公网骨干网拥堵。不过，“IPLC 纯专线”仅仅描述了跨境通道属性，实际体验仍高度依赖国内入口网关带宽是否超售、三网跨省路由是否绕路以及节点倍率配置（详见 [为什么专线依然可能卡顿](/academy/why-dedicated-line-still-unstable/)）。由于闪跃的 <code>protocols</code>（协议）、<code>deviceLimit</code>（设备数）与 <code>trafficMultiplier</code>（流量倍率）三项全部为 <code>null</code>，购买前无法仅凭“IPLC”字样锁定细则。
2. <strong>明确封闭的“仅专属客户端”生态（<code>supportsThirdPartySub: false</code>）</strong>：据 <code>data/brands.json</code> 与 <code>data/compatibility.json</code> 记录，闪跃是站内 7 家明确“不提供第三方订阅链接”的品牌之一：
   - <strong>专属客户端（<code>proprietaryClient</code>）</strong>：<code>supported</code>（用户安装官方客户端、账号密码登录即用）；
   - <strong>Clash Verge Rev / Shadowrocket / v2rayN</strong>：全部标记为 <strong><code>not_supported_proprietary_only</code></strong>；
   - <strong>sing-box 系列客户端</strong>：标记为 <code>unknown</code>。
3. <strong>设备与工作流适配提醒</strong>：由于既无第三方订阅链接、又未在档案中写明“不限设备数量”，多设备用户（如同时在电脑、手机、平板登录）以及有 <strong>OpenWrt 软路由、Apple TV 或终端 CLI（Codex CLI / Claude Code / Docker）TUN 规则分流</strong>需求的技术用户，在购买闪跃前务必先确认专属端支持的平台覆盖范围与同时在线终端数上限（参考 [专属客户端 vs 第三方通用订阅对比](/compare/exclusive-client-vs-subscription/)）。

---

## 三、完整 5 档套餐清单与 8 折码适用范围精算

按照 <code>data/plans.json</code> 核对，闪跃共有 <strong>5 档结构化套餐</strong>（4 档月付 + 1 档年付，<code>hasFullPlanTable: true</code>，无季度套餐，也无一次性不限时流量包）：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 折算月均成本 | 折算每 100GB 成本 | 数据状态 |
|---|---|---:|---:|---|---:|---:|---|
| 闪动 (Flicker) | 月付 | ¥24.0 | 150.0GB | 每月重置 | ¥24.00 | ¥16.00 | active_record |
| 飞跃 (Leap) | 月付 | ¥44.0 | 300.0GB | 每月重置 | ¥44.00 | ¥14.67 | active_record |
| 瞬移 (Teleport) | 月付 | ¥84.0 | 600.0GB | 每月重置 | ¥84.00 | ¥14.00 | active_record |
| 跃迁 (Warp) | 月付 | ¥134.0 | 1000.0GB | 每月重置 | ¥134.00 | ¥13.40 | active_record |
| 闪跃年付版 | 年付 | ¥96.0 | 60.0GB | 每月重置（年共 720GB） | ¥8.00 | ¥13.33 | active_record |

### 价格阶梯与横比剖析

- <strong>平滑递减但降幅克制的月付曲线</strong>：从「闪动」¥24/150GB（<strong>¥16.00/100GB</strong>）到「飞跃」¥44/300GB（¥14.67/100GB）、「瞬移」¥84/600GB（¥14.00/100GB）直至「跃迁」¥134/1000GB（<strong>¥13.40/100GB</strong>），每档单价稳步下探、无任何倒挂。其原价结构非常接近同为仅专属端的 [飞猫云](/brands/flycat/)（¥25/150GB、¥45/300GB、¥85/600GB、¥150/1000GB）与 [灵猫网络](/brands/civetnet/)（¥25/150GB、¥45/300GB），且每档入门月费均比它们便宜 ¥1–¥16。
- <strong>优惠码 <code>shanyue</code>（8折，年付不适用）的实际影响</strong>：若在结账页成功核销 <code>shanyue</code> 8 折码，月付四档实付参考将分别下探至约 ¥19.2（150GB，¥12.80/100GB）、¥35.2（300GB，¥11.73/100GB）、¥67.2（600GB）与 ¥107.2（1000GB，¥10.72/100GB）；但因为明确标注“年付不适用”，「闪跃年付版」仍须按 ¥96/年（折合 ¥8.00/月、¥13.33/100GB）计算——注意这一年付账面单价反而略高于月付叠加 8 折后的单位成本，且必须承担一年期零截图试错风险。

---

## 四、原始测试证据空白与流媒体/AI 解锁边界

### 1. 2026-10-19 非晚高峰历史文字记录

<PerformanceMonitoringChart brand-slug="shanyue" />

依据 <code>data/performance.json</code> 收录的 <code>2026-10-19</code> 用户整理五地区文字表（<code>user_supplied</code>，明确标注 <code>non_peak_hours</code> 非晚高峰）：
- <strong>香港</strong>：延迟 <code>23ms</code>，下载 <code>548Mbps</code>；
- <strong>新加坡</strong>：延迟 <code>44ms</code>，下载 <code>383Mbps</code>；
- <strong>日本</strong>：延迟 <code>53ms</code>，下载 <code>144Mbps</code>；
- <strong>台湾</strong>：延迟 <code>38ms</code>，下载 <code>110Mbps</code>；
- <strong>美国</strong>：延迟 <code>143ms</code>，下载 <code>18Mbps</code>。

在这份文字记录中，香港 <code>548Mbps</code> 是非顶部 10/19 组内较高的数值之一，台湾、日本位于百兆段、美国为 18Mbps；但必须重申：<strong>该组数据无原始测速图片、无客户端与运营商参数、且明确采集于非晚高峰</strong>。

### 2. 原始测速截图状态（零实测截图）

> 本品牌暂未提供可公开展示的原始节点测速截图（<code>not_tested</code> / 资料待补充），绝不以模拟数值或样式图代替实测。

闪跃未出现在 <code>batch-2026-08-11</code> 16 机场实测压缩包中，也无 <code>7/18-19</code> 晚高峰或 <code>8/19 MiaoKo</code> 三网实测原图。站在机场塔审计立场，文字记录不能替代带时间戳与节点细项的实拍截图，目前尚无任何图像实证支撑闪跃在 20:00–23:00 晚高峰的带宽余量与丢包率。

### 3. AI 与流媒体资料可用性边界

<ServiceAvailabilityMatrix brand-slug="shanyue" />

据 <code>data/availability.json</code>，闪跃在 <strong>ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify</strong> 8 项平台上均为 <strong><code>vendor_reported</code></strong>（品牌资料自述支持），<strong>Gemini</strong> 标为 <strong><code>conditional</code></strong>（视节点而定），同样缺少独立逐节点解锁截图验证。

---

## 五、风险提示、关联实体与替代路径

1. <strong>消费边界与风险提醒</strong>：第一，<strong>零原始测速截图</strong>，且运营年份、协议、设备数限制与流量倍率全部留白；第二，<strong>仅限专属客户端</strong>，无法使用 Clash、Shadowrocket 或 OpenWrt 软路由；第三，<strong>不建议直接购买 ¥96 年付版</strong>，一来年付不适用 <code>shanyue</code> 8 折码，二来缺晚高峰实测证据，先购 ¥24「闪动」月付（核验优惠码后试跑一个月晚高峰）是最稳妥的决策路径。
2. <strong>关联实体内链与竞品对照</strong>：
   - <strong>同品牌深研</strong>：[阅读 闪跃 独立深度评测文章](/reviews/shanyue/)
   - <strong>同为“仅专属端”且含实测截图的对照</strong>：商业前排同类模式可看 [飞猫云档案](/brands/flycat/)（#03，¥25/150GB 起，有 8/11 截图与 ¥84 年付学生版）与 [隐形人档案](/brands/invisible/)（#09，IPLC 专线）；非顶部库内有 8/11 截图的仅专属端品牌可看 [灵猫网络档案](/brands/civetnet/)（#19，明确 1x 与不限设备）、[SOGO云档案](/brands/sogoyun/)（#21）与 [全球云档案](/brands/globalcloud/)（#24）。
   - <strong>开放订阅或晚高峰有图替代</strong>：若看重开放第三方订阅与完整实测证据，可对比第一商业主推 [光速云档案](/brands/guangsuyun/)（#01，¥25/168GB，5 张 MiaoKo 图）或 [U1S1档案](/brands/u1s1/)（#10，¥20/120GB，含 22:33 晚高峰截图）。
   - <strong>站内工具与总库</strong>：[前往品牌横向比较工具](/tools/#brand-compare) ｜ [专属端 vs 第三方订阅深度对比](/compare/exclusive-client-vs-subscription/) ｜ [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="闪跃"
  brand-slug="shanyue"
  register-url="https://vip02.flashleapaff.com/#/?code=3lgzm9mm"
  :coupons="['shanyue']"
  review-url="/reviews/shanyue/"
  note=""
/>

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '闪跃在机场塔的商业排名是多少？不在前 13 名还能在站内查到完整资料吗？', a: '闪跃（FlashLeap，shanyue）不占前 13 家固定商业推荐顺序（01 光速云至 13 快狸），它在机场塔原始总库中编号为 #23，当前定位为“完整品牌库在档（非顶部 13 家商业名单）”的 active_record 活跃品牌。站内完整收录其 5 档套餐、客户端限制、10/19 非晚高峰文字表与风险提示。机场塔与 Telegram @XXFF555333 均非其官方客服。' },
  { q: '闪跃支持 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由吗？', a: '不支持。根据 data/brands.json 与 data/compatibility.json 明确记录，闪跃采用专属客户端登录即用（hasProprietaryClient 为 true），明确不提供第三方订阅链接（supportsThirdPartySub 为 false）。因此 Clash Verge Rev、Shadowrocket 与 v2rayN 全部标记为 not_supported_proprietary_only，sing-box 系客户端标记为 unknown，无法导入路由器或第三方开源客户端。' },
  { q: '闪跃的 5 档套餐与优惠码 shanyue（8折）怎么搭配更划算？', a: '闪跃共收录 4 档月付（闪动 ¥24/150GB、飞跃 ¥44/300GB、瞬移 ¥84/600GB、跃迁 ¥134/1000GB）与 1 档年付（闪跃年付版 ¥96/年·每月 60GB，无一次性不限时包）。资料明确注明优惠码 shanyue 为“8折，年付不适用”，即仅能尝试用于月付档位（如闪动折后约 ¥19.2、飞跃约 ¥35.2，以收银台实付为准），不适用于 ¥96 年付版。' },
  { q: '闪跃标称“IPLC纯专线”，但为什么既没有公开协议也没有 8/11 原始测速截图？', a: '在原始建档资料中，闪跃未写明具体代理协议（protocols 为空数组），也未被收录进 2026-08-11 16 机场实测截图包或 7/18-19 晚高峰批次（screenshotEvidenceIds 为空，状态为 not_tested）。虽然 10/19 非晚高峰文字表记录了香港 23ms/548Mbps 等数据，但无原始截图与运营商环境参数，无法验证其晚高峰真实吞吐与丢包表现。' },
  { q: '闪跃能保证稳定解锁 ChatGPT、Claude、Netflix 和 Gemini 吗？', a: '不能直接作为实测保证。根据 data/availability.json，闪跃在 ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 8 项平台上均为 vendor_reported（品牌自述支持），Gemini 为 conditional（视节点而定），但机场塔尚未对其进行逐节点独立解锁截图测试。' }
]" />
