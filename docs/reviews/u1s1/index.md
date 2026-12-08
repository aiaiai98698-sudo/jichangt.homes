---
title: U1S1深度评测：商业第10位、IPLC大流量至1500GB与22:33晚高峰实测核查｜机场塔
shortTitle: U1S1评测
description: 深度评测机场塔商业第10位 U1S1：详析5档在售IPLC专线套餐与每百GB单价、evt-007旧文1000GB一次性包档案冲突考证、2026-08-11 22:33:29 CST晚高峰MAI-TEST-BOT截图、10/19五地区文字表与客户端未知边界。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: U1S1 在机场塔的定位是什么？官方宣传的 2000Mbps 带宽与“晚高峰不限速”已经全部验证了吗？
    a: U1S1 在机场塔 13 家固定商业推荐顺序中位列第 10 位，资料记载自 2025 年起运营，主打 IPLC 专线与大流量包配置。关于官方宣称的 2000Mbps 带宽，站内目前收录有 2026-08-11 22:33:29 CST（晚高峰窗内）的单次 MAI-TEST-BOT 截图与 2026-10-19 非晚高峰文字表（香港 24ms / 538Mbps），能够证明当次测试节点连通与高速表现，但 2000Mbps 峰值与长期晚高峰表现仍需多日多地区独立复测，不能把官方宣传直接当作绝对承诺。
  - q: 以前网上有人提过 U1S1 有“1000GB 一次性流量包”，现在还能在站内按那个方案下单吗？
    a: 暂不视为在售套餐。根据机场塔风险台账 evt-007（documented_conflict）与历史价格库 hist-u1s1-old 核查，早期介绍文本曾提及 1000GB 一次性包，但最新核实的 5 档详细结构化套餐表中已无此条目（仅含 4 档月付与 1 档年付）。如果确有不限时大包需求，须在官网用户中心实时商城中核对实际在售商品后再做决定。
  - q: U1S1 的 5 档套餐里哪一档每百 GB 成本最低？适合长期囤年付还是按月购买？
    a: 按每百 GB 单位成本排序，月付“我全都要包”（¥180 / 1500GB）最低，折合 ¥12.00 / 100GB（¥0.120/GB）；其次是年付“就是好用包”（¥96/年·每月60GB，全年共 720GB），折合 ¥13.33 / 100GB（月均 ¥8.00）；入门月付“普通人真够了包”（¥20 / 120GB）折合 ¥16.67 / 100GB，中档“你以为用不到包”（¥40 / 300GB）更是低至 ¥13.33 / 100GB。新手建议先用 ¥20 月付或 ¥40 月付验证本地宽带兼容性，确认稳定后再考虑年付。
  - q: U1S1 支持 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由吗？
    a: 目前站内资料尚未给出明确答复。在 data/brands.json 与 data/compatibility.json 中，U1S1 的基础文本既未确认自有专属客户端（hasProprietaryClient 为 false），也未明文写明第三方订阅开放政策（supportsThirdPartySub 为 null），因此 Clash、Shadowrocket、v2rayN 与 sing-box 均保守标为 unknown。不过 2026-08-11 MAI-TEST-BOT 截图显示实际跑测了 Shadowsocks 节点，说明测速系统能识别其订阅，具体是否开放给普通用户导入 Clash 仍建议先在官网后台确认。
  - q: U1S1 的优惠码 akaka 怎么使用？通过推广链接注册会改变评测客观性吗？
    a: 优惠码 akaka 录入自品牌原始档案，但原资料未写明具体折扣比例与适用套餐范围，下单时请在结算页输入 akaka 核对实际减免金额。机场塔页面底部的推荐链接属于商业推广披露入口，商业顺位仅反映站内固定展示位序，绝不代表客观测速排名，且本站及 Telegram @XXFF555333 非官方客服。
---

# U1S1（U1S1）独立评测：商业第 10 位、IPLC 大流量至 1500GB 与 22:33 晚高峰实测核查

