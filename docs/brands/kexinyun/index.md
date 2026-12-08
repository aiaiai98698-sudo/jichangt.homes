---
title: 可信云机场档案：套餐价格、线路协议、客户端与证据清单｜机场塔
shortTitle: 可信云档案
description: 可信云（KexinYun）完整品牌档案：总库#22、非顶部13家商业名单，2024年运营 / IEPL专线+VLESS / 支持第三方订阅导入（无专属端记述）/ 入门25元150GB缺完整多档表 / 8/11截图底部缺年月日标review-required（evt-009）且明确缺少AI/流媒体统一实测。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 可信云在机场塔是什么定位？为什么档案里专门标注 evt-009（review-required）？
    a: "可信云（KexinYun，kexinyun）在机场塔总库编号 #22，定位为“完整品牌库在档（非顶部 13 家商业名单）”的 active_record 活跃品牌。之所以在 data/risk-events.json 中单列 evt-009（review-required），是因为其 8/11 测速截图 ev-kexinyun-0811 底部未完整打印年月日（仅清晰可见 15:32:35 CST），故按同批次日期暂记 2026-08-11，并在页面显式提醒“发布与采信前需复核原始测试日期”。机场塔与 Telegram @XXFF555333 均非其官方客服。"
  - q: 可信云支持 Clash Verge Rev、Shadowrocket、v2rayN 或 OpenWrt 软路由吗？
    a: "具备兼容前提。根据 data/brands.json 与 data/compatibility.json，可信云是站内极少数“无自研专属端（hasProprietaryClient: false）、纯靠第三方订阅导入（supportsThirdPartySub: true）”的品牌之一，Clash Verge Rev、Shadowrocket 与 v2rayN 均标为 vendor_reported_supported，sing-box 系标为 conditional_sub_format。由于具体节点可能采用较新的 VLESS 传输参数，需配合新版 Mihomo 或 Xray 内核。"
  - q: 可信云只有 ¥25/月 150GB 一条价格记录，难道没有季付、年付或其他流量档位吗？
    a: 并非一定只有一个套餐，而是因为站内收录原始资料时可信云缺少完整多档价目表（hasFullPlanTable 为 false），因此 data/plans.json 仅能如实录入金标准“入门月付参考（缺完整表）”（entry_reference_only，¥25/150GB）。高阶档位、年付折扣与优惠码 kkk333 的实际扣款比例，须注册登录后在官网商城页核实。
  - q: 可信云对 ChatGPT、Claude、Netflix、YouTube 等 AI 和流媒体的解锁情况如何？
    a: 全部处于 not_tested（未实测）状态。不同于部分品牌会给出厂商自述（vendor_reported），可信云的档案明确提示“AI 与流媒体目前缺乏统一实测数据”，既无自述解锁表也无独立逐节点解锁截图。如果您重度依赖海外流媒体或 AI 工具，下单前务必先用月付入口档亲自测试。
  - q: 可信云有 10/19 非晚高峰文字测速表吗？8/11 截图为什么显示 Shadowsocks？
    a: 没有 10/19 文字测速记录（hasTextSpeedRecord 为 false）。目前唯一的客观测试文件是 ev-kexinyun-0811（MAI-TEST-BOT 2.0.0-dev，珠海联通 5Gbps 32 线程，15:32:35 CST 下午时段），图内显示运行协议为 Shadowsocks，而文字资料登记协议为 VLESS，提示可能存在多协议并存或测试分组下发 SS 的情况，且同样缺 20:00–23:00 晚高峰测试证据。
---

# 可信云（KexinYun）品牌结构化档案

