---
title: 事实与原始证据中心：24张测速与解锁原图档案｜机场塔
shortTitle: 事实证据中心
description: 机场塔事实与原始证据中心：逐批解剖 2026-08-11 16 机场批次、2026-07-18/19 补充批次、光速云 5 张 MiaoKo 图与 10/19 文字表，提供截图参数判读、SHA-256 校验与异常样本指南。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: CollectionPage
faqs:
  - q: 为什么页面列表显示的是 WebP 预览图，而下方又提供“查看未改动原图”与 SHA-256 校验值？
    a: 原始测速 PNG/JPG 文件单张通常达到 1.8MB 至 2.8MB，直接加载 24 张原图会大幅拖慢移动端与浏览器渲染性能。因此机场塔使用无裁切、保持原始比例的高清 WebP 作为列表预览图，同时在服务器原封不动托管未经任何编辑的原始 PNG/JPG 文件（/evidence/originals/），并公开每张原图的 SHA-256 哈希值供读者下载后自行核验字节一致性。
  - q: 为什么光速云 5 张 MiaoKo 截图的文件时间是 2026-08-19，却不能归类为“2026-08-19 晚高峰实测”？
    a: 因为文件系统的修改时间（mtime）只代表图片保存或转发的时间，并不等于节点测速实际发生的时间。这 5 张 MiaoKo 截图的底部均未打印具体测试时间戳，无法核实测试是否处于 20:00–23:00 CST 晚高峰窗口。依据机场塔方法论，它们必须严格标注为 user_supplied 与 review-required，时间段记为 unknown。
  - q: 为什么可信云在 2026-08-11 批次中被特别加上了日期复核提示？
    a: 在 Batch 1 的 16 张截图中，其余 15 张底部均清晰打印了完整的 2026-08-11 日期与精确到秒的测试时间；唯独可信云截图底部只可见 15:32:35 CST，完整的年月日未被清晰打印。机场塔虽依据来源压缩包将其暂归入 2026-08-11 批次，但在数据库中仍将 dateConfidence 标为 date-inferred-from-batch-time-visible-in-image 并附带复核备注，绝不假装百分之百确凿。
  - q: 截图里出现 0.00B、1.60KB、17.59KB 或 YouTube 送中(CN) 是否代表这个机场彻底不能用？
    a: 不代表全部节点失效，而是揭示真实多节点集群中客观存在的局部异常。例如光速云 70 节点图中香港与美国多数节点正常高带宽，但美国 02 记录 1.60KB、新加坡与台湾 YouTube 显示送中(CN)；无忧链接 21:40 晚高峰图中香港表现稳定，但 SIN-02 跌至 17.59KB 且 HKG-01 YouTube 送中。保留异常样本能帮助用户避开故障节点，比“全绿满分营销图”更有决策价值。
  - q: 可以把 2026-08-11 的 16 张图和 2026-10-19 文字表合并成一个“全站总速度排行榜”吗？
    a: 绝对不可以。首先，2026-08-11 批次内部就存在凌晨（00:21）与晚高峰（22:46）的不同时段，以及 MAI-TEST-BOT（5Gbps SS）与喵速（9Gbps VLESS）两种工具后端差异；其次，光速云 MiaoKo 图还横跨了长沙电信 2Gbps、广西移动 2Gbps、河北联通 2Gbps 与珠海联通 9Gbps 四种网络；最后，2026-10-19 文字表无截图且是非晚高峰。跨测试环境直接混排违背控制变量原则。
---

# 事实与原始证据中心（24 张原始测试截图档案）

> <strong>只读真实性声明（Answer-First）</strong>：本页公开机场塔建档以来归集并核验的 <strong>4 大批次原始证据源</strong>（包括 <strong>24 张未改动原始测试与解锁截图</strong>，以及 <code>2026-10-19</code> 非晚高峰文字汇总记录）。所有截图均严格保留原始像素、原始时间水印与原始异常记录（包括 <code>0.00 B/s</code>、<code>KB 级低速故障</code>、<code>请求失败</code>、<code>仅APP(HK)</code> 与 <code>送中(CN)</code>），严禁任何涂抹、裁切、剔除坏样本或人工美化均值。列表采用无裁切 WebP 预览图优化加载，点击任意截图或「查看未改动原图」均可直接调取原始 PNG/JPG 并核对 SHA-256 防篡改校验值。

---

## 一、四大证据源分层总览

在查阅任何测速结论之前，读者必须先区分“证据的采集方式与完整度”。站内全部原始性能证据按来源性质分为四个独立批次，各自拥有明确的数据状态（<code>measured</code> vs <code>user_supplied</code>）、复核提示（<code>review-required</code>）与不可跨越的使用边界：