> <strong>核心评测结论（Answer-First）</strong>：<strong>U1S1</strong> 位列机场塔（`jichangt.homes`）13 家固定商业推荐顺序 <strong>第 10 位</strong>（资料记载 2025 年起运营，优惠码 <code>akaka</code>），走“直白套餐命名 + IPLC 专线 + 大流量月付扩容”路线。其公开结构化价目表共有 <strong>5 档活跃套餐</strong>：月付从 ¥20（120GB）起跳，一路覆盖到 ¥40（300GB）、¥100（700GB）与 <strong>¥180（1500GB/月）</strong>，并设有一档 <strong>¥96/年（每月 60GB）</strong> 轻量年付，且明确标明 <strong>不限设备同时连接</strong>。在证据厚度上，U1S1 在 <code>batch-2026-08-11</code> 批次中留下了一张极为罕见的 <strong><code>2026-08-11 22:33:29 CST</code>（正式落入 20:00–23:00 晚高峰观测窗内）</strong> 的 `MAI-TEST-BOT` Shadowsocks 实测截图，同时附有 `2026-10-19` 五地区文字记录（香港 24ms / 538Mbps）。但作为客观审计，我们必须同时划出三道边界：<strong>① 旧介绍提及的 1000GB 一次性包在最新详表中已不存在（风险台账 `evt-007`）；② 官方宣称的 2000Mbps 带宽尚缺多日多网连续复测；③ 基础文档未明确写出传输协议与第三方 Clash 订阅开放政策，下单前务必核对面板实际订阅功能与节点倍率。</strong>

<InfrastructureSnapshot brand-slug="u1s1" />

---

## 一、全站档案坐标与基础运营参数核查

在机场塔 33 家品牌档案库中，U1S1（`u1s1`）既是商业第 10 位展示品牌，也是 20 元入门区间中少数同时交出“完整 5 档多梯度月/年价目表”与“晚高峰时间窗 8/11 原始截图”的样本。逐项核对其 `data/brands.json` 与 `data/compatibility.json` 结构化档案，可以归纳出以下关键事实与待核查留白：

| 核查项目 | U1S1 档案记录值 | 数据状态 | 消费实务解读 |
|---|---|---|---|
| <strong>商业序列与总库号</strong> | 商业第 10 位 / 总库第 10 号 | <code>user_supplied</code> | 固定商业推荐位后段，与唯兔云、光年梯同处 18–20 元带 |
| <strong>运营资料年份</strong> | 2025 年 | <code>vendor_reported</code> | 运营记录时间较新，建议优先按月付渐进试错 |
| <strong>标称线路与带宽</strong> | IPLC 专线 / 2000Mbps（官方宣称） | <code>vendor_reported</code> | 覆盖香港、台湾、新加坡、日本、美国五大常用地区 |
| <strong>设备限制政策</strong> | 不限设备同时连接 | <code>vendor_reported</code> | 对同时挂载手机、电脑、平板与多办公终端较为友好 |
| <strong>流量倍率与支付方式</strong> | 均为 <code>null</code> / 空数组 | <code>unknown</code> | 购入后需第一时间在节点表核实是否存在 2x/3x 高倍率 |
| <strong>文字协议与截图协议</strong> | 文字未明写（<code>[]</code>）/ 8/11 图见 SS | <code>unknown</code> / <code>measured</code> | 截图证实订阅内含 Shadowsocks，其余协议需进面板核实 |
| <strong>客户端开放政策</strong> | <code>supportsThirdPartySub: null</code> | <code>unknown</code> | 未明确声明 Clash 开放政策，需买前核查面板订阅按钮 |
| <strong>历史冲突记录</strong> | <code>evt-007</code>（旧文 1000GB 一次性包） | <code>documented_conflict</code> | 最新详细套餐表已无此一次性包，暂不视为在售档 |

从这份档案表能明显看出 U1S1 的优缺点分布：它的<strong>套餐结构透明度与价格下探幅度都很直观</strong>（连最容易被低价机场模糊带过的 300GB–1500GB 大流量价格都一清二楚），且标明了“不限设备同时连接”；但它真正的短板在于<strong>基础介绍文案偏简略</strong>——没有像光速云或一翻云那样写明底层传输协议、流量倍率、以及普通用户能否直接导出通用 Clash/Shadowrocket 订阅链接，这些必须成为您进场试错时的第一核查重点。

---

## 二、5 档在售套餐精算与 `evt-007` 历史冲突考证

U1S1 的套餐命名风格极具辨识度，全系共有 <strong>5 档活跃套餐</strong>（4 档月付 + 1 档年付），另有 1 条被风险台账隔离的旧文一次性流量包记录。按 `data/plans.json` 原始数值核算每 GB 与每 100GB 实际成本，结果如下：

