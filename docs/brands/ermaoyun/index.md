---
title: 二猫云机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 二猫云档案
description: 二猫云（ErmaoYun）完整品牌档案：总库#15、非顶部13家商业名单，2023年运营 / 全线IEPL+VLESS / 定制客户端+不限设备 / 20元130GB起6档套餐 / 含2026-08-11 10:45上午截图与10/19文字表。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 二猫云为什么不在机场塔 13 家商业推荐顺序里？还处于活跃在档状态吗？
    a: "二猫云（ErmaoYun）在机场塔总库编号 #15，已调出 13 家固定商业推荐顺序（01 光速云至 13 快狸），目前定位为“完整品牌库在档（非顶部 13 家商业名单）”的 active_record 独立评测实体，并非停服或历史淘汰。机场塔与 Telegram @XXFF555333 均非二猫云官方客服。"
  - q: 二猫云的月付套餐为什么流量越多、每 100GB 的平均单价反而越贵？
    a: 根据 data/plans.json 核算，白猫套餐 ¥20/130GB 折合 ¥15.38/100GB，橘猫畅玩版 ¥40/230GB 升至 ¥17.39/100GB，牛奶猫尊享版 ¥80/430GB 升至 ¥18.60/100GB，黑猫重度用户版 ¥160/850GB 达到 ¥18.82/100GB。这是“小包单价最优、大流量阶梯单价上行”的逆向结构，大流量用户购买前建议横比其他品牌。
  - q: 二猫云支持 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由吗？
    a: 目前站内资料尚未给出明确书面确认。二猫云明确提供定制专属客户端（proprietaryClient 为 supported）且不限设备连接数，但原始档案未明文承诺对全部套餐开放第三方通用订阅链接（supportsThirdPartySub 为 null），因此 Clash Verge Rev、Shadowrocket、v2rayN 与 sing-box 均标为 unknown。
  - q: 为什么二猫云文字资料写着 VLESS 协议，8/11 测速截图里却显示 Shadowsocks？
    a: 品牌资料记载公开协议为 VLESS，而 ev-ermaoyun-0811 截图中 MAI-TEST-BOT 2.0.0-dev 跑测界面显示协议为 Shadowsocks。这表明后台节点订阅在测速时曾下发 Shadowsocks 分组或采用多协议并存结构，购入后可在客户端节点列表中核实具体协议类型。
  - q: 二猫云 2026-08-11 截图与 10/19 文字表能说明晚高峰表现吗？
    a: 不能。ev-ermaoyun-0811 截图拍摄时间为 2026-08-11 10:45:27 CST（工作日/日间上午低负载时段），而 2026-10-19 五地区文字表（香港 22ms / 481Mbps）亦明确标注为 non_peak_hours（非晚高峰），站内目前没有 20:00–23:00 晚高峰实测截图。
---

# 二猫云（ErmaoYun）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：二猫云在机场塔原始总库中编号 <strong>#15</strong>，当前定位为 <strong>完整品牌库在档（非顶部 13 家商业名单）</strong>（已调出 01 光速云至 13 快狸固定商业序，状态为 <code>active_record</code>）。核心特征记录：2023年运营 / 全线IEPL专线 + VLESS / 定制专属客户端 + 不限设备连接数 / 20元130GB起共 6 档完整套餐（含 ¥89 年付小包与 ¥99/100GB 一次性不限时包）。证据面收录有 <code>2026-08-11 10:45:27 CST</code> 上午 <code>MAI-TEST-BOT</code> 截图与 <code>2026-10-19</code> 五地区非晚高峰文字表，但缺晚高峰实测与第三方订阅开放政策书面声明。所有字段均按来源严格区分品牌自述、历史档案与实测截图，机场塔及 Telegram <code>@XXFF555333</code> 非官方客服。

<InfrastructureSnapshot brand-slug="ermaoyun" />

---

## 一、实体坐标、非商业在档定位与运营来源核查

在机场塔（<code>https://jichangt.homes</code>）全库 33 家实体分类中，<strong>二猫云（ErmaoYun，`ermaoyun`）</strong>编号为 <code>#15</code>，与 #14 [小明 Cloud](/brands/xiaoming-cloud/) 一同构成“已调出顶部 13 家商业推荐序列、但完整保留独立评测与原始实测档案”的样本组。保留二猫云全套结构化档案与 <code>8/11</code> 截图，体现的是站内商业合作排序与客观实体信息库相分离的审计规范。