| 批次编号 | 证据载体与样本量 | 数据状态 | 测试时间窗口 / 时区 | 核心工具与测试后端环境 | 不可混排边界提示 |
|---|---|---|---|---|---|
| <strong>Batch 1</strong><br><code>batch-2026-08-11</code> | 16 张原始 PNG 截图（来源包 SHA-256：<code>22BBBCDF...6F0D9D4</code>） | <code>measured</code> / <code>review-required</code> | 2026-08-11 <code>00:21–22:46 CST</code>（单日多时段） | 14 家为 <code>MAI-TEST-BOT 2.0.0-dev</code>（SS）；2 家为 <code>main 4.3.3 / miaosu 4.7.0</code>（VLESS） | 同一批次内测试钟点横跨凌晨至深夜，且工具与协议存在两套口径；可信云缺年月日需复核。 |
| <strong>Batch 2</strong><br><code>batch-2026-07-18-19</code> | 3 张原始 PNG/JPG 截图（微风 1 张 + 无忧链接 2 张） | <code>measured</code> / <code>review-required</code> | 2026-07-18 <code>21:40 / 21:47 CST</code>（晚高峰）；2026-07-19 <code>18:38 CST</code> | <code>主端 4.3.3 (696) / 喵速 4.7.0</code>（珠海联通 9Gbps 32 线程，Vless，50 节点） | 含站内珍贵的晚高峰 21:40 测速与 21:47 御三家解锁双图，仅代表珠海联通单后端状态。 |
| <strong>Batch 3</strong><br><code>guangsuyun-miaoko-2026-08-19</code> | 5 张光速云 MiaoKo 原始 JPG 截图 | <code>user_supplied</code> / <code>review-required</code> | 图内<strong>未打印时间戳</strong>；文件修改时间 <code>2026-08-19</code> | 长沙电信/广西移动/河北联通 2Gbps 6 线程（SS 62 节点）；珠海联通 9Gbps 单/32 线程（VLESS/AnyTLS 70 节点） | 因图内无打印时间戳，<strong>严禁推定为晚高峰表现</strong>；三网 2Gbps 与珠海 9Gbps 后端不可混排。 |
| <strong>Batch 4</strong><br><code>text-records-2026-10-19</code> | 85 条五地区（HK/TW/SG/JP/US）文字汇总记录（17 家品牌，隐形人为 <code>null</code>） | <code>user_supplied</code> / <code>review-required</code> | <code>2026-10-19</code>（原文明确标注<strong>非晚高峰</strong>） | 用户整理五地区文字表（无对应原始截图、无客户端版本与带宽线程参数） | 仅可作为非晚高峰历史参考线索，不可作为跨品牌排行榜依据。 |

---

## 二、逐批深度解剖四大原始证据源

### 1. Batch 1（`batch-2026-08-11`）：16 机场单日快照档案

该批次源自归档包 <code>README_16个机场测速实测资料_最新版.txt & speedtest-manifest.json</code>（压缩包 SHA-256：<code>22BBBCDF4AE9F2D82DADAD9EFCBB55DBFEE6681720B0032EB31BB92C66F0D9D4</code>），共包含 16 张尺寸为 <code>1122 × 1402</code> 像素的未改动原始 PNG 截图。从工程审计角度看，这一批次内部存在三个极其关键的分化：

- <strong>时间跨度横跨 22 个小时</strong>：最早测试于 <code>00:21:30 CST</code>（一翻云）与 <code>01:48:13 CST</code>（星岛梦），属于凌晨低负载时段；10 家集中于白天至傍晚（<code>08:52–19:52 CST</code>）；只有 3 家落在 <code>20:00–23:00 CST</code> 晚高峰窗内——分别是<strong>宇宙云</strong>（<code>21:04:24 CST</code>，现已历史归档）、<strong>U1S1</strong>（<code>22:33:29 CST</code>）与<strong>极连云</strong>（<code>22:46:50 CST</code>）。
- <strong>双测试工具链并存</strong>：前 14 家统一采用 <code>MAI-TEST-BOT 2.0.0-dev</code> 对 <code>Shadowsocks</code> 协议进行测试，输出包含节点延迟、吞吐以及 UDP/NAT 类型字段；而<strong>快狸</strong>（#13）与<strong>宇宙云</strong>（历史归档）则采用 <code>main 4.3.3 (696) / miaosu 4.7.0 (A11-32)</code> 对 <code>VLESS</code> 协议进行测试。两套工具的并发机制、握手计算与后端出口并不同源。
- <strong>可信云日期复核标记</strong>：全部 16 张图片中，<code>可信云-节点测速实测.png</code> 底部只可见 <code>15:32:35</code> 时分秒而未完整打印年月日，因此站内赋予 <code>dateConfidence: date-inferred-from-batch-time-visible-in-image</code>，提示发布前复核原始测试日期。

