---
title: U1S1机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: U1S1档案
description: U1S1（U1S1）完整品牌档案：总库#10、商业展示第10位，2025年运营 / IPLC专线 / 大流量至1500GB/月 / evt-007旧文1000GB一次性包未在表内。汇集已知套餐、线路协议、客户端兼容性、风险事件及2026-08-11 22:33晚高峰实测截图。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: U1S1 在机场塔总库与商业推荐顺序中的定位是什么？
    a: "U1S1 在机场塔 33 家原始总库中编号 #10，位于 13 家固定商业推荐顺序的第 10 位（active_record），资料记载自 2025 年起运营。需要说明的是，商业展示第 10 位仅代表站内合作展示顺位，并不等同于客观测速或稳定性排名第 10；机场塔及 Telegram @XXFF555333 非 U1S1 官方客服。"
  - q: 为什么 U1S1 档案里既有“旧文提及 1000GB 一次性包”，又在在售表里看不到它？
    a: 这是机场塔风险台账 evt-007（documented_conflict）与历史库 hist-u1s1-old 记录的跨版本资料冲突。早期摘要曾提及一款 1000GB 一次性流量包，但 2026-12-08 核对的最新详细套餐表仅包含 4 档月付和 1 档年付，并无该一次性包条目，因此严禁将其列为在售套餐，购买前须以官网控制台实时商品页为准。
  - q: U1S1 的传输协议与 Clash、Shadowrocket 等第三方客户端支持情况如何？
    a: 在基础品牌文字档案中，U1S1 的协议字段为空、自有专属客户端为 false、第三方订阅开放政策为 null，因此兼容性矩阵保守将 Clash Verge Rev、Shadowrocket、v2rayN 与 sing-box 均标为 unknown，不可默认归入 Clash 兼容。不过 2026-08-11 22:33:29 CST 的 MAI-TEST-BOT 实测截图显示测速端识别并跑测了 Shadowsocks 协议节点，建议注册后、付款前先登录用户面板确认订阅导出功能。
  - q: U1S1 的 8/11 截图与 10/19 文字测速记录各自处于什么时段？能证明 2000Mbps 与长期晚高峰表现吗？
    a: 不能直接把单次记录等同于全年 2000Mbps 稳定承诺。U1S1 的 8/11 截图（ev-u1s1-0811）拍摄于 2026-08-11 22:33:29 CST，确属 20:00–23:00 晚高峰窗口（珠海联通 5Gbps MAI-TEST-BOT 实验室环境），但未附原始机读 CSV/JSON 且未测流媒体解锁；而 2026-10-19 五地区文字表（香港 24ms / 538Mbps）明确标为 non_peak_hours（非晚高峰），缺原图与运营商环境参数。
  - q: U1S1 五档在售套餐中哪一档性价比更高？优惠码 akaka 怎么用？
    a: 按每 100GB 单位流量成本计算，月付「u1s1·我全都要包」（¥180 / 1500GB）最低（¥12.00/100GB），其次是月付「u1s1·你以为用不到包」（¥40 / 300GB，折合 ¥13.33/100GB）与年付「u1s1·就是好用包」（¥96/年·每月 60GB，同为 ¥13.33/100GB）。资料记载优惠码为 akaka，但原档案未明示折扣率与适用范围，下单时需在结账页输入核验实付金额。
---

# U1S1（U1S1）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：U1S1在机场塔原始总库中编号 <strong>#10</strong>，当前定位为 <strong>商业展示第 10 位</strong>（处于 01 光速云至 13 快狸固定商业序中后段）。核心特征记录：2025年运营 / IPLC专线 / 不限设备同时连接 / 官方宣称 2000Mbps 带宽 / 大流量至1500GB/月 / 旧文1000GB一次性包未在表内（风险台账 <code>evt-007</code>）。在证据覆盖上，U1S1 收录有 <code>2026-08-11 22:33:29 CST</code> 晚高峰 <code>MAI-TEST-BOT</code> Shadowsocks 实测截图与 <code>2026-10-19</code> 五地区非晚高峰文字记录，但文字协议、流量倍率、支付方式与第三方订阅政策均保留空白待核实。所有字段均按来源严格区分品牌自述、历史档案与实测截图，机场塔及 Telegram <code>@XXFF555333</code> 非官方客服。