> <strong>档案摘要（Answer-First）</strong>：可信云在机场塔原始总库中编号 <strong>#22</strong>，当前定位为 <strong>完整品牌库在档（非顶部 13 家商业名单）</strong>（不在 <code>01 光速云</code> 至 <code>13 快狸</code> 固定商业序列内，档案状态为 <code>active_record</code>）。核心特征记录：2024 年运营 / <strong>IEPL 专线 + VLESS 协议</strong> / <strong>明确支持第三方客户端订阅导入（无专属客户端记述）</strong> / 入门月付参考 <code>¥25</code>/150GB（折合 <code>¥16.67/100GB</code>，优惠码 <code>kkk333</code>）。本档案同时存在三项不可忽视的审计留白与核查提示：<strong>① 缺少完整多档套餐表（<code>hasFullPlanTable: false</code>）与 10/19 文字测速表；② <code>ev-kexinyun-0811</code> 截图底部未完整打印年月日（仅见 <code>15:32:35 CST</code>），已在风险台账 <code>evt-009</code> 标为 <code>review-required</code>；③ 档案明确提示缺少 AI 与流媒体统一实测数据（9 项平台全标 <code>not_tested</code>）</strong>。所有字段均严格区分品牌自述、历史档案与实测截图，机场塔（<code>https://jichangt.homes</code>）及 Telegram <code>@XXFF555333</code> 非官方客服。

<InfrastructureSnapshot brand-slug="kexinyun" />

---

## 一、实体坐标、非商业在档定位与运营来源核查

在机场塔（<code>https://jichangt.homes</code>）全库 33 家实体分类中，<strong>可信云（KexinYun，<code>kexinyun</code>）</strong>原始总库编号为 <code>#22</code>，无商业推荐顺位（<code>commercialRank: null</code>，<code>isPrimaryCommercial: false</code>）。在 33 家档案的客户端格局中，可信云与 [小明 Cloud](/brands/xiaoming-cloud/)（#14）是仅有的两家“不依赖自研专属客户端（<code>hasProprietaryClient: false</code>）、纯走第三方通用订阅（<code>supportsThirdPartySub: true</code>）”的建档实体。但与有完整 7 档价格表的小明 Cloud 不同，可信云在价格表、覆盖地区、设备限制、倍率与 AI/流媒体字段上均存在较大幅度的信息缺口。

| 实体档案维度 | 结构化字段值 | 资料来源与数据状态 | 审计注解与留白边界 |
|---|---|---|---|
| <strong>实体编号与展示位序</strong> | 总库 #22 / 非顶部 13 家商业名单 | <code>user_supplied</code> | 独立在档活跃记录（<code>active_record</code>），无历史价格冲突记录 |
| <strong>运营时间（资料记载）</strong> | 2024 年 | <code>vendor_reported</code> | 2024 年起运营记录，但跨年度公开数据留存较稀缺 |
| <strong>标称线路与地区覆盖</strong> | IEPL专线 / 地区数组为空（<code>[]</code>） | <code>vendor_reported</code> / <code>unknown</code> | 未列出具体支持国家与地区数量，具体节点须订阅后查看 |
| <strong>公开协议与实测口径</strong> | VLESS（8/11 图见 Shadowsocks） | <code>vendor_reported</code> / <code>measured</code> | 文本与测速界面存在协议差异线索，可能为多协议并存 |
| <strong>设备数、倍率与带宽</strong> | 均未详列（<code>null</code>） | <code>unknown</code> | 买前须进控制台确认设备数上限及是否存在高倍率节点 |
| <strong>支付方式与优惠码</strong> | 支付未详列 / <code>kkk333</code> | <code>user_supplied</code> | 原档案未写明 <code>kkk333</code> 折扣比例及适用套餐范围 |
| <strong>证据复核风险台账</strong> | <code>evt-009</code>（<code>review-required</code>） | <code>measured</code> | <code>8/11</code> 截图底部缺完整年月日（仅见 <code>15:32:35 CST</code>），待核对 |

---

## 二、纯第三方订阅模式与客户端兼容边界