| 实体档案维度 | 结构化字段值 | 资料来源与数据状态 | 审计注解与留白边界 |
|---|---|---|---|
| <strong>实体编号与展示位序</strong> | 总库 #15 / 非顶部 13 家商业名单 | <code>user_supplied</code> | 调出顶部商业序后仍以 <code>active_record</code> 平等保留全量数据 |
| <strong>运营时间（资料记载）</strong> | 2023 年 | <code>vendor_reported</code> | 较早建档品牌之一，无历史价格冲突记录（<code>historicalPlanCount: 0</code>） |
| <strong>标称线路与地区覆盖</strong> | 全线IEPL专线 / 香港、台湾、新加坡、日本、美国 | <code>vendor_reported</code> | 覆盖亚洲主力与美西五大地区，具体地区节点数未单列 |
| <strong>公开协议与设备限制</strong> | VLESS（8/11图见SS）/ 不限设备连接数 | <code>vendor_reported</code> | 不限设备对多端个人用户友好，但流量倍率未披露 |
| <strong>流量倍率、带宽与支付</strong> | 均未标明（<code>null</code> / 空数组） | <code>unknown</code> | 购入前须进面板确认节点倍率与收银台支持的支付方式 |
| <strong>资料记载优惠码</strong> | <code>ermao5555</code> | <code>user_supplied</code> | 原档案未明示具体折扣比率与是否适用年付/不限时档 |

---

## 二、线路架构、协议矩阵与定制客户端兼容边界

1. <strong>全线 IEPL 标称与协议双口径线索</strong>：二猫云在品牌资料中主打 <strong>全线 IEPL 专线</strong> 与 <strong>VLESS 协议</strong>，覆盖 <strong>香港、台湾、新加坡、日本、美国</strong> 五地。不过与 [唯兔云](/brands/weituyun/)（#11）及 [光年梯](/brands/guangnianti/)（#12）类似，二猫云在 <code>data/evidence.json</code> 中的 <code>ev-ermaoyun-0811</code> 实测截图显示 <code>MAI-TEST-BOT 2.0.0-dev</code> 实际跑测的协议字段为 <strong>Shadowsocks</strong>。这意味着其后台订阅在测试时段至少存在 Shadowsocks 分组，或采用多协议并存结构。
2. <strong>定制客户端明确，第三方订阅政策未明</strong>：在 <code>data/brands.json</code> 与 <code>data/compatibility.json</code> 中，二猫云记录为 <code>hasProprietaryClient: true</code>（<code>proprietaryClient: supported</code>），即明确提供定制专属客户端并配合“不限设备连接数”；然而对于普通用户能否自由导出标准订阅链接用于第三方客户端，原始档案并未给出明确书面政策（<code>supportsThirdPartySub: null</code>）。因此，机场塔兼容性矩阵将二猫云的 <strong>Clash Verge Rev、Shadowrocket、v2rayN 与 sing-box 客户端均保守标记为 <code>unknown</code></strong>。如果您依赖 OpenWrt 软路由或 Clash Verge Rev，务必在注册登录后先核查用户中心是否存在通用订阅导出入口，再决定是否付款。

---

## 三、完整 6 档套餐清单与单价上行特征解析

按照 <code>data/plans.json</code> 核对，二猫云共有 <strong>6 档结构化套餐</strong>（4 档月付 + 1 档年付 + 1 档一次性付费，<code>hasFullPlanTable: true</code>）：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 折算月均成本 | 折算每 100GB 成本 | 数据状态 |
|---|---|---:|---:|---|---:|---:|---|
| 二猫云·白猫套餐 | 月付 | ¥20.0 | 130.0GB | 每月重置 | ¥20.00 | ¥15.38 | active_record |
| 二猫云·橘猫畅玩版 | 月付 | ¥40.0 | 230.0GB | 每月重置 | ¥40.00 | ¥17.39 | active_record |
| 二猫云·牛奶猫尊享版 | 月付 | ¥80.0 | 430.0GB | 每月重置 | ¥80.00 | ¥18.60 | active_record |
| 二猫云·黑猫重度用户版 | 月付 | ¥160.0 | 850.0GB | 每月重置 | ¥160.00 | ¥18.82 | active_record |
| 二猫年付小包 | 年付 | ¥89.0 | 60.0GB | 每月重置（年共 720GB） | ¥7.42 | ¥12.36 | active_record |
| 二猫云·不限时套餐 | 一次性付费 | ¥99.0 | 100.0GB | 一次性总流量 | — | ¥99.00 | limited |

