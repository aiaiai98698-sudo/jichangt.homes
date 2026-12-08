---
title: 光速云性能观测档案：2026-08-11截图、MiaoKo三网与10-19文字记录｜机场塔
shortTitle: 光速云性能档案
description: 交叉核验光速云三源性能档案：8/11单次截图、5张MiaoKo三网62节点SS与70节点VLESS/AnyTLS图及10/19文字表，完整披露送中与晚高峰缺失边界。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 光速云在机场塔的三大性能来源分别是什么，各自处于什么时间段？
    a: 第一组是 2026-08-11 14:32:56 CST 拍摄的 MAI-TEST-BOT 2.0.0-dev 截图（珠海联通 5Gbps 32线程 Shadowsocks，属午后白天时段）；第二组是文件修改时间为 2026-08-19 的 5 张 MiaoKo 截图（含长沙电信、广西移动、河北联通 62 节点 2Gbps 6线程 SS 图，以及珠海联通 9Gbps 70 节点 VLESS/AnyTLS 测速与单线程解锁图，均未在图内打印时间戳，时段记为 unknown）；第三组是 2026-10-19 五地区文字表（原文注明非晚高峰且无截图）。
  - q: 为什么光速云目前没有被标注为“已认证晚高峰实测”？
    a: 机场塔执行严格的晚高峰认证规则：只有截图内部明确打印 20:00:00 至 23:00:00 CST 时间戳的样本才能标为 peak_hours。光速云 8/11 截图打印时间是 14:32:56 CST，10/19 文字表原文注明非晚高峰，而 5 张 MiaoKo 截图图内没有任何时钟印记。因此站点如实保留“尚无光速云晚高峰实测截图”的边界声明，不将白天或无时钟图冒充晚高峰背书。
  - q: 光速云 62 节点三网 Shadowsocks 测试中，为什么河北联通 HTTPS 延迟会跳升至 1000ms 以上？
    a: 在同源 62/62 节点 2Gbps 6线程测试中，长沙电信香港专线 TLS RTT 为 20–31ms、HTTPS 延迟 81–111ms；而跨省后的河北联通香港专线 TLS RTT 升至 53–102ms，HTTPS 延迟大面积攀升至 210–1347ms（多节点落在 1000–1800ms 区间），均速回落至 18.90–35.93 MB/s。这揭示了国内跨省骨干网调度与南方/北方入口路径差异对完整首包请求耗时的放大效应。
  - q: 光速云 70 节点 VLESS 与 AnyTLS 解锁图具体暴露了哪些平台限制与单点异常？
    a: 在珠海联通 9Gbps 单线程流媒体详测中，新加坡与台湾节点对 YouTube 几乎全部显示送中(CN)；香港节点 TikTok 多数失败（仅部分解锁 ALISG）；日本 Abema 多失败；电信-英国01/02 请求失败；同时 62 节点图显示香港 OpenAI 多仅限 APP(HK) 且香港/日本/美国部分节点 Gemini 失败。而在 32 线程测速图中，香港均速达 375–424 MB/s，但美国 02 节点实测仅 1.60 KB/s。
  - q: 光速云 99 年付轻量版与 147 元致敬斯诺克套餐在计费上有哪些容易误解的地方？
    a: 99 元轻量版为年付一次性支付 99 元、每月重置 69GB 流量（折合 8.25 元/月），不可按月单独购买且不参与常规折扣；147 元致敬斯诺克套餐为一次性付费 147 元购买 247GB 总流量，属于用完即止的总量计费而非每月重置 247GB，且同样不参与常规折扣，宣传中的流量不过期仅指流量包有效期规则，不构成任何长期运营承诺。
  - q: 北方宽带用户或高依赖 ChatGPT/YouTube 无广告用户该如何理性试用光速云？
    a: 建议严格执行三步试错：第一，优先选择 25 元/月（168GB）等月付档位配合可用优惠码试测本人晚高峰本地直连与网页打开体感，不要首单直接锁死长周期；第二，将工作流中的 OpenAI 网页版与 Gemini 分流至新加坡等已实测解锁区，避开香港仅 APP(HK) 与英国失败节点；第三，使用 YouTube 时若介意新加坡/台湾送中(CN) 影响，应实测筛选非送中地区节点并配置备用兜底。
---

# 光速云性能观测档案：三源交叉核验与真实局限

