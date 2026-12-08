---
title: Mbps 与 MB/s 如何换算？读懂测速图必学基础｜机场塔网络学院
shortTitle: Mbps 与 MB/s 如何换算
description: 彻底区分网络运营商常用的比特率 Mbps 与文件下载常用的字节率 MB/s，结合站内 MAI-TEST-BOT 与 MiaoKo 测速图以及 2026-10-19 文字表演示完整换算规则。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 100Mbps 的宽带或机场节点，理论最大下载速度是多少 MB/s？
    a: 按照 1 Byte = 8 bits 的标准换算关系，100Mbps 除以 8 等于 12.5 MB/s。由于数据包在传输过程中还要承担以太网帧头、IP/TCP 协议头以及 TLS/代理协议加密封装开销，日常下载工具里实际能看到的稳定极速通常在 10.5–11.5 MB/s 左右。
  - q: 为什么机场塔 2026-10-19 的文字汇总表写的是 529，而 MiaoKo 测速截图里写的却是 35.35–42.57？
    a: 两者使用的计量单位完全不同。2026-10-19 的五地区文字表采用的是比特率 Mbps，光速云香港记录的 529 Mbps 换算成字节率约为 66.13 MB/s；而 MAI-TEST-BOT 与 MiaoKo/喵速测速截图采用的是字节率 MB/s，长沙电信 2Gbps 6线程下测出的 35.35–42.57 MB/s 换算成比特率约为 282.8–340.56 Mbps。
  - q: 测速软件或文件管理器里的 MiB/s 和 MB/s 有区别吗？差距大吗？
    a: 有细微区别。网络通信界通常采用十进制换算（1 MB = 1,000,000 Bytes，1 Mbps = 1,000,000 bits/s），而部分桌面下载器与测速脚本底层按二进制（1 MiB = 1,048,576 Bytes）统计。1 MB/s 与 1 MiB/s 相差约 4.86%，虽然远小于 b 与 B 之间 8 倍的鸿沟，但在精密对比时仍建议留意工具后缀。
  - q: 看到测速截图上出现 1.60 KB/s、17.59 KB/s 或 0.00 B/s 代表什么？
    a: 它们同样属于字节率单位，只是比 MB/s 小了一个到两个数量级（1 MB/s ≈ 1000 KB/s 或 1024 KiB/s）。像光速云美国 02 的 1.60 KB/s 或无忧链接 SIN-02 的 17.59 KB/s，折算成宽带口径仅零点零几 Mbps，实际上代表该节点在测速当时处于几乎不可用的假死或严重阻塞状态；0.00 B/s（如微风网络台湾 02）则是彻底无数据回传。
  - q: 怎么一眼防止被营销文章混用 Mbps 和 MB/s 误导？
    a: 养成检查字母大小写的习惯：小写 b（bit，如 Mbps、Gbps、Kbps）是带宽口径，大写 B（Byte，如 MB/s、KB/s、GB/s）是文件大小传输口径。凡是只写“500M 极速”而不写清楚是 Mbps 还是 MB/s 的宣传文，或者把某家 60 MB/s 和另一家 120 Mbps 放在一起对比的文章，都应先统一换算成同一单位再做判断。
---

# Mbps 与 MB/s 如何换算？读懂测速图必学基础

> <strong>直接结论（Answer-First）</strong>：计算机存储与网络通信使用两套不同进制单位——<code>1 Byte（字节） = 8 bits（比特）</code>，因此 <strong><code>1 MB/s = 8 Mbps</code></strong>，反向换算为 <strong><code>1 Mbps = 0.125 MB/s</code></strong>。一条标称 <code>100Mbps</code> 的宽带，理论绝对峰值只有 <code>12.5 MB/s</code>（扣除协议封装开销后实际约 <code>10.5–11.5 MB/s</code>）。读任何测速截图或评测表格前，必须先盯住单位里的字母 <code>b</code> 究竟是小写还是大写。