<InfrastructureSnapshot brand-slug="u1s1" />

---

## 一、实体坐标、商业位序与运营来源核查

在机场塔（<code>https://jichangt.homes</code>）全库 33 家实体档案体系中，<strong>U1S1（`u1s1`）</strong>的完整坐标为总库第 <code>#10</code> 号实体、13 家固定商业推荐顺序第 <code>10</code> 位（非第一商业主推 [光速云](/brands/guangsuyun/)，当前状态 <code>active_record</code>）。必须再次厘清：站内第 10 位是固定的商业合作展示顺位，不代表节点速度、延迟或稳定性客观排名第 10。

| 实体档案维度 | 结构化字段值 | 资料来源与数据状态 | 审计注解与留白边界 |
|---|---|---|---|
| <strong>实体编号与展示位序</strong> | 总库 #10 / 商业推荐第 10 位 | <code>user_supplied</code> | 处于 13 家固定商业名单中后段，独立建档保留全部原始缺口 |
| <strong>运营时间（资料记载）</strong> | 2025 年 | <code>vendor_reported</code> | 运营历史相对较新，无多年长周期历史台账背书，建议先按月付核验 |
| <strong>标称线路与地区覆盖</strong> | IPLC专线 / 香港、台湾、新加坡、日本、美国 | <code>vendor_reported</code> | 覆盖亚洲主力与美西五大常用地区，但未单列各地区具体节点总数 |
| <strong>标称带宽与设备限制</strong> | 2000Mbps（官方宣称）/ 不限设备同时连接 | <code>vendor_reported</code> | 2000Mbps 属官方宣称上限，未作跨时段全网带宽担保 |
| <strong>流量倍率与支付方式</strong> | <code>null</code>（未标明）/ 空数组（未详列） | <code>unknown</code> | 购入后须进面板核对节点后缀是否含 2x/3x 高倍率与实际收银台渠道 |
| <strong>资料记载优惠码</strong> | <code>akaka</code> | <code>user_supplied</code> | 原档案未明示折扣幅度与适用周期限制，需在结算页面实测确认 |

---

## 二、线路架构、协议矩阵与客户端兼容边界

根据 <code>data/brands.json</code> 与 <code>data/compatibility.json</code> 的交叉比对，U1S1 在传输协议与客户端生态上存在“文字档案留白、实测截图现端倪”的特征，审计时须严格区分两层口径：

1. <strong>线路类型与落地地区特征</strong>：品牌资料明确标称为 <strong>IPLC 专线</strong>（国际专线内网通道，绕行公网跨境拥堵点），落地地区登记为 <strong>香港、台湾、新加坡、日本、美国</strong>。从 <code>2026-10-19</code> 文字表及常规 IPLC 架构特征看，近端亚洲地区（香港、新加坡）通常承担主要大带宽吞吐，美国方向受物理跨洋距离约束而吞吐显著回落；不过节点具体入口运营商（如单线 BGP 或三网优化）并未在文字档案中披露。
2. <strong>协议矩阵冲突与交叉线索</strong>：在 <code>data/brands.json</code> 中，U1S1 的 <code>protocols</code> 字段为空数组 <code>[]</code>，即原始介绍文字未单列具体传输协议；然而在 <code>data/evidence.json</code> 收录的 <code>ev-u1s1-0811</code> 截图（<code>MAI-TEST-BOT 2.0.0-dev</code>）中，测试面板明确显示当次拉取并测通的协议为 <strong>Shadowsocks</strong>。这表明订阅端至少下发了 Shadowsocks 协议节点，但面板内是否同时包含 Trojan、VLESS 或 Hysteria 2 等多协议，尚缺官方书面清单。
3. <strong>客户端支持边界（不可默认归入 Clash 兼容）</strong>：与明确标注双端支持的 [光速云](/brands/guangsuyun/)（#01）、[极连云](/brands/jilianyun/)（#07）或 [光年梯](/brands/guangnianti/)（#12）不同，U1S1 的基础资料既未声明自研专属客户端（<code>hasProprietaryClient: false</code>），也未在公开文本中写明第三方通用订阅开放政策（<code>supportsThirdPartySub: null</code>）。因此，机场塔兼容性矩阵将 U1S1 的 <strong>Clash Verge Rev、Shadowrocket、v2rayN 与 sing-box 客户端均保守标为 <code>unknown</code></strong>。尽管第三方测速机器人曾成功拉取其订阅，普通用户下单前仍应在注册登录面板后先确认是否存在“一键导入 Clash / 复制通用订阅”按钮，或参考 [第三方订阅与专属客户端对比](/compare/exclusive-client-vs-subscription/) 评估迁移风险。