以下为 Batch 1 全部 16 份原始 PNG 档案的逐项台账（所有截图均明确未测试 AI 或流媒体解锁能力，且未随包附带机读 CSV/JSON 原始日志）：

| 品牌（档案链接） | 原始文件名 | 字节大小 | 图内时间戳（CST） | 时段分类 | 协议与工具链 | SHA-256 前 12 位 |
|---|---|---|---|---|---|---|
| [一翻云](/brands/yifanyun/) | <code>一翻云-节点测速实测.png</code> | 2,579,373 B | <code>2026-08-11 00:21:30</code> | 凌晨（<code>early_morning</code>） | SS · <code>MAI-TEST-BOT 2.0.0-dev</code> | <code>42A1F26E0E4E</code> |
| [星岛梦](/brands/xingdaomeng/) | <code>星岛梦-节点测速实测.png</code> | 2,692,711 B | <code>2026-08-11 01:48:13</code> | 凌晨（<code>early_morning</code>） | SS · <code>MAI-TEST-BOT 2.0.0-dev</code> | <code>796E659D5CBF</code> |
| [飞猫云](/brands/flycat/) | <code>飞猫云-节点测速实测.png</code> | 2,593,967 B | <code>2026-08-11 08:52:30</code> | 白天（<code>daytime_or_evening</code>） | SS · <code>MAI-TEST-BOT 2.0.0-dev</code> | <code>5B00F76B542A</code> |
| [二猫云](/brands/ermaoyun/) | <code>二猫云-节点测速实测.png</code> | 2,811,796 B | <code>2026-08-11 10:45:27</code> | 白天（<code>daytime_or_evening</code>） | SS · <code>MAI-TEST-BOT 2.0.0-dev</code> | <code>D98944CC3FF4</code> |
| [唯兔云](/brands/weituyun/) | <code>唯兔云-节点测速实测.png</code> | 1,889,751 B | <code>2026-08-11 13:55:08</code> | 白天（<code>daytime_or_evening</code>） | SS · <code>MAI-TEST-BOT 2.0.0-dev</code> | <code>D7D4E946B063</code> |
| [光速云](/brands/guangsuyun/) | <code>光速云-节点测速实测.png</code> | 1,987,227 B | <code>2026-08-11 14:32:56</code> | 白天（<code>daytime_or_evening</code>） | SS · <code>MAI-TEST-BOT 2.0.0-dev</code> | <code>988CD36D8FCF</code> |
| [光年梯](/brands/guangnianti/) | <code>光年梯-节点测速实测.png</code> | 1,835,922 B | <code>2026-08-11 14:38:04</code> | 白天（<code>daytime_or_evening</code>） | SS · <code>MAI-TEST-BOT 2.0.0-dev</code> | <code>541D2D2461B9</code> |
| [可信云](/brands/kexinyun/) | <code>可信云-节点测速实测.png</code> | 2,089,496 B | <code>15:32:35</code>（缺年月日） | 白天（需日期复核） | SS · <code>MAI-TEST-BOT 2.0.0-dev</code> | <code>AA362DD0F3F3</code> |
| [速界](/brands/speedworld/) | <code>速界-节点测速实测.png</code> | 2,026,084 B | <code>2026-08-11 15:39:36</code> | 白天（<code>daytime_or_evening</code>） | SS · <code>MAI-TEST-BOT 2.0.0-dev</code> | <code>20B3A583202E</code> |
| [全球云](/brands/globalcloud/) | <code>全球云-节点测速实测.png</code> | 1,991,431 B | <code>2026-08-11 15:50:43</code> | 白天（<code>daytime_or_evening</code>） | SS · <code>MAI-TEST-BOT 2.0.0-dev</code> | <code>22771202CB78</code> |
| [灵猫网络](/brands/civetnet/) | <code>灵猫网络-节点测速实测.png</code> | 2,075,492 B | <code>2026-08-11 18:45:40</code> | 傍晚（<code>daytime_or_evening</code>） | SS · <code>MAI-TEST-BOT 2.0.0-dev</code> | <code>7C45738CE7E5</code> |
| [SOGO云](/brands/sogoyun/) | <code>SOGO云-节点测速实测.png</code> | 2,025,716 B | <code>2026-08-11 18:57:59</code> | 傍晚（<code>daytime_or_evening</code>） | SS · <code>MAI-TEST-BOT 2.0.0-dev</code> | <code>801DCB448973</code> |
| [快狸](/brands/kuaili/) | <code>快狸-节点测速实测.png</code> | 2,810,298 B | <code>2026-08-11 19:52:22</code> | 傍晚（<code>daytime_or_evening</code>） | VLESS · <code>main 4.3.3 / miaosu 4.7.0</code> | <code>B1246A178F89</code> |
| [宇宙云](/brands/yuzoucloud/) | <code>宇宙云-节点测速实测.png</code> | 2,778,757 B | <code>2026-08-11 21:04:24</code> | <strong>晚高峰</strong>（<code>peak_hours</code>） | VLESS · <code>main 4.3.3 / miaosu 4.7.0</code> | <code>3ABBBFBF0E42</code> |
| [U1S1](/brands/u1s1/) | <code>U1S1-节点测速实测.png</code> | 2,093,509 B | <code>2026-08-11 22:33:29</code> | <strong>晚高峰</strong>（<code>peak_hours</code>） | SS · <code>MAI-TEST-BOT 2.0.0-dev</code> | <code>9FA7285DAFD1</code> |
| [极连云](/brands/jilianyun/) | <code>极连云-节点测速实测.png</code> | 2,573,434 B | <code>2026-08-11 22:46:50</code> | <strong>晚高峰</strong>（<code>peak_hours</code>） | SS · <code>MAI-TEST-BOT 2.0.0-dev</code> | <code>4DB519F4AD7F</code> |