1. <strong>为何归入“纯第三方客户端”阵营</strong>：根据 <code>data/brands.json</code> 与 <code>data/compatibility.json</code> 记载，可信云没有登记自研专属客户端（<code>hasProprietaryClient: false</code>，<code>proprietaryClient: not_reported</code>），而是直接向用户提供第三方订阅链接（<code>supportsThirdPartySub: true</code>）。这意味着它天生面向已经会使用代理客户端的用户群体，而非“下载一个安装包输入密码就走”的极简小白路线。
2. <strong>各平台客户端兼容性实态</strong>：
   - <strong>Clash Verge Rev / Shadowrocket / v2rayN</strong>：全部标记为 <code>vendor_reported_supported</code>（品牌资料记载支持第三方订阅导入）；
   - <strong>sing-box 系列客户端（SFI / SFA / SFM）</strong>：标记为 <code>conditional_sub_format</code>（取决于面板是否直接输出 sing-box JSON 或通用 base64 转换格式）；
   - <strong>OpenWrt 软路由与 Linux 面板</strong>：由于开放通用订阅，理论上可接入 OpenClash、PassWall2、Nikki、HomeProxy 或 v2rayA，但前提是所选插件的底层内核支持该订阅下发的协议参数。
3. <strong>新协议兼容性提示</strong>：可信云文字资料标明协议为 <strong>VLESS</strong>，而 <code>ev-kexinyun-0811</code> 截图界面显示 <strong>Shadowsocks</strong>。兼容备注明确警示“具体节点新协议兼容性仍以订阅下发格式为准”，因此建议统一安装维护活跃的最新版本内核（如 Mihomo 或 Xray 最新稳定版），并在导入后第一时间核查节点列表的协议类型与延迟响应，避免因客户端版本陈旧导致部分 VLESS 节点解析失败（延伸阅读：[第三方客户端百科全书](/clients/)）。

---

## 三、入门参考价格与“缺完整价目表”审计

在 <code>data/plans.json</code> 中，可信云属于 <code>hasFullPlanTable: false</code>（缺少完整多档套餐价格表）的品牌，全库仅收录一条入门参考记录（<code>kexinyun-entry</code>）：

| 套餐名称 | 计费方式 | 标价 (CNY) | 流量额度 | 重置周期 | 折算每 100GB 成本 | 数据状态 |
|---|---|---:|---|---|---:|---|
| 入门月付参考（缺完整表） | 月付 | ¥25 | 150GB | 每月重置 | ¥16.67 | entry_reference_only |

### 价格位置与横比参考

- <strong>处于主流 IEPL 月付 25 元档起跑线</strong>：单看 <code>¥25 / 150GB</code>（折合 <strong>¥16.67 / 100GB</strong>）这一入门参考，可信云与商业第 03 位 [飞猫云](/brands/flycat/)（¥25/150GB）、商业第 08 位 [速界](/brands/speedworld/)（¥25/150GB）以及非顶部库内的 [灵猫网络](/brands/civetnet/)（¥25/150GB）、[SOGO云](/brands/sogoyun/)（¥25/150GB）保持完全一致的单价；略高于 [一翻云](/brands/yifanyun/)（¥20/150GB，¥13.33/100GB）与商业第 01 位 [光速云](/brands/guangsuyun/)（¥25/168GB，¥14.88/100GB）。
- <strong>必须亲自进后台补充的三项未知价格要素</strong>：因为缺少完整多档结构化价格表，读者无法从公开归档中提前得知：① 是否有低于 ¥25 的更轻度年付小包或更划算的大流量档；② 优惠码 <code>kkk333</code> 究竟是 9 折、8 折还是首单立减；③ 各节点的实际流量倍率是否为 <code>1x</code>。建议仅以注册登录后控制台结算页实时显示为准。

---

## 四、原始测试证据、<code>evt-009</code> 日期复核与解锁空白

### 1. 2026-08-11 下午测试截图与 <code>evt-009</code> 日期审校边界