| 套餐名称 | 计费周期 | 标称价格 | 流量额度与重置方式 | 折合月均支出 | 折算每 GB 成本 | 折算每 100GB 成本 | 成本与定位深度批注 |
|---|---|---:|---|---:|---:|---:|---|
| <strong>u1s1·普通人真够了包</strong> | 月付 | ¥20.00 | 120GB（每月重置） | ¥20.00 / 月 | ¥0.167 / GB | <strong>¥16.67 / 100GB</strong> | 20 元试错起点，比 18 元 100GB 贵 2 元多 20GB |
| <strong>u1s1·你以为用不到包</strong> | 月付 | ¥40.00 | 300GB（每月重置） | ¥40.00 / 月 | ¥0.133 / GB | <strong>¥13.33 / 100GB</strong> | <strong>性价比甜点档</strong>：价格翻倍但流量直接给到 2.5 倍 |
| <strong>u1s1·瘾大就拉满包</strong> | 月付 | ¥100.00 | 700GB（每月重置） | ¥100.00 / 月 | ¥0.143 / GB | <strong>¥14.29 / 100GB</strong> | 单价反比 40 元档略升，适合刚需 500–700GB 用户 |
| <strong>u1s1·我全都要包</strong> | 月付 | ¥180.00 | 1500GB（每月重置） | ¥180.00 / 月 | ¥0.120 / GB | <strong>¥12.00 / 100GB</strong> | 全系单价最低档，面向重度 4K 流媒体与多端团队 |
| <strong>u1s1·就是好用包</strong> | 年付 | ¥96.00 | 60GB/月（年共 720GB） | ¥8.00 / 月 | ¥0.133 / GB | <strong>¥13.33 / 100GB</strong> | 极低月均固定成本，但锁定 12 个月预付周期 |
| <em>旧文提及一次性包（冲突）</em> | <em>一次性</em> | <em>无报价</em> | <em>1000GB（总流量）</em> | <em>未入在售表</em> | <em>—</em> | <em>—</em> | <strong><code>evt-007</code> 冲突档案</strong>：最新详细表无记录，不作在售 |

### 1. 五档套餐里的“甜点档”与单价曲线玄机

仔细看每百 GB 成本列，可以发现 U1S1 的定价并非线性递减，而是存在一个非常值得把握的<strong>结构性甜点</strong>：
- <strong>40 元“你以为用不到包”（300GB）是中度用户的黄金档</strong>：从 20 元（120GB）跳到 40 元，支出增加 1 倍，流量却从 120GB 跃升至 300GB（增加了 150%），使每百 GB 成本从 ¥16.67 骤降至 <strong>¥13.33</strong>——这一单价竟然和全年预付的 ¥96 年付档（¥13.33/100GB）完全持平，却没有任何年付锁死风险！横向对比同价位品牌，[唯兔云](/reviews/weituyun/) ¥29.9 进阶版为 200GB（¥14.95/100GB）、¥59.9 专业版为 500GB（¥11.98/100GB）；[二猫云](/reviews/ermaoyun/) ¥40 橘猫版仅 230GB（¥17.39/100GB）。可见 U1S1 在 ¥40 档位给出 300GB 颇具诚意。
- <strong>为什么 100 元档单价反而微升？</strong>：¥100 档给 700GB（¥14.29/100GB），单价略高于 ¥40 档（¥13.33/100GB）。如果您每月真实消耗在 450–600GB 之间，购买 1 份 ¥100 档不如先算清自身峰值；而如果真的需要单账号 1TB 以上月流量，直接上 ¥180/1500GB（¥12.00/100GB）或对比同在商业榜的光速云量子版（568GB）、[微风网络](/reviews/breezenet/)御风版（¥127/1200GB，约 ¥10.58/100GB）会更合理。
- <strong>¥96 年付“就是好用包”的横比位置</strong>：折合 ¥8.00/月（每月 60GB），与商业第 06 位的 [星岛梦](/reviews/xingdaomeng/)（¥96/年 60GB/月）完全同价同量，略贵于 [唯兔云](/reviews/weituyun/) 限量款（¥79.9/年 45GB/月，单价 ¥14.80/100GB）而单价更低，且略低于光速云轻量版（¥99/年 69GB/月，折合 ¥11.96/100GB）。

### 2. `evt-007` 历史冲突考证：为什么不能轻信“旧文 1000GB 一次性包”？

<PriceHistoryTimeline brand-slug="u1s1" />

<RiskEventTimeline brand-slug="u1s1" />

