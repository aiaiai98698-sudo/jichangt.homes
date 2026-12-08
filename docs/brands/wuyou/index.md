---
title: 无忧链接机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 无忧链接档案
description: 无忧链接（WuyouLink）完整品牌档案：总库#16、非顶部13家商业榜在档，2025年运营 / 1x无倍率不限设备 / 含2026-07-18 21:40/21:47晚高峰50节点速度与御三家解锁双截图（如实记录SIN-02 17.59KB/s与HKG-01送中）。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 无忧链接不在机场塔 13 家商业推荐榜里，为什么保留了这么详尽的 7 月实测图？
    a: "无忧链接（WuyouLink）在总库编号 #16，属于非顶部商业库但在档的独立评测品牌（active_record）。机场塔商业排序与客观证据互不绑定：无忧链接恰好在 batch-2026-07-18-19 批次留下了全站罕见的 21:40 速度与 21:47 解锁双晚高峰截图（50 节点实测），因此作为高价值实证档案完整收录。机场塔与 Telegram @XXFF555333 非其官方客服。"
  - q: 2026-07-18 21:40/21:47 晚高峰双截图中，哪些节点快，又暴露了什么真实异常？
    a: 在珠海联通 9Gbps 32 线程 Vless 50 节点实测中，香港 15 个节点均值跑出 392.62–554.59 MB/s（TLS RTT 100–130ms，HTTPS 延迟 494–807ms），美国 LAX 平均 12.13–18.13 MB/s，绝大多数 HK/TW/SG/JP/US 节点解锁 Netflix/Disney+/YouTube；但档案如实保留了两处异常：新加坡 SIN-02 速度仅 17.59 KB/s（HTTPS 延迟 1631ms），香港 HKG-01 实测 YouTube 显示送中（CN）。
  - q: 无忧链接支持 Clash Verge Rev 或 Shadowrocket 第三方订阅吗？为什么档案提示存在差异？
    a: 根据 data/brands.json 与 data/compatibility.json，无忧链接确认提供自研专属客户端（proprietaryClient 为 supported），但早期历史描述与专属客户端描述对“是否同步开放第三方通用订阅”存在文本矛盾，因此本站将 supportsThirdPartySub 置为 null，Clash Verge Rev、Shadowrocket、v2rayN 与 sing-box 均保守标为 unknown，买前需进面板确认。
  - q: 无忧链接 7 档套餐里哪一档性价比更高？¥79 年付 MINI 链接适合谁？
    a: 常规月付中，“忘忧链接”（¥117/1000GB）单位成本最低（¥11.70/100GB），入门“舒心链接”（¥19/100GB）与“省心链接”（¥33/200GB）偏稳健中位；年付“MINI 链接”（¥79/年·每月 40GB）折合每月 ¥6.58，适合轻度网页与文本查询备用。另有 ¥108/100GB 与 ¥298/300GB 两档 limited 永久不限时包。
  - q: 无忧链接的 1x 倍率与“综合优化线路”代表什么？是否等于 8/11 或 8/19 多网实测？
    a: 1x 表示按实际使用 1:1 扣除流量，不含高倍率加倍扣费；“综合优化线路”为品牌自述定位（文字未单列协议，7/18 截图显式为 Vless）。需注意该 7/18 双截图仅代表珠海联通单一后端当晚快照，不能等同于全国电信/移动多网表现，亦无 8/11 或 8/19 MiaoKo 三网对比图。
---

# 无忧链接（WuyouLink）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：无忧链接在机场塔原始总库中编号 <strong>#16</strong>，当前定位为 <strong>完整品牌库在档（非顶部 13 家商业名单）</strong>（不在 01 光速云至 13 快狸固定商业榜内，状态为 <code>active_record</code>）。核心特征记录：2025年运营 / 综合优化线路 / <code>1x</code> 无倍率 / 不限设备数量 / 7 档全谱系套餐（¥19 月付起、¥79 年付 MINI 链接及两档永久不限时包）/ <strong>全站罕见保有 <code>2026-07-18 21:40/21:47 CST</code> 晚高峰 50 节点速度与御三家解锁双截图</strong>（并如实保留 <code>SIN-02 17.59KB/s</code> 与 <code>HKG-01</code> YouTube 送中异常样本），同时存在专属客户端与第三方订阅历史描述差异。所有字段均按来源严格区分品牌自述、历史档案与实测截图，机场塔及 Telegram <code>@XXFF555333</code> 非官方客服。

