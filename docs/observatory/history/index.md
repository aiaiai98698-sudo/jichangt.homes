---
title: 历史测速档案库：跨批次时间轴与工具分类｜机场塔
shortTitle: 历史测速档案库
description: 深度梳理机场塔四批次历史测速档案库（2026-07-18/19、2026-08-11 16机场、2026-08-19 光速云 MiaoKo、2026-10-19 五地区文字表），拆解 MAI-TEST-BOT 与 MiaoKo/喵速后端参数、SHA-256 哈希校验与跨批次读表规范。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 机场塔历史测速档案库一共包含哪四个批次，数据来源有什么区别？
    a: 一共包含四个独立批次：第一批为 2026-07-18/19 补充实测（3 张珠海联通 9Gbps 50 节点 Vless 截图，含无忧链接双晚高峰图与微风网络图，标为 measured）；第二批为 2026-08-11 16 机场同日快照（14 家 MAI-TEST-BOT 5Gbps SS 与 2 家喵速 9Gbps VLESS，整包 SHA-256 可校验）；第三批为文件修改时间 2026-08-19 的光速云 5 张 MiaoKo 图（无打印时间戳，标为 user_supplied）；第四批为 2026-10-19 的 85 条非晚高峰文字记录（无截图，标为 user_supplied）。
  - q: 为什么在 2026-08-11 同一批次里，快狸与宇宙云使用了和其他 14 家不同的测速工具？
    a: 在 2026-08-11 原始资料包中，一翻云、星岛梦、飞猫云、二猫云、唯兔云、光速云、光年梯、可信云、速界、全球云、灵猫网络、SOGO云、U1S1、极连云等 14 家均运行 MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 32线程 Shadowsocks）；而快狸（19:52:22）与宇宙云（21:04:24）则运行主端 4.3.3 (696) / 喵速 4.7.0 (A11-32)（珠海联通 9Gbps VLESS）。两者后端出口带宽差近一倍且协议不同，绝不能直接按平均速度排先后。
  - q: 可信云在 2026-08-11 批次中被标为 review-required 的具体原因是什么？
    a: 可信云原始截图（ev-kexinyun-0811）底部只清晰打印了时分秒（15:32:35 CST），但完整年月日被截断或未清晰显现。其 2026-08-11 日期是通过同批次资料归档打包时间反推得出的（dateConfidence 记为 date-inferred-from-batch-time-visible-in-image），并在风险事件台账 evt-009 中专项登记为 review-required，提醒读者发布与引用前需人工复核。
  - q: 为什么宇宙云已经归档为 historical，但它的 21:04 晚高峰测速图依然被保留在档案库？
    a: 机场塔执行“历史证据只读留存、不篡改删除”原则。宇宙云现存资料仅保留 ¥96/年起步记录与 2026-08-11 21:04:24 CST 晚高峰测速图，因月流量与完整在售套餐无法核实而归入 historical 历史归档（与灵动云、浪网、边缘节点并列四家历史品牌），但该张截图在 2026-08-11 晚高峰时间窗口内的客观技术观测记录仍然有效保留。
  - q: 2026-10-19 的 85 条五地区文字测速表中，为什么隐形人全部显示为 None（缺失）？
    a: 该批次文字记录覆盖 17 个品牌在非晚高峰时段下的香港、台湾、新加坡、日本、美国五地区延迟与下载参考值。其中隐形人（invisible）在原整理资料中五个地区均未提供延迟与下载数值，机场塔严格遵守“缺失不补填”原则，将其全部记录为 null/None（对应图表组件显示“不生成虚构速度条”），因此实际含数值样本为 16 个品牌共 80 条记录。
  - q: 普通用户在阅读历史测速档案库时，如何快速判断一张图能不能当作购买依据？
    a: 遵守四步读表规范：一看底部工具版本、后端带宽与线程数（如 5Gbps vs 9Gbps vs 2Gbps）；二看图内打印时间戳是否落在 20:00–23:00 CST 晚高峰；三看是否诚实保留了 0.00B、KB 级极慢节点与送中(CN) 异常；四看图下方的 SHA-256 与 reviewStatus 备注。同时切记历史图片仅代表测试当天切片，正式长周期续费前需配合本地月付实测。