---

## 三、结构化套餐清单、单位成本与历史冲突考证

按 <code>data/plans.json</code> 逐条核对，U1S1 当前共有 <strong>5 档在售/参考记录套餐</strong>（4 档月付 + 1 档年付），另有 1 条被隔离在 <code>data/price-history.json</code> 中的旧文一次性包冲突记录：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 折算月均成本 | 折算每 100GB 成本 | 数据状态 |
|---|---|---:|---:|---|---:|---:|---|
| u1s1·普通人真够了包 | 月付 | ¥20.0 | 120.0GB | 每月重置 | ¥20.00 | ¥16.67 | active_record |
| u1s1·你以为用不到包 | 月付 | ¥40.0 | 300.0GB | 每月重置 | ¥40.00 | ¥13.33 | active_record |
| u1s1·瘾大就拉满包 | 月付 | ¥100.0 | 700.0GB | 每月重置 | ¥100.00 | ¥14.29 | active_record |
| u1s1·我全都要包 | 月付 | ¥180.0 | 1500.0GB | 每月重置 | ¥180.00 | ¥12.00 | active_record |
| u1s1·就是好用包 | 年付 | ¥96.0 | 60.0GB | 每月重置（年共 720GB） | ¥8.00 | ¥13.33 | active_record |

### 1. 单位成本结构解析

- <strong>¥40/300GB 月付的甜点效应</strong>：从 ¥20/120GB（¥16.67/100GB）升级至 ¥40/300GB，月费翻倍但流量增至 2.5 倍，使每 100GB 单价直接降至 <strong>¥13.33</strong>（¥0.133/GB），与需预付 12 个月的 ¥96 年付档单价完全持平，适合既希望控制试错周期又需要 300GB 级别流量的日常用户。
- <strong>¥100/700GB 档的轻微单价上浮与 ¥180/1500GB 极值档</strong>：¥100 档单位成本为 ¥14.29/100GB，略高于 ¥40 档；而月付旗舰「我全都要包」（¥180/1500GB）将每 100GB 成本进一步压至 <strong>¥12.00</strong>（¥0.120/GB），在 13 家商业序列的大流量月付中具备较强账面竞争力。
- <strong>¥96 年付小包定位</strong>：每月 60GB、月均支出 ¥8.00，与商业第 06 位 [星岛梦](/brands/xingdaomeng/)（¥96/年 60GB/月）同价同量，高于 [唯兔云](/brands/weituyun/) 年付限量款（¥79.9/年 45GB/月）的总价但单 GB 更低。鉴于其运营资料年份为 2025 年，未完成本地宽带实测前不建议直接锁定年付。

### 2. 历史价格与 `evt-007` 版本冲突考证

<PriceHistoryTimeline brand-slug="u1s1" />

<RiskEventTimeline brand-slug="u1s1" />

在 <code>data/price-history.json</code>（<code>hist-u1s1-old</code>）与风险台账 <code>data/risk-events.json</code>（<code>evt-007</code>，状态 <code>documented_conflict</code>，核查日期 <code>2026-12-08</code>）中明确记录：早期推广介绍文案曾提及 U1S1 提供“1000GB 一次性不限时流量包”，但详细结构化套餐表内并无该条目，亦无对应标价。遵循机场塔“绝不把无在售凭证的旧摘要写入现役推荐表”的合规原则，该 1000GB 一次性包已隔离为历史冲突档案，不作为当前可购选项；确有不限时按量需求者可转查明确列有在售一次性包的 [唯兔云](/brands/weituyun/)（¥100/100GB 起）或 [无忧链接](/brands/wuyou/)（¥108/100GB 起）。

---

## 四、原始测试证据覆盖度与流媒体/AI 解锁边界

