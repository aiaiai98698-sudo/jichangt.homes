---
title: 灵猫网络深度评测：专属客户端 1 倍流量与 19元/25元价格冲突考证｜机场塔
shortTitle: 灵猫网络评测
description: 独立评测灵猫网络（CivetNet）：聚焦专属客户端 1 倍流量、6 档完整套餐每百GB成本、19元与25元历史价格冲突、`lmao888`/`lingmao`双优惠码差异、8/11 截图与 10/19 文字记录边界。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 灵猫网络在机场塔 13 家商业推荐榜里排第几位？
    a: 不在 13 家固定商业推荐榜内。灵猫网络在站内档案顺序为第 19 位（commercialRank 为空），属于全库建档并接受独立评测的在录品牌（active_record），不享受商业前排展示加权。
  - q: 灵猫网络月付到底是 19 元还是 25 元？为什么站内会提到价格冲突？
    a: 根据站内核验与风险事件记录（evt-008），灵猫网络当前完整套餐明细表记载的月付 Small 为 ¥25/150GB（每月重置），而旧摘要曾留有 ¥19/月且未标流量的历史记录（已归档为 hist-civetnet-old）。购买时应以面板实际结算价格为唯一依据。
  - q: 灵猫网络的优惠码 lmao888 和 lingmao 有什么区别？年付小包能用 8 折吗？
    a: 站内记录同时存在 lmao888 与 lingmao 两套优惠码候选，其中品牌资料明确标注 lingmao 为 8 折优惠码且“年付小包（¥85/45GB/月）不适用”。两枚优惠码在不同套餐周期上的实际折扣差异需在下单结算页实测确认。
  - q: 灵猫网络支持 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由导入订阅吗？
    a: 不支持。品牌资料与兼容性矩阵均明确记录灵猫网络采用专属客户端登录即用，不提供第三方通用订阅链接，因此 Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为不支持（not_supported_proprietary_only）。
  - q: 灵猫网络 8/11 实测截图和 10/19 文字测速能证明晚高峰表现吗？
    a: 不能直接等价。8/11 截图（ev-civetnet-0811）拍摄于 2026-08-11 18:45:40 CST，属于傍晚准晚高峰前窗口且仅为珠海联通 5Gbps 单后端 Shadowsocks 单日快照；10/19 五地区文字记录则明确标注为非晚高峰且缺少客户端与运营商参数，均不能单独证明 20:00–23:00 晚高峰长期稳定性。
---

# 灵猫网络（CivetNet）独立评测：专属客户端 1 倍流量与 19元/25元价格冲突考证

> <strong>评测核心（Answer-First）</strong>：<strong>灵猫网络（CivetNet）</strong>在机场塔（`https://jichangt.homes`）完整档案库中位列第 19 号，<strong>不在 13 家固定商业推荐榜单之内</strong>，以独立建档身份接受全维度透明评测。品牌资料记载自 2025 年起运营，主打“专线加速、全节点 <strong>1 倍流量（1x）</strong>、官方宣称不限速、不限设备数量”以及“专属客户端登录即用（不提供第三方订阅链接）”。完整套餐共 6 档，月付 Small 为 <strong>¥25/150GB</strong>、年付小包为 <strong>¥85/45GB/月</strong>（无一次性不限时流量包）；同时存在旧摘要 ¥19/月历史价格冲突（`evt-008`）以及 `lmao888`、`lingmao`（8 折，年付小包不适用）双优惠码差异。站内保留有 `2026-08-11 18:45:40 CST` 实测截图与 `2026-10-19` 非晚高峰五地区文字记录，但缺少 AI 与流媒体逐节点实拍及晚高峰连续验证，选型须严格评估专属客户端封闭性与长期预付风险。

<InfrastructureSnapshot brand-slug="civetnet" />

---

## 一、品牌背景、商业定位与运营资料核验