### 2. Batch 2（`batch-2026-07-18-19`）：7 月补充测速与晚高峰解锁双图

Batch 2 由 3 张使用 <code>主端 4.3.3 (696) / 喵速 4.7.0（珠海联通 9Gbps 32 线程）</code> 对 <code>Vless</code> 协议测试的 50 节点完整长图组成，是站内观察节点级异常与晚高峰流媒体真实状态的核心样本：

- <strong>微风网络（<code>微风-节点测速实测.png</code>，<code>2026-07-19 18:38:20 CST</code>，<code>[A11-32]</code>）</strong>：原图尺寸 <code>2091 × 3192</code>（1,391,426 B，SHA-256 前缀 <code>53F79A55FA4E</code>）。该图显示香港 01–15 节点均值达到 <code>468.91–546.20 MB/s</code>（峰值 570–619MB，TLS RTT 97–211ms，HTTPS 延迟 490–1172ms），美国 10 个节点平均 9.90–21.03MB；但同时完整记录了<strong>台湾 02 节点跌至 <code>0.00 B/s</code></strong>（TLS RTT 213ms、HTTPS 1453ms）以及<strong>日本 05 节点平均仅 <code>8.00 KB</code></strong>的真实异常。
- <strong>无忧链接晚高峰测速（<code>无忧链接.jpg</code>，<code>2026-07-18 21:40:48 CST</code>，<code>[A14-1]</code>）</strong>：原图尺寸 <code>870 × 1280</code>（317,340 B，SHA-256 前缀 <code>DAE5B6D79233</code>）。测试时点精准处于周六晚高峰 <code>21:40 CST</code>，香港 15 节点均速维持在 <code>392.62–554.59 MB/s</code>（TLS RTT 100–130ms，HTTPS 494–807ms），美国 LAX 平均 12.13–18.13MB；但新加坡 <code>SIN-02</code> 出现 <code>17.59 KB/s</code> 异常低速（TLS RTT 123ms，HTTPS 延迟拉高至 1631ms）。
- <strong>无忧链接晚高峰解锁（<code>无忧链接2.jpg</code>，<code>2026-07-18 21:47:23 CST</code>，<code>[A11-32]</code>）</strong>：原图尺寸 <code>789 × 1280</code>（285,981 B，SHA-256 前缀 <code>FB0C16621710</code>）。紧接上一张测速后 7 分钟进行“御三家”（YouTube / Netflix / Disney+）流媒体实拍检测：绝大多数香港、台湾、新加坡、日本、美国节点均通过解锁测试，但<strong>香港 <code>HKG-01</code> 节点实拍 YouTube 显示 <code>送中(CN)</code></strong>，直观证明了同一品牌同一地区内“节点与节点之间的 IP 归属库识别并不一致”。

### 3. Batch 3（`guangsuyun-miaoko-2026-08-19`）：光速云 5 张 MiaoKo 三网与 70 节点档案

该批次包含 5 张围绕[光速云](/reviews/guangsuyun/)采集的 MiaoKo 截图，<strong>图内均未打印具体测试时间戳</strong>（仅保留文件系统修改时间 <code>2026-08-19 12:13–12:20</code>），因此全站严格标记为 <code>user_supplied</code> / <code>review-required</code>，且绝不可外推为晚高峰实测结论。然而这 5 张图在工程研究上具备极高参考价值，因为它们同时覆盖了<strong>跨省跨运营商（电信/移动/联通 2Gbps 6 线程）</strong>与<strong>珠海联通 9Gbps 70 节点流媒体/速度</strong>：

