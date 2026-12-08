---
title: 唯兔云机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 唯兔云档案
description: 唯兔云（WeituYun）完整品牌档案：总库#11、商业展示第11位，2023年运营 / IPLC+Trojan / 1x倍率不限设备 / 19.90元常规月付 + 14.9元节假日限时 + 79.90元年付限量款 + 3档不限时包。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 唯兔云在机场塔总库与商业榜单中的定位是什么？
    a: "唯兔云（WeituYun）在机场塔 33 家原始总库中编号 #11，处于 13 家固定商业推荐顺序的第 11 位（active_record），资料记载自 2023 年起运营。第 11 位是固定的合作展示顺位，绝不代表客观测速、稳定性或价格排名第 11；机场塔与 Telegram @XXFF555333 均非唯兔云官方客服。"
  - q: 唯兔云的 ¥14.9 节假日限时月付、¥79.9 年付限量款以及永久不限时包什么时候能买到？
    a: 在 data/plans.json 中，¥14.9/100GB（节假日限时开启）、¥79.9/年（45GB/月 年付版限量款）以及 ¥100/¥160/¥340 三档永久不限时套餐均标为 limited（限时或限量），并不保证平时随时开放购买；全年常规在售基础档为 ¥19.90/月（150GB 普通版）与 ¥120/年（75GB/月 年付加强专线），须登录官方商城核对实时库存。
  - q: 唯兔云资料写着 Trojan 协议，为什么 2026-08-11 截图显示的是 Shadowsocks？
    a: 品牌基础文本记录了 Trojan 协议与 1x 倍率，而 2026-08-11 13:55:08 CST 的 MAI-TEST-BOT 2.0.0-dev 截图显示当次测试识别协议为 Shadowsocks。这通常说明面板订阅中同时提供 Shadowsocks 与 Trojan 节点，或测速端当时挂载了 Shadowsocks 节点分组，实际协议组成应以购入后拉取到的订阅明细为准。
  - q: 唯兔云支持 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由吗？
    a: 站内资料尚未给出明确开放书面声明。在 data/compatibility.json 中，唯兔云自有客户端记为 not_reported，Clash Verge Rev、Shadowrocket、v2rayN 与 sing-box 均保守记为 unknown（资料未明确当前第三方订阅开放政策，不可默认归入 Clash 兼容）。购买前建议先注册查看后台是否提供标准订阅导入入口。
  - q: 唯兔云的 8/11 截图与 10/19 文字记录能证明晚高峰表现吗？
    a: 不能直接证明晚高峰表现。唯兔云的 ev-weituyun-0811 截图拍摄时间为 2026-08-11 13:55:08 CST（工作日午后非高峰时段），而 2026-10-19 五地区文字表（香港 27ms / 500Mbps）也明确标为 non_peak_hours（非晚高峰），均未覆盖 20:00–23:00 晚高峰高并发窗口。
---

# 唯兔云（WeituYun）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：唯兔云在机场塔原始总库中编号 <strong>#11</strong>，当前定位为 <strong>商业展示第 11 位</strong>（属 01 光速云至 13 快狸固定商业序）。核心特征记录：2023年运营 / IPLC专线 + Trojan协议 / <code>1x</code> 流量倍率 / 不限设备连接 / 19.90元常规月付 + 14.9元节假日限时 + 79.90元年付限量款 + 3档一次性不限时包（共 10 档结构化套餐）。证据面收录有 <code>2026-08-11 13:55:08 CST</code> 午后 <code>MAI-TEST-BOT</code> 截图及 <code>2026-10-19</code> 五地区非晚高峰文字记录，缺少晚高峰实测图与第三方订阅书面政策。所有字段均按来源严格区分品牌自述、历史档案与实测截图，机场塔及 Telegram <code>@XXFF555333</code> 非官方客服。

<InfrastructureSnapshot brand-slug="weituyun" />

---

## 一、实体坐标、商业位序与运营来源核查

在机场塔（<code>https://jichangt.homes</code>）全库 33 家实体档案中，<strong>唯兔云（WeituYun，`weituyun`）</strong>是少数同时具备“2023 年较早运营记录、明确 <code>1x</code> 流量倍率、10 档全谱系套餐结构”的商业合作实体，在总库编号 <code>#11</code>、商业展示顺位第 <code>11</code> 位（当前状态 <code>active_record</code>）。