<InfrastructureSnapshot brand-slug="wuyou" />

---

## 一、实体坐标、非商业在档定位与运营来源核查

在机场塔（<code>https://jichangt.homes</code>）全库 33 家实体分类中，<strong>无忧链接（WuyouLink，`wuyou`）</strong>总库编号为 <code>#16</code>，无前 13 家商业展示排位（<code>commercialRank: null</code>，<code>isPrimaryCommercial: false</code>）。但它却是整座档案库中证据含金量极高的非商业样本之一——因为它在同一晚高峰时段连续留下了速度与流媒体双原图，使读者能同时看到真实高速区间与单节点失败样本。

| 实体档案维度 | 结构化字段值 | 资料来源与数据状态 | 审计注解与留白边界 |
|---|---|---|---|
| <strong>实体编号与展示位序</strong> | 总库 #16 / 非顶部 13 家商业名单 | <code>user_supplied</code> | 独立建档在档品牌，不占前 13 家商业合作展示位 |
| <strong>运营时间（资料记载）</strong> | 2025 年 | <code>vendor_reported</code> | 运营历史较新，无多年长周期历史台账 |
| <strong>标称线路、设备与倍率</strong> | 综合优化线路 / 不限设备数量 / <code>1x</code>（无倍率） | <code>vendor_reported</code> | 全库少数明确写出 <code>1x</code> 无倍率与不限设备数的品牌 |
| <strong>公开协议与地区覆盖</strong> | 文字未明写（7/18图见 Vless）/ 港、新、日、美 | <code>unknown</code> / <code>measured</code> | 7/18 解锁截图实测亦含台湾（TW）节点，总计 50 节点入测 |
| <strong>标称带宽与支付方式</strong> | 不限速（官方宣称）/ 支付方式未详列 | <code>vendor_reported</code> / <code>unknown</code> | “不限速”仅指平台不人为限速，实际仍受线路与单节点负载限制 |
| <strong>资料记载优惠码</strong> | <code>wuyou666</code> | <code>user_supplied</code> | 原档案未写明折扣幅度与适用套餐范围，须结账实测核对 |

---

## 二、线路架构、协议矩阵与“历史描述差异”客户端边界

1. <strong>综合优化线路与协议补充线索</strong>：无忧链接并未在基础文字简介中强调 IEPL 或 IPLC 字样，而是诚实自述为 <strong>综合优化线路</strong>，公开协议数组在 <code>data/brands.json</code> 中为空（<code>[]</code>）。但得益于 <code>batch-2026-07-18-19</code> 的两条 <code>Vless</code> 实测原图，站内得以确认其实际节点集群运行于 <strong>Vless</strong> 协议之上，且实测数量达到 50 个节点。
2. <strong>地区口径微差</strong>：基础字段 <code>regions</code> 登记为 <strong>香港、新加坡、日本、美国</strong>（4 地），而 <code>2026-07-18 21:47</code> 解锁截图与 <code>2026-10-19</code> 文字表中均包含 <strong>台湾（TW）</strong>，说明实际节点池覆盖港、台、新、日、美五地。
3. <strong>客户端开放度冲突边界（`unknown` 审慎标记）</strong>：在 <code>data/brands.json</code> 与 <code>data/compatibility.json</code> 中，无忧链接明确标注拥有自研专属客户端（<code>hasProprietaryClient: true</code>，<code>proprietaryClient: supported</code>），但在 <code>thirdPartyClients</code> 字段留下一句明确警示：<strong>“历史与专属客户端描述存在差异”</strong>。由于历史摘要与新版专属端说明对于是否允许导入 Clash/Shadowrocket 存在口径矛盾，编辑部严格将 <code>supportsThirdPartySub</code> 置为 <code>null</code>，并将 <strong>Clash Verge Rev、Shadowrocket、v2rayN 与 sing-box 均标为 <code>unknown</code></strong>。依赖第三方订阅或软路由的用户，下单前务必先在面板内确认订阅链接导出功能是否仍然开放。