> <strong>观测总结（Answer-First）</strong>：作为机场塔（<code>jichangt.homes</code>）第一商业推荐品牌，光速云（<code>guangsuyun</code>）拥有全站最立体的三源性能档案，但它同时也是拆解“跨运营商分化、跨协议吞吐差异与流媒体风控长尾”的最佳工程教学样本。在 <strong>2026-08-11 14:32:56 CST</strong>（<code>MAI-TEST-BOT</code> 5Gbps SS）、<strong>5 张 MiaoKo 截图</strong>（文件时间 <code>2026-08-19</code>，覆盖长沙电信/广西移动/河北联通 62 节点 2Gbps 6线程 SS 与珠海联通 9Gbps 70 节点 VLESS/AnyTLS）以及 <strong>2026-10-19 非晚高峰文字表</strong> 中，光速云香港专线与新加坡节点多次展现出较低 TLS RTT 与较高并发吞吐；但本站同样完整保留了<strong>河北联通 HTTPS 延迟跃升至 1000ms+、德国 01 跌至 43.08 KB/s、美国 02 跌至 1.60 KB/s、香港 OpenAI 多仅 APP(HK)、日本/美国 Gemini 失败、新加坡/台湾 YouTube 普遍 <code>送中(CN)</code></strong> 等负面实测细节，并明确声明<strong>当前站内尚无印有 20:00–23:00 CST 时间戳的光速云晚高峰实测图</strong>。

<PerformanceMonitoringChart brand-slug="guangsuyun" />

<HistoricalMeasurementChart brand-slug="guangsuyun" />

---

## 一、三源档案全景台账：时间、工具、带宽与可信边界

在阅读任何具体速度或延迟数字之前，工程评测编辑必须先锁定“测量仪器与边界条件”。光速云在机场塔数据库中关联了 6 张原始截图（<code>ev-guangsuyun-0811</code> 与 5 张 <code>ev-gsy-miaoko-*</code>）以及 5 条 <code>2026-10-19</code> 五地区文字记录，它们分属三个完全独立的采集维度：

| 档案来源分组 | 站内证据 ID 与文件基准 | 打印时间 / 文件时间（CST） | 测试工具与协议栈 | 测试后端带宽与并发 | 站内数据状态与审校边界 |
|---|---|---|---|---|---|
| <strong>源一：8/11 同日批次</strong> | <code>ev-guangsuyun-0811</code><br>（<code>光速云-节点测速实测.png</code>，<code>1122×1402</code>） | <strong>图内打印：2026-08-11 14:32:56</strong><br>（<code>daytime_or_evening</code> 午后时段） | <code>MAI-TEST-BOT 2.0.0-dev</code><br>协议：<code>Shadowsocks</code> | 珠海联通 5Gbps 机房端<br>32 线程并发 + UDP/NAT 探测 | <code>measured</code> / <code>review-required</code><br>SHA-256 <code>988CD36D...</code>；含完整时分秒，<strong>仅能代表午后单次快照</strong>，不可外推晚高峰 |
| <strong>源二 A：三网 62 节点</strong> | <code>ev-gsy-miaoko-ct</code> / <code>cmcc</code> / <code>cu</code><br>（<code>photo_2026-08-19_12-13-*.jpg</code>） | <strong>图内无打印时间戳</strong><br>文件修改时间：<code>2026-08-19 12:13:01–12:13:58</code> | <code>主端 4.3.3 (697) / 喵速 SC-2.3.1</code><br>协议：<code>Shadowsocks</code>（62/62 节点） | 长沙电信 2Gbps / 广西移动 2Gbps / 河北联通 2Gbps<br><strong>6 线程并发</strong> + 基础解锁 | <code>user_supplied</code> / <code>review-required</code><br><code>timeSlot: unknown</code>；<strong>严禁冒充晚高峰实测</strong>，核心价值在于同源三网跨省对比 |
| <strong>源二 B：70 节点解锁与速度</strong> | <code>ev-gsy-miaoko-unlock</code> / <code>speed</code><br>（<code>photo_2026-08-19_12-18-40 / 12-20-10.jpg</code>） | <strong>图内无打印时间戳</strong><br>文件修改时间：<code>2026-08-19 12:18:40 & 12:20:10</code> | <code>主端 4.3.3 (696) / 喵速 4.7.0</code><br>协议：<code>VLESS / AnyTLS</code>（70 节点） | <code>[A14-1] 珠海联通 9Gbps</code><br>测速 <strong>32 线程</strong> / 解锁 <strong>单线程</strong> | <code>user_supplied</code> / <code>review-required</code><br><code>timeSlot: unknown</code>；9Gbps 高并发上限与家庭宽带存在物理量级差 |
| <strong>源三：10/19 文字表</strong> | <code>performance.json</code><br>（光速云五地区 5 条记录） | 记录日期：<code>2026-10-19</code><br>原文标注：<code>non_peak_hours</code> | 用户整理汇总文字表<br>未记录客户端版本与测试协议 | 未注明测试后端带宽与运营商 | <code>user_supplied</code> / <strong>无对应原始截图</strong><br>仅作非晚高峰地区延迟与速率参考基线 |

### 为什么要坚持“三源分轨呈现”而不是合成一张平均分表格？