### 单位成本曲线与横比解读

- <strong>罕见的“越买越大、单价越高”月付梯度</strong>：常规机场通常是大流量月付单价更便宜，但二猫云月付四档恰恰相反——从白猫（¥20/130GB，<strong>¥15.38/100GB</strong>）往上，橘猫（¥40/230GB，¥17.39/100GB）、牛奶猫（¥80/430GB，¥18.60/100GB）直到黑猫（¥160/850GB，<strong>¥18.82/100GB</strong>），每百 GB 单价一路走高。原因在于每次价格翻倍，流量只增加了 `100GB → 200GB → 420GB`，未同比例放大。因此如果月消耗超过 300GB，二猫云高阶月付不如 [U1S1](/brands/u1s1/)（¥40/300GB 折合 ¥13.33/100GB）或 [唯兔云](/brands/weituyun/)（¥59.9/500GB 折合 ¥11.98/100GB）划算。
- <strong>年付小包与不限时套餐定位</strong>：「二猫年付小包」（¥89/年·每月 60GB，折合 ¥7.42/月、<strong>¥12.36/100GB</strong>）在 60GB 级轻度年付中价格具备竞争力，低于 ¥96/年 60GB 的星岛梦与 U1S1，仅略高于 [大佬云](/brands/dalaoyun/) 等 ¥5.6/月（约 ¥67.2/年）折算档，但多出了 8/11 截图与完整在售表；而 ¥99 一次性不限时套餐（100GB，<code>limited</code>）折合 ¥0.990/GB，定价接近 [唯兔云](/brands/weituyun/)（¥100/100GB）与 [Firefly](/brands/firefly/)（¥100/100GB）。

---

## 四、原始测试证据覆盖度与流媒体/AI 解锁边界

### 1. 2026-10-19 非晚高峰历史文字记录

<PerformanceMonitoringChart brand-slug="ermaoyun" />

据 <code>data/performance.json</code> 记录（<code>2026-10-19</code>，<code>user_supplied</code>，明确标注 <code>non_peak_hours</code> 非晚高峰）：
- <strong>香港</strong>：延迟 <code>22ms</code>，下载 <code>481Mbps</code>；
- <strong>新加坡</strong>：延迟 <code>46ms</code>，下载 <code>407Mbps</code>；
- <strong>台湾</strong>：延迟 <code>41ms</code>，下载 <code>118Mbps</code>；
- <strong>日本</strong>：延迟 <code>53ms</code>，下载 <code>143Mbps</code>；
- <strong>美国</strong>：延迟 <code>134ms</code>，下载 <code>17Mbps</code>。

香港延迟 22ms 与新加坡 407Mbps 符合非高峰亚洲专线特征，日本 143Mbps 与台湾 118Mbps 位于百兆段，美国 17Mbps 偏低；由于缺少原始测试图片及运营商参数，仅作闲时基准参考。

### 2. 2026-08-11 上午原始测速截图（`ev-ermaoyun-0811`）

<EvidenceLightbox brand-slug="ermaoyun" />

- <strong>采集时段与环境</strong>：原图 <code>二猫云-节点测速实测.png</code>（SHA-256 <code>D98944CC3FF45A18E6AF0CAE16DA9ECFD6F14E413C061DDF9B5D45E5F3E6ED8B</code>）底部时间戳为 <strong><code>2026-08-11 10:45:27</code>（CST）</strong>——属于 <code>batch-2026-08-11</code> 中较早的上午低负载时段（<code>daytime_or_evening</code>），而非晚间高并发时段。工具为珠海联通 5Gbps 32 线程 <code>MAI-TEST-BOT 2.0.0-dev</code>，协议显示 <code>Shadowsocks</code>，完整保留各节点延迟、下载吞吐与 UDP/NAT 字段。
- <strong>审核边界</strong>：该图标记为 <code>review-required</code>（未提供原始机读 CSV/JSON），且站内无二猫云的 <code>7/18-19</code> 晚高峰图或 <code>8/19 MiaoKo</code> 三网图，不能凭上午 10:45 截图推论晚高峰表现。

### 3. AI 与流媒体资料可用性边界

<ServiceAvailabilityMatrix brand-slug="ermaoyun" />

据 <code>data/availability.json</code>，二猫云的 ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 均标为 <strong><code>vendor_reported</code></strong>，Gemini 标为 <strong><code>conditional</code>（视节点而定）</strong>，同样尚未进行独立逐节点流媒体/AI 解锁截图验证。

