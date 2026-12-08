---
title: sing-box (SFA / SFI / SFM) 客户端百科：官方下载渠道、内核协议与品牌兼容｜机场塔
shortTitle: sing-box (SFA / SFI / SFM)
description: sing-box (SFA / SFI / SFM) 完整技术档案：支持 windows, macos, android, ios, linux 平台、sing-box 内核、VLESS, VMess, Trojan, Shadowsocks, Hysteria 2, TUIC 协议，附官方渠道与维护状态核实。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 官方提到的 SFA、SFI、SFM 分别代表什么？和 Hiddify、Karing 有什么关系？
    a: SFA（sing-box for Android）、SFI（sing-box for iOS / tvOS）和 SFM（sing-box for macOS）是 SagerNet 官方发布的原生图形客户端家族。它们直接运行最原汁原味的 sing-box 内核，而 Hiddify、Karing、NekoBox 与 HomeProxy 等第三方工具则是在 sing-box 核心之上套用或二次开发的图形外壳。
  - q: 为什么在官方 sing-box 客户端里直接粘贴机场的 Clash YAML 或 V2Ray URI 订阅链接会报错？
    a: 因为官方原生客户端只接收严格符合语法规范的 sing-box JSON 配置文件（Profile），并不内置将裸 URI 列表或 Clash YAML 自动翻译为 JSON 的前端转换器。若机场面板本身没有提供 sing-box 原生 JSON 订阅输出，必须通过合规的订阅转换模板生成合法 JSON，或者改用支持多格式转换的 Karing / Hiddify。
  - q: 官方 sing-box 在协议支持上相比其他客户端有什么领先之处？
    a: 根据机场塔客户端档案，sing-box 原生客户端直接完整涵盖 VLESS、VMess、Trojan、Shadowsocks、Hysteria 2 以及 TUIC 协议，同时其二进制规则集（.srs 格式 rule_set）与轻量路由结构能够以极低内存跑通现代复杂分流，尤其契合 iOS 严格的 Network Extension 内存限额。
  - q: 更新到最新版 sing-box 后，以前能用的旧 JSON 配置为什么提示废弃字段（deprecated）或直接报错启动失败？
    a: sing-box 上游处于高度活跃演进中，核心团队会定期淘汰旧版 DNS、Inbound 嗅探或 GeoIP/GeoSite 写法并推出新的结构规范（例如全面转向基于 rule_set 的规则集与更新 DNS/Outbound 字段语义）。升级大版本前务必对照官方迁移说明同步修订 JSON 配置，不可将多年前的静态 JSON 模板原封不动长期沿用。
  - q: 哪些机场的订阅可以直接用于官方 sing-box（SFA/SFI/SFM）？
    a: 机场塔兼容性表中将所有支持第三方订阅的机场针对 sing-box 系标注为 conditional_sub_format：如光速云、大佬云、极连云、速界、光年梯、小明 Cloud、可信云等均开放第三方订阅，但能否被官方 SFA/SFI/SFM 直接导入，完全取决于该机场订阅接口是否实际下发合规的 sing-box JSON 格式；而飞猫云、隐形人等 7 家专属端品牌及快狸常规周期套餐则无法导入。
---

# sing-box (SFA / SFI / SFM) 客户端完整百科档案

> <strong>核心定位（Answer-First）</strong>：通用现代代理平台与官方客户端（SFA/SFI/SFM），使用原生 JSON 配置。官方获取渠道为 <strong>GitHub / 官方文档 / App Store</strong>（许可证/价格属性：<code>GPL-3.0</code> / <code>free_open_source</code>）。<strong>请记住：客户端本身支持某项协议，并不自动代表能导入所有机场订阅，须同时核查机场是否开放第三方订阅输出。</strong>