1. <strong>线程数与后端带宽相差 4.5 倍</strong>：珠海联通 <code>9Gbps 32线程</code> 的理论物理出口上限高达 <code>1125 MB/s</code>，而三省分测 <code>2Gbps 6线程</code> 的物理天花板只有 <code>250 MB/s</code> 且并发流数缩减超过五分之四。如果将 9Gbps 测出的 <code>424.21 MB/s</code> 与 2Gbps 测出的 <code>35.35 MB/s</code> 直接做算术平均，得到的中间数在任何真实网络环境中都不存在。
2. <strong>协议栈从 Shadowsocks 切换为 VLESS / AnyTLS</strong>：62 节点三网图与 8/11 5Gbps 截图测试的是 <code>Shadowsocks</code>；而 70 节点珠海联通 9Gbps 详测图测试的是 <code>VLESS</code>（解锁图中部分节点标注 <code>AnyTLS</code>）。不同协议在加密开销、握手往返与流控策略上的行为完全不同。
3. <strong>必须堵死“晚高峰时间篡改”漏洞</strong>：光速云全网推广素材繁多，但在机场塔可核验的 6 张截图与 5 条文字中，<strong>没有任何一份证据在图内打印了 20:00–23:00 CST 的时间戳</strong>。明确划出这条边界，是机场塔区分于常规导购博客的底线准则。

---

## 二、深挖 62 节点三网 Shadowsocks 图：同源订阅在电信、移动、联通下的剧烈分化

很多消费者在购买节点服务时，最容易陷入的误区是“在评测区看到有人说某机场香港极快、稳如本地，自己买完连上却网页转圈”。光速云归档的 3 张 62 节点 MiaoKo 图（统一使用 <code>主端 4.3.3 (697) / 喵速 SC-2.3.1</code>，全部测试 <code>62/62</code> 个节点，统一限定 <code>2Gbps</code> 接入与 <code>6 线程</code>，统一运行 <code>Shadowsocks</code> 协议），构成了一组罕见的<strong>控制变量三网跨省对照实验</strong>。

### 1. 三省运营商核心指标精确比对（含 `measurements.json` 实测区间）

| 观测维度 | 湖南·长沙电信（<code>A-长沙电信@2Gbps</code>） | 广西·移动（<code>A-广西移动@2Gbps</code>） | 河北·联通（<code>河北联通@2Gbps</code>） | 工程归因解析 |
|---|---|---|---|---|
| <strong>测试软件与规模</strong> | <code>SC-2.3.1</code> · 6线程 · <code>62/62</code> 节点 | <code>SC-2.3.1</code> · 6线程 · <code>62/62</code> 节点 | <code>SC-2.3.1</code> · 6线程 · <code>62/62</code> 节点 | 同版本前端、同节点池、同 2Gbps 6线程条件 |
| <strong>香港专线 TLS RTT</strong> | <strong><code>20–31 ms</code></strong>（极低物理近距） | 低区间，略高于华中电信或持平 | <strong><code>53–102 ms</code></strong>（跨省骨干显著抬升） | 华北跨省回华南/跨境入口的物理传输距离翻倍 |
| <strong>香港专线 HTTPS 延迟</strong> | <strong><code>81–111 ms</code></strong>（健康 3–4 倍基线） | 处于可控区间 | <strong><code>210–1347 ms</code></strong>（大量节点集中 <code>1000–1800 ms</code>） | <strong>最关键分化点</strong>：北方跨省后首包完整请求长尾剧烈劣化 |
| <strong>香港专线平均吞吐</strong> | <strong><code>35.35–42.57 MB/s</code></strong>（约 283–341 Mbps） | <strong><code>33–52 MB/s</code></strong>（约 264–416 Mbps） | <strong><code>18.90–35.93 MB/s</code></strong>（约 151–287 Mbps） | 6 线程下高延迟与微抖动直接拉低平均下载速率 |
| <strong>新加坡 / 日本表现</strong> | 新加坡稳健解锁 OpenAI 与 Gemini | <strong><code>50–53 MB/s</code></strong>（新加坡 <code>50.13–53.12 MB/s</code>，TLS <code>59–69ms</code>，HTTPS <code>180–206ms</code>） | 跨省后整体 HTTPS 延迟同步上移 | 广西移动出海至新加坡与日本方向表现突出 |
| <strong>冷门欧美异常点</strong> | 德国节点跑出 <strong><code>4.32 MB/s</code></strong>（约 34.6 Mbps） | <strong>德国 01 骤降至 <code>43.08 KB/s</code> / <code>199.08 KB/s</code></strong> | 远端欧非美节点同样受跨省 RTT 拖累 | 移动线路到欧洲冷门节点易发生路由绕行或限速塌方 |
| <strong>AI 与流媒体记录</strong> | 香港 OpenAI 多显示 <code>仅APP(HK)</code>、Gemini 失败；新加坡解锁 OpenAI 与 Gemini | 香港 OpenAI 多仅 <code>APP(HK)</code>；<strong>台湾 Disney+ 失败</strong> | 同节点池策略一致，受风控规则支配 | 落地 IP 决定 AI/流媒体策略，不随国内测试省网改变 |