在机场塔的风险台账 `data/risk-events.json` 中，U1S1 留有一条编号为 <strong>`evt-007`（状态：`documented_conflict`）</strong> 的独立核查记录：早期推广介绍文案曾声称 U1S1 存在一款“1000GB 一次性不限时流量包”，但编辑部在 2026-12-08 抓取并核对最新详细套餐表时，并未发现任何一次性不限时商品，表中仅列明上述 4 档月付与 1 档年付。按照站内合规原则，<strong>凡是最新结构化价目表中缺失、且无法确认当前售价与库存的旧摘要套餐，一律封存至历史参考库（`hist-u1s1-old`），严禁写入在售推荐表诱导读者寻找不存在的低价大包</strong>。若您正是冲着“不限时买断流量”而来，建议先到 U1S1 注册页面核对后台实时商品列表，或者直接转向明确列有一次性不限时套餐的 [唯兔云](/reviews/weituyun/)（¥100/100GB 起）、[一翻云](/reviews/yifanyun/)（¥100/100GB 起）或光速云 147 永久版。

---

## 三、性能实证深挖：22:33 晚高峰截图与 10/19 非晚高峰文字表

与仅有文字记录或仅测于凌晨/午后的部分品牌不同，U1S1 同时拥有“10/19 非晚高峰五地区文字表”和“8/11 晚高峰时间戳实测原图”，两份证据的时间窗口与测试性质必须严格分开阅读：

### 1. `2026-10-19` 五地区非晚高峰文字记录

<PerformanceMonitoringChart brand-slug="u1s1" />

根据 `data/performance.json` 收录的用户整理五地区文字表（采集日期 `2026-10-19`，数据状态 `user_supplied`，测试时段明确限定为 <strong>`non_peak_hours`（非晚高峰）</strong>）：
- <strong>香港地区</strong>：延迟 `24ms`，下载 `538Mbps`；
- <strong>新加坡地区</strong>：延迟 `46ms`，下载 `414Mbps`；
- <strong>台湾地区</strong>：延迟 `39ms`，下载 `107Mbps`；
- <strong>日本地区</strong>：延迟 `57ms`，下载 `133Mbps`；
- <strong>美国地区</strong>：延迟 `134ms`，下载 `20Mbps`。

从这组非晚高峰数值可以看出典型亚洲专线特征：近端香港与新加坡在闲时均突破 400–500Mbps，台湾与日本稳定在百兆级别，而跨洋美国节点受物理距离与跨境拥塞影响回落至 20Mbps（适合常规网页与 AI 文本交互，但不适合美国方向大文件下载）。必须重申，该表<strong>缺乏原始测试截图、并发线程数与测试宽带运营商环境参数</strong>，仅作非高峰区域分化参考。

### 2. `2026-08-11 22:33:29 CST` 晚高峰原始截图拆解（`ev-u1s1-0811`）

<EvidenceLightbox brand-slug="u1s1" />

在 `batch-2026-08-11` 全部 16 张原图中，U1S1 是仅有的两家落入 <strong>`20:00–23:00 CST` 晚高峰观测窗</strong> 的现役商业品牌之一（另一家为商业第 07 位[极连云](/reviews/jilianyun/) `22:46:50 CST`，另有历史归档[宇宙云](/reviews/yuzoucloud/) `21:04:24 CST`）。核验其原图档案 `U1S1-节点测速实测.png`（SHA-256 `9FA7285DAFD1C1C0D4B99966BB64891674AB0D83D9FBDEEFDE3A18A0F99160DE`）：
- <strong>测试时间戳</strong>：图内清晰打印 `2026-08-11 22:33:29`（CST / `Asia/Shanghai`），正值国内家庭宽带与海外影音/AI 高并发晚间时段；
- <strong>测试工具与协议线索</strong>：`MAI-TEST-BOT 2.0.0-dev`（珠海联通 5Gbps 实验室级后端），截图展示测试协议为 <strong>Shadowsocks</strong>，完整保留了延迟、下载吞吐以及 UDP/NAT 类型字段，未对低速或异常节点做裁剪美化；
- <strong>严正边界声明</strong>：第一，单日 `22:33` 快照只能证明该时刻珠海联通入口可达，<strong>不能直接等同于官宣的“2000Mbps 全年晚高峰不限速”</strong>；第二，截图本身不包含 ChatGPT、Netflix 或 YouTube 送中检测；第三，没有附带原始机读 CSV/JSON 文件，机场塔不做主观肉眼估分排名。

---

## 四、技术架构、客户端未知边界与 AI/流媒体限制