---

# 历史测速档案库：跨批次时间轴与工具分类

> <strong>观测核心（Answer-First）</strong>：机场塔（<code>jichangt.homes</code>）历史测速档案库当前共收录 <strong>24 张未改动原始截图</strong>与 <strong>85 条五地区纯文字参考记录</strong>，严格横跨 <strong>2026-07-18/19</strong>、<strong>2026-08-11</strong>、<strong>2026-08-19</strong> 与 <strong>2026-10-19</strong> 四个独立批次。所有图片均按原文件生成属性、SHA-256 哈希、测试工具版本、后端带宽与时段置信度分轨建档，<strong>绝不涂改图内异常数字，亦绝不将不同工具、不同线程、不同带宽后端的测速结果揉成一张伪排名总榜</strong>。

<HistoricalMeasurementChart />

---

## 一、四批次历史时间轴与证据架构全景

在代理评测行业，最大的信息污染源之一是“去时间化、去环境化的历史图搬运”——把半年前的闲时高速截图、不同测试机房的截图混贴在同一页面，诱导读者产生横向可比的错觉。为了从制度上杜绝这种误导，机场塔 `test-sessions.json` 与 `evidence.json` 将四批次档案的物理边界逐一锁定：

| 批次编号（<code>batchId</code>） | 归档日期范围 | 样本数量与形态 | 工具栈与测试后端 | 数据状态与审核定级 | 档案库核心工程价值 |
|---|---|---|---|---|---|
| <strong>Batch 1：<code>batch-2026-07-18-19</code></strong> | <code>2026-07-18</code> 至 <code>2026-07-19</code> | <strong>3 张原始图</strong>（无忧链接×2、微风网络×1） | <code>主端 4.3.3 (696) / 喵速 4.7.0</code><br>珠海联通 <code>9Gbps 32线程</code> · 50 节点 <code>Vless</code> | <code>measured</code> / <code>review-required</code> | <strong>7 月高精度对照样本</strong>：含 21:40/21:47 晚高峰双图与台湾02 <code>0.00B</code>、SIN-02 <code>17.59KB</code>、HKG-01 <code>送中(CN)</code> 等真实故障 |
| <strong>Batch 2：<code>batch-2026-08-11</code></strong> | <code>2026-08-11</code>（00:21 至 22:46 CST） | <strong>16 张原始图</strong>（14 家 SS + 2 家 VLESS） | 14 家：<code>MAI-TEST-BOT 2.0.0-dev</code>（珠海联通 <code>5Gbps 32线程</code> SS）<br>2 家：<code>喵速 4.7.0 (A11-32)</code>（<code>9Gbps</code> VLESS） | <code>measured</code> / <code>review-required</code><br>整包 SHA-256 <code>22BBBCDF...</code> | <strong>跨品牌同日横向快照池</strong>：包含凌晨、白天、傍晚、晚高峰全时段，同时记录可信云缺年月日风险事件（<code>evt-009</code>） |
| <strong>Batch 3：<code>guangsuyun-miaoko-2026-08-19</code></strong> | 文件修改时间 <code>2026-08-19</code>（图内无时钟） | <strong>5 张原始图</strong>（光速云三网 62 节点 + 珠海 70 节点双图） | 3 张：<code>喵速 SC-2.3.1</code>（三省 <code>2Gbps 6线程</code> SS）<br>2 张：<code>喵速 4.7.0</code>（<code>[A14-1] 珠海联通 9Gbps</code> 32t/1t VLESS/AnyTLS） | <code>user_supplied</code> / <code>review-required</code><br><code>timeSlot: unknown</code> | <strong>三网跨省实证与深度解锁样本</strong>：唯一同源对比长沙电信、广西移动、河北联通的组图，暴露 1000ms+ 跨省 HTTPS 延迟与美国 02 <code>1.60KB</code> |
| <strong>Batch 4：<code>text-records-2026-10-19</code></strong> | <code>2026-10-19</code>（原文标注非晚高峰） | <strong>85 条纯文字记录</strong>（17 品牌 × 5 地区，隐形人为 <code>None</code>） | 用户整理汇总文字表（无对应截图、未注明客户端版本与运营商后端） | <code>user_supplied</code> / <code>review-required</code><br><code>timeSlot: non_peak_hours</code> | <strong>闲时物理延迟轮廓基线</strong>：量化香港/台湾/新加坡/日本/美国五地区典型延迟与单端下载梯度，不作晚高峰与排名裁定 |

