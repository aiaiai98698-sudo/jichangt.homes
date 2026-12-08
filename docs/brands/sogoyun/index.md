---
title: SOGO云机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: SOGO云档案
description: SOGO云（SOGOYun）完整品牌档案：总库#21、非顶部13家商业名单，IEPL专线+三网BGP优化 / 自研专属客户端（不提供订阅链接）/ 不限设备 / 9档套餐（含强化版单价上行特征与4档不限时包）/ 含2026-08-11 18:57截图与10/19文字表。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: SOGO云为什么没有进入机场塔前 13 家商业推荐序列？目前还是活跃档案吗？
    a: "SOGO云（SOGOYun，sogoyun）在机场塔原始总库编号为 #21，定位为“完整品牌库在档（非顶部 13 家商业名单）”的 active_record 活跃品牌，独立于 01 光速云至 13 快狸固定商业推荐序列之外。机场塔按同一客观规则保留其全部 9 档套餐、8/11 截图与 10/19 文字记录。机场塔与 Telegram @XXFF555333 均非 SOGO云官方客服。"
  - q: SOGO云可以导入 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由吗？
    a: 不可以。根据 data/brands.json 与 data/compatibility.json 明确记录，SOGO云采用自研专属客户端登录即用（hasProprietaryClient 为 true），明确不提供第三方订阅链接（supportsThirdPartySub 为 false）。因此 Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为 not_supported_proprietary_only，不适用于软路由或自定义规则分流场景。
  - q: SOGO云月付套餐里，“优选版”和“强化版”哪一档单位流量成本更低？
    a: 核对 data/plans.json 可发现明显的单价波动：“优选版”¥45/350GB 折合每 100GB 仅 ¥12.86，甚至低于更高一档的“强化版”¥80/550GB（折合 ¥14.55/100GB）和“顶配版”¥150/1126.4GB（折合 ¥13.32/100GB）。也就是说，优选版（350GB）是 SOGO云月付序列中每百 GB 成本最低的一档。
  - q: SOGO云在 Claude、Gemini、HBO Max 和 Spotify 上的可用性为什么标为 conditional？
    a: 与仅将 Gemini 标为 conditional 的品牌不同，SOGO云在 data/availability.json 中依据品牌资料特征，同时将 Claude、Gemini、HBO Max 与 Spotify 四项标为 conditional（视节点而定），而 ChatGPT、Netflix、Disney+、YouTube 与 TikTok 标为 vendor_reported。且全站目前尚未对 SOGO云进行独立逐节点流媒体/AI 解锁截图实测。
  - q: SOGO云 2026-08-11 截图与 10/19 记录能说明什么？资料里写的 VLESS 为什么截图显示 Shadowsocks？
    a: ev-sogoyun-0811 截图拍摄于 2026-08-11 18:57:59 CST（傍晚单日珠海联通 5Gbps 快照），MAI-TEST-BOT 2.0.0-dev 界面显示协议为 Shadowsocks，说明虽然其公开资料标明 VLESS，但实测节点分组在测试时采用 Shadowsocks 或双协议并存结构；10/19 五地区记录（香港 26ms / 488Mbps）亦属 non_peak_hours（非晚高峰），均不代表全国三网晚高峰长期稳定性。
---

# SOGO云（SOGOYun）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：SOGO云在机场塔原始总库中编号 <strong>#21</strong>，当前定位为 <strong>完整品牌库在档（非顶部 13 家商业名单）</strong>（不在 <code>01 光速云</code> 至 <code>13 快狸</code> 固定商业序列内，状态为 <code>active_record</code>）。核心特征记录：运营年份未提供 / <strong>IEPL 专线 + 三网 BGP 优化</strong> / <strong>自研专属客户端登录即用（明确不提供第三方订阅链接）</strong> / 不限设备数量 / 标称覆盖 15 个国家和地区 / <strong>9 档完整套餐</strong>（<code>¥25.0</code>/150GB 起，含 <code>¥98.0</code> 年付小包与 4 档 <code>limited</code> 不限时包）。精算与证据审核揭示两点重要特征：第一，月付“优选版”（<code>¥45/350GB</code>，<strong><code>¥12.86/100GB</code></strong>）单位成本优于更高阶的“强化版”（<code>¥80/550GB</code>，<code>¥14.55/100GB</code>）与“顶配版”；第二，<code>availability.json</code> 明确将 <strong>Claude、Gemini、HBO Max、Spotify 四项标为 <code>conditional</code></strong>（视节点而定），且 <code>2026-08-11 18:57:59 CST</code> 截图与 <code>10/19</code> 文字表均缺深夜高峰与逐节点解锁图。所有字段严格区分品牌自述、历史档案与实测截图，机场塔（<code>https://jichangt.homes</code>）及 Telegram <code>@XXFF555333</code> 非官方客服。