如果把 2026 年的现代代理客户端生态比作操作系统内核与发行版的关系，那么由 SagerNet 团队主导开源的 <strong>sing-box</strong> 就是名副其实的“通用现代内核基石”。无论是跨平台热门前端 Hiddify、Karing，还是安卓进阶工具 NekoBox、OpenWrt 现代插件 HomeProxy，乃至苹果端工具 Streisand 的部分引擎能力，背后都在直接调用或深度依托 `sing-box`。而由上游团队亲自维护的官方客户端家族——即面向 Android 的 <strong>SFA</strong>、面向 iOS/tvOS 的 <strong>SFI</strong> 与面向 macOS 的 <strong>SFM</strong>（以及 Windows/Linux 上的原生命令行与守护服务）——则代表了最纯净、零中间层损耗、第一时间同步新协议特性的参考实现。结合机场塔（[jichangt.homes](https://jichangt.homes)）截至 <strong>2026-12-08</strong> 的技术档案，本文将全面梳理官方 sing-box 的规格边界、JSON 配置体系、TUN 与 DNS 架构及常见版本升级排错要点。

---

## 一、技术规格与官方来源

| 属性维度 | 核实记录 |
|---|---|
| <strong>软件名称与别名</strong> | sing-box (SFA / SFI / SFM)（sing-box） |
| <strong>支持操作系统</strong> | windows, macos, android, ios, linux |
| <strong>支持 CPU 架构</strong> | x64, arm64 |
| <strong>底层网络内核</strong> | sing-box |
| <strong>支持代理协议</strong> | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2, TUIC |
| <strong>配置与订阅格式</strong> | sing-box JSON |
| <strong>当前维护状态</strong> | active |
| <strong>官方核实地址</strong> | <a href="https://github.com/SagerNet/sing-box" target="_blank" rel="nofollow noopener">https://github.com/SagerNet/sing-box ↗</a> |

对照标准档案，官方 sing-box 在协议矩阵中展现出极高的完整度：除囊括 `VLESS`、`VMess`、`Trojan` 与 `Shadowsocks` 外，还原生内置基于 UDP/QUIC 的 `Hysteria 2` 与 `TUIC` 现代传输协议。但与上述所有“友好套壳客户端”截然不同的关键边界在于：<strong>官方版配置与订阅格式栏仅列出 `sing-box JSON` 一项</strong>——这既赋予了它极致的执行效率与可控性，也划定了极高的工程入门门槛。

---

## 二、SFA / SFI / SFM 家族分工与官方获取渠道

官方 sing-box 在不同操作系统上的部署形式存在明显区别，动手安装前应认准各自对应的正版渠道：
- <strong>Android（SFA：sing-box for Android）</strong>：从 GitHub <code>SagerNet/sing-box</code> Releases 页面下载官方签名 APK，或在官方说明指引的合规商店通道获取。它内置完整 Android `VpnService` 与分应用代理界面，支持本地导入或远程拉取 `sing-box JSON` Profile。
- <strong>iOS / iPadOS / tvOS（SFI：sing-box for iOS）</strong>：同样受大陆区 App Store 合规下架限制，必须使用个人自备的<strong>非大陆区 Apple ID</strong>（如美区、港区）在官方 App Store 免费下载，无需购买任何共享账号或第三方改包。值得一提的是，SFI 还支持 Apple TV（tvOS）端部署，是家庭电视大屏极少见的原生开源零付费方案之一。
- <strong>macOS（SFM：sing-box for macOS）</strong>：提供通过非大陆区 Mac App Store 分发的沙盒版以及 GitHub Releases 提供的独立包（Standalone）。两者在系统网络扩展（System Extension）权限触发与后台服务驻留方式上略有差异，使用前需留意 macOS“隐私与安全性”中的系统扩展放行提示。
- <strong>Windows 与 Linux</strong>：官方仓库主要提供高性能原生命令行二进制可执行文件与系统服务脚本（配合 `systemd` 或 Windows 服务运行）；若桌面普通用户希望获得直观的图形化托盘窗口、延迟测速条与节点点击界面，通常建议优先采用 [Hiddify](/clients/hiddify/) 或 [Karing](/clients/karing/)，或者配合专业前端工具使用。

---

## 三、原生 sing-box JSON 结构解析与订阅导入边界

官方客户端拒绝直接吞下杂乱的 `ss://`、`vless://` 裸节点链接或 `Clash YAML` 文件，一切行为必须由一份结构严谨的 `sing-box JSON` 配置文件驱动。理解这份 JSON 的五大核心模块，是从“盲目复制粘贴”迈向“自主排错”的关键一步：

1. <strong>`log`（日志与排错级别）</strong>：控制日志输出详细程度（如 `info`、`warn`、`debug`）。在日常稳定运行阶段保持 `warn` 或 `info` 即可减少磁盘 I/O；当遇到特定网站打不开、DNS 解析失败或节点握手异常时，临时调至 `debug` 可直接在官方客户端 Logs 面板看到每条连接命中了哪条路由规则与哪个 DNS 服务器。
2. <strong>`dns`（多路异步 DNS 引擎）</strong>：这是 `sing-box` 极其强悍的一环。它支持定义多个 DNS Server（例如指向国内直连的 DoH/Do53 与经代理隧道出去的海外加密 DNS），并可结合 `fakeip` 内存池与域名规则集决定每个域名由谁负责解析。正确拆分的 `dns` 模块可以彻底消除海外域名被运营商污染、以及国内 CDN 域名被远端代理 DNS 解析到国外边缘节点导致访问龟速的问题，完整原理可参考 [DNS 配置与防泄露指南](/academy/dns-configuration/)。
3. <strong>`inbounds`（入站与 TUN 虚拟网卡）</strong>：对于桌面与移动客户端，核心入站通常是一个 `tun` 接口（在各端图形界面中自动接管系统 VPN/虚拟网卡流量）以及可选的 `mixed`（HTTP/SOCKS5 混合本地监听端口）。在 `tun` 入站中配置合适的 `mtu`、`auto_route` 与 `strict_route` 参数，能够确保命令行、Docker、终端与浏览器流量在三层网络栈中被稳定捕获，其底层机制可见 [系统代理与 TUN 模式](/academy/system-proxy-vs-tun/)。
4. <strong>`outbounds`（出站节点与策略分组）</strong>：包含机场所有的具体节点配置（`vless`、`trojan`、`hysteria2`、`tuic` 等），以及逻辑分组出站（`selector` 手动选组、`urltest` 自动测速择优、`direct` 直连与 `block` 拦截）。对于同时需要访问低延迟视频与严格风控 AI 服务的用户，完全可以在 `outbounds` 中设立专门的 AI 手动组与自动香港/新加坡组，互不干扰。
5. <strong>`route` 与 `.srs` 二进制规则集（`rule_set`）</strong>：现代 `sing-box` 已全面推崇使用预编译的轻量 `.srs` 二进制规则集（Rule Set）取代笨重的全量文本/传统大体积 Geo 数据库。对于苹果 `SFI` 来说，`.srs` 格式内存占用极低、匹配速度极快，能够让设备在苹果严厉的 `Network Extension` 内存限制下依然稳健跑通上万条国内外分流规则而不触发后台 `Jetsam` 杀进程。

需要特别注意机场订阅导入实操：如果您在机场后台只复制了一个面向 Clash 的 YAML 链接或者通用 V2Ray Base64 链接，直接粘贴进 SFA/SFI/SFM 的“Remote Profile（远程配置）”中大概率会报错退出。必须先核实该机场后台是否直接提供了 <strong>“sing-box 专用订阅链接”</strong>（或者在合规可信的本地/自建转换流中将其转换为合法 `sing-box JSON` 配置文件后导入）。如遇拉取超时或更新报错，可参照 [订阅更新失败原因](/academy/subscription-failed/) 逐步核查网络链路与 User-Agent 策略。

---

## 四、常见版本兼容报错排查与安全防骗

1. <strong>报错 `unknown field` 或 `deprecated` 导致配置文件无法启动</strong>：这是 `sing-box` 升级大版本后最常见的配置兼容问题。随着官方不断迭代（例如移除旧版 `geoip` / `geosite` 内置字段、调整 `inbound` 嗅探选项为路由动作 `sniff`、`outbound` 中 `dns` 特殊出站转向新型规则动作等），半年前或更早由机场模板下发的旧 JSON 配置文件在新版 SFA/SFI/SFM 中可能会直接报错拒载。解决思路是检查机场是否已更新了适配最新版的模板，或者利用官方命令行工具执行 `sing-box check -c config.json` 定位具体失效字段并对照官方迁移文档修正。
2. <strong>导入后全量节点显示连通失败或连接超时</strong>：先核实本地设备系统时钟误差，再在 SFI/SFA 中检查 `route` 路由是否未开启 `auto_detect_interface`（Linux/Android/macOS 等多网卡环境下尤为关键）或未将直连 DNS 地址设为无需走代理出站（避免产生 DNS 死循环回环）；其余链路排查步骤可遵循 [节点超时系统排查](/academy/node-timeout/)。
3. <strong>谨防冒名中文网站与篡改安装包</strong>：SagerNet 官方没有任何所谓“中文加速版官网”或“内置免费机场版 sing-box”。所有源码与桌面/安卓发布文件仅出自 GitHub <code>SagerNet/sing-box</code> 仓库，官方文档站为 <code>sing-box.sagernet.org</code>，苹果端唯一通道为非大陆区官方 App Store。切勿运行网上来历不明的“一键优化安装脚本”或修改签名 APK。

---

## 五、机场品牌兼容边界与站内核实提示

由于官方客户端只读取原生 `sing-box JSON`，机场塔 `data/compatibility.json` 在评估所有 33 家在档品牌时，对 `singBoxClients` 采取了极其审慎的标注逻辑：
- <strong>支持第三方订阅但须核对格式的品牌（`conditional_sub_format`）</strong>：包括第一商业主推 [光速云](/reviews/guangsuyun/)（#01）、[大佬云](/reviews/dalaoyun/)（#05）、[极连云](/reviews/jilianyun/)（#07）、[速界](/reviews/speedworld/)（#08）、[光年梯](/reviews/guangnianti/)（#12）、[小明 Cloud](/reviews/xiaoming-cloud/)（不在 13 家商业榜内，365天20元600G/40元2000G为全年总流量）、[可信云](/reviews/kexinyun/)、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云。这些品牌均记载支持第三方订阅导出，但是否原生提供契合最新 `sing-box` 版本的 JSON 订阅地址，仍以品牌官网当前实际下发格式为准。
- <strong>完全不适配专属端品牌与限制品牌</strong>：[飞猫云](/reviews/flycat/)（#03）、[隐形人](/reviews/invisible/)（#09）、Firefly、灵猫网络、SOGO云、闪跃、全球云明确采用专属客户端登录即用，无法导出任何第三方配置供 SFA/SFI/SFM 使用；[快狸](/reviews/kuaili/)（#13）仅限一次性订阅可导出第三方配置，常规周期套餐不开放；其余未明确开放政策的品牌下单前必须向客服核实。通过下方兼容查询器可快捷检索对应系统与协议组合：

<ToolClientCompatibility />

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '官方提到的 SFA、SFI、SFM 分别代表什么？和 Hiddify、Karing 有什么关系？', a: 'SFA（sing-box for Android）、SFI（sing-box for iOS / tvOS）和 SFM（sing-box for macOS）是 SagerNet 官方发布的原生图形客户端家族。它们直接运行最原汁原味的 sing-box 内核，而 Hiddify、Karing、NekoBox 与 HomeProxy 等第三方工具则是在 sing-box 核心之上套用或二次开发的图形外壳。' },
  { q: '为什么在官方 sing-box 客户端里直接粘贴机场的 Clash YAML 或 V2Ray URI 订阅链接会报错？', a: '因为官方原生客户端只接收严格符合语法规范的 sing-box JSON 配置文件（Profile），并不内置将裸 URI 列表或 Clash YAML 自动翻译为 JSON 的前端转换器。若机场面板本身没有提供 sing-box 原生 JSON 订阅输出，必须通过合规的订阅转换模板生成合法 JSON，或者改用支持多格式转换的 Karing / Hiddify。' },
  { q: '官方 sing-box 在协议支持上相比其他客户端有什么领先之处？', a: '根据机场塔客户端档案，sing-box 原生客户端直接完整涵盖 VLESS、VMess、Trojan、Shadowsocks、Hysteria 2 以及 TUIC 协议，同时其二进制规则集（.srs 格式 rule_set）与轻量路由结构能够以极低内存跑通现代复杂分流，尤其契合 iOS 严格的 Network Extension 内存限额。' },
  { q: '更新到最新版 sing-box 后，以前能用的旧 JSON 配置为什么提示废弃字段（deprecated）或直接报错启动失败？', a: 'sing-box 上游处于高度活跃演进中，核心团队会定期淘汰旧版 DNS、Inbound 嗅探或 GeoIP/GeoSite 写法并推出新的结构规范（例如全面转向基于 rule_set 的规则集与更新 DNS/Outbound 字段语义）。升级大版本前务必对照官方迁移说明同步修订 JSON 配置，不可将多年前的静态 JSON 模板原封不动长期沿用。' },
  { q: '哪些机场的订阅可以直接用于官方 sing-box（SFA/SFI/SFM）？', a: '机场塔兼容性表中将所有支持第三方订阅的机场针对 sing-box 系标注为 conditional_sub_format：如光速云、大佬云、极连云、速界、光年梯、小明 Cloud、可信云等均开放第三方订阅，但能否被官方 SFA/SFI/SFM 直接导入，完全取决于该机场订阅接口是否实际下发合规的 sing-box JSON 格式；而飞猫云、隐形人等 7 家专属端品牌及快狸常规周期套餐则无法导入。' }
]" />
