---
title: FlClash 客户端百科：官方下载渠道、内核协议与品牌兼容｜机场塔
shortTitle: FlClash
description: FlClash 完整技术档案：支持 windows, macos, android, linux 平台、mihomo 内核、VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 协议，附官方渠道与维护状态核实。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: FlClash 与 Clash Verge Rev 都是基于 Mihomo 内核，两者最大的区别是什么？
    a: Clash Verge Rev 基于 Tauri 架构且专注桌面端（Windows / macOS / Linux），提供极深度的 JavaScript 脚本与 YAML 合并覆写能力；FlClash 则是基于 Flutter 跨平台框架构建，同时覆盖桌面端与 Android 手机端，界面高度统一、布局精简直观，适合希望多台设备保持一致操作习惯的用户。
  - q: FlClash 支持苹果 iOS 手机或 iPad 吗？
    a: 不支持。根据机场塔客户端档案核实，FlClash 当前覆盖 windows、macos、android 与 linux 四个平台（提供 macOS 双架构及 Linux 多格式包），并不支持 iOS / iPadOS。苹果移动设备用户请改选 Shadowrocket、Stash、Clash Mi、Karing 或 sing-box（SFI）。
  - q: FlClash 在 Android 手机和 Windows 电脑上是怎么接管流量的？需要开 TUN 吗？
    a: 在 Android 端，FlClash 通过系统自带的 VpnService 接口创建本地虚拟通道接管全部应用（支持分应用代理白名单/黑名单）；在 Windows、macOS 与 Linux 桌面端，则区分“系统代理”和“TUN 虚拟网卡”两种模式——仅浏览网页开系统代理即可，需要接管终端 CLI、Docker 或游戏 UDP 流量时需开启 TUN（Windows 须具备管理员或服务权限）。
  - q: 哪些机场的订阅可以直接导入 FlClash？飞猫云和快狸能用吗？
    a: FlClash 兼容标准 Clash YAML 订阅，支持光速云、大佬云、极连云、速界、光年梯、小明 Cloud、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云等开放第三方订阅的品牌。但飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃与全球云仅限自研专属客户端；快狸的 Clash 订阅仅限一次性订阅。
  - q: 从哪里下载 FlClash 才安全？Android 端可以直接在第三方应用市场搜吗？
    a: FlClash 的官方开源发布渠道为 GitHub 仓库 concord-net/FlClash（GPL-3.0 协议）。请勿在任何第三方安卓应用市场、百度网盘或搜索引擎广告站下载来路不明的 APK 或电脑安装包，以免遭遇广告劫持或木马投毒。
---

# FlClash 客户端完整百科档案

> <strong>核心定位（Answer-First）</strong>：基于Flutter构建的多端Mihomo客户端，界面简洁，提供macOS双架构及Linux多格式包。官方获取渠道为 <strong>GitHub</strong>（许可证/价格属性：<code>GPL-3.0</code> / <code>free_open_source</code>）。<strong>请记住：客户端本身支持某项协议，并不自动代表能导入所有机场订阅，须同时核查机场是否开放第三方订阅输出。</strong>