---

## 二、工具后端深度对照：MAI-TEST-BOT vs MiaoKo（喵速）为何不可混排？

读懂历史档案库的第一道门槛，是理解测试软件本身的测量逻辑差异。站内 24 张截图并非出自同一个脚本，而是由两大主流测速生态生成：

### 1. 工具底层参数与指标口径全对比

| 技术对比项 | <code>MAI-TEST-BOT 2.0.0-dev</code> | <code>主端 4.3.3 (696) / 喵速 4.7.0</code> | <code>主端 4.3.3 (697) / 喵速 SC-2.3.1</code> |
|---|---|---|---|
| <strong>站内归属样本</strong> | 8/11 批次中的 14 张截图 | 7/18-19 批次 3 张 + 8/11 快狸/宇宙云 2 张 + 光速云 70 节点 2 张 | 光速云 62 节点三网对照 3 张 |
| <strong>测试后端接入带宽</strong> | <strong>珠海联通 5Gbps</strong>（理论极限 <code>625 MB/s</code>） | <strong>珠海联通 9Gbps</strong>（理论极限 <code>1125 MB/s</code>） | <strong>三省分测 2Gbps</strong>（理论极限 <code>250 MB/s</code>） |
| <strong>并发线程模型</strong> | 32 线程高并发压测 | 测速用 <strong>32 线程</strong>（<code>A11-32</code> / <code>A14-1</code>）；解锁详测用 <strong>单线程</strong>（<code>[A14-1] 单线程</code>） | <strong>6 线程</strong>适中并发（更接近家用多标签浏览器与日常下载流） |
| <strong>实测呈现协议</strong> | 统一显示 <strong><code>Shadowsocks</code></strong> | 统一显示 <strong><code>VLESS</code></strong>（70 节点解锁图可见 <strong><code>AnyTLS</code></strong>） | 统一显示 <strong><code>Shadowsocks</code></strong> |
| <strong>延迟指标拆分</strong> | 基础节点延迟字段 | 明确拆分为 <strong><code>TLS RTT</code>（握手往返）</strong> 与 <strong><code>HTTPS Ping</code>（网页首包）</strong> | 明确拆分为 <strong><code>TLS RTT</code></strong> 与 <strong><code>HTTPS Ping</code></strong> |
| <strong>特色诊断字段</strong> | <strong>逐节点输出 <code>UDP / NAT</code> 类型</strong>（<code>FullCone</code> / <code>RestrictedCone</code> / <code>Unknown</code>） | <strong>逐节点流媒体/AI 检测格</strong>（YouTube、Netflix、Disney+、TikTok、Abema、巴哈姆特等） | <strong>兼顾延迟、6线程均速与 OpenAI / Gemini / Disney+ 基础解锁</strong> |

### 2. 三条跨后端工程换算红线