| 证据 ID | 原图文件与尺寸 | 后端节点与协议 | 核心实测发现（含原样保留的异常与失败记录） | SHA-256 前 12 位 |
|---|---|---|---|---|
| <code>ev-gsy-miaoko-ct</code> | <code>photo_2026-08-19_12-13-01.jpg</code> (825×808) | 长沙电信@2Gbps · 6 线程 · 62 节点 · SS (<code>SC-2.3.1</code>) | 香港专线 TLS RTT 20–31ms、HTTPS 81–111ms、均速 35.35–42.57 MB/s；香港 OpenAI 多仅 <code>APP(HK)</code>、Gemini 失败；新加坡解锁 OpenAI 与 Gemini；德国 4.32MB。 | <code>30D272847C9B</code> |
| <code>ev-gsy-miaoko-cmcc</code> | <code>photo_2026-08-19_12-13-50.jpg</code> (829×808) | 广西移动@2Gbps · 6 线程 · 62 节点 · SS (<code>SC-2.3.1</code>) | 新加坡均速 50.13–53.12 MB/s（TLS RTT 59–69ms、HTTPS 180–206ms），日本/香港专线 33–52MB；德国 01 仅 43.08KB/199.08KB；台湾 Disney+ 失败、香港 OpenAI 多仅 APP(HK)。 | <code>ACFF825F229B</code> |
| <code>ev-gsy-miaoko-cu</code> | <code>photo_2026-08-19_12-13-58.jpg</code> (824×809) | 河北联通@2Gbps · 6 线程 · 62 节点 · SS (<code>SC-2.3.1</code>) | HTTPS 延迟显著攀升至 210–1347ms（多数节点 1000–1800ms），香港专线 TLS RTT 升至 53–102ms、均速 18.90–35.93 MB/s——典型跨省跨网差异样本。 | <code>E6CE8328A581</code> |
| <code>ev-gsy-miaoko-unlock</code> | <code>photo_2026-08-19_12-18-40.jpg</code> (869×1067) | 珠海联通 9Gbps · 单线程 · 70 节点 · VLESS/AnyTLS (<code>4.7.0 [A14-1]</code>) | 新加坡与台湾 YouTube 几乎全呈 <code>送中(CN)</code>；香港 TikTok 多失败（仅部分解锁 ALISG）；日本 Abema 多失败；电信-英国 01/02 请求失败；巴哈姆特动画多节点解锁。 | <code>40C82384EB53</code> |
| <code>ev-gsy-miaoko-speed</code> | <code>photo_2026-08-19_12-20-10.jpg</code> (592×1064) | 珠海联通 9Gbps · 32 线程 · 70 节点 · VLESS (<code>4.7.0 [A14-1]</code>) | 香港 10/11/17/18/06–08 均速 375.35–424.21 MB/s（TLS RTT 108–217ms、HTTPS 433–1172ms）；新加坡 219–315MB；美国多节点 313–370MB，但<strong>美国 02 跌至 <code>1.60 KB/s</code> / 16.00KB 异常</strong>（TLS RTT 280ms）。 | <code>D4177232F058</code> |

### 4. Batch 4（`text-records-2026-10-19`）：非晚高峰五地区文字记录

第四类证据来源于用户提供的 <code>2026-10-19</code> 五地区（香港、台湾、新加坡、日本、美国）延迟与下载文字汇总表，在站内 <code>performance.json</code> 中对应 17 家品牌 × 5 个地区共 <strong>85 条记录</strong>（其中隐形人 5 个地区数值均缺失记为 <code>null</code>，其余 16 家包含具体 ms 与 Mbps 数值，例如光速云香港 22ms/529Mbps、暮光加速香港 26ms/509Mbps、飞猫云香港 21ms/526Mbps、微风网络香港 25ms/546Mbps 等）。