| 实体档案维度 | 结构化字段值 | 资料来源与数据状态 | 审计注解与留白边界 |
|---|---|---|---|
| <strong>实体编号与展示位序</strong> | 总库 #11 / 商业推荐第 11 位 | <code>user_supplied</code> | 固定商业推荐展示位，与节点实测性能排位彼此脱钩 |
| <strong>运营时间（资料记载）</strong> | 2023 年 | <code>vendor_reported</code> | 较 2025 年新档品牌多两年运营资料轨迹，但仍不含官方背书承诺 |
| <strong>标称线路与地区覆盖</strong> | IPLC专线 / 香港、台湾、新加坡、日本、美国 | <code>vendor_reported</code> | 覆盖五大常用地区，各地区详细节点数量未单独列明 |
| <strong>设备与流量倍率</strong> | 不限设备连接 · <code>1x</code> 倍率 | <code>vendor_reported</code> | 全站仅 5 家明确标出 <code>1x</code> 无隐形倍率的品牌之一 |
| <strong>标称带宽与支付方式</strong> | 不限速（官方宣称）/ 支付方式未详列 | <code>vendor_reported</code> / <code>unknown</code> | “不限速”属厂商策略声明，不代表物理端口不拥塞 |
| <strong>资料记载优惠码</strong> | <code>weitu666</code> | <code>user_supplied</code> | 原档案未明示折扣率与是否适用限时/限量套餐，需结账页实测 |

---

## 二、线路架构、协议矩阵与客户端兼容边界

1. <strong>线路类型与倍率透明性</strong>：唯兔云标称为 <strong>IPLC 专线</strong>，覆盖 <strong>香港、台湾、新加坡、日本、美国</strong> 五大核心节点区域，并且极少数在基础档案中直接写出 <strong><code>1x</code> 流量倍率</strong> 与 <strong>不限设备连接</strong> 的品牌。相较于未披露倍率的同价位品牌，<code>1x</code> 口径意味着常规情况下消耗 1GB 实际流量即扣减 1GB 账面额度，减少了因隐藏 2x/3x 倍率导致流量腰斩的预期落差（相关机制详见 [流量倍率解析](/academy/traffic-multiplier/)）。
2. <strong>协议矩阵差异（Trojan 与 Shadowsocks 并存线索）</strong>：在 <code>data/brands.json</code> 中，唯兔云的公开协议为 <strong>Trojan</strong>；但在 <code>data/evidence.json</code> 收录的 <code>ev-weituyun-0811</code> 截图中，<code>MAI-TEST-BOT 2.0.0-dev</code> 测速页面展示的协议字段为 <strong>Shadowsocks</strong>。这种差异在机场架构中通常源于订阅同时包含多协议分组，或测速机器人默认拉取了 Shadowsocks 分组，购入后仍需以用户中心实际订阅条目为准。
3. <strong>客户端支持边界（`unknown` 留白提醒）</strong>：在 <code>data/compatibility.json</code> 中，唯兔云未报告拥有独立自研专属客户端（<code>proprietaryClient: not_reported</code> / <code>hasProprietaryClient: false</code>），同时也未在原始文档中明确写出对第三方订阅的开放政策（<code>supportsThirdPartySub: null</code>），因此 <strong>Clash Verge Rev、Shadowrocket、v2rayN 与 sing-box 均保守标记为 <code>unknown</code></strong>。尽管第三方测速机器人曾成功解析并测通其订阅，消费者仍不应未经核实就直接假定全部套餐开放 Clash 长期订阅，建议注册登录后先查验控制台订阅按钮。

---

## 三、完整 10 档套餐清单与单位成本解析

唯兔云拥有 33 家档案中最丰富的在档产品线之一（<code>hasFullPlanTable: true</code>），<code>data/plans.json</code> 共录入 <strong>10 档结构化套餐</strong>，涵盖限时月付、4 档常规月付、2 档年付以及 3 档一次性不限时包，且暂无历史价格冲突记录（<code>historicalPlanCount: 0</code>）：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 折算月均成本 | 折算每 100GB 成本 | 数据状态 |
|---|---|---:|---:|---|---:|---:|---|
| 唯兔云·节假日限时开启（14.9元） | 月付 | ¥14.9 | 100.0GB | 每月重置 | ¥14.90 | ¥14.90 | limited |
| 唯兔云·普通版 | 月付 | ¥19.9 | 150.0GB | 每月重置 | ¥19.90 | ¥13.27 | active_record |
| 唯兔云·进阶版 | 月付 | ¥29.9 | 200.0GB | 每月重置 | ¥29.90 | ¥14.95 | active_record |
| 唯兔云·专业版 | 月付 | ¥59.9 | 500.0GB | 每月重置 | ¥59.90 | ¥11.98 | active_record |
| 唯兔云·至尊版 | 月付 | ¥119.9 | 1000.0GB | 每月重置 | ¥119.90 | ¥11.99 | active_record |
| 唯兔云·年付加强专线 | 年付 | ¥120.0 | 75.0GB | 每月重置（年共 900GB） | ¥10.00 | ¥13.33 | active_record |
| 唯兔云·年付版限量款 | 年付 | ¥79.9 | 45.0GB | 每月重置（年共 540GB） | ¥6.66 | ¥14.80 | limited |
| 唯兔云·永久不限时 | 一次性付费 | ¥100.0 | 100.0GB | 一次性总流量 | — | ¥100.00 | limited |
| 唯兔云·永久不限时 | 一次性付费 | ¥160.0 | 200.0GB | 一次性总流量 | — | ¥80.00 | limited |
| 唯兔云·永久不限时 | 一次性付费 | ¥340.0 | 500.0GB | 一次性总流量 | — | ¥68.00 | limited |