<EvidenceLightbox brand-slug="kexinyun" />

可信云在 <code>data/performance.json</code> 中 <strong>没有</strong> <code>2026-10-19</code> 非晚高峰五地区文字记录（<code>hasTextSpeedRecord: false</code>），站内也无 <code>7/18-19</code> 晚高峰或 <code>8/19 MiaoKo</code> 三网图，唯一的实测档案来自 <code>batch-2026-08-11</code> 的 <code>ev-kexinyun-0811</code>：
- <strong>基础元数据</strong>：文件 <code>可信云-节点测速实测.png</code>（<code>1122×1402</code>，SHA-256 <code>AA362DD0F3F3C46768F14B60D98B7588060A738BD2F45E2357ADF235E48B6716</code>），由珠海联通 5Gbps 32 线程 <code>MAI-TEST-BOT 2.0.0-dev</code> 跑测，协议显示 <code>Shadowsocks</code>，图内保留各节点延迟、吞吐与 UDP/NAT 状态及异常值。
- <strong>核心审计异常（<code>evt-009</code> · <code>review-required</code>）</strong>：不同于同批其他几张日期清晰可辨的截图，可信云这张图片底部 <strong>未能完整打印年月日（仅清晰可见 <code>15:32:35 CST</code> 下午时间戳）</strong>。因此 <code>data/evidence.json</code> 将其 <code>dateConfidence</code> 严格记为 <code>date-inferred-from-batch-time-visible-in-image</code>（按同批次包暂记 <code>2026-08-11</code>），并在风险台账 <code>evt-009</code> 中明确批注：<code>Full calendar date should be checked against the original test record before publication.</code>（发布与引用前须对照原始测试记录核对完整日历日期）。此外，<code>15:32:35</code> 属于工作日下午低负载时段，不能代表晚高峰表现。

### 2. AI 与流媒体资料可用性边界（明确缺统一实测）

<ServiceAvailabilityMatrix brand-slug="kexinyun" />

在 <code>data/availability.json</code> 中，可信云的 <strong>ChatGPT、Claude、Gemini、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 全部 9 项均标记为 <code>not_tested</code></strong>，且附注明确写明：“品牌档案明确说明 AI 与流媒体目前缺乏统一实测数据”。换言之，无论流媒体解锁还是 AI 工具连通性，可信云目前均处于“既缺独立实测截图、也缺明确逐项厂商宣称”的双空白状态，消费者切勿自行假设其全节点解锁。

---

## 五、风险提示、关联实体与替代路径

