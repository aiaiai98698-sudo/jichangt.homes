---
title: Clash Mi 客户端百科：官方下载渠道、内核协议与品牌兼容｜机场塔
shortTitle: Clash Mi
description: Clash Mi 完整技术档案：支持 windows, macos, android, ios, linux 平台、mihomo 内核、VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 协议，附官方渠道与维护状态核实。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: Clash Mi 和 Karing 同属一个开源生态吗？两者的底层核心有什么区别？
    a: 是的，Clash Mi 托管于 github.com/KaringX/clashmi，与 Karing 出自同一技术团队体系。两者最大的工程差异在于底层内核：Karing 基于 sing-box 内核，主打多格式订阅聚合；而 Clash Mi 则纯粹围绕 Mihomo 内核构建，原生服务于标准 Clash YAML 配置，交互更轻量直接。
  - q: 苹果 iPhone / iPad 如何安全下载 Clash Mi？可以直接在国区 App Store 搜吗？
    a: 中国大陆区 App Store 已下架各类代理工具，无法直接搜到。iOS / iPadOS 用户需要切换至非大陆区（如美区、港区、日区）的本人 Apple ID 登录 App Store 下载正版免费应用。切勿为了省事去买来路不明的共享 Apple ID 并在系统“iCloud”登录，以免遭遇远程锁机勒索。
  - q: Clash Mi 在电脑端和手机端接管流量的方式一样吗？
    a: 底层均由 Mihomo 内核执行分流，但系统接管层不同。iOS 端通过系统 NetworkExtension（NEPacketTunnelProvider）接管整机流量；Android 端通过 VpnService 接口并支持分应用代理；Windows、macOS 与 Linux 桌面端则同时提供“系统代理”和需要高权限的“TUN 模式”，其中开发命令行工具通常需开启 TUN。
  - q: 哪些机场的订阅可以直接导入 Clash Mi？快狸和飞猫云支持吗？
    a: 凡是向第三方开放标准 Clash YAML 订阅的机场均兼容，包括光速云、大佬云、极连云、速界、光年梯、小明 Cloud、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯与梯子云。但飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃与全球云仅限自研客户端；快狸的 Clash 订阅仅限一次性订阅。
  - q: 如果机场只提供 Base64 或 V2Ray URI 节点链接，能直接放进 Clash Mi 用吗？
    a: Clash Mi 的核心配置格式为 Clash YAML。如果机场后台没有直接提供 Clash 专用订阅链接，建议先在机场控制面板切换对应导出格式；或者改用原生支持 V2Ray URI / Base64 的多格式客户端（例如桌面端 v2rayN、安卓端 v2rayNG 或 iOS 端 Shadowrocket / Karing）。
---

# Clash Mi 客户端完整百科档案

> <strong>核心定位（Answer-First）</strong>：基于Mihomo内核的全平台客户端，覆盖桌面、Android与非大陆区App Store。官方获取渠道为 <strong>GitHub / App Store</strong>（许可证/价格属性：<code>GPL-3.0</code> / <code>free</code>）。<strong>请记住：客户端本身支持某项协议，并不自动代表能导入所有机场订阅，须同时核查机场是否开放第三方订阅输出。</strong>