---

## 三、完整 7 档套餐清单与单位成本解析

按 <code>data/plans.json</code> 核对，无忧链接拥有完整 <strong>7 档结构化套餐</strong>（4 档月付 + 1 档年付 + 2 档一次性付费，<code>hasFullPlanTable: true</code>，无历史价格冲突记录）：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 折算月均成本 | 折算每 100GB 成本 | 数据状态 |
|---|---|---:|---:|---|---:|---:|---|
| 舒心链接 | 月付 | ¥19.0 | 100.0GB | 每月重置 | ¥19.00 | ¥19.00 | active_record |
| 省心链接 | 月付 | ¥33.0 | 200.0GB | 每月重置 | ¥33.00 | ¥16.50 | active_record |
| 随心链接 | 月付 | ¥77.0 | 500.0GB | 每月重置 | ¥77.00 | ¥15.40 | active_record |
| 忘忧链接 | 月付 | ¥117.0 | 1000.0GB | 每月重置 | ¥117.00 | ¥11.70 | active_record |
| MINI链接 | 年付 | ¥79.0 | 40.0GB | 每月重置（年共 480GB） | ¥6.58 | ¥16.46 | active_record |
| 100G永久不限时 无忧链接 | 一次性付费 | ¥108.0 | 100.0GB | 一次性总流量 | — | ¥108.00 | limited |
| 300G永久不限时 无忧链接 | 一次性付费 | ¥298.0 | 300.0GB | 一次性总流量 | — | ¥99.33 | limited |

### 价格阶梯与竞品横向对比

- <strong>月付四档稳步降价，1000GB 档性价比最高</strong>：从 ¥19/100GB（¥19.00/100GB）逐级下探至 ¥117/1000GB（<strong>¥11.70/100GB</strong>），梯度合理且无倒挂；其中 1000GB 档单位成本甚至略低于 [唯兔云](/brands/weituyun/) 至尊版（¥119.9/1000GB，¥11.99/100GB）与 [U1S1](/brands/u1s1/) 我全都要包（¥180/1500GB，¥12.00/100GB）。
- <strong>¥79 年付 MINI 链接与不限时双档定位</strong>：「MINI 链接」（¥79/年·每月 40GB）与 [唯兔云](/brands/weituyun/) 限量年付（¥79.9/年·每月 45GB）同处 ¥79 档位，折合每月仅 ¥6.58，适合轻度查阅或备用；而两档 <code>limited</code> 永久不限时包定价偏高（¥108/100GB 与 ¥298/300GB，约 ¥0.99–¥1.08/GB），若对比同站不限时档，500GB 预算下 [唯兔云](/brands/weituyun/) ¥340/500GB（¥68/100GB）与 [光速云](/brands/guangsuyun/) ¥147/247GB（¥59.51/100GB）更具单位成本优势。

---

## 四、7/18 晚高峰双截图、10/19 文字表与异常实录

### 1. 2026-10-19 非晚高峰历史文字记录

<PerformanceMonitoringChart brand-slug="wuyou" />

据 <code>data/performance.json</code> 记录（<code>2026-10-19</code>，<code>user_supplied</code>，明确标注 <code>non_peak_hours</code> 非晚高峰）：
- <strong>香港</strong>：延迟 <code>23ms</code>，下载 <code>531Mbps</code>；
- <strong>新加坡</strong>：延迟 <code>42ms</code>，下载 <code>418Mbps</code>；
- <strong>台湾</strong>：延迟 <code>41ms</code>，下载 <code>107Mbps</code>；
- <strong>日本</strong>：延迟 <code>55ms</code>，下载 <code>147Mbps</code>；
- <strong>美国</strong>：延迟 <code>145ms</code>，下载 <code>17Mbps</code>。

该组闲时文字数值与高配专线区间相近，但缺少原图与本地网络环境参数。

