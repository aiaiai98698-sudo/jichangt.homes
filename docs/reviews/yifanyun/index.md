---
title: 一翻云深度评测：非顶部在档、三协议并发、9折优惠码与00:21凌晨截图边界｜机场塔
shortTitle: 一翻云评测
description: 深度评测非顶部13家在档品牌一翻云（YifanYun）：拆解Hysteria 2 + VLESS-Reality + Shadowsocks三协议并发优势、8档月付/年付/永久不限时包每百GB成本与9折优惠码1FLYYUN、2026-08-11 00:21:30 CST凌晨截图及“晚高峰0丢包”宣称核查边界。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 一翻云在机场塔 13 家商业推荐榜里吗？支持哪些传输协议？
    a: 不在 13 家商业推荐榜内。一翻云（总库第 20 号）属于非顶部在档独立评测品牌（active_record），资料记载 2025 年起运营。它的技术突出点在于同时在品牌档案中写明了 Hysteria 2、VLESS-Reality 与 Shadowsocks 三种主流协议可选，并标称 IEPL 物理专线、原生住宅 IP（官方宣称）、单节点 2Gbps 带宽及不限设备数量。
  - q: 一翻云宣传的“晚高峰 0 丢包”在机场塔已经实测证实了吗？
    a: 尚未证实。站内收录的一翻云原始截图 ev-yifanyun-0811 拍摄于 2026-08-11 00:21:30 CST（午夜凌晨低谷时段），而 2026-10-19 五地区文字表（香港 23ms / 477Mbps）也明确标为 non_peak_hours（非晚高峰）。在缺少 20:00–23:00 CST 晚高峰时间窗实测截图前，机场塔不将“晚高峰 0 丢包”等宣传语升级为实测结论。
  - q: 一翻云 8 档套餐的性价比如何？使用优惠码 1FLYYUN 后怎么算成本？
    a: 按官方原价计算，一翻云月付梯队在同级 IEPL 品牌中极具竞争力：轻享版 ¥20/150GB（¥13.33/100GB）、舒享版 ¥35/350GB（¥10.00/100GB）、尊享版 ¥55/600GB（¥9.17/100GB）、极致版 ¥95/1.2TB（1228.8GB，低至 ¥7.73/100GB），且档案明确记录优惠码 1FLYYUN 可享 9 折（具体适用套餐以结算页为准）；另有 ¥98/年（60GB/月）年付小包及 ¥100/100GB 起的三档不限时包。
  - q: 一翻云支持 Clash Verge Rev、Shadowrocket 或 Hysteria 2 客户端吗？
    a: 兼容性尚需付款前在面板核实。虽然一翻云档案明确列出了 Hysteria 2、VLESS-Reality 与 Shadowsocks 三协议，且 8/11 MAI-TEST-BOT 成功跑测了 Shadowsocks 节点，但基础档案中 hasProprietaryClient 与 supportsThirdPartySub 均为 null（未明确写清第三方订阅开放政策），兼容矩阵保守标为 unknown。若准备用 Hysteria 2 或 VLESS-Reality，请确保使用 Clash Verge Rev（Mihomo 内核）、FlClash、v2rayN 或 Shadowrocket 最新稳定版，并在买前确认后台订阅导出功能。
  - q: 一翻云宣称配备“原生住宅 IP”，是否意味着 ChatGPT 和 Gemini 全节点 100% 解锁？
    a: 不等于逐节点 100% 实拍保证。在 data/availability.json 中，一翻云的 ChatGPT、Claude 与流媒体均处于 vendor_reported（品牌资料记载支持），而 Gemini 仍谨慎标为 conditional（视节点而定），说明不同落地节点在风控表现上仍有差异，且尚缺机场塔独立逐节点解锁截图。
---

# 一翻云（YifanYun）独立评测：Hysteria 2 / VLESS-Reality / Shadowsocks 三协议并发特性