### 成本结构与限时/限量边界拆解

- <strong>常态月付的性价比亮点</strong>：令人意外的是，唯兔云 ¥19.90「普通版」（150GB，折合 <strong>¥13.27/100GB</strong>）的单位成本甚至低于标价更低的 ¥14.9 节假日限时档（100GB，¥14.90/100GB）与 ¥29.9 进阶版（200GB，¥14.95/100GB）；若月消耗达到 500GB–1000GB，¥59.9「专业版」与 ¥119.9「至尊版」则稳定压低至 <strong>¥11.98–¥11.99/100GB</strong>，具备良好的梯度弹性。
- <strong>年付双档对比</strong>：常规在售的「年付加强专线」（¥120/年·每月 75GB）折合 ¥10.00/月、¥13.33/100GB；而 <code>limited</code> 状态的「年付版限量款」（¥79.9/年·每月 45GB）将年费门槛降至 ¥80 以内，但受限量供应约束。
- <strong>三档永久不限时包的理智评估</strong>：¥100/100GB（¥1.00/GB）、¥160/200GB（¥0.80/GB）、¥340/500GB（¥0.68/GB）均为 <code>limited</code> 供应，200GB 与 500GB 档单价低于部分高溢价按量包（如 [无忧链接](/brands/wuyou/) ¥108/100GB、¥298/300GB），略高于 [光速云](/brands/guangsuyun/) 147 永久版（¥147/247GB，¥59.51/100GB）。必须重申，“永久不限时”仅指流量不清零规则，绝非对品牌运营存续期做出任何长期承诺。

---

## 四、原始测试证据覆盖度与流媒体/AI 解锁边界

### 1. 2026-10-19 非晚高峰历史文字记录

<PerformanceMonitoringChart brand-slug="weituyun" />

据 <code>data/performance.json</code> 记录（<code>2026-10-19</code>，<code>user_supplied</code>，明确标注 <code>non_peak_hours</code> 非晚高峰）：
- <strong>香港</strong>：延迟 <code>27ms</code>，下载 <code>500Mbps</code>；
- <strong>新加坡</strong>：延迟 <code>44ms</code>，下载 <code>414Mbps</code>；
- <strong>台湾</strong>：延迟 <code>37ms</code>，下载 <code>100Mbps</code>；
- <strong>日本</strong>：延迟 <code>56ms</code>，下载 <code>147Mbps</code>；
- <strong>美国</strong>：延迟 <code>179ms</code>，下载 <code>17Mbps</code>。

在非高峰窗口内，香港与新加坡均高于 400Mbps，台湾与日本位于 100–147Mbps 区间，美国节点受延迟（179ms）影响回落至 17Mbps。由于缺乏原图与测试端运营商参数，该表仅作非高峰参考。

### 2. 2026-08-11 午后原始测速截图（`ev-weituyun-0811`）

<EvidenceLightbox brand-slug="weituyun" />

- <strong>采集时段与工具参数</strong>：原图 <code>唯兔云-节点测速实测.png</code>（SHA-256 <code>D7D4E946B063848902D1EC0F63EA9ECC312A06A1390A7BDA0F76D0850A67881D</code>）清晰记录测试时间为 <strong><code>2026-08-11 13:55:08</code>（CST）</strong>，属于工作日午后低负载时段（<code>daytime_or_evening</code>），而非 20:00–23:00 晚高峰窗口。测试工具为珠海联通 5Gbps 32 线程 <code>MAI-TEST-BOT 2.0.0-dev</code>，图内保留各节点延迟、下载吞吐与 UDP/NAT 字段。
- <strong>证据空白与审校标记</strong>：本图当前标为 <code>review-required</code>（未附原始机读 CSV/JSON），同时站内没有唯兔云的 <code>7/18-19</code> 晚高峰截图或 <code>8/19 MiaoKo</code> 三网测试图，因此尚不能据现有证据得出晚高峰稳定性结论。

### 3. AI 与流媒体资料可用性边界

<ServiceAvailabilityMatrix brand-slug="weituyun" />