### 2. 这三张图暴露的三个反常识工程结论

1. <strong>为什么河北联通在 TLS RTT 只有 53–102ms 的情况下，HTTPS 延迟却能飙到 1000–1800ms？</strong>
   许多用户看节点只看客户端测速里的“延迟 ms”，其实客户端日常测的往往是 TCP Ping 或单次 TLS 握手 RTT。在河北联通测试中，光速云香港专线完成 TCP/TLS 握手的往返时间（53–102ms）看起来并不算特别恐怖，甚至比美西直连还低；但一旦测试端发起完整的 <code>HTTPS</code> 请求并等待首字节返回（包含跨省回程排队、代理隧道封装拆包、落地向目标网站建立连接与重传恢复），延迟便集中爆发到 <code>1000–1800 ms</code>（<code>m-gsy-cu-hk</code> 样本区间 <code>210–1347 ms</code>）。对于看 4K 视频的用户来说，<code>18.90–35.93 MB/s</code> 的下载速度依然足够缓冲；但对于需要高频加载几十个碎文件的网页浏览、代码仓库拉取或依赖即时交互的网页端工具而言，超过 1 秒的首包等待会带来明显的“发粘感”。这也说明：<strong>长沙电信测出来的 81–111ms 丝滑体验，绝对不能直接套用到京津冀或北方联通宽带上</strong>。
2. <strong>广西移动“亚太超车、欧洲塌方”的典型结构</strong>
   在广西移动 2Gbps 图中，新加坡节点竟然跑出了 <code>50.13–53.12 MB/s</code>、日本同样达 <code>50–53 MB/s</code> 的亮眼均速，甚至反超了部分香港专线区间；然而在同一张图的远端节点里，<code>德国01</code> 却直接跌到了 <code>43.08 KB/s</code> 与 <code>199.08 KB/s</code>（而长沙电信下德国节点尚有 <code>4.32 MB/s</code>）。这证明移动宽带用户在光速云上应将主战场锁定在新加坡、日本与香港，尽量不要在没有实测前拿移动宽带强求冷门欧洲节点的稳定高速。
3. <strong>香港节点的“速度与风控悖论”</strong>
   无论是在长沙电信还是广西移动的 62 节点截图中，香港专线在带宽与延迟上都是绝对主力，但同时两张图均白纸黑字记录了<strong>香港 OpenAI 多数显示 <code>仅APP(HK)</code>、香港 Gemini 失败</strong>。这是因为 OpenAI 网页版与 Google Gemini 对香港地区的商业机房 IP 实施了严格的地区隔离政策。相反，新加坡节点在长沙电信图中同时拿下了 OpenAI 与 Gemini 解锁。因此，光速云用户在配置 Clash / Mihomo 规则分流时，<strong>决不能把“自动选最快香港节点”直接套用于所有 AI 域名</strong>，而必须将 AI 规则组单独指向新加坡、日本或美国节点。

---

## 三、深挖 70 节点 VLESS + AnyTLS 图（珠海联通 9Gbps）：9Gbps 并发上限与流媒体送中真相

如果说 62 节点三网图展示的是“家庭宽带感官的 2Gbps 6线程 Shadowsocks”，那么 fileModifiedAt 为 <code>2026-08-19 12:18:40</code> 与 <code>12:20:10</code> 的另外两张 MiaoKo 截图（<code>主端 4.3.3 (696) / 喵速 4.7.0</code>，<code>[A14-1] 珠海联通 9Gbps</code>），则把光速云切换到了 <strong>70 节点规模的 <code>VLESS / AnyTLS</code> 协议栈</strong>，并分别用 <strong>32 线程</strong> 压测极限吞吐、用 <strong>单线程</strong> 逐一探测流媒体与区域限制。

### 1. 70 节点 32 线程 VLESS 测速真相：高并发天花板与美国 02 单点断流