<InfrastructureSnapshot brand-slug="sogoyun" />

---

## 一、实体坐标、非商业在档定位与运营来源核查

在机场塔（<code>https://jichangt.homes</code>）全库 33 家实体分类中，<strong>SOGO云（SOGOYun，<code>sogoyun</code>）</strong>原始总库编号为 <code>#21</code>，商业排位为 <code>null</code>（<code>isPrimaryCommercial: false</code>）。作为非顶部 13 家商业序列的活跃在档品牌，SOGO云在套餐结构（多达 9 档，含 4 档一次性不限时套餐）与地理宣传口径（15 个国家和地区）上属于产品线较为完整的典型，但其创立运营年份、流量倍率与支付通道细节在现有书面档案中均处于未披露状态。

| 实体档案维度 | 结构化字段值 | 资料来源与数据状态 | 审计注解与留白边界 |
|---|---|---|---|
| <strong>实体编号与展示位序</strong> | 总库 #21 / 非顶部 13 家商业名单 | <code>user_supplied</code> | 独立在档活跃记录（<code>active_record</code>），无历史价格冲突 |
| <strong>运营时间（资料记载）</strong> | 未提供（<code>null</code>） | <code>unknown</code> | 缺少可核查的建站年份，无法按多年历史运营周期评估 |
| <strong>标称线路与地区覆盖</strong> | IEPL专线 / 三网BGP优化 · 15个国家和地区(品牌资料) | <code>vendor_reported</code> | 未列明 15 个具体国家/地区清单，10/19 表含港、台、新、日、美五区 |
| <strong>公开协议与实测口径</strong> | VLESS（8/11 图见 Shadowsocks） | <code>vendor_reported</code> / <code>measured</code> | 实测节点分组曾下发 Shadowsocks，或后台采用多协议分流 |
| <strong>设备限制、倍率与带宽</strong> | 不限设备数量 · 倍率未标明 · 不限速(官方宣称) | <code>vendor_reported</code> / <code>unknown</code> | <strong>流量倍率为 <code>null</code></strong>，买前须在自研客户端节点列表核对扣费倍率 |
| <strong>支付方式与优惠码</strong> | 支付未详列 / <code>SOGO10000</code>（9折候选）、<code>sss777</code> | <code>user_supplied</code> | 存在两枚优惠码候选，<code>SOGO10000</code> 标为 9 折候选，<code>sss777</code> 幅度待核 |

---

## 二、线路架构、协议口径差异与“自研客户端”封闭边界

1. <strong>IEPL + 三网 BGP 优化定位与协议显示差异</strong>：SOGO云在品牌文字中强调 <strong>IEPL 专线</strong> 与 <strong>三网 BGP 优化</strong>（旨在改善电信、联通、移动三网在跨境入口段的路由调度），公开协议字段登记为 <strong>VLESS</strong>。然而，与 [二猫云](/brands/ermaoyun/)（#15）和 [可信云](/brands/kexinyun/)（#22）情况相似，<code>data/evidence.json</code> 中的 <code>ev-sogoyun-0811</code> 实测截图显示 <code>MAI-TEST-BOT 2.0.0-dev</code> 界面测得的协议为 <strong>Shadowsocks</strong>。由于 SOGO云采用封闭专属端，节点底层实际调度的是 Shadowsocks 还是按地区混用 VLESS，用户只能在登录后于客户端内观察实际节点属性。
2. <strong>明确不提供第三方订阅链接（<code>supportsThirdPartySub: false</code>）</strong>：在 <code>data/compatibility.json</code> 中，SOGO云明确归入“仅专属客户端”阵营：
   - <strong>自研专属客户端（<code>proprietaryClient</code>）</strong>：<code>supported</code>（账号登录即用，配合“不限设备数量”适合多终端快速上手）；
   - <strong>Clash Verge Rev / Shadowrocket / v2rayN</strong>：均标记为 <strong><code>not_supported_proprietary_only</code></strong>；
   - <strong>sing-box 系客户端</strong>：标记为 <code>unknown</code>。