1. <strong>带宽瓶颈天花板不可跨越</strong>：在 <code>2Gbps 6线程</code> 环境下，哪怕节点自身拥有 10Gbps 容量，单个测速端物理上限也只有 <code>250 MB/s</code>，叠加 6 线程 TCP 窗口约束后，实测均值大多落在 <code>18–53 MB/s</code>；而在 <code>9Gbps 32线程</code> 机房端，同一品牌的香港集群均速直接起跳至 <code>375–554 MB/s</code>。把 <code>9Gbps</code> 跑出来的 <code>400 MB/s</code> 去碾压 <code>2Gbps</code> 跑出来的 <code>40 MB/s</code>，本质上是拿机器网卡规格比机场，完全背离工程实事求是。
2. <strong>协议差异改变单机负载分布</strong>：<code>Shadowsocks</code> 依赖 AEAD 流加密（如 AES-GCM 或 ChaCha20），在 32 线程高频加解密下对测试端与落地端 CPU 都有持续消耗；而 <code>VLESS</code> 本身无冗余二次加密（直接复用外层 TLS 通道），在 9Gbps 32 线程压测环境下往往更容易跑出更高的峰值数字。这也是 <code>batch-2026-08-11</code> 中必须将快狸与宇宙云单列标注“喵速 9Gbps VLESS”的技术根源。
3. <strong>单线程解锁与 32 线程测速目的截然相反</strong>：吞吐压测需要多流并发去探测专线出口总容量；而流媒体/AI 解锁检测必须降回 <strong>单线程</strong>（如 <code>[A14-1] 珠海联通 9Gbps 单线程</code>），否则 32 个并发探测包同时打向流媒体风控网关，极易触发 429 限流从而导致大批假阴性报错。

---

## 三、四批次全量样本逐批盘点与异常审计

### 1. 第一批：`batch-2026-07-18-19`（3 张高分辨率 Vless 补充实测）

这 3 张图是研究晚高峰与流媒体真实异常的最核心基准样本，全部采用 <code>主端 4.3.3 (696) / 喵速 4.7.0</code> 在珠海联通 9Gbps 32线程下测试 50 个节点：
- <strong>微风网络（<code>ev-breezenet-0719</code>，<code>2026-07-19 18:38:20 CST</code>）</strong>：处于晚高峰爬坡前夕（<code>evening_pre_peak</code>）。原始分辨率高达 <code>2091×3192</code>，香港 01–15 节点均值 <code>468.91–546.20 MB/s</code>（峰值 <code>570–619 MB/s</code>，TLS RTT <code>97–211 ms</code>，HTTPS <code>490–1172 ms</code>），美国 10 个节点均值 <code>9.90–21.03 MB/s</code>。但同时完整暴露了两个关键异常：<strong><code>台湾02</code> 平均速度为 <code>0.00 B/s</code>（TLS RTT 213ms / HTTPS 1453ms 典型假在线故障）</strong>，以及 <strong><code>日本05</code> 仅 <code>8.00 KB/s</code></strong>。
- <strong>无忧链接测速图（<code>ev-wuyou-0718-speed</code>，<code>2026-07-18 21:40:48 CST</code>）</strong>：明确落入 <strong>认证晚高峰（<code>peak_hours</code>）</strong>。在晚间 21:40 负载下，香港 15 个节点仍保持 <code>392.62–554.59 MB/s</code>（TLS RTT <code>100–130 ms</code>，HTTPS <code>494–807 ms</code>），美国 LAX 节点维持 <code>12.13–18.13 MB/s</code>，但 <strong>新加坡 <code>SIN-02</code> 发生单点崩塌，平均速度跌至 <code>17.59 KB/s</code>（TLS RTT 123ms / HTTPS 1631ms）</strong>。
- <strong>无忧链接解锁图（<code>ev-wuyou-0718-unlock</code>，<code>2026-07-18 21:47:23 CST</code>）</strong>：同样在 <strong>认证晚高峰</strong> 拍摄，覆盖 50 个节点的 YouTube / Netflix / Disney+ 御三家验证。大多数港/台/新/日/美节点正常解锁，但 <strong>香港 <code>HKG-01</code> 实测 YouTube 显示 <code>送中(CN)</code></strong>，打破了“热门品牌绝对零送中”的幻想。