> <strong>核心评测结论（Answer-First）</strong>：<strong>一翻云（YifanYun）</strong>在机场塔（`jichangt.homes`）原始总库编号为 <strong>#20</strong>，属于 <strong>非顶部 13 家商业推荐榜、但在档保持独立评测的活跃品牌（`active_record`）</strong>。其资料记载自 2025 年起运营，是全站 33 家档案中极少数同时明确列出 <strong><code>Hysteria 2</code> + <code>VLESS-Reality</code> + <code>Shadowsocks</code> 三协议</strong> 的服务商，并标明 <strong>IEPL 物理专线、原生住宅 IP（官方宣称）、单节点 2Gbps 带宽、不限设备数量</strong>，优惠码 <code>1FLYYUN</code>（档案记为 9 折）。套餐共有 8 档：月付 ¥20/150GB 起步、¥55/600GB 与 ¥95/1.2TB 单位成本颇有吸引力，另有 ¥98/年（60GB/月）与三档永久不限时包。在实证层面，站内保留了 <strong><code>2026-08-11 00:21:30 CST</code> 凌晨低谷 `MAI-TEST-BOT` 截图</strong>与 <strong><code>2026-10-19</code> 非晚高峰文字表（香港 23ms / 477Mbps）</strong>。必须严守的审计边界是：<strong>① 品牌自述“晚高峰 0 丢包”尚缺晚高峰截图实证，不作实测背书；② 第三方 Clash 订阅政策未在基础文明确认（`null`），购买前须进面板确认；③ 尚未核验真实流量倍率（`null`）与逐节点 AI/住宅 IP 解锁图</strong>。

<InfrastructureSnapshot brand-slug="yifanyun" />

---

## 一、全站坐标与“三协议 + 原生住宅 IP”档案审视

在一翻云（`yifanyun`）的档案页上，最吸引技术向用户目光的是它的协议栈配置与价格梯队。把 `data/brands.json` 与 `data/compatibility.json` 的真实字段完整摊开来看：

| 核查项目 | 一翻云档案记录值 | 数据状态 | 消费实务解读 |
|---|---|---|---|
| <strong>全站序列定位</strong> | 非 13 家商业榜 / 总库第 20 号 | <code>active_record</code> | 客观在档独立评测，不参与固定商业榜单顺位 |
| <strong>运营资料年份</strong> | 2025 年 | <code>vendor_reported</code> | 覆盖香港、台湾、新加坡、日本、美国五大地区 |
| <strong>标称线路与 IP</strong> | IEPL 物理专线 + 原生住宅 IP（官方） | <code>vendor_reported</code> | 单节点 2Gbps（官方宣称），缺真实机房拓扑与多日测试 |
| <strong>公开协议栈</strong> | <strong>Hysteria 2 / VLESS-Reality / Shadowsocks</strong> | <code>vendor_reported</code> | 8/11 截图跑测 Shadowsocks，多协议利于抗局部 UDP/TCP 干扰 |
| <strong>设备数与流量倍率</strong> | <strong>不限设备数量</strong> / 倍率 <code>null</code> | <code>vendor_reported</code> / <code>unknown</code> | 买前及买后务必核对住宅 IP/专线节点是否存在高倍率 |
| <strong>客户端开放政策</strong> | <code>hasProprietaryClient: null</code> / <code>sub: null</code> | <code>unknown</code> | 未明确声明第三方订阅政策，需进面板确认后再付年费 |
| <strong>优惠码</strong> | <code>1FLYYUN</code>（资料记 9 折） | <code>user_supplied</code> | 需在结账页确认 9 折是否同时覆盖月付、年付及不限时包 |

### 为什么“三协议同时提供”在工程实践中有价值？

许多入门机场只提供单一 Shadowsocks 或单一 VLESS，在面对不同地区、不同家庭宽带（尤其是北方移动/校园网对特定 UDP 或长连接 TLS 特征敏感的场景）时缺乏回旋余地。一翻云把 <strong>`Shadowsocks`（最稳妥兼容全系旧客户端与软路由）</strong>、<strong>`VLESS-Reality`（无需自备证书的现代抗探测 TCP 方案）</strong> 以及 <strong>`Hysteria 2`（基于 QUIC 的弱网高丢包抗干扰方案）</strong> 并列在协议清单中，意味着只要后台订阅确实同时下发三类节点，用户在本地出现跨网丢包时，就能根据宽带特性在三套协议之间切换排障。

---

## 二、8 档完整套餐精算与 9 折优惠码推演

一翻云在 `data/plans.json` 中收录了 <strong>8 档结构化套餐</strong>（4 档月付、1 档年付小包、3 档一次性不限时包）。以下按官方标称原价（未折前）与资料记载的 `1FLYYUN` 9 折后参考价分别核算每百 GB 成本（9 折是否适用于年付及不限时包需以结算页实际校验为准）：