### 2. 2026-07-18 21:40 / 21:47 CST 晚高峰 50 节点双截图与结构化采样

<HistoricalMeasurementChart brand-slug="wuyou" />

<EvidenceLightbox brand-slug="wuyou" />

在 <code>batch-2026-07-18-19</code> 批次中，无忧链接留存了两份在晚高峰时段连续拍摄的原图（均基于 <strong>珠海联通 9Gbps 32 线程</strong>、<code>主端 4.3.3 (696) / 喵速 4.7.0</code>、协议 <code>Vless</code>、样本量 <strong>50 节点</strong>，审校标记 <code>review-required</code>）：
1. <strong><code>ev-wuyou-0718-speed</code>（<code>无忧链接.jpg</code>，21:40:48 CST 晚高峰测速图）</strong>：
   - SHA-256 <code>DAE5B6D792334B8D7C1840E72D926816227907A5CC88B2560F555F22E3A50229</code>；
   - <strong>香港 15 节点</strong>：均值区间达 <strong><code>392.62 - 554.59 MB/s</code></strong>（<code>TLS RTT 100-130ms</code>，<code>HTTPS 延迟 494-807ms</code>）；
   - <strong>美国 LAX 节点</strong>：平均下载 <code>12.13-18.13MB</code>；
   - <strong>异常保留样本</strong>：新加坡 <strong><code>SIN-02</code> 出现单节点跌速至 <code>17.59 KB/s</code></strong>（<code>TLS RTT 123ms</code>，<code>HTTPS 延迟 1631ms</code>），机场塔按“不裁剪异常值”原则完整收录进 <code>data/measurements.json</code>。
2. <strong><code>ev-wuyou-0718-unlock</code>（<code>无忧链接2.jpg</code>，21:47:23 CST 晚高峰流媒体解锁图）</strong>：
   - SHA-256 <code>FB0C16621710C2289B91DF7E58A82E3D1FA808F2D30311C9DB711BE6CEBFD706</code>；
   - <strong>解锁主基调与异常实录</strong>：50 个节点中绝大多数 <code>HK/TW/SG/JP/US</code> 节点成功解锁 Netflix、Disney+ 与 YouTube，但 <strong>香港 <code>HKG-01</code> 实测 YouTube 显示送中（<code>CN</code>）</strong>，已完整留档提醒用户避开该单点入口。
- <strong>覆盖局限</strong>：上述双截图虽具晚高峰价值，但仍属 2026-07-18 单晚且仅基于珠海联通单一后端的快照，未包含电信/移动晚高峰三网图（亦无 <code>8/11</code> 或 <code>8/19 MiaoKo</code> 批次图）。

### 3. AI 与流媒体资料可用性边界

<ServiceAvailabilityMatrix brand-slug="wuyou" />

正因为拥有 <code>21:47</code> 御三家实拍截图，无忧链接在 <code>data/availability.json</code> 中是极少数将 <strong>Netflix、Disney+、YouTube 标为 <code>measured_partial</code>（部分实测且含异常）</strong> 的品牌；而 <strong>ChatGPT、Claude、TikTok、HBO Max、Spotify 仍为 <code>vendor_reported</code></strong>，<strong>Gemini 为 <code>conditional</code></strong>（尚未获独立 AI 实拍截图验证）。

---

## 五、风险提示、关联实体与替代路径