长期以来，跨平台用户经常面临一个尴尬痛点：Windows 和 Android 上的 Mihomo 客户端很丰富，但一换到 iPhone 或 iPad，往往不得不额外付费购买特定 App，或者面对完全不同的策略语法重新适应。<strong>Clash Mi</strong>（官方仓库 `KaringX/clashmi`）正是针对这一跨端断点设计的轻量化解决方案——它同时打通了 <strong>Windows、macOS、Android、iOS 与 Linux</strong> 五大平台，全部免费且以纯正的 <strong>Mihomo</strong> 内核作为驱动引擎。结合机场塔（[jichangt.homes](https://jichangt.homes)）`data/clients.json` 与 `data/compatibility.json` 的真实档案，本文将全面拆解 Clash Mi 的跨端部署要点、订阅与 TUN/DNS 实战配置、兼容边界及苹果区下载防骗红线。

---

## 一、技术规格与官方来源

| 属性维度 | 核实记录 |
|---|---|
| <strong>软件名称与别名</strong> | Clash Mi |
| <strong>支持操作系统</strong> | windows, macos, android, ios, linux |
| <strong>支持 CPU 架构</strong> | x64, arm64 |
| <strong>底层网络内核</strong> | mihomo |
| <strong>支持代理协议</strong> | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 |
| <strong>配置与订阅格式</strong> | Clash YAML |
| <strong>当前维护状态</strong> | active |
| <strong>官方核实地址</strong> | <a href="https://github.com/KaringX/clashmi" target="_blank" rel="nofollow noopener">https://github.com/KaringX/clashmi ↗</a> |

---

## 二、全平台生态定位：Clash Mi 与 Karing、FlClash、Shadowrocket 对比

在机场塔截至 <strong>2026-12-08</strong> 的 24 款建档客户端中，Clash Mi 处于 <strong>活跃维护（active）</strong> 状态，也是少数同时兼容“开源 GPL-3.0 协议 + 覆盖五大操作系统 + 上架非大陆区 App Store”的 Mihomo 系工具：

1. <strong>对比同门产品 Karing</strong>：[Karing](/clients/karing/) 同样来自 KaringX 体系，但底层使用的是 `sing-box` 内核，侧重多格式订阅融合与自定义大一统规则集；而 <strong>Clash Mi</strong> 回归纯净的 `mihomo` 内核与 `Clash YAML` 配置体系，对于那些本来就习惯机场原生 Clash YAML 策略组、或者不想在格式转换过程中丢失复杂路由规则的用户来说，Clash Mi 的解析保真度更高。
2. <strong>对比跨端同类 FlClash</strong>：[FlClash](/clients/flclash/) 覆盖 Windows、macOS、Android 与 Linux 四端，但暂未提供 iOS 客户端；如果您同时持有 iPhone/iPad 并希望全套设备全部运行统一的 Mihomo 界面逻辑，Clash Mi 在苹果移动端的补齐优势十分明显。
3. <strong>对比 iOS 老牌付费软件</strong>：在非大陆区 App Store 中，[Shadowrocket](/clients/shadowrocket/) 与 [Stash](/clients/stash/) 属于付费买断客户端，功能成熟且生态文档丰富；而 Clash Mi 提供免费下载体验，适合预算有限或已经深度依赖标准 Mihomo 规则语法的新手及跨平台用户。

---

## 三、全平台正确获取渠道与装机核查

由于 Clash Mi 同时涉及 GitHub Releases 与 Apple App Store 两大分发体系，不同设备的获取路径须严格区分：

### 1. 桌面端与 Android（GitHub Releases）

前往官方仓库 <a href="https://github.com/KaringX/clashmi" target="_blank" rel="nofollow noopener">https://github.com/KaringX/clashmi</a> 下载对应架构：
- <strong>Windows</strong>：常规电脑选用 `x64` 构建，ARM 笔记本选用 `arm64`。
- <strong>macOS</strong>：Apple Silicon（M1–M4 芯片）选用 `arm64` 版，Intel 芯片选用 `x64` 版；也可通过非大陆区 Mac App Store（若上架对应版本）核验安装。
- <strong>Linux</strong>：选择对应系统架构（`x64` / `arm64`）的安装包或便携文件。
- <strong>Android</strong>：从 Releases 页核对下载对应 `arm64`（绝大多数现代手机）安装包，切勿从搜索引擎第三方安卓应用站下载。

### 2. iOS / iPadOS（非大陆区 App Store 安全准则）

1. <strong>必须切换非大陆区 Apple ID</strong>：受区域政策影响，中国大陆区 App Store 无法搜索到 Clash Mi。请使用本人注册的美区、港区、日区或台湾地区 Apple ID。
2. <strong>严禁在系统“设置 → iCloud”登录来路不明的共享账号</strong>：即使临时借用他人的外区账号，也仅能前往 <strong>App Store 右上角头像处</strong> 单独登录并在下载后立即退出，绝对禁止将其登录到整机的 Apple Account / iCloud 中，以防对方开启“查找我的 iPhone”恶意锁机勒索。
3. <strong>核对开发者名称</strong>：在 App Store 搜索 `Clash Mi` 时，应认准与 `KaringX` 仓库关联的正版免费应用，警惕名称相似但带有内购诱导或满屏弹窗广告的山寨代理软件。

---

## 四、订阅导入、TUN 模式与 DNS 规则配置指南

Clash Mi 的日常操作流程在各平台高度一致，标准初始化分为四步：

### 1. 订阅导入与自动更新

1. 登录支持第三方 Clash 订阅的机场仪表盘，复制 Clash YAML 订阅 URL。
2. 打开 Clash Mi 进入“配置（Profiles）”页面，点击添加配置并粘贴链接（移动端可直接扫描机场后台的订阅二维码）。
3. 打开订阅自动更新开关，并检查拉取后的节点总数与套餐到期/已用流量提示是否正常同步。

### 2. 桌面端“系统代理”与“TUN 模式”切换

- <strong>系统代理（System Proxy）</strong>：适合纯浏览器上网，无需额外系统权限，打开开关即让 Chrome、Edge、Safari 走本地监听端口。
- <strong>TUN 虚拟网卡模式</strong>：一旦在电脑终端运行 Git、Docker、Python `pip`、Node.js 或 <strong>Codex CLI</strong> 等开发工具，就必须开启 <strong>TUN 模式</strong> 以在操作系统 L3 网络层强制拦截全部 TCP/UDP 流量（完整技术差异参考 [系统代理与 TUN 模式区别](/academy/system-proxy-vs-tun/)）。在 Windows 下开启 TUN 需授予管理员/服务权限；在 macOS 与 Linux 下需完成系统网络扩展或内核权限授权，同时注意退出 WireGuard、Cisco AnyConnect 或网游加速器以免发生路由冲突。

### 3. 移动端（iOS / Android）通道机制与实用调优

- <strong>iOS 端</strong>：点击主开关后会调用 iOS 系统级 `NetworkExtension`（首次连接会弹窗要求输入锁屏密码添加 VPN 描述文件）。若遇到切换 Wi-Fi 与 5G 后偶发卡顿，可开关一次主按钮重建系统隧道。
- <strong>Android 端</strong>：基于系统 `VpnService` 运转，支持分应用代理白名单/黑名单（绕过银行、政务和国内常用 App）以及配合系统电池白名单实现后台防杀。

### 4. DNS 与规则覆写处理

在 Clash Mi 的 Mihomo 设置项中，建议保持开启内置 DNS 与国内域名直连规则，桌面开 TUN 或移动端运行均建议优先检查 `fake-ip` 与域名嗅探（`sniffer`）是否正常工作，避免 DNS 泄露造成海外流媒体（如 YouTube）或 AI 工具（如 OpenAI / Gemini）误判地区（延伸阅读：[DNS 如何影响代理连接与分流精度](/academy/dns-configuration/)）。若所用机场下发的默认自动选点组把 AI 流量切到了不支持的地区节点（例如部分实测显示限制或送中的地区组），建议利用配置文件的规则覆写或手动策略组把特定域名固定至已验证可用的新加坡或美国节点。

---

## 五、机场品牌兼容边界与故障排查

### 1. 第三方订阅支持范围核实

在将机场账号接入 Clash Mi 前，请先依据机场塔 `data/compatibility.json` 确认品牌开放策略：

1. <strong>支持第三方 Clash YAML 订阅（共 13 家在档品牌记载支持）</strong>：第 01 <strong>光速云（guangsuyun）</strong>、第 05 <strong>大佬云（dalaoyun）</strong>、第 07 <strong>极连云（jilianyun）</strong>、第 08 <strong>速界（speedworld）</strong>、第 12 <strong>光年梯（guangnianti）</strong>，以及 <strong>小明 Cloud（xiaoming-cloud）</strong>、<strong>可信云</strong>、<strong>闪电鼠</strong>、<strong>云界线</strong>、<strong>榴莲云</strong>、<strong>神行加速</strong>、<strong>环球梯</strong>、<strong>梯子云</strong>。需注明：具体节点新协议的兼容性仍需以订阅实际下发格式为准。
2. <strong>仅限一次性订阅</strong>：第 13 <strong>快狸（kuaili）</strong> 明确标注 Clash 与 Shadowrocket 仅限一次性订阅，常规订阅用户需使用其自研客户端。
3. <strong>明确不开放第三方订阅（专属客户端闭环）</strong>：第 03 <strong>飞猫云（flycat）</strong>、第 09 <strong>隐形人（invisible）</strong>、<strong>Firefly</strong>、<strong>灵猫网络</strong>、<strong>SOGO云</strong>、<strong>闪跃</strong> 与 <strong>全球云</strong> 采用自研客户端登录即用，无法导出链接用于 Clash Mi。
4. <strong>政策未明（不可默认兼容）</strong>：第 02 暮光加速、第 04 微风网络、第 06 星岛梦、第 10 U1S1、第 11 唯兔云，以及二猫云、无忧链接、一翻云和历史归档的宇宙云、灵动云、浪网、边缘节点，目前资料均未明确第三方订阅政策。

### 2. 常见报错快速定位

- <strong>订阅下载失败或格式不识别</strong>：核查机场订阅地址是否指向 `Clash` 格式（若错误复制了 V2Ray URI / Base64 链接，Clash Mi 无法直接当作 YAML 解析）；排查本机是否残留了失效的本地代理端口导致请求订阅被拦截（参考 [订阅更新失败原因排查](/academy/subscription-failed/)）。
- <strong>节点测速延迟正常但网页打不开、或全部超时</strong>：核查设备系统时间是否准确（误差过大将破坏 TLS 握手）；检查是否与另一款 VPN 冲突；检查机场套餐流量是否耗尽或节点因地区维护临时下线（参考 [节点超时系统排查](/academy/node-timeout/)）。
- <strong>桌面端无法开启 TUN 或内核报错退出</strong>：检查 Windows 管理员/服务权限是否授予、杀毒软件是否误删内核文件，或默认本地端口是否被电脑上另一款代理客户端占用（参考 [客户端无法启动与 TUN 报错排查](/academy/client-startup-failed/)）。

---

## 六、官方渠道防骗与安全提醒

1. <strong>唯一 GitHub 官方源</strong>：认准 <a href="https://github.com/KaringX/clashmi" target="_blank" rel="nofollow noopener">https://github.com/KaringX/clashmi</a>，不从搜索引擎广告页或匿名网盘下载任何桌面安装程序或安卓 APK。
2. <strong>守住苹果 ID 安全底线</strong>：外区 App Store 下载务必使用自己掌控邮箱与密保的 Apple ID，坚决拒绝任何付费或免费的共享账号风险操作。

---

## 七、常见故障与机场兼容性测试

- 如导入订阅后出现 `连接超时` 或 `订阅拉取失败`，请先后核查：[节点超时系统排查](/academy/node-timeout/) · [订阅更新失败原因](/academy/subscription-failed/) · [系统代理与 TUN 模式](/academy/system-proxy-vs-tun/)。
- 欲查询某机场（如光速云、极连云、飞猫云等）是否兼容本客户端，请直接使用下方兼容查询器：

<ToolClientCompatibility />

<FaqAccordion :items="[
  { q: 'Clash Mi 和 Karing 同属一个开源生态吗？两者的底层核心有什么区别？', a: '是的，Clash Mi 托管于 github.com/KaringX/clashmi，与 Karing 出自同一技术团队体系。两者最大的工程差异在于底层内核：Karing 基于 sing-box 内核，主打多格式订阅聚合；而 Clash Mi 则纯粹围绕 Mihomo 内核构建，原生服务于标准 Clash YAML 配置，交互更轻量直接。' },
  { q: '苹果 iPhone / iPad 如何安全下载 Clash Mi？可以直接在国区 App Store 搜吗？', a: '中国大陆区 App Store 已下架各类代理工具，无法直接搜到。iOS / iPadOS 用户需要切换至非大陆区（如美区、港区、日区）的本人 Apple ID 登录 App Store 下载正版免费应用。切勿为了省事去买来路不明的共享 Apple ID 并在系统“iCloud”登录，以免遭遇远程锁机勒索。' },
  { q: 'Clash Mi 在电脑端和手机端接管流量的方式一样吗？', a: '底层均由 Mihomo 内核执行分流，但系统接管层不同。iOS 端通过系统 NetworkExtension（NEPacketTunnelProvider）接管整机流量；Android 端通过 VpnService 接口并支持分应用代理；Windows、macOS 与 Linux 桌面端则同时提供“系统代理”和需要高权限的“TUN 模式”，其中开发命令行工具通常需开启 TUN。' },
  { q: '哪些机场的订阅可以直接导入 Clash Mi？快狸和飞猫云支持吗？', a: '凡是向第三方开放标准 Clash YAML 订阅的机场均兼容，包括光速云、大佬云、极连云、速界、光年梯、小明 Cloud、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯与梯子云。但飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃与全球云仅限自研客户端；快狸的 Clash 订阅仅限一次性订阅。' },
  { q: '如果机场只提供 Base64 或 V2Ray URI 节点链接，能直接放进 Clash Mi 用吗？', a: 'Clash Mi 的核心配置格式为 Clash YAML。如果机场后台没有直接提供 Clash 专用订阅链接，建议先在机场控制面板切换对应导出格式；或者改用原生支持 V2Ray URI / Base64 的多格式客户端（例如桌面端 v2rayN、安卓端 v2rayNG 或 iOS 端 Shadowrocket / Karing）。' }
]" />