| 套餐名称 | 计费周期 | 原价标价 | 流量额度与重置方式 | 原价每 100GB | 若按 9 折参考每 100GB | 定位与性价比批注 |
|---|---|---:|---|---:|---:|---|
| <strong>轻享版</strong> | 月付 | ¥20.00 | 150GB（每月重置） | <strong>¥13.33</strong> | 约 ¥12.00 | 20 元档给到 150GB，与唯兔云普通版几乎同档位 |
| <strong>舒享版</strong> | 月付 | ¥35.00 | 350GB（每月重置） | <strong>¥10.00</strong> | 约 ¥9.00 | <strong>中度甜点档</strong>：¥35 拿到 350GB，直接跨进十元内单价 |
| <strong>尊享版</strong> | 月付 | ¥55.00 | 600GB（每月重置） | <strong>¥9.17</strong> | 约 ¥8.25 | 对比 U1S1 ¥100/700G 与微风 ¥57/500G，纸面优势突出 |
| <strong>极致版</strong> | 月付 | ¥95.00 | 1.2TB（1228.8GB，每月重置） | <strong>¥7.73</strong> | 约 ¥6.96 | 百元以内给到 1.2TB，重度下载与团队并发的高容积档 |
| <strong>98¥·年付小包</strong> | 年付 | ¥98.00 | 60GB/月（年共 720GB） | <strong>¥13.61</strong> | 约 ¥12.25 | 折合月均 ¥8.17，对标光速云 ¥99/69G 与 U1S1 ¥96/60G |
| <strong>轻享版·不限时包</strong> | 一次性 | ¥100.00 | 100GB（总流量不重置） | <strong>¥100.00</strong> | 约 ¥90.00 | <code>limited</code>，起步应急包 |
| <strong>舒享版·不限时包</strong> | 一次性 | ¥200.00 | 250GB（总流量不重置） | <strong>¥80.00</strong> | 约 ¥72.00 | <code>limited</code>，比唯兔云 200G/¥160 多给 50GB 同单价 |
| <strong>尊享版·不限时包</strong> | 一次性 | ¥400.00 | 500GB（总流量不重置） | <strong>¥80.00</strong> | 约 ¥72.00 | <code>limited</code>，500G 档单价高于唯兔云 500G/¥340（¥68/100G） |

### 价格阶梯核查重点

在纸面单价上，一翻云的月付中高端梯度（舒享版 ¥35/350GB、尊享版 ¥55/600GB、极致版 ¥95/1.2TB）明显低于许多商业榜专线机场（例如 [微风网络](/reviews/breezenet/) 500GB 为 ¥57、[无忧链接](/reviews/wuyou/) 500GB 为 ¥77）。但精明消费者看到高性价比报价时必须同步追问一句：<strong>“低单价后面有没有隐藏 2x/3x 高倍率住宅 IP 节点？”</strong> 由于一翻云的 `trafficMultiplier` 当前为 `null`，若您冲着“原生住宅 IP”节点使用，务必先买一档 ¥20 轻享版（配合 `1FLYYUN` 验证折扣）实测扣流比例，切勿在未核实倍率前一次购入 ¥400 不限时大包或年付套餐。

---

## 三、性能实证时间窗边界：00:21 凌晨截图 vs 10/19 非晚高峰记录

### 1. `2026-10-19` 五地区非晚高峰文字记录

<PerformanceMonitoringChart brand-slug="yifanyun" />

在 `data/performance.json` 收录的 `2026-10-19` 用户整理五地区文字表（`non_peak_hours` 非晚高峰，`user_supplied`）中，一翻云录得：
- <strong>香港地区</strong>：延迟 `23ms`，下载 `477Mbps`；
- <strong>新加坡地区</strong>：延迟 `42ms`，下载 `390Mbps`；
- <strong>台湾地区</strong>：延迟 `40ms`，下载 `117Mbps`；
- <strong>日本地区</strong>：延迟 `53ms`，下载 `136Mbps`；
- <strong>美国地区</strong>：延迟 `180ms`，下载 `20Mbps`。

这组数据展示出标准的近港/新高速（~400–480Mbps）、台/日百兆（117–136Mbps）、美线高延迟低吞吐（180ms / 20Mbps）梯次，但因为缺少原始测试截图和宽带/线程说明，只做非高峰历史参考。

### 2. `2026-08-11 00:21:30 CST` 凌晨低谷原始截图（`ev-yifanyun-0811`）