3. <strong>生态适用边界</strong>：如果您需要的是“不学软件配置、不折腾海外 Apple ID 买小火箭，直接在常见个人电脑和手机上登录即用”，SOGO云与 [飞猫云](/brands/flycat/)、[灵猫网络](/brands/civetnet/) 一样降低了初始门槛；但如果您需要把节点接入 <strong>OpenWrt 软路由</strong>（OpenClash / PassWall2 / Nikki / HomeProxy）、Apple TV 或开发机命令行 <strong>TUN 全局分流</strong>，请务必选择明确开放第三方订阅的品牌（详见 [专属客户端 vs 第三方通用订阅对比](/compare/exclusive-client-vs-subscription/)）。

---

## 三、完整 9 档套餐清单与“优选版单价最优”结构分析

据 <code>data/plans.json</code> 核验，SOGO云共提供 <strong>9 档结构化套餐</strong>（4 档月付 + 1 档年付 + 4 档一次性不限时包，<code>hasFullPlanTable: true</code>，无历史价格冲突）：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 折算月均成本 | 折算每 100GB 成本 | 数据状态 |
|---|---|---:|---:|---|---:|---:|---|
| 基础版 | 月付 | ¥25.0 | 150.0GB | 每月重置 | ¥25.00 | ¥16.67 | active_record |
| 优选版 | 月付 | ¥45.0 | 350.0GB | 每月重置 | ¥45.00 | ¥12.86 | active_record |
| 强化版 | 月付 | ¥80.0 | 550.0GB | 每月重置 | ¥80.00 | ¥14.55 | active_record |
| 顶配版 | 月付 | ¥150.0 | 1126.4GB (1.1TB) | 每月重置 | ¥150.00 | ¥13.32 | active_record |
| 小包-年付版 | 年付 | ¥98.0 | 60.0GB | 每月重置（年共 720GB） | ¥8.17 | ¥13.61 | active_record |
| SOGO基础餐不限时版 | 一次性付费 | ¥120.0 | 120.0GB | 一次性总流量 | — | ¥100.00 | limited |
| SOGO优选餐不限时版 | 一次性付费 | ¥220.0 | 250.0GB | 一次性总流量 | — | ¥88.00 | limited |
| SOGO强化餐不限时版 | 一次性付费 | ¥450.0 | 500.0GB | 一次性总流量 | — | ¥90.00 | limited |
| SOGO至尊餐不限时版 | 一次性付费 | ¥850.0 | 1024.0GB (1.0TB) | 一次性总流量 | — | ¥83.01 | limited |

### 单位成本精算与同业对照

- <strong>月付“甜点档”在优选版（¥45/350GB），强化版存在轻微倒挂</strong>：入门「基础版」（¥25/150GB，¥16.67/100GB）与飞猫云、灵猫网络同价；但升至「优选版」¥45/350GB 时，每 100GB 成本骤降至 <strong>¥12.86</strong>。反常的是，继续向上购买「强化版」¥80/550GB，每 100GB 成本却反弹至 <strong>¥14.55</strong>，甚至「顶配版」¥150/1126.4GB（¥13.32/100GB）单位单价也略高于优选版。因此，月消耗超过 350GB 的用户直接买高阶月付在单位流量账面上并不划算，可对比同为封闭端的 [全球云](/brands/globalcloud/)（¥40/300GB 为 ¥13.33/100GB、¥180/1500GB 为 ¥12.00/100GB）或 [飞猫云](/brands/flycat/)（¥85/600GB 为 ¥14.17/100GB）。
- <strong>年付小包与 4 档不限时套餐定位</strong>：「小包-年付版」（¥98/年·每月 60GB，月均 ¥8.17）与 [一翻云](/brands/yifanyun/)（¥98/年 60GB）同价。四档 <code>limited</code> 不限时包覆盖从 120GB（¥120）到 1.0TB（¥850）跨度，其中「强化餐」¥450/500GB（¥90/100GB）也略高于「优选餐」¥220/250GB（¥88/100GB），且单价整体高于开放订阅的 [唯兔云](/brands/weituyun/)（¥340/500GB，¥68/100GB）与 [光速云](/brands/guangsuyun/)（¥147/247GB，¥59.51/100GB），只适合极端低频且明确需要自研端备用包的用户。