U1S1 在站内同时拥有“10/19 非晚高峰文字汇总”与“8/11 晚高峰单日截图”，两者的采集口径与局限性必须严格区隔：

### 1. 2026-10-19 非晚高峰历史文字记录

<PerformanceMonitoringChart brand-slug="u1s1" />

据 <code>data/performance.json</code> 录入的 <code>2026-10-19</code> 五地区文字汇总表（数据状态 <code>user_supplied</code>，明确标注 <code>non_peak_hours</code> 非晚高峰）：
- <strong>香港</strong>：延迟 <code>24ms</code>，下载 <code>538Mbps</code>；
- <strong>新加坡</strong>：延迟 <code>46ms</code>，下载 <code>414Mbps</code>；
- <strong>台湾</strong>：延迟 <code>39ms</code>，下载 <code>107Mbps</code>；
- <strong>日本</strong>：延迟 <code>57ms</code>，下载 <code>133Mbps</code>；
- <strong>美国</strong>：延迟 <code>134ms</code>，下载 <code>20Mbps</code>。

该组数值反映非高峰闲时香港与新加坡节点吞吐较好、跨洋美国节点回落至 20Mbps 的特征，但因缺少原始截图、测试并发线程数及测试端宽带运营商记录，不能用于证明晚高峰不降速或 2000Mbps 宣称峰值。

### 2. 2026-08-11 晚高峰原始测速截图（`ev-u1s1-0811`）

<EvidenceLightbox brand-slug="u1s1" />

- <strong>核心证据属性</strong>：文件 <code>U1S1-节点测速实测.png</code>（SHA-256 <code>9FA7285DAFD1C1C0D4B99966BB64891674AB0D83D9FBDEEFDE3A18A0F99160DE</code>），图片底部可见测试时间戳为 <strong><code>2026-08-11 22:33:29</code>（CST）</strong>，正式落入国内 <code>20:00–23:00</code> 晚高峰观测窗口。
- <strong>批次对比位置</strong>：在 <code>batch-2026-08-11</code> 全部 16 家截图样品中，仅有 U1S1（<code>22:33:29</code>）与 [极连云](/brands/jilianyun/)（<code>22:46:50</code>）两家现役商业品牌落入晚高峰窗内（另有历史归档宇宙云 <code>21:04:24</code>），其余多处于日间或凌晨；站内未见 U1S1 的 <code>7/18-19</code> 批次或 <code>8/19 MiaoKo</code> 三网图。
- <strong>复核与缺口提示</strong>：该图由珠海联通 5Gbps 32 线程 <code>MAI-TEST-BOT 2.0.0-dev</code> 跑测，协议显示 <code>Shadowsocks</code>，完整保留节点延迟、吞吐及 UDP/NAT 字段且未剔除异常样本，当前审校标记为 <code>review-required</code>——原因在于缺乏原始机读 CSV/JSON 文件，且该图未包含 AI 或流媒体解锁测试。

### 3. AI 与流媒体资料可用性边界

<ServiceAvailabilityMatrix brand-slug="u1s1" />

根据 <code>data/availability.json</code>，U1S1 对 ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max、Spotify 均标注为 <strong><code>vendor_reported</code>（品牌资料记载支持）</strong>，而 <strong>Gemini 标注为 <code>conditional</code>（视节点而定）</strong>。站内目前没有任何独立逐节点流媒体/AI 解锁实拍截图（例如无法像 [无忧链接](/brands/wuyou/) 的 7/18 21:47 图那样提前看到个别香港节点是否出现 YouTube 送中），对流媒体区域片库或 Gemini 网页端有硬性需求者须使用月付包自行逐节点验证。

---

## 五、风险提示、关联实体与替代路径