<EvidenceLightbox brand-slug="yifanyun" />

打开证据灯箱核对 `一翻云-节点测速实测.png`（SHA-256 `42A1F26E0E4E548D98A033DC3E757588CCD39EF7649C3995FC1583812126DE0D`）：
- <strong>时间窗口严正警告（`00:21:30 CST` 凌晨低谷）</strong>：在 `batch-2026-08-11` 全部 16 张原图里，一翻云（`00:21:30`）与星岛梦（`01:48:13`）排在时间轴最前端的<strong>深夜凌晨窗口</strong>。午夜 12 点半国际出口带宽极其宽松，此时在珠海联通 `5Gbps` `MAI-TEST-BOT` 上跑出良好结果，<strong>完全无法用来验证一翻云对外宣传的“晚高峰 0 丢包”或“单节点 2Gbps 扛并发能力”</strong>。
- <strong>测试协议细节</strong>：原图实际测试协议显示为 `Shadowsocks`，未能同时呈现 `Hysteria 2` 与 `VLESS-Reality` 在同一环境下的吞吐对比；图内保留了完整节点延迟、吞吐和 UDP/NAT 状态，未做裁切美化。

---

## 四、客户端适配边界与 AI/流媒体限制

<NetworkPathObservatory title="一翻云 IEPL + 原生住宅 IP（官方）参考架构（含三协议理论分流）" route-kind="IEPL物理专线" upstream-note="公开三协议为 Hysteria 2 / VLESS-Reality / Shadowsocks；8/11 实测图跑 Shadowsocks，第三方订阅政策待后台核实" />

### 1. 订阅政策未知与“三协议客户端内核”匹配要点

- <strong>订阅与客户端政策</strong>：资料未明确当前第三方订阅开放政策，不可默认归入Clash兼容。
- <strong>兼容矩阵与内核提醒</strong>：在 `data/compatibility.json` 中，一翻云全部客户端字段暂标为 `unknown`。若您注册登录后确认后台提供标准 Clash / 通用订阅链接，请特别注意客户端内核版本：老旧的 Clash for Windows 原版内核并不原生支持 `Hysteria 2` 与 `VLESS-Reality`，务必使用支持 Mihomo（Clash.Meta）或 `sing-box` 的现代开源工具——桌面端首选 [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/) 或 [v2rayN](/clients/v2rayn/)；iOS 选 [Shadowrocket](/clients/shadowrocket/)、[Stash](/clients/stash/) 或 [Quantumult X](/clients/quantumult-x/)（Shadowrocket 对 Hysteria 2 与 Reality 支持度更全）；Android 选 [FlClash](/clients/flclash/)、[Clash Meta for Android](/clients/clash-meta-for-android/) 或 [v2rayNG](/clients/v2rayng/)；软路由则优先使用 [OpenClash](/clients/openclash/)（切换 Meta 内核）、[Nikki](/clients/nikki/) 或 [PassWall2](/clients/passwall2/)。

### 2. AI 与流媒体可用性边界

<ServiceAvailabilityMatrix brand-slug="yifanyun" />

尽管品牌方在路线描述中提及“原生住宅 IP”，但依据机场塔可审计证据规则，在未看到独立逐节点实拍解锁图前，一翻云的 ChatGPT、Claude、Netflix、Disney+、YouTube、TikTok、HBO Max 与 Spotify 一律严谨标注为 `vendor_reported`，而 <strong>Gemini 依然标为 `conditional`（视节点而定）</strong>。

---

## 五、适用人群与进场实测建议

1. <strong>推荐考虑一翻云的用户</strong>：处于复杂校园网/移动弱网环境、明确需要借助 `Hysteria 2` 或 `VLESS-Reality` 抗丢包/抗探测的中高流量用户（¥35/350GB 舒享版与 ¥55/600GB 尊享版配合 `1FLYYUN` 9 折在纸面性价比上极具吸引力），且愿意在买前先注册核实第三方订阅出口。
2. <strong>需要谨慎的用户</strong>：非得依赖官方傻瓜客户端的新手（目前未确认有专属 App），或者要求购买前必须先看到 20:00–23:00 晚高峰原始测速截图的用户（可优先对比拥有晚高峰实图的 [极连云](/reviews/jilianyun/)、[U1S1](/reviews/u1s1/) 或 [无忧链接](/reviews/wuyou/)）。
3. <strong>进场 4 步实操</strong>：① 注册进面板检查是否支持直接复制 Clash/Shadowrocket/VLESS 订阅链接；② 首月先买 `¥20` 轻享版（输入优惠码 `1FLYYUN` 验证 9 折）或 `¥35` 舒享版；③ 在本地宽带 `20:30–22:30` 晚高峰对比测试 Shadowsocks、VLESS-Reality 与 Hysteria 2 三种协议的实际丢包与稳定性；④ 查验所谓的“住宅 IP”节点是 `1x` 还是高倍率计费，以及 Gemini/ChatGPT 真实可用节点比例。