### 2. 第二批：`batch-2026-08-11`（16 机场同批原始归档包逐条清单）

该批次是机场塔规模最大的同日横比档案库，整个归档压缩包具备可追溯 SHA-256 校验码（<code>22BBBCDF4AE9F2D82DADAD9EFCBB55DBFEE6681720B0032EB31BB92C66F0D9D4</code>）。下表按测试时刻从凌晨到深夜顺序完整列出全部 16 家，帮助研究者一眼识破时间跨度差异：

| 序号 | 品牌名称（与推荐状态） | 打印时刻（CST） | 时段归类（<code>timeSlot</code>） | 工具与测试后端 | 审计备注与特殊状态 |
|---|---|---|---|---|---|
| 01 | 一翻云（在档非顶部） | <code>00:21:30</code> | <code>early_morning</code>（凌晨） | <code>MAI-TEST-BOT 2.0.0-dev</code> · 5Gbps SS | 跨夜低负载样本，不可外推晚高峰 |
| 02 | 星岛梦（TOP 06） | <code>01:48:13</code> | <code>early_morning</code>（凌晨） | <code>MAI-TEST-BOT 2.0.0-dev</code> · 5Gbps SS | 凌晨两点闲时切片，含 UDP/NAT 字段 |
| 03 | 飞猫云（TOP 03） | <code>08:52:30</code> | <code>daytime_or_evening</code>（早间） | <code>MAI-TEST-BOT 2.0.0-dev</code> · 5Gbps SS | 上班早间时段快照 |
| 04 | 二猫云（在档非顶部） | <code>10:45:27</code> | <code>daytime_or_evening</code>（上午） | <code>MAI-TEST-BOT 2.0.0-dev</code> · 5Gbps SS | 上午白天时段快照 |
| 05 | 唯兔云（TOP 11） | <code>13:55:08</code> | <code>daytime_or_evening</code>（午后） | <code>MAI-TEST-BOT 2.0.0-dev</code> · 5Gbps SS | 午后白天时段快照 |
| 06 | 光速云（<strong>TOP 01 主推</strong>） | <code>14:32:56</code> | <code>daytime_or_evening</code>（午后） | <code>MAI-TEST-BOT 2.0.0-dev</code> · 5Gbps SS | 图内完整时间锚点；非晚高峰 |
| 07 | 光年梯（TOP 12） | <code>14:38:04</code> | <code>daytime_or_evening</code>（午后） | <code>MAI-TEST-BOT 2.0.0-dev</code> · 5Gbps SS | 午后白天时段快照 |
| 08 | <strong>可信云</strong>（在档非顶部） | <code>15:32:35</code> | <code>daytime_or_evening</code>（午后） | <code>MAI-TEST-BOT 2.0.0-dev</code> · 5Gbps SS | <strong>底部缺年月日（<code>evt-009</code> 标 <code>review-required</code>）</strong> |
| 09 | 速界（TOP 08） | <code>15:39:36</code> | <code>daytime_or_evening</code>（午后） | <code>MAI-TEST-BOT 2.0.0-dev</code> · 5Gbps SS | 午后白天时段快照 |
| 10 | 全球云（在档非顶部） | <code>15:50:43</code> | <code>daytime_or_evening</code>（午后） | <code>MAI-TEST-BOT 2.0.0-dev</code> · 5Gbps SS | 午后白天时段快照 |
| 11 | 灵猫网络（在档非顶部） | <code>18:45:40</code> | <code>daytime_or_evening</code>（傍晚） | <code>MAI-TEST-BOT 2.0.0-dev</code> · 5Gbps SS | 接近晚间爬坡阶段 |
| 12 | SOGO云（在档非顶部） | <code>18:57:59</code> | <code>daytime_or_evening</code>（傍晚） | <code>MAI-TEST-BOT 2.0.0-dev</code> · 5Gbps SS | 接近晚间爬坡阶段 |
| 13 | 快狸（TOP 13） | <code>19:52:22</code> | <code>daytime_or_evening</code>（峰前） | <code>喵速 4.7.0 (A11-32)</code> · <strong>9Gbps VLESS</strong> | 距 20:00 晚高峰仅差 7 分半，协议切换为 VLESS |
| 14 | <strong>宇宙云</strong>（<strong><code>historical</code> 归档</strong>） | <code>21:04:24</code> | <strong><code>peak_hours</code>（晚高峰）</strong> | <code>喵速 4.7.0 (A11-32)</code> · <strong>9Gbps VLESS</strong> | <strong>站内四家历史品牌之一</strong>，缺完整月流量与在售核验 |
| 15 | <strong>U1S1</strong>（TOP 10） | <code>22:33:29</code> | <strong><code>peak_hours</code>（晚高峰）</strong> | <code>MAI-TEST-BOT 2.0.0-dev</code> · 5Gbps SS | 硬核晚高峰 5Gbps Shadowsocks 样本 |
| 16 | <strong>极连云</strong>（TOP 07） | <code>22:46:50</code> | <strong><code>peak_hours</code>（晚高峰）</strong> | <code>MAI-TEST-BOT 2.0.0-dev</code> · 5Gbps SS | 硬核晚高峰 5Gbps Shadowsocks 样本 |