- <strong>核心高速区（珠海联通 9Gbps 32线程）</strong>：
  - <strong>香港核心编号节点（如 10/11/17/18/06–08）</strong>：平均速度稳定落在 <strong><code>375.35–424.21 MB/s</code></strong> 区间（换算成比特率约 <code>3.0–3.4 Gbps</code>）。注意到此时配套的 TLS RTT 区间为 <code>108–217 ms</code>、HTTPS 延迟为 <code>433–1172 ms</code>——这是因为 32 线程在 9Gbps 机房口同时向几十个节点高强度打流时，测试机器自身的调度队列与端口排队推高了探测报文等待时间，但在大并发下总吞吐依然可以拉满。
  - <strong>新加坡节点</strong>：均值分布在 <strong><code>219–315 MB/s</code></strong>（约 1.75–2.52 Gbps），在跨海长距离上保持了极强的专线吞吐容量。
  - <strong>美国节点池</strong>：多数节点居然在 32 线程压测下依然跑出 <strong><code>313–370 MB/s</code></strong> 的惊人并发吞吐，证明其美西骨干隧道带宽储备充足。
- <strong>必须重点标注的长尾故障样本——<code>美国 02</code>（<code>m-gsy-zh-us02</code>）</strong>：
  - 在同一张 70 节点图中，其他美国节点跑着 300+ MB/s，而 <strong><code>美国 02</code> 却给出了 <code>1.60 KB/s</code>（部分采样阶段记录 <code>16.00 KB</code>）</strong> 的彻底异常结果，伴随 <code>280 ms</code> TLS RTT 与 <code>1142 ms</code> HTTPS 延迟。
  - 这组“1.60 KB/s vs 370 MB/s”的同区反差极具教育意义：第一，它证明光速云 5 张 MiaoKo 图<strong>没有被手动删行过滤</strong>，真实保留了死节点；第二，它印证了为什么光速云在地区分布上配置了 <code>美国×10</code>、<code>香港×20</code>、<code>日本×10</code>、<code>新加坡×10</code>——当某一个具体编号（如美国 02）发生上游宕机或临时阻塞时，客户端自动测速组可以无缝切到美国 01/03/04 等其余 9 个正常节点。

### 2. 70 节点单线程流媒体详测（VLESS / AnyTLS）：逐平台解锁边界矩阵

为什么 MiaoKo 4.7.0 在做流媒体解锁检测时，专门把后端标注从 32 线程改为了 <strong><code>[A14-1] 珠海联通 9Gbps 单线程</code></strong>？因为流媒体 CDN 对单 IP 短时间高频并发请求极为敏感，用单线程依次探测才能模拟真实用户的单一播放请求，避免触发误封。该张 70 节点单线程截图留下了极其宝贵的风控实证：

| 检测平台 | 实拍覆盖结果（70 节点 VLESS / AnyTLS 单线程） | 结合 62 节点图补充交叉核验 | 消费者实用避坑结论 |
|---|---|---|---|
| <strong>YouTube</strong> | <strong>新加坡与台湾节点几乎全部显示 <code>送中(CN)</code></strong> | 无单独冲突记录 | <strong>高频踩坑区</strong>：若为了去广告或开启 YouTube Premium 后台播放/家庭组定位，切勿盲选新加坡或台湾节点，优先测试美/日/未送中节点 |
| <strong>TikTok</strong> | <strong>香港节点多节点失败</strong>，仅部分节点显示 <code>解锁(ALISG)</code> | 与香港地区政策及本地 IP 属性一致 | 香港节点并非全部可用 TikTok，依赖 TikTok 运营或跨境电商的用户应在美/日/新等对应地区逐一实测 |
| <strong>Netflix / Disney+</strong> | <strong>美国、日本、香港节点整体解锁率较高</strong> | 广西移动 62 节点图中曾出现<strong>台湾 Disney+ 失败</strong> | 追剧主力推荐美、日、港节点；使用台湾节点看 Disney+ 需以当次客户端实测为准 |
| <strong>Abema / 巴哈姆特动画</strong> | <strong>日本 Abema 多节点失败</strong>；<strong>台湾巴哈姆特动画多节点解锁</strong> | — | 巴哈姆特动画疯体验较友好；但专门看日本 Abema 直播的用户需警惕，当前样本显示多数日区 IP 被 Abema 风控拦截 |
| <strong>OpenAI / Gemini</strong> | 结合 62 节点及兼容性档案：香港 OpenAI 多仅 <code>APP(HK)</code>；<strong>日本与美国节点在该次测试中出现 Gemini 失败</strong>；新加坡同时解锁 OpenAI 与 Gemini | <code>availability.json</code> 将光速云 ChatGPT 与 Gemini 均谨慎定级为 <code>conditional</code> | <strong>切勿迷信“全区全解锁”</strong>：网页版 ChatGPT 与 Gemini 建议优先锁定新加坡或特定解锁节点 |
| <strong>电信-英国 01/02</strong> | <strong><code>电信-英国01/02</code> 请求失败</strong> | 广西移动 62 节点中<code>德国01</code> 仅 <code>43.08 KB/s</code> | 欧洲冷门节点（英/德）可用性与连通率波动远高于亚太及美西主力集群 |

---

## 四、深挖 2026-08-11 14:32 CST 截图与 2026-10-19 文字表：还原完整时间轴