在众多从 Clash 生态演化而来的现代工具中，<strong>FlClash</strong> 走出了一条差异化非常鲜明的工程路线：它没有局限于单一桌面或移动平台，而是直接选用 Google 开源的 <strong>Flutter</strong> UI 框架，配合持续维护的 <strong>Mihomo（原 Clash.Meta）</strong> 内核，实现了一套横跨 Windows、macOS、Android 与 Linux 四大操作系统的统一体验。结合机场塔（[jichangt.homes](https://jichangt.homes)）`data/clients.json` 与 `data/compatibility.json` 的核实档案，本文从多端架构特性、装机与订阅导入流程、TUN/DNS 与规则配置、故障排查及品牌兼容边界五个方面，完整解析 FlClash 的工程细节。

---

## 一、技术规格与官方来源

| 属性维度 | 核实记录 |
|---|---|
| <strong>软件名称与别名</strong> | FlClash |
| <strong>支持操作系统</strong> | windows, macos, android, linux |
| <strong>支持 CPU 架构</strong> | x64, arm64 |
| <strong>底层网络内核</strong> | mihomo |
| <strong>支持代理协议</strong> | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 |
| <strong>配置与订阅格式</strong> | Clash YAML |
| <strong>当前维护状态</strong> | active |
| <strong>官方核实地址</strong> | <a href="https://github.com/concord-net/FlClash" target="_blank" rel="nofollow noopener">https://github.com/concord-net/FlClash ↗</a> |

---

## 二、Flutter 跨端架构优势与平台覆盖解析

对于同时持有 Windows 台式机、Apple Silicon 笔记本、Linux 开发机以及 Android 手机的多设备用户来说，传统方案往往需要分别适应两三套逻辑完全不同的客户端（例如桌面用 CVR、手机用 CMFA）。FlClash 通过 Flutter 自绘引擎解决了交互割裂问题，同时保持了活跃维护（`active`）与 GPL-3.0 开源透明度。

### 1. 四大平台安装包核对清单

前往官方 GitHub Releases 下载安装文件时，应根据设备硬件与发行版格式准确挑选：

1. <strong>macOS 双架构独立包</strong>：提供分别针对 Apple Silicon（M 系列芯片）的 `arm64` 安装包以及针对 Intel Mac 的 `x64` 安装包，避免运行 x86 转译带来不必要的功耗上升。
2. <strong>Linux 多格式发行包</strong>：覆盖 `.deb`（Ubuntu / Debian 系）、`.rpm`（Fedora / CentOS Stream 等）以及便携的 `.AppImage` / 压缩包，满足不同桌面发行版的原生安装与权限管理需求。
3. <strong>Windows 常规安装包与便携版</strong>：区分 `amd64/x64` 与 `arm64` 架构，支持常规桌面安装。若在受限办公电脑使用便携模式，需注意部分系统服务功能仍依赖管理员授权。
4. <strong>Android 安装包（APK）</strong>：常规手机选用 `arm64-v8a`（对应 `arm64`）；极少数老旧 32 位安卓设备才需要通用包，请勿随意从非官方软件站下载修改版 APK。
5. <strong>iOS 生态说明</strong>：FlClash <strong>不覆盖 iOS / iPadOS</strong>。如需在 iPhone 上获得同类跨端 Mihomo 体验，可参阅同门生态的 [Clash Mi](/clients/clash-mi/) 或苹果区常用的 [Shadowrocket](/clients/shadowrocket/) 与 [Stash](/clients/stash/)。

### 2. 与 Clash Verge Rev、v2rayN 的定位区分

在同样活跃维护的开源客户端中，如果您的日常需求偏重“导入机场 Clash YAML 订阅 + 一键开关系统代理/TUN + 手机和电脑保持相同操作界面”，<strong>FlClash</strong> 的轻量化单屏看板极具效率；如果您需要针对复杂场景编写高度定制的 JavaScript 覆写脚本与深度策略拆解，桌面端可优先考虑 [Clash Verge Rev](/clients/clash-verge-rev/)；如果机场同时发放 V2Ray URI、sing-box JSON 与 YAML 多种链接并需要切换内核排查，则推荐 [v2rayN](/clients/v2rayn/)。

---

## 三、标准订阅导入与桌面/移动端启用流程

FlClash 围绕 <strong>Clash YAML</strong> 标准配置文件运转，首次装机可按照以下标准化步骤完成配置：

1. <strong>获取并导入机场订阅链接</strong>：在支持第三方 Clash 订阅的机场用户后台复制订阅 URL。打开 FlClash，进入“配置（Profiles）”面板，点击新增/导入订阅并粘贴链接。您也可以扫描机场后台提供的二维码（在 Android 端尤为方便）或直接导入本地 `.yaml` 配置文件。
2. <strong>设定自动刷新频率</strong>：成功拉取节点列表后，在配置项详情中检查并开启定时更新。机场的专线入口 IP、端口或可用节点清单会随运维调整而变化，定期刷新可有效减少“节点突然大面积不可用”的误判。
3. <strong>核对出站模式（规则 / 全局 / 直连）</strong>：默认建议保持在 <strong>规则（Rule）</strong> 模式。仅在需要排查是否是分流规则误判导致某个海外域名直连失败时，才临时切换至 <strong>全局（Global）</strong> 做对照组验证。
4. <strong>按设备类型启用流量接管</strong>：
   - <strong>桌面端（Windows / macOS / Linux）</strong>：浏览网页只需打开“系统代理”；若同时运行终端开发工具（Git、Docker、npm、Codex CLI 等）或联机游戏，请开启 <strong>TUN 模式</strong>（亦称虚拟网卡模式）。
   - <strong>Android 端</strong>：没有桌面“系统代理”概念，点击主界面右下角启动开关后，系统会弹出“网络连接请求（VPN 权限）”，点击确认授权即可通过 Android `VpnService` 接管全机流量。

---

## 四、TUN 模式、DNS 策略与分流覆写要点

虽然 FlClash 主打极简交互界面，但底层依然完整运行着强大的 Mihomo 内核。为了让代理长期稳定且不漏流，建议重点检查以下三项工程参数：

### 1. 桌面端 TUN 权限与防冲突规范

在 Windows 下开启 FlClash 的 TUN 虚拟网卡时，需要具备管理员权限或启用对应后台授权（若首次点击 TUN 提示权限不足，需按软件提示安装服务或以必要权限提权）。在 macOS 上同样需要授权内核网络接口权限。无论在哪个桌面系统开启 TUN，都应严格遵守<strong>单 VPN 原则</strong>：同时运行 WireGuard、Cisco AnyConnect、Tailscale 或国内网游加速器会导致虚拟网卡路由表互相覆盖，进而引发全网断流或路由回环。

### 2. Android 端分应用代理与后台保活

Android 端使用 FlClash 时有两个高频实用设置：
- <strong>分应用代理（Access Control）</strong>：强烈建议将网银、政务、快递、外卖或本地局域网调试工具加入绕过名单（黑名单模式直连），或仅勾选需要出海的浏览器、AI 客户端与流媒体 App（白名单模式），既能减少不必要的流量消耗，又能避免触发国内 App 的风控检测。
- <strong>电池优化白名单</strong>：国产定制安卓系统（如 MIUI/HyperOS、ColorOS、HarmonyOS、OriginOS）默认会在锁屏一段时间后杀掉后台服务，导致 VPN 通道中断。务必在手机系统设置中将 FlClash 设为“无限制/允许后台高耗电”并锁定后台卡片。

### 3. 规则覆写与 DNS 防污染

FlClash 在“配置”与“设置 → DNS / 覆写”模块中开放了基础规则附加与 DNS 配置入口：
- <strong>DNS 设置</strong>：在开启 TUN 或 Android VPN 模式时，建议开启内置 DNS 并配合 `fake-ip` 或正确的国内外分流 Nameserver，防止本地运营商返回被污染的解析地址，同时避免海外流媒体（如 YouTube、Gemini）因 DNS 出口错乱导致地区识别异常（详见 [DNS 配置指南](/academy/dns-configuration/)）。
- <strong>节点地区精细分流</strong>：结合机场塔对光速云等在档品牌的实测观察，部分香港节点可能对特定 AI 平台或流媒体支持受限，而新加坡或美国节点具备更完整的解锁表现。若机场原版订阅未拆分 AI 策略组，可通过自定义规则或节点过滤分组，将 `OpenAI`、`Gemini`、`Claude` 相关域名单独指向经验证可用的地区节点，避免纯靠低延迟自动测速切错地区。

---

## 五、品牌兼容性边界与常见报错排查

### 1. 第三方订阅兼容性核查

根据 `data/compatibility.json` 核实数据，使用 FlClash 前应先确认您的机场品牌所属分类：

- <strong>支持第三方订阅导入（共 13 家品牌记录）</strong>：第 01 <strong>光速云（guangsuyun）</strong>、第 05 <strong>大佬云（dalaoyun）</strong>、第 07 <strong>极连云（jilianyun）</strong>、第 08 <strong>速界（speedworld）</strong>、第 12 <strong>光年梯（guangnianti）</strong>，以及 <strong>小明 Cloud（xiaoming-cloud）</strong>、<strong>可信云</strong>、<strong>闪电鼠</strong>、<strong>云界线</strong>、<strong>榴莲云</strong>、<strong>神行加速</strong>、<strong>环球梯</strong>、<strong>梯子云</strong>。需留意：品牌资料记载支持第三方订阅导入，但具体节点新协议（如部分 VLESS/AnyTLS 变体或 Hysteria 2 参数）的兼容性仍须以实际下发的 Clash YAML 格式为准。
- <strong>仅限一次性订阅</strong>：第 13 <strong>快狸（kuaili）</strong> 明确注明 Clash 与 Shadowrocket 仅限一次性订阅，常规订阅用户需使用其自研客户端。
- <strong>专属端闭环、不支持 FlClash</strong>：第 03 <strong>飞猫云（flycat）</strong>、第 09 <strong>隐形人（invisible）</strong>、<strong>Firefly</strong>、<strong>灵猫网络</strong>、<strong>SOGO云</strong>、<strong>闪跃</strong> 与 <strong>全球云</strong> 明确采用专属客户端登录即用，不提供第三方订阅链接。
- <strong>开放政策未明</strong>：第 02 暮光加速、第 04 微风网络、第 06 星岛梦、第 10 U1S1、第 11 唯兔云以及二猫云、无忧链接、一翻云与 4 家历史归档品牌（宇宙云、灵动云、浪网、边缘节点）当前资料均未明确第三方订阅政策，切勿默认兼容。

### 2. 高频报错速查与自检

- <strong>订阅导入提示格式错误或解析为空</strong>：核对是否误复制了 Base64 / V2Ray URI 链接而非 Clash YAML 订阅链接；或检查机场订阅域名是否被本地拦截（参考 [订阅更新失败原因排查](/academy/subscription-failed/)）。
- <strong>桌面端系统代理开启正常但终端工具超时</strong>：确认当前仅开启了系统代理而未打开 TUN 模式。大多数 CLI 工具（Git / Docker / Codex CLI）不读取图形化系统代理设置，需开启 TUN 虚拟网卡接管 L3 流量（参考 [系统代理与 TUN 模式区别](/academy/system-proxy-vs-tun/)）。
- <strong>连接成功但全线超时或无法启动内核</strong>：检查本地电脑/手机系统时间是否准确；检查端口是否与其他正在运行的代理客户端冲突；查看杀毒软件是否拦截了内置 Mihomo 内核进程（参考 [节点超时系统排查](/academy/node-timeout/) 与 [客户端无法启动排查](/academy/client-startup-failed/)）。

---

## 六、官方渠道防骗与供应链安全

为了避免下载到被恶意重打包的“李鬼客户端”，请严格遵守以下安全守则：

1. <strong>唯一核实仓库地址</strong>：FlClash 的开源代码与二进制发布页托管于 <a href="https://github.com/concord-net/FlClash" target="_blank" rel="nofollow noopener">https://github.com/concord-net/FlClash</a>。任何宣称“FlClash 中文官网”“破解加速版”的独立域名网站均与原作者无关。
2. <strong>警惕 Android 端假冒安装包</strong>：如果无法直接访问 GitHub 下载 APK，切勿随意使用搜索引擎搜出来的第三方安卓下载站，更不要安装聊天群内别人直接转发的不明 `.apk` 文件。

---

## 七、常见故障与机场兼容性测试

- 如导入订阅后出现 `连接超时` 或 `订阅拉取失败`，请先后核查：[节点超时系统排查](/academy/node-timeout/) · [订阅更新失败原因](/academy/subscription-failed/) · [系统代理与 TUN 模式](/academy/system-proxy-vs-tun/)。
- 欲查询某机场（如光速云、极连云、飞猫云等）是否兼容本客户端，请直接使用下方兼容查询器：

<ToolClientCompatibility />

<FaqAccordion :items="[
  { q: 'FlClash 与 Clash Verge Rev 都是基于 Mihomo 内核，两者最大的区别是什么？', a: 'Clash Verge Rev 基于 Tauri 架构且专注桌面端（Windows / macOS / Linux），提供极深度的 JavaScript 脚本与 YAML 合并覆写能力；FlClash 则是基于 Flutter 跨平台框架构建，同时覆盖桌面端与 Android 手机端，界面高度统一、布局精简直观，适合希望多台设备保持一致操作习惯的用户。' },
  { q: 'FlClash 支持苹果 iOS 手机或 iPad 吗？', a: '不支持。根据机场塔客户端档案核实，FlClash 当前覆盖 windows、macos、android 与 linux 四个平台（提供 macOS 双架构及 Linux 多格式包），并不支持 iOS / iPadOS。苹果移动设备用户请改选 Shadowrocket、Stash、Clash Mi、Karing 或 sing-box（SFI）。' },
  { q: 'FlClash 在 Android 手机和 Windows 电脑上是怎么接管流量的？需要开 TUN 吗？', a: '在 Android 端，FlClash 通过系统自带的 VpnService 接口创建本地虚拟通道接管全部应用（支持分应用代理白名单/黑名单）；在 Windows、macOS 与 Linux 桌面端，则区分“系统代理”和“TUN 虚拟网卡”两种模式——仅浏览网页开系统代理即可，需要接管终端 CLI、Docker 或游戏 UDP 流量时需开启 TUN（Windows 须具备管理员或服务权限）。' },
  { q: '哪些机场的订阅可以直接导入 FlClash？飞猫云和快狸能用吗？', a: 'FlClash 兼容标准 Clash YAML 订阅，支持光速云、大佬云、极连云、速界、光年梯、小明 Cloud、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云等开放第三方订阅的品牌。但飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃与全球云仅限自研专属客户端；快狸的 Clash 订阅仅限一次性订阅。' },
  { q: '从哪里下载 FlClash 才安全？Android 端可以直接在第三方应用市场搜吗？', a: 'FlClash 的官方开源发布渠道为 GitHub 仓库 concord-net/FlClash（GPL-3.0 协议）。请勿在任何第三方安卓应用市场、百度网盘或搜索引擎广告站下载来路不明的 APK 或电脑安装包，以免遭遇广告劫持或木马投毒。' }
]" />