1. <strong>消费边界与风险提醒</strong>：第一，<strong>信息留白面较宽</strong>，缺完整价目表、缺地区清单、缺设备数与倍率说明、缺 10/19 文字表且 9 项 AI/流媒体全为 <code>not_tested</code>；第二，<strong><code>8/11</code> 截图存在 <code>evt-009</code> 日期完整度待复核提示</strong>，且拍摄时间 <code>15:32:35</code> 属于下午闲时，不代表晚高峰；第三，<strong>无自研客户端</strong>，纯新手（未接触过 Clash/Shadowrocket/v2rayN 且无海外区 Apple ID 的用户）上手成本较高；第四，若决定尝试，务必先以月付入门档最低成本实测自己常用的地区与平台解锁，切勿在未核实前购买长周期套餐。
2. <strong>关联实体内链与竞品对照</strong>：
   - <strong>同品牌深研</strong>：[阅读 可信云 独立深度评测文章](/reviews/kexinyun/)
   - <strong>开放订阅透明替代</strong>：同价位同样支持第三方订阅导入但证据与价目表完整得多的选择，可优先对照第一商业主推 [光速云档案](/brands/guangsuyun/)（#01，¥25/168GB，6 档完整表 + 1x 倍率 + 5 张 MiaoKo 三网与解锁图）；商业中游低门槛开放订阅可看 [极连云档案](/brands/jilianyun/)（#07，¥18/100GB 起，含 22:46 晚高峰图）与 [速界档案](/brands/speedworld/)（#08，¥25/150GB）；非商业纯第三方端低价对照可看 [小明 Cloud档案](/brands/xiaoming-cloud/)（#14，完整 7 档表 + 8/11 截图，注意其 365 天套餐为全年总流量）。
   - <strong>站内工具与总库</strong>：[前往品牌横向比较工具](/tools/#brand-compare) ｜ [阅读机场测速图真实性鉴别指南](/academy/how-to-judge-speedtest/) ｜ [返回全部 33 家机场品牌档案库](/brands/)

<AffiliateCta
  brand-name="可信云"
  brand-slug="kexinyun"
  register-url="https://guangs.kosingaff.com/#/register?code=UYDtNlCY"
  :coupons="['kkk333']"
  review-url="/reviews/kexinyun/"
  note=""
/>

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '可信云在机场塔是什么定位？为什么档案里专门标注 evt-009（review-required）？', a: '可信云（KexinYun，kexinyun）在机场塔总库编号 #22，定位为“完整品牌库在档（非顶部 13 家商业名单）”的 active_record 活跃品牌。之所以在 data/risk-events.json 中单列 evt-009（review-required），是因为其 8/11 测速截图 ev-kexinyun-0811 底部未完整打印年月日（仅清晰可见 15:32:35 CST），故按同批次日期暂记 2026-08-11，并在页面显式提醒“发布与采信前需复核原始测试日期”。机场塔与 Telegram @XXFF555333 均非其官方客服。' },
  { q: '可信云支持 Clash Verge Rev、Shadowrocket、v2rayN 或 OpenWrt 软路由吗？', a: '具备兼容前提。根据 data/brands.json 与 data/compatibility.json，可信云是站内极少数“无自研专属端（hasProprietaryClient: false）、纯靠第三方订阅导入（supportsThirdPartySub: true）”的品牌之一，Clash Verge Rev、Shadowrocket 与 v2rayN 均标为 vendor_reported_supported，sing-box 系标为 conditional_sub_format。由于具体节点可能采用较新的 VLESS 传输参数，需配合新版 Mihomo 或 Xray 内核。' },
  { q: '可信云只有 ¥25/月 150GB 一条价格记录，难道没有季付、年付或其他流量档位吗？', a: '并非一定只有一个套餐，而是因为站内收录原始资料时可信云缺少完整多档价目表（hasFullPlanTable 为 false），因此 data/plans.json 仅能如实录入金标准“入门月付参考（缺完整表）”（entry_reference_only，¥25/150GB）。高阶档位、年付折扣与优惠码 kkk333 的实际扣款比例，须注册登录后在官网商城页核实。' },
  { q: '可信云对 ChatGPT、Claude、Netflix、YouTube 等 AI 和流媒体的解锁情况如何？', a: '全部处于 not_tested（未实测）状态。不同于部分品牌会给出厂商自述（vendor_reported），可信云的档案明确提示“AI 与流媒体目前缺乏统一实测数据”，既无自述解锁表也无独立逐节点解锁截图。如果您重度依赖海外流媒体或 AI 工具，下单前务必先用月付入口档亲自测试。' },
  { q: '可信云有 10/19 非晚高峰文字测速表吗？8/11 截图为什么显示 Shadowsocks？', a: '没有 10/19 文字测速记录（hasTextSpeedRecord 为 false）。目前唯一的客观测试文件是 ev-kexinyun-0811（MAI-TEST-BOT 2.0.0-dev，珠海联通 5Gbps 32 线程，15:32:35 CST 下午时段），图内显示运行协议为 Shadowsocks，而文字资料登记协议为 VLESS，提示可能存在多协议并存或测试分组下发 SS 的情况，且同样缺 20:00–23:00 晚高峰测试证据。' }
]" />