---

## 五、风险提示、关联实体与替代路径

1. <strong>消费边界与风险提醒</strong>：第一，<strong>非顶部商业名单身份清晰披露</strong>，购买与售后完全由服务商自身面板工单体系负责；第二，<strong>月付大档单价上行</strong>，850GB 档每百 GB 单价高达 ¥18.82，大流量需求切勿盲选高价月付；第三，<strong>缺晚高峰实测图与第三方订阅开放明文</strong>，Clash/软路由用户及晚高峰高并发用户务必用 ¥20 白猫月付先实测；第四，<strong>倍率未标明</strong>，需核实节点是否全部 1x 扣费。
2. <strong>关联实体内链与竞品对照</strong>：
   - <strong>同品牌深研</strong>：[阅读 二猫云 独立深度评测文章](/reviews/ermaoyun/)
   - <strong>同类及替代路径</strong>：对比同在非商业在档组的低价路线可看 [小明 Cloud档案](/brands/xiaoming-cloud/)（#14）与 [无忧链接档案](/brands/wuyou/)（#16，含 7/18 晚高峰双图）；对比商业序列内的 20 元档 IEPL/IPLC 可看 [U1S1档案](/brands/u1s1/)（#10，含 22:33 晚高峰图）与 [唯兔云档案](/brands/weituyun/)（#11，1x 倍率）；延伸阅读 [5.6 元级低预算与年付横评](/compare/budget-56-tier-comparison/)。
   - <strong>站内工具与总库</strong>：[前往品牌横向比较工具](/tools/#brand-compare) ｜ [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="二猫云"
  brand-slug="ermaoyun"
  register-url="https://guangs.2maoyunaff.cc/#/?code=7mjvgGbW"
  :coupons="['ermao5555']"
  review-url="/reviews/ermaoyun/"
  note=""
/>

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '二猫云为什么不在机场塔 13 家商业推荐顺序里？还处于活跃在档状态吗？', a: '二猫云（ErmaoYun）在机场塔总库编号 #15，已调出 13 家固定商业推荐顺序（01 光速云至 13 快狸），目前定位为“完整品牌库在档（非顶部 13 家商业名单）”的 active_record 独立评测实体，并非停服或历史淘汰。机场塔与 Telegram @XXFF555333 均非二猫云官方客服。' },
  { q: '二猫云的月付套餐为什么流量越多、每 100GB 的平均单价反而越贵？', a: '根据 data/plans.json 核算，白猫套餐 ¥20/130GB 折合 ¥15.38/100GB，橘猫畅玩版 ¥40/230GB 升至 ¥17.39/100GB，牛奶猫尊享版 ¥80/430GB 升至 ¥18.60/100GB，黑猫重度用户版 ¥160/850GB 达到 ¥18.82/100GB。这是“小包单价最优、大流量阶梯单价上行”的逆向结构，大流量用户购买前建议横比其他品牌。' },
  { q: '二猫云支持 Clash Verge Rev、Shadowrocket 或 OpenWrt 软路由吗？', a: '目前站内资料尚未给出明确书面确认。二猫云明确提供定制专属客户端（proprietaryClient 为 supported）且不限设备连接数，但原始档案未明文承诺对全部套餐开放第三方通用订阅链接（supportsThirdPartySub 为 null），因此 Clash Verge Rev、Shadowrocket、v2rayN 与 sing-box 均标为 unknown。' },
  { q: '为什么二猫云文字资料写着 VLESS 协议，8/11 测速截图里却显示 Shadowsocks？', a: '品牌资料记载公开协议为 VLESS，而 ev-ermaoyun-0811 截图中 MAI-TEST-BOT 2.0.0-dev 跑测界面显示协议为 Shadowsocks。这表明后台节点订阅在测速时曾下发 Shadowsocks 分组或采用多协议并存结构，购入后可在客户端节点列表中核实具体协议类型。' },
  { q: '二猫云 2026-08-11 截图与 10/19 文字表能说明晚高峰表现吗？', a: '不能。ev-ermaoyun-0811 截图拍摄时间为 2026-08-11 10:45:27 CST（工作日/日间上午低负载时段），而 2026-10-19 五地区文字表（香港 22ms / 481Mbps）亦明确标注为 non_peak_hours（非晚高峰），站内目前没有 20:00–23:00 晚高峰实测截图。' }
]" />