<NetworkPathObservatory title="U1S1 标称 IPLC 专线理论参考路径（未含真实上游拓扑核验）" route-kind="IPLC" upstream-note="文字档案未单列协议；8/11 MAI-TEST-BOT 实测截图显示 Shadowsocks" />

### 1. 订阅与客户端政策：为什么不能默认当成 Clash 兼容？

- <strong>订阅与客户端政策</strong>：资料未明确当前第三方订阅开放政策，不可默认归入Clash兼容。
- <strong>交叉线索解读</strong>：在 `data/brands.json` 中，U1S1 的 `hasProprietaryClient` 为 `false`，`supportsThirdPartySub` 为 `null`，`protocols` 为空数组 `[]`。这意味着<strong>基础文字档案既没有写明提供自研专属 App，也没有白纸黑字承诺开放 Clash/Shadowrocket 订阅导入</strong>。唯一的正面技术线索来自 `ev-u1s1-0811` 截图——`MAI-TEST-BOT` 确实通过 `Shadowsocks` 口径拉取并测通了 U1S1 节点。因此实际操作中，若您依赖 [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/)、[Shadowrocket](/clients/shadowrocket/) 或 OpenWrt [OpenClash](/clients/openclash/)，务必在注册登录后（付款前）先确认仪表盘是否有“一键导入 Clash / 复制订阅链接”入口。

### 2. AI 与流媒体解锁状态矩阵

<ServiceAvailabilityMatrix brand-slug="u1s1" />

- <strong>矩阵标注事实</strong>：根据 `data/availability.json`，U1S1 对 ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 均标为 <strong>`vendor_reported`（品牌资料记载支持）</strong>，而 <strong>Gemini 明确标为 `conditional`（视节点而定）</strong>。
- <strong>审计缺口提醒</strong>：由于机场塔目前尚未收到 U1S1 的逐节点解锁实拍图（如类似光速云 70 节点或无忧链接 21:47 御三家测试图），无法排除其香港或台湾部分低延迟节点在实际使用时遭遇 YouTube `送中(CN)` 或 ChatGPT 仅限 APP 的风险。强依赖特定地区流媒体片库或 Gemini 网页版的用户，建议使用 ¥20 月付先逐个测试日本、新加坡与美国落地 IP 质量。

---

## 五、同价位横向对比、适用人群与进场核查清单

为了方便在 `¥18–¥25` 月付带做决策，我们把商业榜内最接近的几家带入同一张基准表（均源自站内已核 JSON）：

| 对比维度 | <strong>U1S1（商业 #10）</strong> | [极连云](/reviews/jilianyun/)（商业 #07） | [唯兔云](/reviews/weituyun/)（商业 #11） | [光速云](/reviews/guangsuyun/)（商业 #01） |
|---|---|---|---|---|
| <strong>常规月付门槛</strong> | ¥20 / 120GB（¥16.67/100GB） | ¥18 / 100GB（¥18.00/100GB） | ¥19.9 / 150GB（¥13.27/100GB） | ¥25 / 168GB（¥14.88/100GB） |
| <strong>高阶月付上限</strong> | <strong>1500GB（¥180）</strong> | 缺完整高阶表 | 1000GB（¥119.9） | 568GB（量子版） |
| <strong>年付小包对比</strong> | ¥96 / 60GB/月 | 缺完整年付表 | ¥79.9 / 45GB/月（限量） | ¥99 / 69GB/月 |
| <strong>8/11 截图时间戳</strong> | <strong>22:33:29 CST（晚高峰）</strong> | <strong>22:46:50 CST（晚高峰）</strong> | 13:55:08 CST（午后） | 14:32:56 CST + 5张 MiaoKo |
| <strong>第三方 Clash 支持</strong> | 未明写（<code>null</code>） | <strong>明确支持</strong> | 未明写（<code>null</code>） | <strong>明确支持</strong> |

<strong>适用人群与风险避坑建议</strong>：
1. <strong>推荐优先评估 U1S1 的场景</strong>：月度流量需求明确在 `300GB–1500GB` 区间、看重“不限设备同时连接”、且希望在购买前至少看到一张 `22:33 CST` 晚高峰窗内 `MAI-TEST-BOT` 截图的中重度用户（尤其是 ¥40/300GB 甜点档非常抗打）。
2. <strong>建议谨慎观望或先买月付试水的场景</strong>：如果您是完全不想折腾面板核验、要求买前必须确认 100% 开放 Clash 订阅、或者对香港/新加坡逐节点 AI 解锁图有硬性要求的用户，可先将 U1S1 与已明文承诺开放第三方订阅的 [极连云](/reviews/jilianyun/)、光速云做对比；即使选择 U1S1，也强烈建议首单购买 `¥20` 或 `¥40` 月付，输入优惠码 `akaka` 验证实际折扣后，先连续实测 3 天本地晚高峰与面板倍率，确认无误再考虑长期使用或 ¥96 年付。
3. <strong>透明披露与关联入口</strong>：下方卡片中的注册链接包含推广追踪参数，商业排位仅反映站内固定展示顺位而非速度排名；机场塔及 Telegram `@XXFF555333` 不担任 U1S1 官方客服，不处理充值与售后工单。