1. <strong>消费边界与风险提醒</strong>：第一，<strong>客户端口径冲突未消</strong>，若必须使用 Clash Verge Rev 或 OpenWrt 软路由，下单前务必验证后台是否仍支持通用订阅导出；第二，<strong>单节点分化真实存在</strong>（如 <code>SIN-02</code> 慢速与 <code>HKG-01</code> YouTube 送中），使用时须学会手动或按规则测速切换节点，避免盲目依赖默认首节点；第三，<strong>不限时档溢价较高</strong>，¥108/100GB 与 ¥298/300GB 性价比弱于其月付大档与同类竞品；第四，7 月双图仅测于珠海联通单后端，本地电信或移动用户请用 ¥19 舒心链接月付先做实测。
2. <strong>关联实体内链与竞品对照</strong>：
   - <strong>同品牌深研</strong>：[阅读 无忧链接 独立深度评测文章](/reviews/wuyou/)
   - <strong>同类晚高峰证据与替代</strong>：商业序列内有晚高峰图且明文开放第三方订阅可看 [极连云档案](/brands/jilianyun/)（#07）与第一商业主推 [光速云档案](/brands/guangsuyun/)（#01，含 5 张 MiaoKo 三网图）；商业第 10 位 [U1S1档案](/brands/u1s1/)（#10）同样保有 22:33 晚高峰截图；同为非商业多档品牌可对比 [二猫云档案](/brands/ermaoyun/)（#15）与 [一翻云档案](/brands/yifanyun/)（#20）。
   - <strong>站内工具与总库</strong>：[前往品牌横向比较工具](/tools/#brand-compare) ｜ [深入理解 YouTube 送中与原生 IP](/academy/native-vs-shared-ip/) ｜ [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="无忧链接"
  brand-slug="wuyou"
  register-url="https://wep01.worryfreeaff.com/#/?code=4ZoSbLdL"
  :coupons="['wuyou666']"
  review-url="/reviews/wuyou/"
  note=""
/>

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '无忧链接不在机场塔 13 家商业推荐榜里，为什么保留了这么详尽的 7 月实测图？', a: '无忧链接（WuyouLink）在总库编号 #16，属于非顶部商业库但在档的独立评测品牌（active_record）。机场塔商业排序与客观证据互不绑定：无忧链接恰好在 batch-2026-07-18-19 批次留下了全站罕见的 21:40 速度与 21:47 解锁双晚高峰截图（50 节点实测），因此作为高价值实证档案完整收录。机场塔与 Telegram @XXFF555333 非其官方客服。' },
  { q: '2026-07-18 21:40/21:47 晚高峰双截图中，哪些节点快，又暴露了什么真实异常？', a: '在珠海联通 9Gbps 32 线程 Vless 50 节点实测中，香港 15 个节点均值跑出 392.62–554.59 MB/s（TLS RTT 100–130ms，HTTPS 延迟 494–807ms），美国 LAX 平均 12.13–18.13 MB/s，绝大多数 HK/TW/SG/JP/US 节点解锁 Netflix/Disney+/YouTube；但档案如实保留了两处异常：新加坡 SIN-02 速度仅 17.59 KB/s（HTTPS 延迟 1631ms），香港 HKG-01 实测 YouTube 显示送中（CN）。' },
  { q: '无忧链接支持 Clash Verge Rev 或 Shadowrocket 第三方订阅吗？为什么档案提示存在差异？', a: '根据 data/brands.json 与 data/compatibility.json，无忧链接确认提供自研专属客户端（proprietaryClient 为 supported），但早期历史描述与专属客户端描述对“是否同步开放第三方通用订阅”存在文本矛盾，因此本站将 supportsThirdPartySub 置为 null，Clash Verge Rev、Shadowrocket、v2rayN 与 sing-box 均保守标为 unknown，买前需进面板确认。' },
  { q: '无忧链接 7 档套餐里哪一档性价比更高？¥79 年付 MINI 链接适合谁？', a: '常规月付中，“忘忧链接”（¥117/1000GB）单位成本最低（¥11.70/100GB），入门“舒心链接”（¥19/100GB）与“省心链接”（¥33/200GB）偏稳健中位；年付“MINI 链接”（¥79/年·每月 40GB）折合每月 ¥6.58，适合轻度网页与文本查询备用。另有 ¥108/100GB 与 ¥298/300GB 两档 limited 永久不限时包。' },
  { q: '无忧链接的 1x 倍率与“综合优化线路”代表什么？是否等于 8/11 或 8/19 多网实测？', a: '1x 表示按实际使用 1:1 扣除流量，不含高倍率加倍扣费；“综合优化线路”为品牌自述定位（文字未单列协议，7/18 截图显式为 Vless）。需注意该 7/18 双截图仅代表珠海联通单一后端当晚快照，不能等同于全国电信/移动多网表现，亦无 8/11 或 8/19 MiaoKo 三网对比图。' }
]" />