从这张清单可以清楚看出：即便在“同一天（2026-08-11）”测完的 16 张图，测试时段也横跨了 <code>00:21</code> 到 <code>22:46</code> 长达 22.5 个小时。把凌晨 <code>00:21</code> 的一翻云和晚上 <code>22:46</code> 的极连云放在同一张柱状图里“谁数字大谁第一”，是对测试科学性的彻底破坏。

### 3. 第三批：`guangsuyun-miaoko-2026-08-19`（5 张光速云无印时补充图）

该批 5 张截图以“文件修改时间 2026-08-19”归档，包含三张 62 节点三网 2Gbps 6线程 Shadowsocks 图（长沙电信 <code>20–31ms</code> TLS RTT / <code>81–111ms</code> HTTPS / <code>35.35–42.57 MB/s</code>；广西移动新加坡 <code>50.13–53.12 MB/s</code> 但德国01仅 <code>43.08 KB/s</code>；河北联通香港 TLS RTT <code>53–102ms</code> 且 HTTPS 延迟高达 <code>210–1347ms</code>、多节点破千毫秒）以及两张珠海联通 9Gbps 70 节点 VLESS/AnyTLS 图（32 线程测速香港 <code>375.35–424.21 MB/s</code> 但美国02仅 <code>1.60 KB/s</code>；单线程解锁暴露新加坡与台湾 YouTube 几乎全 <code>送中(CN)</code>、香港 TikTok 多失败）。由于图内未打印时钟，全部严守 <code>user_supplied</code> 与 <code>unknown</code> 时段定位。详尽剖析请参阅 [光速云三源性能档案](/observatory/guangsuyun/)。

### 4. 第四批：`text-records-2026-10-19`（85 条五地区非晚高峰文字记录）

这组档案共收录 17 个品牌在非晚高峰时段下的香港、台湾、新加坡、日本、美国五地区延迟与下载参考值（共 <code>17 × 5 = 85</code> 条）。其中商业推荐第 9 位的<strong>隐形人（<code>invisible</code>）</strong>在原始整理表里五个地区全部为空白，因此站点严格记为 <code>null / None</code>（5 条）；其余 16 个品牌（光速云、暮光加速、飞猫云、微风网络、星岛梦、U1S1、唯兔云、小明 Cloud、二猫云、无忧链接、Firefly、灵猫网络、一翻云、SOGO云、闪跃、全球云）共构成 80 条具体参考数值：
- <strong>香港</strong>：<code>21–27 ms</code> / <code>429–548 Mbps</code>（仅小明 Cloud 为 429 Mbps，其余 15 家集中于 477–548 Mbps）；
- <strong>台湾</strong>：<code>31–41 ms</code> / <code>100–135 Mbps</code>；
- <strong>新加坡</strong>：<code>36–46 ms</code> / <code>287–445 Mbps</code>；
- <strong>日本</strong>：<code>53–67 ms</code> / <code>105–150 Mbps</code>；
- <strong>美国</strong>：<code>123–180 ms</code> / <code>12–30 Mbps</code>。