## 完整档案与对照工具

- [查看 U1S1 完整结构化档案与套餐明细表](/brands/u1s1/)
- [进入「机场转达」U1S1 商业介绍页](/offers/u1s1/)
- [进入四品牌横向对比工具](/tools/#brand-compare)

<AffiliateCta
  brand-name="U1S1"
  brand-slug="u1s1"
  register-url="https://guangs.vipaff.cc/#/?code=xhX5X22f"
  :coupons="['akaka']"
  review-url="/reviews/u1s1/"
  note=""
/>

<FaqAccordion :items="[
  { q: 'U1S1 在机场塔的定位是什么？官方宣传的 2000Mbps 带宽与“晚高峰不限速”已经全部验证了吗？', a: 'U1S1 在机场塔 13 家固定商业推荐顺序中位列第 10 位，资料记载自 2025 年起运营，主打 IPLC 专线与大流量包配置。关于官方宣称的 2000Mbps 带宽，站内目前收录有 2026-08-11 22:33:29 CST（晚高峰窗内）的单次 MAI-TEST-BOT 截图与 2026-10-19 非晚高峰文字表（香港 24ms / 538Mbps），能够证明当次测试节点连通与高速表现，但 2000Mbps 峰值与长期晚高峰表现仍需多日多地区独立复测，不能把官方宣传直接当作绝对承诺。' },
  { q: '以前网上有人提过 U1S1 有“1000GB 一次性流量包”，现在还能在站内按那个方案下单吗？', a: '暂不视为在售套餐。根据机场塔风险台账 evt-007（documented_conflict）与历史价格库 hist-u1s1-old 核查，早期介绍文本曾提及 1000GB 一次性包，但最新核实的 5 档详细结构化套餐表中已无此条目（仅含 4 档月付与 1 档年付）。如果确有不限时大包需求，须在官网用户中心实时商城中核对实际在售商品后再做决定。' },
  { q: 'U1S1 的 5 档套餐里哪一档每百 GB 成本最低？适合长期囤年付还是按月购买？', a: '按每百 GB 单位成本排序，月付“我全都要包”（¥180 / 1500GB）最低，折合 ¥12.00 / 100GB（¥0.120/GB）；其次是年付“就是好用包”（¥96/年·每月60GB，全年共 720GB），折合 ¥13.33 / 100GB（月均 ¥8.00）；入门月付“普通人真够了包”（¥20 / 120GB）折合 ¥16.67 / 100GB，中档“你以为用不到包”（¥40 / 300GB）更是低至 ¥13.33 / 100GB。新手建议先用 ¥20 月付或 ¥40 月付验证本地宽带兼容性，确认稳定后再考虑年付。' },
  { q: 'U1S1 支持 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由吗？', a: '目前站内资料尚未给出明确答复。在 data/brands.json 与 data/compatibility.json 中，U1S1 的基础文本既未确认自有专属客户端（hasProprietaryClient 为 false），也未明文写明第三方订阅开放政策（supportsThirdPartySub 为 null），因此 Clash、Shadowrocket、v2rayN 与 sing-box 均保守标为 unknown。不过 2026-08-11 MAI-TEST-BOT 截图显示实际跑测了 Shadowsocks 节点，说明测速系统能识别其订阅，具体是否开放给普通用户导入 Clash 仍建议先在官网后台确认。' },
  { q: 'U1S1 的优惠码 akaka 怎么使用？通过推广链接注册会改变评测客观性吗？', a: '优惠码 akaka 录入自品牌原始档案，但原资料未写明具体折扣比例与适用套餐范围，下单时请在结算页输入 akaka 核对实际减免金额。机场塔页面底部的推荐链接属于商业推广披露入口，商业顺位仅反映站内固定展示位序，绝不代表客观测速排名，且本站及 Telegram @XXFF555333 非官方客服。' }
]" />