从站点档案体系来看，灵猫网络（`civetnet`）的 `operationStatus` 为 `active_record`，`commercialRank` 为 `null`，属于“非顶部 13 家商业库但在档”的常规在录品牌。与排名靠前的 [光速云（商业 #01）](/reviews/guangsuyun/) 等老牌多端开放型服务商相比，灵猫网络的公开运营年限较短——品牌档案记载其成立于 <strong>2025 年</strong>，属于近年上线并切入专线加速赛道的较新品牌。

在基础设施与产品规格描述上，灵猫网络呈现出典型的“轻量封闭式专线客户端”特征：
1. <strong>线路与地区覆盖</strong>：资料标称线路类型为“专线加速”，覆盖 <strong>香港、台湾、日本、美国、新加坡</strong> 五大常用节点地区。需要指出的是，其基础文字档案中未单列具体隧道传输协议名称（`protocols` 字段为空数组），但 `2026-08-11` 批次的测试工具截图内实际识别并跑测了 <strong>Shadowsocks</strong> 协议标签，说明其部分调度层或测速测试口径下存在 Shadowsocks 节点映射，不过日常用户仍须以专属客户端内置路由为准。
2. <strong>流量倍率与设备策略</strong>：灵猫网络在站内少数明确标出 <strong>1 倍流量倍率（1x）</strong> 与 <strong>不限设备使用</strong> 的品牌之列。1 倍计费意味着常规使用下不会因为个别高清专线节点额外扣除 2 倍或 3 倍配额，对流量预算敏感的用户而言计算更直观；而不限设备数则对多终端个人用户（手机、平板、笔记本同时在线）较为友好。
3. <strong>速率宣称与支付信息缺口</strong>：品牌方宣传“不限速”，但此类字段在机场塔体系内严格归类为 `vendor_reported`（厂商自述），既不代表用户在任意本地宽带都能跑满千兆，也不构成任何 SLA 赔付承诺。同时，现有档案尚未收录其结算面板支持的详细支付渠道列表（`paymentMethods` 为空），实际支付方式（支付宝、微信或 USDT 等）需进入官网后自行确认。

---

## 二、六档完整套餐结构与每百 GB 单位成本核算

灵猫网络在 `data/plans.json` 中收录了 <strong>6 档完整套餐</strong>（`hasFullPlanTable: true`），覆盖月付、季付、年付三种常规周期，但<strong>未提供任何一次性不限时按量流量包</strong>。为了避免被表面月费误导，下表按原始月度配额或年付总周期配额精确换算了每 GB 与每 100GB 的真实购置成本：

| 套餐名称 | 计费周期 | 标称价格 | 流量额度与重置方式 | 折合月均费用 | 折算每 GB 成本 | 折算每 100GB 成本 | 折扣与成本定位评估 |
|---|---|---:|---|---:|---:|---:|---|
| <strong>灵猫·月付Small</strong> | 月付 | ¥25.00 | 150GB（每月重置） | ¥25.00 / 月 | ¥0.167 / GB | <strong>¥16.67 / 100GB</strong> | 试错入门门槛，单月无长期锁定 |
| <strong>灵猫·月付Big</strong> | 月付 | ¥45.00 | 300GB（每月重置） | ¥45.00 / 月 | ¥0.150 / GB | <strong>¥15.00 / 100GB</strong> | 中度月付主力，单价低于 Small 约 10% |
| <strong>灵猫·季付Big</strong> | 季付 | ¥125.00 | 300GB/月（季共 900GB） | ¥41.67 / 月 | ¥0.139 / GB | <strong>¥13.89 / 100GB</strong> | 比月付 Big 省 ¥10/季，锁定期 3 个月 |
| <strong>灵猫·年付小包</strong> | 年付 | ¥85.00 | 45GB/月（年共 540GB） | ¥7.08 / 月 | ¥0.157 / GB | <strong>¥15.74 / 100GB</strong> | 低门槛轻量年付，<strong>明确不适用 lingmao 8折</strong> |
| <strong>灵猫·年付Small</strong> | 年付 | ¥195.00 | 150GB/月（年共 1800GB） | ¥16.25 / 月 | ¥0.108 / GB | <strong>¥10.83 / 100GB</strong> | 比月付 Small 年省 ¥105，但资金锁定 12 个月 |
| <strong>灵猫·年付Big</strong> | 年付 | ¥295.00 | 300GB/月（年共 3600GB） | ¥24.58 / 月 | ¥0.082 / GB | <strong>¥8.19 / 100GB</strong> | 全系单价最低档，适合已深度验证后的重度用户 |

从单位流量成本梯度可以读出三个关键消费事实：
1. <strong>年付小包的“低月均价”与“高单位流量成本”背离</strong>：表面上看，年付小包折合仅 ¥7.08/月，是全系门槛最低的年付方案；但因为每月仅给 45GB，折算每 100GB 成本达到 ¥15.74，反而高于月付 Big（¥15.00/100GB）、季付 Big（¥13.89/100GB）和年付 Small（¥10.83/100GB），且官方备注其不享受 `lingmao` 8 折码。它仅适合月流量需求严格控制在 45GB 以内的极轻度检索或备用场景。
2. <strong>年付 Big 与月付 Small 的价格斜率极陡</strong>：若直接选择 ¥295/年的年付 Big，折合 ¥24.58/月即可拿到 300GB/月（¥8.19/100GB），这几乎相当于“花月付 Small 的月均价格拿到双倍流量”。然而，灵猫网络资料记载仅自 2025 年起运营且暂不开放第三方订阅，直接预付 12 个月（¥195–¥295）需要独自承担品牌长周期运营不确定性与客户端突发适配风险，详细长周期风险分析可参考 [长期订阅风险研究](/intel/long-term-risk/)。
3. <strong>缺乏不限时按量包</strong>：对于一年只偶尔出国或极低频使用的消费者而言，灵猫网络没有类似某些同行提供的“¥100/100GB 一次性不限时”方案，无法通过不限时小包实现跨年按需消耗。

---

## 三、历史价格冲突考证（19元 vs 25元）与双优惠码边界

在机场塔 `data/risk-events.json` 与 `data/price-history.json` 中，灵猫网络留有一条编号为 <strong>`evt-008`（`price_conflict_record` / `documented_conflict`）</strong> 的专门核查记录，这也是本次深度评测必须说透的两处数据分歧：

1. <strong>旧摘要 ¥19/月 vs 详细表 ¥25/月（150GB）冲突考证</strong>：在早期整理的摘要文档中，灵猫网络曾出现过 `¥19/月` 的入门月付记载（站内已将其单独拆出并归档为历史记录 `hist-civetnet-old`，其 `trafficGb` 为 `null`、`trafficReset` 标注为 `unknown`）。而在最新结构化详细套餐表（`src-brand-list-2026-12-08`）中，最基础的月付套餐明确为 <strong>`灵猫·月付Small`（¥25/月，150GB/月）</strong>。产生这种差异的常见原因包括服务商上调入门价并扩充流量配额，或早期营销文案引用了未公开流量规格的限时活动价。依据机场塔审慎原则，<strong>现阶段预算规划应按 ¥25/月（150GB）计算，切勿默认官网仍有 ¥19/月档位可买</strong>。
2. <strong>双优惠码差异：`lmao888` 与 `lingmao`（8 折）</strong>：站内档案同时收录了 `lmao888` 与 `lingmao` 两枚优惠码。其中资料明确附注 `lingmao` 为 <strong>8 折优惠码</strong>，但设定了除外条款——<strong>年付小包（¥85）明确不适用</strong>；而 `lmao888` 的具体折扣比例与适用周期在原始资料中未展开明细。建议用户在购买页结账前先后尝试输入这两枚优惠码，以订单结算界面实时扣减后的实付金额为准。若想追踪全站其他品牌的价格变动案例，可查阅 [机场价格变动追踪](/intel/price-changes/)。

---

## 四、实测性能数据剖析：2026-08-11 截图与 2026-10-19 文字表

灵猫网络在站内同时拥有“原始测速截图”与“文字测速表”两份独立来源的性能档案，但在解读时必须严格区分两者的测试条件与时间边界。

### 1. 2026-10-19 非晚高峰五地区文字测速表

<PerformanceMonitoringChart brand-slug="civetnet" />

根据 `data/performance.json` 收录的 `2026-10-19` 文字整理记录，灵猫网络在五地区的参考数值如下：
- <strong>香港节点</strong>：延迟 `22ms`，下载速率 `492Mbps`（近港出口延迟低、吞吐接近 500Mbps 级别）；
- <strong>新加坡节点</strong>：延迟 `46ms`，下载速率 `409Mbps`（东南亚方向带宽充裕，与香港构成双高速核心）；
- <strong>日本节点</strong>：延迟 `57ms`，下载速率 `147Mbps`（处于百兆以上常规可用区间）；
- <strong>台湾节点</strong>：延迟 `40ms`，下载速率 `109Mbps`（延迟表现尚可，吞吐相对新加坡偏保守）；
- <strong>美国节点</strong>：延迟 `164ms`，下载速率 `19Mbps`（跨太平洋物理路由长，该次记录中单线程/常规吞吐仅 19Mbps，不适合作为美国大文件高速下载主力）。

<strong>数据边界警告</strong>：该组 `2026-10-19` 数据的 `dataStatus` 为 `user_supplied`，`timeSlot` 明确标注为 <strong>非晚高峰（`non_peak_hours`）</strong>，且未附带原始测速截图、测试并发线程数、客户端核心版本与本地运营商（电信/联通/移动）参数。因此它仅能说明在非拥塞窗口下具备上述连接轮廓，绝不可用来推论晚间 20:00–23:00 的实际表现。

### 2. 2026-08-11 批次原始测速截图（`ev-civetnet-0811`）

<EvidenceLightbox brand-slug="civetnet" />

站内同时归档了 `batch-2026-08-11` 批次下的原始测速图 `ev-civetnet-0811`：
- <strong>测试时间戳</strong>：图内清晰打印 `2026-08-11 18:45:40 CST`（属于傍晚 18:45 时段，接近晚间用网高峰前夕，比上午或午后测试略具参考价值，但仍早于传统 20:00–23:00 晚高峰核心拥塞期）；
- <strong>测试环境</strong>：采用 `MAI-TEST-BOT 2.0.0-dev` 工具于 `珠海联通 5Gbps` 后端测试，图内显示协议为 `Shadowsocks`，包含单节点延迟、下载吞吐与 UDP/NAT 类型字段，并按平台合规规范完整保留异常节点数据（SHA-256 校验码可溯源，审核状态标记为 `review-required`）；
- <strong>不可跨工具盲目比速</strong>：该截图为单日单后端快照，既未提供原始机读 CSV/JSON 文件，也没有测试 AI 或流媒体平台实际解锁，不能直接拿去和 9Gbps 后端或 VLESS 32 线程批次的截图做绝对数值排序。

---

## 五、客户端兼容边界、流媒体/AI 限制与风控提示

### 1. 专属客户端锁死：与第三方代理生态完全隔离

- <strong>订阅与客户端政策</strong>：根据 `data/brands.json` 与 `data/compatibility.json` 的权威记录，灵猫网络 <strong>支持专属客户端（`hasProprietaryClient: true`）</strong>，但 <strong>明确不提供第三方通用订阅链接（`supportsThirdPartySub: false`）</strong>。
- <strong>受影响工具清单</strong>：意味着习惯在桌面端使用 <strong>Clash Verge Rev</strong>、在 iOS 端使用 <strong>Shadowrocket（小火箭）</strong>、在 Windows 端使用 <strong>v2rayN</strong>，或者希望把机场接入 <strong>OpenWrt 软路由（OpenClash / Nikki / Mihomo）</strong> 的进阶用户，<strong>全部无法直接导入订阅使用</strong>（在兼容性矩阵中均标为 `not_supported_proprietary_only`，`sing-box` 系标为 `unknown`）。如果您有跨设备统一分流或软路由网关需求，应提前转向 [支持第三方订阅的服务商对照分析](/compare/exclusive-client-vs-subscription/) 或考虑 [光年梯](/reviews/guangnianti/)、[可信云](/reviews/kexinyun/) 等开放订阅方案。

### 2. AI 与流媒体解锁状态矩阵

<ServiceAvailabilityMatrix brand-slug="civetnet" />

- <strong>厂商自报 vs 独立实测</strong>：如上方矩阵所示，灵猫网络在品牌资料中自述支持 <strong>ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify</strong>（均标记为 `vendor_reported`），而 <strong>Gemini 标记为 `conditional`（视具体节点而定）</strong>。
- <strong>核验缺口</strong>：站内迄今<strong>尚未采集到灵猫网络的逐节点流媒体/AI 实拍解锁图</strong>（如 MiaoKo 单线程批量解锁验证）。因此，上述平台可用性不能视作机场塔独立验证通过的事实，尤其香港节点通常容易遭遇 OpenAI 或 TikTok 区域策略封锁，重度 AI 工具用户务必先开 1 个月 Small 档实测具体落地区域。

---

## 六、适用人群建议、下单核查清单与常见问答

<strong>更适合考虑灵猫网络的人群</strong>：
- 仅在手机、电脑上安装一键客户端，希望“登录即连、不想折腾 Clash 规则与 YAML 配置”的轻量及中度个人用户；
- 看重 <strong>1 倍流量计费</strong> 与 <strong>不限设备同时在线</strong>，且月付预算在 ¥25–¥45 之间的专线需求者。

<strong>不建议优先选择灵猫网络的人群</strong>：
- 依赖 OpenWrt 软路由、Clash Verge Rev、Shadowrocket 或自定义 sing-box 规则分流的极客与家庭网关用户；
- 追求全站前排商业背书或必须见到 20:00–23:00 晚高峰连续测速及 AI 逐节点实拍后才愿意付费的稳健派用户；
- 希望在 100GB–300GB 预算内保留一年以上超低频使用弹性（需要一次性不限时流量包）的用户。

<strong>下单前核查清单</strong>：
1. 核实面板实际价格与历史冲突：确认官网月付 Small 是否仍为 ¥25/150GB（而非旧摘要 ¥19），并依次测试优惠码 `lmao888` 与 `lingmao` 的折扣适用情况（牢记年付小包 ¥85 不适用 `lingmao` 8 折）。
2. 坚持月付试错原则：2025 年新近建档品牌切忌首单直接购买 ¥195 或 ¥295 年付套餐，先开 1 个月 Small（¥25）检验专属客户端在本地宽带晚高峰的实际表现。
3. 核查完整档案与工具对比：[查看 灵猫网络 完整结构化档案与套餐明细表](/brands/civetnet/) · [进入四品牌横向对比工具](/tools/#brand-compare) · 如发现价格或订阅政策变动，欢迎通过 Telegram `@XXFF555333`（非官方客服）向编辑部提交核验。

<AffiliateCta
  brand-name="灵猫网络"
  brand-slug="civetnet"
  register-url="https://vip01.civetnet.com/#/?code=Xn87CtPJ"
  :coupons="['lmao888', 'lingmao']"
  review-url="/reviews/civetnet/"
  note=""
/>

<FaqAccordion :items="[
  { q: '灵猫网络在机场塔 13 家商业推荐榜里排第几位？', a: '不在 13 家固定商业推荐榜内。灵猫网络在站内档案顺序为第 19 位（commercialRank 为空），属于全库建档并接受独立评测的在录品牌（active_record），不享受商业前排展示加权。' },
  { q: '灵猫网络月付到底是 19 元还是 25 元？为什么站内会提到价格冲突？', a: '根据站内核验与风险事件记录（evt-008），灵猫网络当前完整套餐明细表记载的月付 Small 为 ¥25/150GB（每月重置），而旧摘要曾留有 ¥19/月且未标流量的历史记录（已归档为 hist-civetnet-old）。购买时应以面板实际结算价格为唯一依据。' },
  { q: '灵猫网络的优惠码 lmao888 和 lingmao 有什么区别？年付小包能用 8 折吗？', a: '站内记录同时存在 lmao888 与 lingmao 两套优惠码候选，其中品牌资料明确标注 lingmao 为 8 折优惠码且“年付小包（¥85/45GB/月）不适用”。两枚优惠码在不同套餐周期上的实际折扣差异需在下单结算页实测确认。' },
  { q: '灵猫网络支持 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由导入订阅吗？', a: '不支持。品牌资料与兼容性矩阵均明确记录灵猫网络采用专属客户端登录即用，不提供第三方通用订阅链接，因此 Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为不支持（not_supported_proprietary_only）。' },
  { q: '灵猫网络 8/11 实测截图和 10/19 文字测速能证明晚高峰表现吗？', a: '不能直接等价。8/11 截图（ev-civetnet-0811）拍摄于 2026-08-11 18:45:40 CST，属于傍晚准晚高峰前窗口且仅为珠海联通 5Gbps 单后端 Shadowsocks 单日快照；10/19 五地区文字记录则明确标注为非晚高峰且缺少客户端与运营商参数，均不能单独证明 20:00–23:00 晚高峰长期稳定性。' }
]" />