### 1. `2026-08-11 14:32:56 CST` MAI-TEST-BOT 原始截图的独特价值

在 `batch-2026-08-11` 同批 16 张原始截图中，光速云（<code>ev-guangsuyun-0811</code>）排在午后白天队列（14:32:56 CST），紧邻唯兔云（13:55:08）与光年梯（14:38:04）。尽管它不是晚高峰样本，但相比 5 张 MiaoKo 图，它补齐了两个不可或缺的审计要素：
1. <strong>不可篡改的图内精确时钟与批次哈希锚点</strong>：底部清晰打印 <code>2026-08-11 14:32:56 CST</code> 与 <code>MAI-TEST-BOT 2.0.0-dev</code> 版本号，其原始文件 SHA-256 为 <code>988CD36D8FCFC6AA0C3DCC43DAB974074F5C3472EE4DD589104376784073CEFE</code>，证明在 8 月中旬珠海联通 5Gbps 32线程 Shadowsocks 标准横比批次中，光速云完成了全套节点连通与吞吐检验。
2. <strong>UDP / NAT 类型探测字段</strong>：MiaoKo 截图侧重于 TLS RTT、HTTPS Ping 与流媒体列表，而 <code>MAI-TEST-BOT 2.0.0-dev</code> 在同一行节点数据中直接输出了 <code>UDP / NAT</code> 穿透状态字段，这对需要评估 Telegram 语音通话、QUIC/HTTP3 加速与联机 NAT 类型的用户具有补充参考意义。

### 2. `2026-10-19` 非晚高峰五地区文字记录：物理延迟梯度的参考意义

在 `performance.json` 中，光速云拥有完整的 5 地区 <code>2026-10-19</code> 文字参考记录（与其他 15 个具备数值的品牌一样，明确标注 <code>non_peak_hours</code> 与 <code>user_supplied</code>）：

| 地区 | 延迟（ms） | 下载参考值（Mbps） | 折合理论字节速率 | 与 8/11、8/19 截图的交叉对比解读 |
|---|---|---|---|---|
| <strong>香港</strong> | <code>22 ms</code> | <code>529 Mbps</code> | 约 <code>66.13 MB/s</code> | 延迟与长沙电信 2Gbps TLS RTT（20–31ms）吻合，速率接近单用户千兆闲时常见峰值 |
| <strong>台湾</strong> | <code>41 ms</code> | <code>114 Mbps</code> | 约 <code>14.25 MB/s</code> | 符合台湾线路非峰值常见带宽调度水位 |
| <strong>新加坡</strong> | <code>46 ms</code> | <code>387 Mbps</code> | 约 <code>48.38 MB/s</code> | 约 48 MB/s 速率与广西移动 2Gbps 新加坡均速（50.13–53.12 MB/s）处于同一量级 |
| <strong>日本</strong> | <code>57 ms</code> | <code>135 Mbps</code> | 约 <code>16.88 MB/s</code> | 处于 16 品牌日本参考值中段（105–150 Mbps） |
| <strong>美国</strong> | <code>143 ms</code> | <code>18 Mbps</code> | 约 <code>2.25 MB/s</code> | 与 9Gbps 32线程美西 313–370 MB/s 形成强烈反差，体现单端非高并发环境下跨太平洋长距离 BDP 约束 |

从这份 10/19 记录再次印证了一个核心规律：<strong>美国节点在 143ms 高延迟下，单端常规测速可能只有 18 Mbps，但一旦用 9Gbps 32线程并行拉满，总吞吐又能冲上 300+ MB/s</strong>。因此普通消费者看“美国看 4K 缓冲”或“AI 流式对话”时，更应关注 10/19 的单端参考与稳定性，而不是被 32 线程跑分迷惑。

---

## 五、晚高峰实测缺失边界声明与商业套餐核查

在机场塔，商业推荐排位（01 光速云）与证据审计纪律是严格分离的：<strong>主推不等于免检，商业推广位绝不换取对晚高峰证据缺失的隐瞒</strong>。

### 1. 为什么必须反复强调“尚无光速云晚高峰实测图”？

核查全部 24 张截图，真正印有 <code>20:00–23:00 CST</code> 晚高峰时间戳的只有 <strong>无忧链接（21:40 / 21:47）</strong>、<strong>宇宙云（21:04，已归档 historical）</strong>、<strong>U1S1（22:33）</strong> 与 <strong>极连云（22:46）</strong>。光速云的三组数据中：
- 8/11 截图拍于 <code>14:32:56 CST</code>（午后低负载）；
- 8/19 五张 MiaoKo 图没有任何图内时间印记（<code>no-printed-timestamp-file-mtime-only</code>）；
- 10/19 文字表原文注明 <code>non_peak_hours</code>（非晚高峰）。