---

## 四、原始测试证据覆盖度与流媒体/AI 解锁边界

### 1. 2026-10-19 非晚高峰历史文字记录

<PerformanceMonitoringChart brand-slug="sogoyun" />

据 <code>data/performance.json</code> 记录（<code>2026-10-19</code>，<code>user_supplied</code>，明确标注 <code>non_peak_hours</code> 非晚高峰）：
- <strong>香港</strong>：延迟 <code>26ms</code>，下载 <code>488Mbps</code>；
- <strong>新加坡</strong>：延迟 <code>43ms</code>，下载 <code>401Mbps</code>；
- <strong>日本</strong>：延迟 <code>57ms</code>，下载 <code>137Mbps</code>；
- <strong>台湾</strong>：延迟 <code>39ms</code>，下载 <code>118Mbps</code>；
- <strong>美国</strong>：延迟 <code>140ms</code>，下载 <code>17Mbps</code>。

该组闲时文字数值呈现港新 400–488Mbps、日台百兆出头、美西 17Mbps 的结构，由于缺乏原始图片与本地宽带参数，仅作为非晚高峰参考记录。

### 2. 2026-08-11 傍晚原始节点测速截图（<code>ev-sogoyun-0811</code>）

<EvidenceLightbox brand-slug="sogoyun" />

- <strong>采集条件与文件校验</strong>：原始截图 <code>SOGO云-节点测速实测.png</code>（SHA-256 <code>801DCB44897377F4163207CFC33B9C004137389BF254BF3DF941CA101052702B</code>）底部时间为 <strong><code>2026-08-11 18:57:59</code>（CST）</strong>，属 <code>batch-2026-08-11</code> 傍晚时段（<code>daytime_or_evening</code>），工具为珠海联通 5Gbps 32 线程 <code>MAI-TEST-BOT 2.0.0-dev</code>，协议显示 <code>Shadowsocks</code>，审核状态标记为 <code>review-required</code>（无原始机读 CSV/JSON）。
- <strong>证据盲区</strong>：未覆盖 20:00–23:00 晚高峰高并发区间，亦缺乏电信/移动多网同步测试与 15 国家地区全量节点实拍，不可依据单日单后端图片推定全国各省晚间表现。

### 3. AI 与流媒体资料可用性边界（4 项 <code>conditional</code> 提示）

<ServiceAvailabilityMatrix brand-slug="sogoyun" />

特别提醒读者关注 <code>data/availability.json</code> 的细粒度差别：不同于灵猫网络、一翻云、全球云仅将 Gemini 标为 <code>conditional</code>，<strong>SOGO云将 Claude、Gemini、HBO Max 与 Spotify 全部 4 项均标为 <code>conditional</code>（视节点而定）</strong>，仅 ChatGPT、Netflix、Disney+、YouTube 与 TikTok 标为 <code>vendor_reported</code>，且全站尚未开展独立逐节点流媒体/AI 解锁截图验证。如果您是重度 Claude 网页版或 Spotify 跨区用户，这一点尤其需要在月付试用期亲自核对可用节点范围。

---

## 五、风险提示、关联实体与替代路径