值得注意的是：商业推荐 13 家中的<strong>大佬云、极连云、速界、光年梯、快狸</strong>并不在这 17 个文字记录品牌中（隐形人则是记录存在但数值为 <code>None</code>）；而<strong>暮光加速、Firefly、闪跃</strong>虽然出现在 10/19 文字表中，却缺少 7 月或 8 月的原始测速截图证据。交叉查验这些覆盖缺口，可以避免读者只凭文字表就误判品牌全貌。

---

## 四、档案库读表五步法与消费者防踩坑清单

面对四批次、两种核心工具、三种后端带宽与五种时段分类的历史数据，普通用户按照以下五个步骤读表，可以在三分钟内过滤掉 90% 的评测噪音：

1. <strong>先查“四有特征”再看速度数字</strong>：打开任意一张截图，先核对左上/底部的四项元素——有没有写明工具版本（<code>MAI-TEST-BOT</code> 或 <code>喵速</code>）、有没有写明后端带宽与线程（<code>2Gbps 6线程</code> vs <code>5Gbps 32线程</code> vs <code>9Gbps 32线程</code>）、有没有完整打印年月日时分秒（<code>CST</code>）、有没有保留 <code>0.00B</code> 或失败行。缺一项就先打折看待。
2. <strong>跨批次比对必须“同轴对齐”</strong>：想比较 U1S1 和极连云的晚高峰承压表现，因为两者同属 <code>batch-2026-08-11</code>、同为 <code>MAI-TEST-BOT 2.0.0-dev</code> 珠海联通 <code>5Gbps 32线程</code> Shadowsocks、且同处于 <code>22:33–22:46 CST</code> 晚高峰，才具备极高的横向可比性；而拿 10/19 文字表去比 8/19 MiaoKo 图，则属于跨轴混比。
3. <strong>警惕“品牌历史状态变更”与价格冲突台账</strong>：历史测速图拍得好，不代表今天还在以原价原规稳定在售。例如站内归档的四家历史品牌（宇宙云、灵动云、浪网、边缘节点），虽然宇宙云保留了 8/11 晚高峰图，但它已因缺失月流量与在售套餐核验归为 <code>historical</code>；同样，参考微风网络 7/19 截图时，也要同步留意台账 <code>evt-005</code> 记录的旧摘要 7 元与详细表 137 元年付/27 元月付差异。
4. <strong>将“未覆盖品牌”自动纳入首月月付重点核验名单</strong>：对于缺少原始截图（如暮光加速、大佬云、隐形人、Firefly、闪跃）或缺少晚高峰截图（如光速云、飞猫云、星岛梦等）的品牌，并不是否定其线路质量，而是要求消费者在决策时把“按月小额试错”作为强制前置动作。
5. <strong>利用 SHA-256 只读凭证防止二次传播篡改</strong>：如果你在第三方群聊看到有人转贴机场塔归档的图片，可以直接进入 [事实与原始证据中心](/evidence/) 对照原图的分辨率与 SHA-256 哈希前 12 位，确认没有被人为 PS 抹除底部日期或故障行。

---