必须强调该批次的三重局限：第一，<strong>原文明确标注“非晚高峰”</strong>，不能用来推测晚上 20:00–23:00 的拥塞抗压能力；第二，<strong>未附带原始测速截图</strong>，也未记录测试客户端版本、当地运营商与并发线程数；第三，<strong>与前面三批截图之间不构成同源对照</strong>，因此在[品牌性能资料比较工具](/tools/#perf-compare)中，只要调取该组数据就会自动弹出“仅并列展示原始资料，不自动生成速度赢家”的边界警告。

从实际数值分布来看，<code>performance.json</code> 中留有读数的 16 家品牌（不含五区均为 <code>null</code> 的隐形人）在非晚高峰环境下呈现出明显的“地域梯度高度趋同”特征：香港地区延迟集中在 <code>21–27 ms</code>、下载集中在 <code>429–548 Mbps</code>；台湾地区延迟 <code>31–41 ms</code>、下载 <code>100–135 Mbps</code>；新加坡延迟 <code>36–46 ms</code>、下载 <code>287–445 Mbps</code>；日本延迟 <code>53–67 ms</code>、下载 <code>105–150 Mbps</code>；美国地区则受限于跨洋物理光程，延迟普遍处于 <code>123–180 ms</code>、下载回落至 <code>12–30 Mbps</code>。这种高度集中的非晚高峰文本读数恰好证明了一件事——在闲时带宽充裕的情况下，绝大多数专线机场的账面差距并不大，真正拉开体验鸿沟的恰恰是晚高峰 20:00–23:00 的三网跨境拥塞、局部节点故障以及流媒体/AI 解锁率，而这些信息只能在 Batch 1–3 的原始截图中找到线索。

---

## 三、分运营商实战读图指南：电信、联通、移动如何对号入座

许多用户看测速图最大的困惑在于：“为什么同一家机场在香港能跑 500MB/s，我家里却看视频转圈？”结合 Batch 2 与 Batch 3 的实拍记录，三大运营商用户应按以下方式从原图中筛选对自己有意义的参考样本：

1. <strong>中国电信用户</strong>：可重点对照光速云 MiaoKo 长沙电信 2Gbps（6 线程）截图（<code>ev-gsy-miaoko-ct</code>）。在该环境下香港专线 TLS RTT 仅 <code>20–31 ms</code>、HTTPS 延迟 <code>81–111 ms</code>、均速 <code>35.35–42.57 MB/s</code>，近港响应极具参考性；但同时可见同一张图内电信对德国仅 4.32MB、香港 OpenAI 多仅 APP(HK)，且在 70 节点解锁图（<code>ev-gsy-miaoko-unlock</code>）中标记为“电信-英国 01/02”的节点直接出现请求失败。这提示电信用户即便使用专线，也应优先选用香港、新加坡或日本节点，避免在未验证时把冷门欧洲节点设为默认主力。
2. <strong>中国移动用户</strong>：可重点对照广西移动 2Gbps（6 线程）截图（<code>ev-gsy-miaoko-cmcc</code>）。移动线路在该次采集中对新加坡节点表现出 <code>50.13–53.12 MB/s</code>（TLS RTT 59–69ms、HTTPS 180–206ms）与香港/日本 33–52MB 的可用速率，但德国 01 跌至 43.08KB/199.08KB 且台湾 Disney+ 失败。移动用户实测时尤其需要关注欧美远端节点的晚高峰丢包与流媒体 DNS 劫持情况。
3. <strong>中国联通用户（含南北方跨省差异）</strong>：站内既包含北方高带宽代表<strong>河北联通 2Gbps（6 线程）</strong>，也包含华南实验室探针<strong>珠海联通 9Gbps（32 线程）</strong>。对比这两组联通数据可以看到最鲜明的工程警示：光速云在珠海联通 9Gbps 下香港均值可达 <code>375–424 MB/s</code>，但换到河北联通 2Gbps 后，由于跨省骨干网调度与北方接入路由路径变化，HTTPS 延迟立即攀升至 <code>210–1347 ms</code>（多数节点落入 1000–1800ms 区间），均速回落到 <code>18.90–35.93 MB/s</code>。因此北方联通用户阅读南方 9Gbps 测速图时务必打折预期，必须坚持单月小额自测。
4. <strong>使用流媒体与 AI 工具时的节点分流建议</strong>：无论是 Batch 2 中无忧链接 21:47 解锁图显示的香港 <code>HKG-01</code> YouTube 送中(CN)，还是 Batch 3 中光速云 70 节点图呈现的新加坡/台湾 YouTube 送中与香港 OpenAI 多仅 <code>APP(HK)</code>、香港 TikTok 多节点失败，都共同指向一个结论——不存在“全站所有地区节点对全部平台百分百通吃”的机场。用户应当利用原图对照结果，在 Clash/Sing-box 中为 OpenAI、Gemini、TikTok 与 YouTube 分别绑定各自已实拍验证通过的地区策略组，切忌用一个香港自动测速分组覆盖全部业务。

---

## 三、如何读懂测速截图底部的 6 组关键参数

普通读者看测速图往往只盯住彩色条形图上的“最高速度”，这恰恰是最容易被“修饰截图”误导的地方。无论面对站内的 24 张截图，还是外部群聊流传的测速图，学会读取截图底部元数据栏的 6 组参数，才能判断一张图到底有没有参考意义：

1. <strong>主端与测速脚本版本（例如 <code>主端 4.3.3 (696) / 喵速 4.7.0</code> 或 <code>MAI-TEST-BOT 2.0.0-dev</code>）</strong>：不同版本测速后端的超时判定阈值、TLS 握手计时起点以及 HTTP/HTTPS 探测目标网址可能不同。尤其是 <code>SC-2.3.1</code> 与 <code>4.7.0</code> 的并发调度器存在差异，跨版本不能直接比较绝对数字。
2. <strong>后端探针所在地与运营商标签（例如 <code>A-长沙电信@2Gbps</code> vs <code>[A14-1] 珠海联通 9Gbps</code>）</strong>：这是读图最核心的变量。同样是光速云的香港专线节点，在长沙电信 2Gbps 下 HTTPS 延迟仅 81–111ms，到了河北联通 2Gbps 下 HTTPS 延迟却变成 210–1347ms。如果用户自己是北方联通或南方移动，却只看珠三角电信/联通探针的成绩，实际体感会产生巨大落差。
3. <strong>出口物理带宽上限（<code>2Gbps</code> vs <code>5Gbps</code> vs <code>9Gbps</code>）</strong>：珠海联通 9Gbps 机房探针跑出 400–550 MB/s 的单个节点吞吐，很大程度上受惠于测试端本身具备接近万兆的接入冗余；而家用宽带通常为 300M–1000Mbps（理论上限 37.5–125 MB/s）。把机房 9Gbps 跑分直接换算成自家 Wi-Fi 下载速度是常见的认知误区。
4. <strong>测试线程数（<code>单线程</code> vs <code>6 线程</code> vs <code>32 线程</code>）</strong>：流媒体与 AI 解锁检测通常采用单线程（避免触发风控限流），而极限吞吐测速常采用 6 线程或 32 线程并发下载大文件。32 线程下的“均值 400 MB/s”如果对应单线程只有几 MB/s，意味着打开普通网页或拉取 Git 小文件的首包体感并不一定如跑分那么夸张，此时必须结合 <strong>TLS RTT</strong>（加密握手往返）与 <strong>HTTPS 延迟</strong>（完整请求响应）一起判读。
5. <strong>实际测速协议（<code>Shadowsocks</code> vs <code>VLESS</code> vs <code>AnyTLS</code>）</strong>：即使同一家机场在资料里写着支持 VLESS，订阅下发或测试 bot 选取的节点组也可能是 Shadowsocks（如光速云在 8/11 批次为 SS，而在 70 节点图中为 VLESS/AnyTLS）。协议不同，加密开销与 QoS 特征也不同。
6. <strong>图内打印时间戳与时区（如 <code>2026-08-11 22:46:50</code>）</strong>：只有清晰打印了完整年月日、时分秒以及时区窗口处于 <code>20:00–23:00 CST</code> 的图，才能进入晚高峰观察池；缺失打印时间或只凭文件属性修改时间猜测的图，一律按未知时段降级处理。

---

## 四、WebP 预览、SHA-256 防篡改校验与异常样本的工程意义

### 1. 为什么坚持“无裁切 WebP 预览 + 未改动原图 + SHA-256”三层机制？

为了彻底杜绝“为了页面美观而裁掉底部时间戳”或“二次压缩导致数字模糊无法核对”的行业通病，机场塔对 24 张截图采取了透明的资产流水线管理（详见 <code>data/evidence.json</code>）：

- <strong>预览层</strong>：列表默认展示与原图保持完全一致纵横比、零裁切的 WebP 预览图（例如 Batch 1 保持 <code>1122 × 1402</code>，微风长图等比例缩放为 <code>1122 × 1713</code>，无忧链接保持 <code>870 × 1280</code> 与 <code>789 × 1280</code>），既确保移动端快速渲染，也保证所有节点行和底部参数清晰可读。
- <strong>原图归档层</strong>：点击任意截图下方的「查看未改动原图 ↗」或放大弹窗中的「新窗口打开原图」，浏览器直接请求未经任何二次编码的原始 PNG 或 JPG 文件。
- <strong>SHA-256 本地复核指南</strong>：如果您希望验证本站提供的原图文件与原始清单记录完全一致、不存在后期 PS 涂改，可将原图下载到本地后，在终端运行以下任一校验命令，将输出的 64 位十六进制摘要与站内记录核对：

```bash
# macOS 验证单张原图或 Batch 1 原始资料压缩包
shasum -a 256 guangsuyun-2026-08-11.png

# Linux 验证（输出应与 evidence.json 中 sha256 字段完全一致）
sha256sum breezenet-2026-07-19.png

# Windows PowerShell 验证
Get-FileHash .\wuyou-2026-07-18-speed.jpg -Algorithm SHA256
```

### 2. 为什么绝不剔除 <code>0.00B</code>、<code>1.60KB</code>、<code>请求失败</code> 与 <code>送中(CN)</code>？

在常见的推广软文中，作者遇到测速表里有一两条发红的超时节点时，往往会选择裁切图片或者只摘抄“香港最高 550MB”。机场塔的工程审计原则恰恰相反——<strong>异常样本是一张测速图里含金量最高的部分</strong>：

- <strong>暴露可用率水分</strong>：若只算正常节点均值，可能掩盖部分地区或冷门路由断流的问题。把微风网络 <code>台湾 02 0.00B</code>、<code>日本 05 8.00KB</code>，无忧链接 <code>SIN-02 17.59KB</code> 以及光速云 <code>美国 02 1.60KB</code> 和 <code>电信-英国 01/02 请求失败</code> 原样留在分母中，用户才能提前知道“哪些地区不能盲目切上去”。
- <strong>指导精准节点分流</strong>：观察光速云 70 节点解锁图与无忧链接 21:47 解锁图可以看到，香港节点并非天生全能——香港 <code>HKG-01</code> 出现 YouTube 送中、光速云新加坡与台湾 YouTube 出现送中、香港 OpenAI 多仅 APP(HK)、香港 TikTok 多节点失败。读懂这些异常记录，用户在实际配置 Clash/Mihomo 分流策略组时，就能主动把 YouTube、OpenAI、Gemini 与 TikTok 分流到实拍验证过解锁的地区节点上，而不是全部堆在默认香港分组里频繁触发风控。

---

## 五、24 份原始截图档案全览

下方 <code>&lt;EvidenceLightbox /&gt;</code> 组件完整列出了 Batch 1（16 张）、Batch 2（3 张）与 Batch 3（5 张）共计 24 份原始截图档案。您可以结合[历史性能截图查询工具](/tools/#history-query)按品牌、批次或时段条件筛选定位。

<EvidenceLightbox />

<FaqAccordion :items="[
  { q: '为什么页面列表显示的是 WebP 预览图，而下方又提供“查看未改动原图”与 SHA-256 校验值？', a: '原始测速 PNG/JPG 文件单张通常达到 1.8MB 至 2.8MB，直接加载 24 张原图会大幅拖慢移动端与浏览器渲染性能。因此机场塔使用无裁切、保持原始比例的高清 WebP 作为列表预览图，同时在服务器原封不动托管未经任何编辑的原始 PNG/JPG 文件（/evidence/originals/），并公开每张原图的 SHA-256 哈希值供读者下载后自行核验字节一致性。' },
  { q: '为什么光速云 5 张 MiaoKo 截图的文件时间是 2026-08-19，却不能归类为“2026-08-19 晚高峰实测”？', a: '因为文件系统的修改时间（mtime）只代表图片保存或转发的时间，并不等于节点测速实际发生的时间。这 5 张 MiaoKo 截图的底部均未打印具体测试时间戳，无法核实测试是否处于 20:00–23:00 CST 晚高峰窗口。依据机场塔方法论，它们必须严格标注为 user_supplied 与 review-required，时间段记为 unknown。' },
  { q: '为什么可信云在 2026-08-11 批次中被特别加上了日期复核提示？', a: '在 Batch 1 的 16 张截图中，其余 15 张底部均清晰打印了完整的 2026-08-11 日期与精确到秒的测试时间；唯独可信云截图底部只可见 15:32:35 CST，完整的年月日未被清晰打印。机场塔虽依据来源压缩包将其暂归入 2026-08-11 批次，但在数据库中仍将 dateConfidence 标为 date-inferred-from-batch-time-visible-in-image 并附带复核备注，绝不假装百分之百确凿。' },
  { q: '截图里出现 0.00B、1.60KB、17.59KB 或 YouTube 送中(CN) 是否代表这个机场彻底不能用？', a: '不代表全部节点失效，而是揭示真实多节点集群中客观存在的局部异常。例如光速云 70 节点图中香港与美国多数节点正常高带宽，但美国 02 记录 1.60KB、新加坡与台湾 YouTube 显示送中(CN)；无忧链接 21:40 晚高峰图中香港表现稳定，但 SIN-02 跌至 17.59KB 且 HKG-01 YouTube 送中。保留异常样本能帮助用户避开故障节点，比“全绿满分营销图”更有决策价值。' },
  { q: '可以把 2026-08-11 的 16 张图和 2026-10-19 文字表合并成一个“全站总速度排行榜”吗？', a: '绝对不可以。首先，2026-08-11 批次内部就存在凌晨（00:21）与晚高峰（22:46）的不同时段，以及 MAI-TEST-BOT（5Gbps SS）与喵速（9Gbps VLESS）两种工具后端差异；其次，光速云 MiaoKo 图还横跨了长沙电信 2Gbps、广西移动 2Gbps、河北联通 2Gbps 与珠海联通 9Gbps 四种网络；最后，2026-10-19 文字表无截图且是非晚高峰。跨测试环境直接混排违背控制变量原则。' }
]" />