因此，<strong>没有任何依据可以宣称光速云“晚高峰必定零降速”</strong>。尽管光速云官方资料记载了 <code>IEPL专线</code>、<code>企业级内网专线</code>、部分套餐 <code>IPLC</code>、单节点最高 <code>2.5Gbps</code> 以及香港×20、日本×10、新加坡×10、美国×10、台湾×5 的较深节点池储备（理论上有助于抗拥塞与分流），但晚高峰 20:00–23:00 在你家本地宽带上的实际表现，仍然必须靠你自己用月付套餐实测完成最后一块拼图。

### 2. 光速云 7 档在售套餐与消费避坑清单（基于 `plans.json` 核验）

<ServiceAvailabilityMatrix brand-slug="guangsuyun" />

结合 `plans.json` 登记的光速云 7 档套餐结构，消费决策前务必逐条核对以下硬事实：

1. <strong>常规月付四档（支持 <code>1x</code> 流量倍率，适合试错与主力日常）</strong>：
   - <strong>极速版</strong>：<code>¥25/月</code> · <code>168GB/月</code>（约 ¥0.149/GB，新手入坑试错与测试晚高峰的最优起点）；
   - <strong>流光版</strong>：<code>¥34/月</code> · <code>268GB/月</code>（约 ¥0.127/GB，高频视频与 AI 重度办公性价比高）；
   - <strong>量子版</strong>：<code>¥68/月</code> · <code>568GB/月</code>（适合多设备家庭共享或云盘/代码镜像同步）；
   - <strong>无界版</strong>：<code>¥138/月</code> · <code>900GB/月</code>（重度吞吐场景）；
   - <strong>定制套餐</strong>：<code>¥680/月</code> · <code>500GB/月</code>（面向特定企业/定制线路需求，不建议普通个人用户选购）。
2. <strong>两个最易被误读的特殊周期套餐（不参与常规折扣）</strong>：
   - <strong>轻量版（<code>¥99/年</code>，每月 <code>69GB</code>）</strong>：年付一次性支出 <code>¥99</code>（折合 <code>¥8.25/月</code>），<code>discountEligible: false</code>。适合已经用月付验证过本地晚高峰无碍、且每月流量在 60GB 以内的轻度用户，<strong>不可按月花 8.25 元单买</strong>。
   - <strong>致敬斯诺克 147 永久套餐（<code>¥147</code> 一次性付费，<code>247GB</code> 总流量）</strong>：<strong>不是每月 247GB！</strong> 它是 <code>total_one_time</code> 一次性总流量包，247GB 用完即止，且同样不参与常规折扣；原文中的“永久/不过期”属于流量包有效期计费描述，绝不代表服务商提供任何“永久运营”承诺。

### 3. 分场景消费决策步骤与实操清单

- <strong>第一步：确认自身所在地运营商与主力场景</strong>
  - 若你身处华南/华中电信或广西等华南移动，对香港、新加坡延迟敏感，光速云在 62 节点实测中展现了 20–69ms TLS RTT 的良好基底；
  - 若你身处京津冀或北方联通，务必牢记河北联通 62 节点图中 <code>1000–1800ms</code> HTTPS 延迟的前车之鉴——<strong>必须先买 ¥25 极速版月付</strong>，在晚上 21:00–22:30 亲自测试网页打开速度与 AI 首字响应，切勿上来直接买 99 年付或 147 流量包。
- <strong>第二步：在 Clash / Mihomo 客户端预设三套防踩坑分流策略</strong>
  - <strong>ChatGPT / Claude / Gemini 分流组</strong>：避开香港节点（实测多仅 <code>APP(HK)</code> 与 Gemini 失败），优先绑定新加坡节点（实测双解锁），若日本/美国节点当期遭遇 Gemini 失败则自动故障转移至新加坡；
  - <strong>YouTube 无广告 / Premium 区域组</strong>：避开实测大面积 <code>送中(CN)</code> 的新加坡与台湾节点，手动测试美国、日本或香港组中仍保留海外属地的节点；
  - <strong>异常节点容灾组（URLTest）</strong>：针对美国 02（<code>1.60 KB/s</code>）等偶发长尾单点失效，保持 <code>interval: 300</code> 的自动测速切换策略，充分利用同区 10–20 个节点的冗余池。
- <strong>第三步：留存备用低价不限时兜底通道</strong>
  - 若业务绝对不能断网，建议额外保留一个不同上游的小额备用方案（如站内收录的非顶部商业库品牌小明 Cloud 需注意其 365 天 20 元 600G/40 元 2000G 为全年总流量），确保单家遇到维护或送中波动时可随时切线。如需通过机场塔官方频道外围入口核对最新推广代码 <code>AMM</code> 或纠错，可留意站内公告与 Telegram <code>@XXFF555333</code>（非官方客服）。