## 延伸阅读与工具直达
- [返回性能观测中心](/observatory/)
- [光速云三源性能档案（62/70 节点与跨网深度拆解）](/observatory/guangsuyun/)
- [晚高峰（20:00–23:00 CST）性能专项研究](/observatory/peak-hours/)
- [打开历史性能截图查询工具](/tools/#history-query)
- [浏览全部 24 张未改动原图证据](/evidence/)

<FaqAccordion :items="[
  { q: '机场塔历史测速档案库一共包含哪四个批次，数据来源有什么区别？', a: '一共包含四个独立批次：第一批为 2026-07-18/19 补充实测（3 张珠海联通 9Gbps 50 节点 Vless 截图，含无忧链接双晚高峰图与微风网络图，标为 measured）；第二批为 2026-08-11 16 机场同日快照（14 家 MAI-TEST-BOT 5Gbps SS 与 2 家喵速 9Gbps VLESS，整包 SHA-256 可校验）；第三批为文件修改时间 2026-08-19 的光速云 5 张 MiaoKo 图（无打印时间戳，标为 user_supplied）；第四批为 2026-10-19 的 85 条非晚高峰文字记录（无截图，标为 user_supplied）。' },
  { q: '为什么在 2026-08-11 同一批次里，快狸与宇宙云使用了和其他 14 家不同的测速工具？', a: '在 2026-08-11 原始资料包中，一翻云、星岛梦、飞猫云、二猫云、唯兔云、光速云、光年梯、可信云、速界、全球云、灵猫网络、SOGO云、U1S1、极连云等 14 家均运行 MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 32线程 Shadowsocks）；而快狸（19:52:22）与宇宙云（21:04:24）则运行主端 4.3.3 (696) / 喵速 4.7.0 (A11-32)（珠海联通 9Gbps VLESS）。两者后端出口带宽差近一倍且协议不同，绝不能直接按平均速度排先后。' },
  { q: '可信云在 2026-08-11 批次中被标为 review-required 的具体原因是什么？', a: '可信云原始截图（ev-kexinyun-0811）底部只清晰打印了时分秒（15:32:35 CST），但完整年月日被截断或未清晰显现。其 2026-08-11 日期是通过同批次资料归档打包时间反推得出的（dateConfidence 记为 date-inferred-from-batch-time-visible-in-image），并在风险事件台账 evt-009 中专项登记为 review-required，提醒读者发布与引用前需人工复核。' },
  { q: '为什么宇宙云已经归档为 historical，但它的 21:04 晚高峰测速图依然被保留在档案库？', a: '机场塔执行“历史证据只读留存、不篡改删除”原则。宇宙云现存资料仅保留 ¥96/年起步记录与 2026-08-11 21:04:24 CST 晚高峰测速图，因月流量与完整在售套餐无法核实而归入 historical 历史归档（与灵动云、浪网、边缘节点并列四家历史品牌），但该张截图在 2026-08-11 晚高峰时间窗口内的客观技术观测记录仍然有效保留。' },
  { q: '2026-10-19 的 85 条五地区文字测速表中，为什么隐形人全部显示为 None（缺失）？', a: '该批次文字记录覆盖 17 个品牌在非晚高峰时段下的香港、台湾、新加坡、日本、美国五地区延迟与下载参考值。其中隐形人（invisible）在原整理资料中五个地区均未提供延迟与下载数值，机场塔严格遵守“缺失不补填”原则，将其全部记录为 null/None（对应图表组件显示“不生成虚构速度条”），因此实际含数值样本为 16 个品牌共 80 条记录。' },
  { q: '普通用户在阅读历史测速档案库时，如何快速判断一张图能不能当作购买依据？', a: '遵守四步读表规范：一看底部工具版本、后端带宽与线程数（如 5Gbps vs 9Gbps vs 2Gbps）；二看图内打印时间戳是否落在 20:00–23:00 CST 晚高峰；三看是否诚实保留了 0.00B、KB 级极慢节点与送中(CN) 异常；四看图下方的 SHA-256 与 reviewStatus 备注。同时切记历史图片仅代表测试当天切片，正式长周期续费前需配合本地月付实测。' }
]" />