据 <code>data/availability.json</code>，唯兔云的 ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 均标记为 <strong><code>vendor_reported</code></strong>，Gemini 标记为 <strong><code>conditional</code>（视节点而定）</strong>，但同样缺少机场塔独立的逐节点解锁实拍截图验证。

---

## 五、风险提示、关联实体与替代路径

1. <strong>消费与档案边界提示</strong>：第一，<strong>限量/限时开关不确定性</strong>，¥14.9 限时月付、¥79.9 限量年付与 3 档不限时包均为 <code>limited</code>，请勿按活动价做长期预算假设；第二，<strong>晚高峰实测空白</strong>，现有 8/11 截图（13:55）与 10/19 文字表均为非高峰样本，建议先购 ¥19.9 普通版实测本地晚高峰；第三，<strong>第三方订阅未获明确书面政策</strong>，Clash/软路由用户下单前务必进入面板确认订阅导入支持及 Trojan/Shadowsocks 节点分布。
2. <strong>关联实体内链与竞品对照</strong>：
   - <strong>同品牌深研</strong>：[阅读 唯兔云 独立深度评测文章](/reviews/weituyun/) ｜ [进入「机场转达」唯兔云 商业介绍页](/offers/weituyun/)
   - <strong>同档竞品对照</strong>：若需明确晚高峰 <code>22:33</code> 截图或更高 1500GB 档可对照 [U1S1档案](/brands/u1s1/)（#10）；若优先要求明文开放第三方 Clash 订阅及三网多图实测可对照 [光速云档案](/brands/guangsuyun/)（#01）或 [极连云档案](/brands/jilianyun/)（#07）；若对比 ¥100 级一次性不限时包亦可查阅 [星岛梦档案](/brands/xingdaomeng/)（#06）与 [二猫云档案](/brands/ermaoyun/)（#15）。
   - <strong>站内工具与总库</strong>：[前往品牌横向比较工具](/tools/#brand-compare) ｜ [协议科普：VLESS、Trojan 与 SS 区别](/academy/vless-trojan-ss/) ｜ [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="唯兔云"
  brand-slug="weituyun"
  register-url="https://guangs.v2yunvipaff.com/#/?code=xIutqOBA"
  :coupons="['weitu666']"
  review-url="/reviews/weituyun/"
  note=""
/>

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '唯兔云在机场塔总库与商业榜单中的定位是什么？', a: '唯兔云（WeituYun）在机场塔 33 家原始总库中编号 #11，处于 13 家固定商业推荐顺序的第 11 位（active_record），资料记载自 2023 年起运营。第 11 位是固定的合作展示顺位，绝不代表客观测速、稳定性或价格排名第 11；机场塔与 Telegram @XXFF555333 均非唯兔云官方客服。' },
  { q: '唯兔云的 ¥14.9 节假日限时月付、¥79.9 年付限量款以及永久不限时包什么时候能买到？', a: '在 data/plans.json 中，¥14.9/100GB（节假日限时开启）、¥79.9/年（45GB/月 年付版限量款）以及 ¥100/¥160/¥340 三档永久不限时套餐均标为 limited（限时或限量），并不保证平时随时开放购买；全年常规在售基础档为 ¥19.90/月（150GB 普通版）与 ¥120/年（75GB/月 年付加强专线），须登录官方商城核对实时库存。' },
  { q: '唯兔云资料写着 Trojan 协议，为什么 2026-08-11 截图显示的是 Shadowsocks？', a: '品牌基础文本记录了 Trojan 协议与 1x 倍率，而 2026-08-11 13:55:08 CST 的 MAI-TEST-BOT 2.0.0-dev 截图显示当次测试识别协议为 Shadowsocks。这通常说明面板订阅中同时提供 Shadowsocks 与 Trojan 节点，或测速端当时挂载了 Shadowsocks 节点分组，实际协议组成应以购入后拉取到的订阅明细为准。' },
  { q: '唯兔云支持 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由吗？', a: '站内资料尚未给出明确开放书面声明。在 data/compatibility.json 中，唯兔云自有客户端记为 not_reported，Clash Verge Rev、Shadowrocket、v2rayN 与 sing-box 均保守记为 unknown（资料未明确当前第三方订阅开放政策，不可默认归入 Clash 兼容）。购买前建议先注册查看后台是否提供标准订阅导入入口。' },
  { q: '唯兔云的 8/11 截图与 10/19 文字记录能证明晚高峰表现吗？', a: '不能直接证明晚高峰表现。唯兔云的 ev-weituyun-0811 截图拍摄时间为 2026-08-11 13:55:08 CST（工作日午后非高峰时段），而 2026-10-19 五地区文字表（香港 27ms / 500Mbps）也明确标为 non_peak_hours（非晚高峰），均未覆盖 20:00–23:00 晚高峰高并发窗口。' }
]" />