在机场塔（[jichangt.homes](https://jichangt.homes)）接触大量读者反馈时，最常见的误解之一就是：“我明明装了 500 兆宽带，用测试图看到节点写着 40 多，是不是被严重限速了？”实际上，这种困惑往往源自把电信运营商宣传的“500 兆（<code>500 Mbps</code>）”和测速软件打印出来的“40 多兆每秒（<code>40+ MB/s</code> ≈ <code>320+ Mbps</code>）”当成了同一个单位。如果不先把 <code>Mbps</code> 与 <code>MB/s</code> 彻底拆开算清，不仅看懂测速图会南辕北辙，还极易掉进不良推广文刻意制造的“8 倍数字幻觉”里。

---

## 一、底层工程原理：为什么会有 8 倍的换算差？

### 1. 小写 b（bit）与大写 B（Byte）的物理分工

在通信工程与物理层传输领域，光纤脉冲、无线电波与交换机端口处理的是连续流过的二进制位（<strong>bit，比特</strong>），因此运营商宽带套餐（如 <code>300M</code>、<code>1000M</code>）、服务器网卡标称（如 <code>2.5Gbps</code>、<code>9Gbps</code>）以及部分文本测速表习惯使用<strong>比特率</strong>：<code>Kbps</code>、<code>Mbps</code>、<code>Gbps</code>。

而在操作系统、浏览器与文件传输世界里，硬盘存储与文件大小计量的是字节（<strong>Byte</strong>）。早期 ASCII 字符编码规定 <code>1 个英文字符占用 8 个二进制位</code>，于是形成了沿用至今的铁律：<strong><code>1 Byte = 8 bits</code></strong>。因此，浏览器下载进度条、IDM、Steam 以及 <code>MAI-TEST-BOT</code>、<code>MiaoKo / 喵速</code> 这类代理测速工具输出的下载速率，几乎全部使用<strong>字节率</strong>：<code>B/s</code>、<code>KB/s</code>、<code>MB/s</code>。

### 2. 十进制（1000）vs 二进制（1024）与协议封装损耗

在把理论带宽换算为真实文件传输速率时，除了最核心的“除以 8”，工程师还会同时考虑两项微小但真实存在的折损：

- <strong>千进制与 1024 进制之差</strong>：网络带宽标准严格遵循国际单位制十进制（<code>1 Mbps = 1,000,000 bits/s</code>），而部分客户端或操作系统界面采用二进制字节（<code>1 MiB = 1,024 × 1,024 Bytes = 1,048,576 Bytes</code>），两者会带来约 <code>4.86%</code> 的账面差异。
- <strong>多层网络封装头部开销（Overhead）</strong>：您下载一个 100MB 的压缩包时，实际在代理隧道里飞行的并不全是文件净荷（Payload）。数据包外层必须依次包裹以太网帧头、IP 头、TCP/UDP 头、TLS 加密记录头以及 Shadowsocks/VMess/VLESS 代理协议头，还要加上少量的 TCP ACK 控制包与重传冗余。通常有效载荷占比在 <code>85%–92%</code> 之间。

综合以上两项，工程上常用的快捷心算口诀是：<strong>理论极速 = <code>Mbps ÷ 8</code>，真实可用上限 = <code>Mbps × 0.11</code> 左右</strong>（即千兆宽带真实单次满载大约能看到 <code>110–115 MB/s</code>）。

---

## 二、常用网络带宽与实际下载速度换算速查表

下面的对照表覆盖了国内家庭宽带、机场文字记录以及常见服务器测速后端的典型档位，建议直接收藏对照：

| 标称带宽 / 比特率（<code>Mbps / Gbps</code>） | 理论字节率峰值（<code>÷ 8</code>） | 扣除封装损耗后的实际可预期上限 | 常见对应真实场景 |
|---|---|---|---|
| <code>18 Mbps</code> | <code>2.25 MB/s</code> | <code>1.9–2.1 MB/s</code> | 2026-10-19 文字表部分美西节点记录区间，足够浏览网页与 1080p 缓冲 |
| <code>50 Mbps</code> | <code>6.25 MB/s</code> | <code>5.3–5.8 MB/s</code> | 老旧百兆口或远距离跨洋节点单连接常见吞吐 |
| <code>100 Mbps</code> | <code>12.50 MB/s</code> | <code>10.5–11.5 MB/s</code> | 入门百兆宽带或老旧百兆网线/百兆路由器端口上限 |
| <code>300 Mbps</code> | <code>37.50 MB/s</code> | <code>32–34.5 MB/s</code> | 家庭主流 300M 宽带满载上限（接近光速云长沙电信实拍均值） |
| <code>500 Mbps</code> | <code>62.50 MB/s</code> | <code>54–57.5 MB/s</code> | 家庭 500M 宽带上限（接近 2026-10-19 文字表香港区间 <code>481–548 Mbps</code>） |
| <code>1000 Mbps（1Gbps）</code> | <code>125.00 MB/s</code> | <code>108–115 MB/s</code> | 家庭千兆宽带与常规千兆网口物理极限 |
| <code>2000 Mbps（2Gbps）</code> | <code>250.00 MB/s</code> | <code>215–230 MB/s</code> | U1S1 / 一翻云等标称端口及长沙电信/广西移动/河北联通测速后端物理端口 |
| <code>2.5 Gbps（2500Mbps）</code> | <code>312.50 MB/s</code> | <code>270–288 MB/s</code> | 光速云标称单节点峰值端口上限，需本机 2.5G 网卡与多线并发才能触及 |
| <code>5 Gbps</code> / <code>9 Gbps</code> | <code>625 MB/s</code> / <code>1125 MB/s</code> | <code>540+ MB/s</code> / <code>980+ MB/s</code> | <code>MAI-TEST-BOT</code>（5Gbps）与 <code>MiaoKo</code>（9Gbps）机房测速后端，家用宽带无法复现 |

---

## 三、站内真实数据对撞：看懂“文字表 Mbps”与“测速图 MB/s”

在查阅机场塔（[性能与测速记录](/evidence/)）的不同来源数据时，如果忽略单位切换，就会得出完全错误的结论。我们来看两组真实归档样本的换算对比：

### 1. 同一套计量体系的跨网对比（`MiaoKo` 字节率 `MB/s` → `Mbps`）

- <strong>光速云（长沙电信 2Gbps 6线程 Shadowsocks）</strong>：香港专线测得平均速度 <code>35.35–42.57 MB/s</code>。乘以 8 换算后为 <strong><code>282.8–340.56 Mbps</code></strong>，意味着在 6 线程并发下就接近吃满 300M 级别家庭宽带。
- <strong>光速云（广西移动 2Gbps 6线程 Shadowsocks）</strong>：新加坡测得 <code>50.13–53.12 MB/s</code>，换算后相当于 <strong><code>401.04–424.96 Mbps</code></strong>；而同图中保留的异常节点 <code>德国 01</code> 仅跑出 <code>43.08 KB/s</code> 与 <code>199.08 KB/s</code>，换算后大约只有 <code>0.34 Mbps</code> 与 <code>1.59 Mbps</code>，属于典型的故障低速样本。
- <strong>光速云（珠海联通 9Gbps 32线程 VLESS）</strong>：香港多节点均值高达 <code>375.35–424.21 MB/s</code>，换算成比特率高达 <strong><code>3002.8–3393.7 Mbps</code></strong>（约 <code>3.0–3.4 Gbps</code>）。与此同时，同一张图里的 <code>美国 02</code> 异常样本只有 <code>1.60 KB/s</code>（峰值 <code>16.00 KB/s</code>），换算后约 <code>0.013 Mbps</code>，几乎彻底断流。
- <strong>微风网络（7/19 珠海联通 9Gbps 32线程 Vless）</strong>：香港 01–15 均值 <code>468.91–546.20 MB/s</code>（折合 <code>3751–4370 Mbps</code>），而保留的故障点 <code>台湾 02</code> 为 <code>0.00 B/s</code>（0 Mbps）、<code>日本 05</code> 为 <code>8.00 KB/s</code>（约 <code>0.064 Mbps</code>）。
- <strong>无忧链接（7/18 21:40 CST 晚高峰 9Gbps 32线程 Vless）</strong>：香港 15 节点均值 <code>392.62–554.59 MB/s</code>（折合 <code>3141–4437 Mbps</code>），保留的异常节点 <code>新加坡 SIN-02</code> 为 <code>17.59 KB/s</code>（约 <code>0.14 Mbps</code>）。

### 2. 2026-10-19 非晚高峰文字表（`Mbps` → `MB/s`）

在 2026-10-19 收录的 85 条 <code>user_supplied</code> 非晚高峰文字记录中（需注意：该批无配套截图且原文明确非晚高峰，其中第 09 位隐形人五项全为 <code>None</code>，不得作跨品牌排行），全部数值均以 <code>Mbps</code> 记录。把它除以 8 之后，我们就能还原其真实的下载速度概念：

- <strong>光速云文字样本</strong>：香港 <code>529 Mbps</code>（≈ <code>66.1 MB/s</code>）、新加坡 <code>387 Mbps</code>（≈ <code>48.4 MB/s</code>）、日本 <code>135 Mbps</code>（≈ <code>16.9 MB/s</code>）、台湾 <code>114 Mbps</code>（≈ <code>14.3 MB/s</code>）、美国 <code>18 Mbps</code>（≈ <code>2.25 MB/s</code>）。
- <strong>无忧链接文字样本</strong>：香港 <code>531 Mbps</code>（≈ <code>66.4 MB/s</code>）、新加坡 <code>418 Mbps</code>（≈ <code>52.3 MB/s</code>）、日本 <code>147 Mbps</code>（≈ <code>18.4 MB/s</code>）、台湾 <code>107 Mbps</code>（≈ <code>13.4 MB/s</code>）、美国 <code>17 Mbps</code>（≈ <code>2.1 MB/s</code>）。
- <strong>小明 Cloud 文字样本</strong>（非 13 家商业榜内，年付总流量产品）：香港 <code>429 Mbps</code>（≈ <code>53.6 MB/s</code>）、新加坡 <code>287 Mbps</code>（≈ <code>35.9 MB/s</code>）、日本 <code>105 Mbps</code>（≈ <code>13.1 MB/s</code>）、台湾 <code>104 Mbps</code>（≈ <code>13.0 MB/s</code>）、美国 <code>12 Mbps</code>（≈ <code>1.5 MB/s</code>）。

可以看到，如果不先把 <code>Mbps</code> 除以 8，新手很容易把“香港 529 Mbps”误以为“每秒下载 529 MB 文件”，进而拿去和 9Gbps 机房测出的 <code>424 MB/s</code> 直接对比——实际上，前者换算后是 <code>66.1 MB/s</code>，后者是 <code>3393.7 Mbps</code>，两者相差超过 50 倍的测试端口与并发条件！

---

## 四、警惕文字与截图中的“单位偷换”陷阱

在阅读外部推荐文章、Telegram 频道晒图或机场推广页时，有三种常见手法专门利用 <code>Mbps</code> 与 <code>MB/s</code> 的认知盲区：

1. <strong>故意省略单位只写“M”</strong>：例如宣称“节点实测 300M 起步”，在行文前段暗示像文件下载一样快，实则指 <code>300 Mbps</code>（仅 <code>37.5 MB/s</code>）。
2. <strong>跨品牌混用不同单位制造“倍杀”假象</strong>：将 A 品牌的 <code>80 MB/s</code>（实为 <code>640 Mbps</code>）与 B 品牌的 <code>150 Mbps</code>（实为 <code>18.75 MB/s</code>）并列写成“80 vs 150”，引导读者误以为数字更大的 B 更快，其实 A 的真实速度是 B 的 4.2 倍。
3. <strong>混淆流量配额单位（GB）与速率单位（Mbps）</strong>：有些新手也会把“100Mbps 速率”和“100GB 月流量”混淆。记住一个直观换算：如果您以满载 <code>100 Mbps</code>（即 <code>12.5 MB/s</code>）持续全速下载，每分钟就会消耗 <code>750 MB</code> 流量，不到两小时就能跑完 <code>100 GB</code>（如果节点是 2x 倍率，时间还会再减半）。

---

## 五、读懂测速与日常验证四步排查清单

1. <strong>先查后缀大小写</strong>：看到速率数字先找单位——<code>b</code> 对应比特（<code>Mbps</code> / <code>Kbps</code>），<code>B</code> 对应字节（<code>MB/s</code> / <code>KB/s</code> / <code>B/s</code>）。记住 <code>1 MB/s = 8 Mbps</code>、<code>1 MB/s = 1000 KB/s</code>（或 <code>1024 KiB/s</code>）。
2. <strong>检查客户端实时面板单位</strong>：Clash Verge Rev、FlClash、v2rayN 等桌面客户端右上角或状态栏显示的实时网速通常是 <code>KB/s</code> 或 <code>MB/s</code>（字节率），而 Speedtest.net 网页默认显示的是 <code>Mbps</code>（比特率）。对比两者时一定要把 Speedtest 数值除以 8，或在 Speedtest 设置里手动把单位改成 <code>MB/s</code>。
3. <strong>留意 KB/s 与 B/s 异常长尾</strong>：在一整张 50–70 节点的测速图里，不要只看最亮眼的绿色 <code>MB/s</code> 峰值，必须扫视底部或中间是否夹杂 <code>KB/s</code> 或 <code>0.00 B/s</code> 的断流节点。
4. <strong>结合流量倍率计算实际成本</strong>：跑大文件下载测试（例如测速拉取 4K 视频或系统镜像）会真实扣减套餐流量。测试前务必先确认订阅面板是否为 <code>1x</code> 倍率（如站内明确核实的光速云、星岛梦、唯兔云、无忧链接、灵猫网络），避免一次 10 分钟的满速测速烧掉半个月流量额度。

---

## 六、常见问题解答（FAQ）

<FaqAccordion :items="[
  { q: '100Mbps 的宽带或机场节点，理论最大下载速度是多少 MB/s？', a: '按照 1 Byte = 8 bits 的标准换算关系，100Mbps 除以 8 等于 12.5 MB/s。由于数据包在传输过程中还要承担以太网帧头、IP/TCP 协议头以及 TLS/代理协议加密封装开销，日常下载工具里实际能看到的稳定极速通常在 10.5–11.5 MB/s 左右。' },
  { q: '为什么机场塔 2026-10-19 的文字汇总表写的是 529，而 MiaoKo 测速截图里写的却是 35.35–42.57？', a: '两者使用的计量单位完全不同。2026-10-19 的五地区文字表采用的是比特率 Mbps，光速云香港记录的 529 Mbps 换算成字节率约为 66.13 MB/s；而 MAI-TEST-BOT 与 MiaoKo/喵速测速截图采用的是字节率 MB/s，长沙电信 2Gbps 6线程下测出的 35.35–42.57 MB/s 换算成比特率约为 282.8–340.56 Mbps。' },
  { q: '测速软件或文件管理器里的 MiB/s 和 MB/s 有区别吗？差距大吗？', a: '有细微区别。网络通信界通常采用十进制换算（1 MB = 1,000,000 Bytes，1 Mbps = 1,000,000 bits/s），而部分桌面下载器与测速脚本底层按二进制（1 MiB = 1,048,576 Bytes）统计。1 MB/s 与 1 MiB/s 相差约 4.86%，虽然远小于 b 与 B 之间 8 倍的鸿沟，但在精密对比时仍建议留意工具后缀。' },
  { q: '看到测速截图上出现 1.60 KB/s、17.59 KB/s 或 0.00 B/s 代表什么？', a: '它们同样属于字节率单位，只是比 MB/s 小了一个到两个数量级（1 MB/s ≈ 1000 KB/s 或 1024 KiB/s）。像光速云美国 02 的 1.60 KB/s 或无忧链接 SIN-02 的 17.59 KB/s，折算成宽带口径仅零点零几 Mbps，实际上代表该节点在测速当时处于几乎不可用的假死或严重阻塞状态；0.00 B/s（如微风网络台湾 02）则是彻底无数据回传。' },
  { q: '怎么一眼防止被营销文章混用 Mbps 和 MB/s 误导？', a: '养成检查字母大小写的习惯：小写 b（bit，如 Mbps、Gbps、Kbps）是带宽口径，大写 B（Byte，如 MB/s、KB/s、GB/s）是文件大小传输口径。凡是只写“500M 极速”而不写清楚是 Mbps 还是 MB/s 的宣传文，或者把某家 60 MB/s 和另一家 120 Mbps 放在一起对比的文章，都应先统一换算成同一单位再做判断。' }
]" />

---

## 七、关联知识与实用工具

- [标称网络带宽（2.5Gbps）与实际下载速度的区别](/academy/bandwidth-vs-download-speed/)
- [虚假测速截图与美化评测识别手册](/intel/fake-speedtest/)
- [使用网络性能指标解释器与单位换算工具](/tools/#metric-explainer)
- [返回网络学院 35 篇知识总览](/academy/) · [查看事实与原始证据中心](/evidence/)