1. <strong>结构性消费风险提示</strong>：第一，<strong><code>evt-007</code> 套餐冲突</strong>提醒读者勿轻信二手转载中“1000GB 一次性包”的过时信息；第二，<strong>流量倍率与支付通道未明</strong>，付款前需核对倍率是否为 1x 以及是否支持个人常用支付方式；第三，<strong>第三方订阅未获书面承诺</strong>，重度 Clash/软路由用户勿在未验证面板订阅前直接采购 ¥96 年付；第四，任何“不限速/2000Mbps”均受限于本地宽带、入口运营商与并发负载，机场塔不提供任何运营寿命或退款保证。
2. <strong>关联实体内链与竞品对照</strong>：
   - <strong>同品牌深研</strong>：[阅读 U1S1 独立深度评测文章](/reviews/u1s1/) ｜ [进入「机场转达」U1S1 商业介绍页](/offers/u1s1/)
   - <strong>同价位与同类竞品替代</strong>：若需明确 <code>1x</code> 倍率与多档不限时包可对照 [唯兔云档案](/brands/weituyun/)（#11）；若优先要求书面确认开放第三方 Clash 订阅及晚高峰截图可对照 [极连云档案](/brands/jilianyun/)（#07）或第一商业主推 [光速云档案](/brands/guangsuyun/)（#01）；同档年付 ¥96 小包亦可横向对照 [星岛梦档案](/brands/xingdaomeng/)（#06）。
   - <strong>站内工具与总库</strong>：[前往品牌横向比较工具](/tools/#brand-compare) ｜ [线路知识：IEPL 与 IPLC 专线差异](/academy/iepl-vs-iplc/) ｜ [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="U1S1"
  brand-slug="u1s1"
  register-url="https://guangs.vipaff.cc/#/?code=xhX5X22f"
  :coupons="['akaka']"
  review-url="/reviews/u1s1/"
  note=""
/>

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: 'U1S1 在机场塔总库与商业推荐顺序中的定位是什么？', a: 'U1S1 在机场塔 33 家原始总库中编号 #10，位于 13 家固定商业推荐顺序的第 10 位（active_record），资料记载自 2025 年起运营。需要说明的是，商业展示第 10 位仅代表站内合作展示顺位，并不等同于客观测速或稳定性排名第 10；机场塔及 Telegram @XXFF555333 非 U1S1 官方客服。' },
  { q: '为什么 U1S1 档案里既有“旧文提及 1000GB 一次性包”，又在在售表里看不到它？', a: '这是机场塔风险台账 evt-007（documented_conflict）与历史库 hist-u1s1-old 记录的跨版本资料冲突。早期摘要曾提及一款 1000GB 一次性流量包，但 2026-12-08 核对的最新详细套餐表仅包含 4 档月付和 1 档年付，并无该一次性包条目，因此严禁将其列为在售套餐，购买前须以官网控制台实时商品页为准。' },
  { q: 'U1S1 的传输协议与 Clash、Shadowrocket 等第三方客户端支持情况如何？', a: '在基础品牌文字档案中，U1S1 的协议字段为空、自有专属客户端为 false、第三方订阅开放政策为 null，因此兼容性矩阵保守将 Clash Verge Rev、Shadowrocket、v2rayN 与 sing-box 均标为 unknown，不可默认归入 Clash 兼容。不过 2026-08-11 22:33:29 CST 的 MAI-TEST-BOT 实测截图显示测速端识别并跑测了 Shadowsocks 协议节点，建议注册后、付款前先登录用户面板确认订阅导出功能。' },
  { q: 'U1S1 的 8/11 截图与 10/19 文字测速记录各自处于什么时段？能证明 2000Mbps 与长期晚高峰表现吗？', a: '不能直接把单次记录等同于全年 2000Mbps 稳定承诺。U1S1 的 8/11 截图（ev-u1s1-0811）拍摄于 2026-08-11 22:33:29 CST，确属 20:00–23:00 晚高峰窗口（珠海联通 5Gbps MAI-TEST-BOT 实验室环境），但未附原始机读 CSV/JSON 且未测流媒体解锁；而 2026-10-19 五地区文字表（香港 24ms / 538Mbps）明确标为 non_peak_hours（非晚高峰），缺原图与运营商环境参数。' },
  { q: 'U1S1 五档在售套餐中哪一档性价比更高？优惠码 akaka 怎么用？', a: '按每 100GB 单位流量成本计算，月付「u1s1·我全都要包」（¥180 / 1500GB）最低（¥12.00/100GB），其次是月付「u1s1·你以为用不到包」（¥40 / 300GB，折合 ¥13.33/100GB）与年付「u1s1·就是好用包」（¥96/年·每月 60GB，同为 ¥13.33/100GB）。资料记载优惠码为 akaka，但原档案未明示折扣率与适用范围，下单时需在结账页输入核验实付金额。' }
]" />