---

## 六、光速云 6 份原始截图证据逐张查验

以下灯箱完整收录了光速云的 1 张 `2026-08-11 14:32:56 CST` 截图与 5 张 `2026-08-19` MiaoKo 截图，点击任意预览图即可调阅未改动原图并核对底部 SHA-256 哈希值：

<EvidenceLightbox brand-slug="guangsuyun" />

---

## 延伸阅读与核查入口
- [返回性能观测中心总览](/observatory/)
- [查看光速云 30 维度旗舰深度评测（含套餐账单与线路分析）](/reviews/guangsuyun/)
- [浏览历史测速档案库（四批次工具对比）](/observatory/history/)
- [查看晚高峰（20:00–23:00 CST）认证标准与实拍对比](/observatory/peak-hours/)
- [打开历史性能截图查询工具](/tools/#history-query)

<FaqAccordion :items="[
  { q: '光速云在机场塔的三大性能来源分别是什么，各自处于什么时间段？', a: '第一组是 2026-08-11 14:32:56 CST 拍摄的 MAI-TEST-BOT 2.0.0-dev 截图（珠海联通 5Gbps 32线程 Shadowsocks，属午后白天时段）；第二组是文件修改时间为 2026-08-19 的 5 张 MiaoKo 截图（含长沙电信、广西移动、河北联通 62 节点 2Gbps 6线程 SS 图，以及珠海联通 9Gbps 70 节点 VLESS/AnyTLS 测速与单线程解锁图，均未在图内打印时间戳，时段记为 unknown）；第三组是 2026-10-19 五地区文字表（原文注明非晚高峰且无截图）。' },
  { q: '为什么光速云目前没有被标注为“已认证晚高峰实测”？', a: '机场塔执行严格的晚高峰认证规则：只有截图内部明确打印 20:00:00 至 23:00:00 CST 时间戳的样本才能标为 peak_hours。光速云 8/11 截图打印时间是 14:32:56 CST，10/19 文字表原文注明非晚高峰，而 5 张 MiaoKo 截图图内没有任何时钟印记。因此站点如实保留“尚无光速云晚高峰实测截图”的边界声明，不将白天或无时钟图冒充晚高峰背书。' },
  { q: '光速云 62 节点三网 Shadowsocks 测试中，为什么河北联通 HTTPS 延迟会跳升至 1000ms 以上？', a: '在同源 62/62 节点 2Gbps 6线程测试中，长沙电信香港专线 TLS RTT 为 20–31ms、HTTPS 延迟 81–111ms；而跨省后的河北联通香港专线 TLS RTT 升至 53–102ms，HTTPS 延迟大面积攀升至 210–1347ms（多节点落在 1000–1800ms 区间），均速回落至 18.90–35.93 MB/s。这揭示了国内跨省骨干网调度与南方/北方入口路径差异对完整首包请求耗时的放大效应。' },
  { q: '光速云 70 节点 VLESS 与 AnyTLS 解锁图具体暴露了哪些平台限制与单点异常？', a: '在珠海联通 9Gbps 单线程流媒体详测中，新加坡与台湾节点对 YouTube 几乎全部显示送中(CN)；香港节点 TikTok 多数失败（仅部分解锁 ALISG）；日本 Abema 多失败；电信-英国01/02 请求失败；同时 62 节点图显示香港 OpenAI 多仅限 APP(HK) 且香港/日本/美国部分节点 Gemini 失败。而在 32 线程测速图中，香港均速达 375–424 MB/s，但美国 02 节点实测仅 1.60 KB/s。' },
  { q: '光速云 99 年付轻量版与 147 元致敬斯诺克套餐在计费上有哪些容易误解的地方？', a: '99 元轻量版为年付一次性支付 99 元、每月重置 69GB 流量（折合 8.25 元/月），不可按月单独购买且不参与常规折扣；147 元致敬斯诺克套餐为一次性付费 147 元购买 247GB 总流量，属于用完即止的总量计费而非每月重置 247GB，且同样不参与常规折扣，宣传中的流量不过期仅指流量包有效期规则，不构成任何长期运营承诺。' },
  { q: '北方宽带用户或高依赖 ChatGPT/YouTube 无广告用户该如何理性试用光速云？', a: '建议严格执行三步试错：第一，优先选择 25 元/月（168GB）等月付档位配合可用优惠码试测本人晚高峰本地直连与网页打开体感，不要首单直接锁死长周期；第二，将工作流中的 OpenAI 网页版与 Gemini 分流至新加坡等已实测解锁区，避开香港仅 APP(HK) 与英国失败节点；第三，使用 YouTube 时若介意新加坡/台湾送中(CN) 影响，应实测筛选非送中地区节点并配置备用兜底。' }
]" />