## 完整档案与对照工具

- [查看 一翻云 完整结构化档案与套餐明细表](/brands/yifanyun/)
- [前往 第三方代理客户端兼容性百科](/clients/)
- [进入四品牌横向对比工具](/tools/#brand-compare)

<AffiliateCta
  brand-name="一翻云"
  brand-slug="yifanyun"
  register-url="https://guangs.1flyunaff.cc/#/register?code=Yr7FhB7r"
  :coupons="['1FLYYUN']"
  review-url="/reviews/yifanyun/"
  note=""
/>

<FaqAccordion :items="[
  { q: '一翻云在机场塔 13 家商业推荐榜里吗？支持哪些传输协议？', a: '不在 13 家商业推荐榜内。一翻云（总库第 20 号）属于非顶部在档独立评测品牌（active_record），资料记载 2025 年起运营。它的技术突出点在于同时在品牌档案中写明了 Hysteria 2、VLESS-Reality 与 Shadowsocks 三种主流协议可选，并标称 IEPL 物理专线、原生住宅 IP（官方宣称）、单节点 2Gbps 带宽及不限设备数量。' },
  { q: '一翻云宣传的“晚高峰 0 丢包”在机场塔已经实测证实了吗？', a: '尚未证实。站内收录的一翻云原始截图 ev-yifanyun-0811 拍摄于 2026-08-11 00:21:30 CST（午夜凌晨低谷时段），而 2026-10-19 五地区文字表（香港 23ms / 477Mbps）也明确标为 non_peak_hours（非晚高峰）。在缺少 20:00–23:00 CST 晚高峰时间窗实测截图前，机场塔不将“晚高峰 0 丢包”等宣传语升级为实测结论。' },
  { q: '一翻云 8 档套餐的性价比如何？使用优惠码 1FLYYUN 后怎么算成本？', a: '按官方原价计算，一翻云月付梯队在同级 IEPL 品牌中极具竞争力：轻享版 ¥20/150GB（¥13.33/100GB）、舒享版 ¥35/350GB（¥10.00/100GB）、尊享版 ¥55/600GB（¥9.17/100GB）、极致版 ¥95/1.2TB（1228.8GB，低至 ¥7.73/100GB），且档案明确记录优惠码 1FLYYUN 可享 9 折（具体适用套餐以结算页为准）；另有 ¥98/年（60GB/月）年付小包及 ¥100/100GB 起的三档不限时包。' },
  { q: '一翻云支持 Clash Verge Rev、Shadowrocket 或 Hysteria 2 客户端吗？', a: '兼容性尚需付款前在面板核实。虽然一翻云档案明确列出了 Hysteria 2、VLESS-Reality 与 Shadowsocks 三协议，且 8/11 MAI-TEST-BOT 成功跑测了 Shadowsocks 节点，但基础档案中 hasProprietaryClient 与 supportsThirdPartySub 均为 null（未明确写清第三方订阅开放政策），兼容矩阵保守标为 unknown。若准备用 Hysteria 2 或 VLESS-Reality，请确保使用 Clash Verge Rev（Mihomo 内核）、FlClash、v2rayN 或 Shadowrocket 最新稳定版，并在买前确认后台订阅导出功能。' },
  { q: '一翻云宣称配备“原生住宅 IP”，是否意味着 ChatGPT 和 Gemini 全节点 100% 解锁？', a: '不等于逐节点 100% 实拍保证。在 data/availability.json 中，一翻云的 ChatGPT、Claude 与流媒体均处于 vendor_reported（品牌资料记载支持），而 Gemini 仍谨慎标为 conditional（视节点而定），说明不同落地节点在风控表现上仍有差异，且尚缺机场塔独立逐节点解锁截图。' }
]" />