1. <strong>消费边界与风险提醒</strong>：第一，<strong>仅限自研专属端</strong>，买前确认完全不需要 Clash、Shadowrocket、Apple TV 或 OpenWrt 软路由；第二，<strong>“运营年份未提供”与“流量倍率未标明”双留白</strong>，避免直接重仓 ¥450/¥850 不限时包或 ¥98 年付小包，建议先用 ¥25 基础版或 ¥45 优选版月付实测；第三，<strong>注意套餐梯度倒挂</strong>（¥45 优选版单价优于 ¥80 强化版和 ¥150 顶配版）；第四，<strong>Claude/Gemini/HBO Max/Spotify 标为视节点而定</strong>，且缺逐节点解锁截图验证，高频 AI/流媒体用户须实测确认。
2. <strong>关联实体内链与竞品对照</strong>：
   - <strong>同品牌深研</strong>：[阅读 SOGO云 独立深度评测文章](/reviews/sogoyun/)
   - <strong>同类“仅专属端”横向参照</strong>：商业前排同类模式可看 [飞猫云档案](/brands/flycat/)（#03，2023 年起运营，¥25/150GB 起）与 [隐形人档案](/brands/invisible/)（#09）；非顶部组内可对比同含 8/11 截图的 [灵猫网络档案](/brands/civetnet/)（#19）、[全球云档案](/brands/globalcloud/)（#24，Trojan/SS 双协议）及 [Firefly 档案](/brands/firefly/)（#17）。
   - <strong>开放订阅替代路径</strong>：需要 Clash/软路由/AI CLI TUN 接管能力时，可看商业主推 [光速云档案](/brands/guangsuyun/)（#01，含 MiaoKo 三网与 70 节点解锁图）或 [速界档案](/brands/speedworld/)（#08，IEPL+VLESS，双端开放）；也可前往 [专属客户端 vs 第三方通用订阅对比](/compare/exclusive-client-vs-subscription/) 查看选型矩阵。
   - <strong>站内工具与总库</strong>：[前往品牌横向比较工具](/tools/#brand-compare) ｜ [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="SOGO云"
  brand-slug="sogoyun"
  register-url="https://guangs.sogoyunaff.cc/#/?code=327Vs0w7"
  :coupons="['SOGO10000', 'sss777']"
  review-url="/reviews/sogoyun/"
  note=""
/>

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: 'SOGO云为什么没有进入机场塔前 13 家商业推荐序列？目前还是活跃档案吗？', a: 'SOGO云（SOGOYun，sogoyun）在机场塔原始总库编号为 #21，定位为“完整品牌库在档（非顶部 13 家商业名单）”的 active_record 活跃品牌，独立于 01 光速云至 13 快狸固定商业推荐序列之外。机场塔按同一客观规则保留其全部 9 档套餐、8/11 截图与 10/19 文字记录。机场塔与 Telegram @XXFF555333 均非 SOGO云官方客服。' },
  { q: 'SOGO云可以导入 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由吗？', a: '不可以。根据 data/brands.json 与 data/compatibility.json 明确记录，SOGO云采用自研专属客户端登录即用（hasProprietaryClient 为 true），明确不提供第三方订阅链接（supportsThirdPartySub 为 false）。因此 Clash Verge Rev、Shadowrocket 与 v2rayN 均标记为 not_supported_proprietary_only，不适用于软路由或自定义规则分流场景。' },
  { q: 'SOGO云月付套餐里，“优选版”和“强化版”哪一档单位流量成本更低？', a: '核对 data/plans.json 可发现明显的单价波动：“优选版”¥45/350GB 折合每 100GB 仅 ¥12.86，甚至低于更高一档的“强化版”¥80/550GB（折合 ¥14.55/100GB）和“顶配版”¥150/1126.4GB（折合 ¥13.32/100GB）。也就是说，优选版（350GB）是 SOGO云月付序列中每百 GB 成本最低的一档。' },
  { q: 'SOGO云在 Claude、Gemini、HBO Max 和 Spotify 上的可用性为什么标为 conditional？', a: '与仅将 Gemini 标为 conditional 的品牌不同，SOGO云在 data/availability.json 中依据品牌资料特征，同时将 Claude、Gemini、HBO Max 与 Spotify 四项标为 conditional（视节点而定），而 ChatGPT、Netflix、Disney+、YouTube 与 TikTok 标为 vendor_reported。且全站目前尚未对 SOGO云进行独立逐节点流媒体/AI 解锁截图实测。' },
  { q: 'SOGO云 2026-08-11 截图与 10/19 记录能说明什么？资料里写的 VLESS 为什么截图显示 Shadowsocks？', a: 'ev-sogoyun-0811 截图拍摄于 2026-08-11 18:57:59 CST（傍晚单日珠海联通 5Gbps 快照），MAI-TEST-BOT 2.0.0-dev 界面显示协议为 Shadowsocks，说明虽然其公开资料标明 VLESS，但实测节点分组在测试时采用 Shadowsocks 或双协议并存结构；10/19 五地区记录（香港 26ms / 488Mbps）亦属 non_peak_hours（非晚高峰），均不代表全国三网晚高峰长期稳定性。' }
]" />
