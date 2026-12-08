---
title: Mihomo Party 客户端百科：官方下载渠道、内核协议与品牌兼容｜机场塔
shortTitle: Mihomo Party
description: Mihomo Party 完整技术档案：支持 windows, macos, linux 平台、mihomo 内核、VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 协议，附官方渠道与维护状态核实。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 为什么机场塔将 Mihomo Party（Clash Party）标为 watch_maintenance，而不直接推荐为桌面首选？
    a: 机场塔客户端档案明确记录：需单独核查当前维护状态，不宜未经核实就标为持续更新的首选客户端。由于项目仓库归属、近期提交活跃度与后续补丁节奏需要持续核验，相比处于稳定活跃状态的 Clash Verge Rev 或 FlClash，盲目把它作为长期主力存在后续断更或兼容性滞后的隐患。
  - q: Mihomo Party 和 Clash Party 是同一个软件吗？它底层使用什么内核？
    a: 是同一款软件的别名体系。它在站内档案中登记名称为 Mihomo Party（Clash Party），官方开源仓库地址为 github.com/mihomo-party-org/clash-party，底层驱动引擎同样为 Mihomo 内核，支持 VLESS、VMess、Trojan、Shadowsocks 与 Hysteria 2 协议，配置文件为 Clash YAML。
  - q: 如果我正在电脑上使用旧版 Mihomo Party，迁移到 Clash Verge Rev 或 FlClash 需要注意什么？
    a: 第一步应先在 Mihomo Party 内关闭系统代理与 TUN 虚拟网卡，并在设置中卸载残留的系统服务，再完全退出进程；第二步从 GitHub 官方仓库下载 Clash Verge Rev 或 FlClash，重新导入机场原始订阅链接（而非直接覆盖整套内置数据库），最后按需迁移自定义规则覆写片段。
  - q: Mihomo Party 支持哪些机场的第三方订阅？为什么飞猫云或隐形人导入不了？
    a: 它兼容所有向第三方客户端下发标准 Clash YAML 订阅的机场（如光速云、大佬云、极连云、速界、光年梯、小明 Cloud 等）。但飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃与全球云仅提供自研专属客户端，不输出第三方订阅；快狸则明确 Clash 与 Shadowrocket 仅限一次性订阅。
  - q: 网上搜到的“Mihomo Party 绿色免安装整合版”可以放心下载吗？
    a: 绝对不能。任何第三方网盘分发、博客转载或搜索引擎推广的非 GitHub Release 安装包都可能被二次篡改。即使打算核查测试 Mihomo Party，也只能前往 github.com/mihomo-party-org/clash-party 的官方 Releases 页面核对发行版与哈希值。
---

# Mihomo Party 客户端完整百科档案

> <strong>核心定位（Answer-First）</strong>：Mihomo图形化桌面客户端，常见于历史教程与配置迁移场景。官方获取渠道为 <strong>GitHub</strong>（许可证/价格属性：<code>GPL-3.0</code> / <code>free_open_source</code>）。<strong>请记住：客户端本身支持某项协议，并不自动代表能导入所有机场订阅，须同时核查机场是否开放第三方订阅输出。</strong>

> <strong>维护与安全提示</strong>：资料明确提醒：需单独核查当前维护状态，不宜未经核实就标为持续更新的首选客户端。

在许多早期社交平台分享或历史迁移教程中，<strong>Mihomo Party（又称 Clash Party）</strong> 曾凭借集成度较高的图形化设置面板与本地覆写能力被频繁提及。但在机场塔（[jichangt.homes](https://jichangt.homes)）截至 <strong>2026-12-08</strong> 的客户端工程审计中，我们对其维护状态给予了明确警示。本百科将严格还原该软件的技术档案、实际工程特性、潜在维护边界以及面向现代活跃客户端的安全迁移路径，避免用户仅仅因为看到旧文章推荐就盲目装机。

---

## 一、技术规格与官方来源

| 属性维度 | 核实记录 |
|---|---|
| <strong>软件名称与别名</strong> | Mihomo Party（Clash Party） |
| <strong>支持操作系统</strong> | windows, macos, linux |
| <strong>支持 CPU 架构</strong> | x64, arm64 |
| <strong>底层网络内核</strong> | mihomo |
| <strong>支持代理协议</strong> | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 |
| <strong>配置与订阅格式</strong> | Clash YAML |
| <strong>当前维护状态</strong> | watch_maintenance |
| <strong>官方核实地址</strong> | <a href="https://github.com/mihomo-party-org/clash-party" target="_blank" rel="nofollow noopener">https://github.com/mihomo-party-org/clash-party ↗</a> |

---

## 二、为什么标注 `watch_maintenance`：工程审慎评估逻辑

对于网络代理这类直接接管全机流量、修改系统路由表并持有机场凭据的敏感工具而言，“功能界面好不好看”永远排在“项目维护是否连续、安全补丁是否及时、仓库归属是否清晰”之后。

### 1. 维护状态观察（`watch_maintenance`）的真实含义

在站内建档的 24 款客户端中，大多数主流桌面工具（如 [Clash Verge Rev](/clients/clash-verge-rev/)、[FlClash](/clients/flclash/)、[Clash Nyanpasu](/clients/clash-nyanpasu/)、[v2rayN](/clients/v2rayn/)）均标为 `active`，而 Mihomo Party 与 Android 端的 NekoBox（`limited_maintenance`）则被纳入重点提醒名单：

1. <strong>仓库与品牌演进需单独核查</strong>：该项目同时关联了 Mihomo Party 与 Clash Party 名称及组织迁移历史，不同时期的外部教程指向的发布页或二进制签名可能存在变动。如果不亲自打开 `github.com/mihomo-party-org/clash-party` 核对近期提交记录（Commits）、Release 发布时间及变更日志，极易下到已停滞的旧版本。
2. <strong>内核与依赖组件的同步风险</strong>：底层 Mihomo 内核、Electron/Web 运行时以及 Windows 虚拟网卡驱动（Wintun）都需要跟随操作系统补丁持续更新。一旦图形外壳长期滞后更新，不仅无法跟进最新内核协议细节，更可能遗留底层渲染器或本地服务提权接口的历史安全缺陷。
3. <strong>配置迁移成本的提前规避</strong>：对于新装机的用户，与其在一个需要反复确认维护状态的分支上投入精力编写复杂覆写规则，不如从一开始就选用维护路径更明晰的活跃桌面客户端（如 Clash Verge Rev 或 FlClash），从源头降低未来被迫重新迁移的风险。

---

## 三、既有配置解析：订阅机制、TUN 模式与覆写逻辑

如果您当前电脑上已经部署了 Mihomo Party，或者接手的团队文档中仍在使用它，下面梳理其核心模块的技术工作方式，便于您在日常运维中精准排错或平滑导出配置：

### 1. 订阅拉取与 Clash YAML 解析

Mihomo Party 原生读取标准 <strong>Clash YAML</strong> 订阅格式，支持通过 URL 远程拉取并解析 `VLESS`、`VMess`、`Trojan`、`Shadowsocks` 与 `Hysteria 2` 节点。在实际使用中需留意两点：

- <strong>订阅流量与到期信息显示</strong>：部分机场会在订阅响应头 `Subscription-Userinfo` 中附带已用流量和到期时间戳。若软件内进度条未正常刷新，通常并非机场扣量，而是远程订阅拉取走入了已失效的本地代理，或机场服务器临时屏蔽了特定客户端的 User-Agent。
- <strong>切勿手改远程订阅源文件</strong>：每次手动或定时更新订阅都会把远程下发的 YAML 原文覆盖到本地，直接修改缓存文件里的 `rules` 会在下次更新时全部丢失。正确做法是将个人分流规则写入独立的“覆写（Override）”配置模块中。

### 2. 系统代理与虚拟网卡（TUN）接管边界

在 Windows、macOS 与 Linux 三个桌面平台上，Mihomo Party 同样存在“系统代理”与“虚拟网卡（TUN）”两套流量接管开关（原理详参 [系统代理与 TUN 模式区别](/academy/system-proxy-vs-tun/)）：

- <strong>系统代理模式</strong>：仅向浏览器和遵循操作系统代理设置的程序通告本地监听端口（HTTP/SOCKS5）。一旦打开终端使用 Git、Docker、Python `pip`、Node.js 或 AI CLI 工具（如 Codex CLI），这些程序会绕过系统代理直连超时。
- <strong>TUN 虚拟网卡模式</strong>：通过在系统底层创建虚拟网卡并调整路由表实现全机流量拦截。在 Windows 下启用虚拟网卡同样涉及管理员权限或后台服务提权；在 macOS 下需要授予内核网络权限并避开与其他 VPN（如 WireGuard、Cisco AnyConnect）或游戏加速器的路由抢占。

### 3. DNS 劫持与规则分流的关键细节

当开启虚拟网卡接管全机流量时，Mihomo 内核依赖内置 DNS 模块拦截 `53` 端口查询，并配合 `fake-ip` 或 `redir-host` + `sniffer`（域名嗅探）识别流量的真实目标域名。如果配置文件中关闭了 `dns.enable` 或缺少完善的国内直连域名表（GeoSite / Rule-Set），就会导致国内访问缓慢、DNS 污染或者流媒体地区判定异常（详参 [DNS 配置与防泄漏指南](/academy/dns-configuration/)）。

---

## 四、平滑迁移方案：从 Mihomo Party 转向活跃主力客户端

对于正在评估替换 Mihomo Party 的用户，强烈建议按照以下“先清理环境、再导入重建”的五步工程流程迁移至 <strong>Clash Verge Rev</strong> 或 <strong>FlClash</strong>，避免因旧服务残留导致新软件端口冲突或断网：

1. <strong>第一步：备份订阅 URL 与自定义规则</strong>
   在卸载前，打开 Mihomo Party 订阅管理页面，复制保存所有机场的原始远程订阅链接；如果此前编写过自定义 JavaScript 或 YAML 覆写规则，将代码文本单独复制到纯文本编辑器（如 VS Code 或记事本）中备用。
2. <strong>第二步：按正确顺序关闭代理与系统服务</strong>
   切勿在开启“系统代理”和“TUN 虚拟网卡”的状态下直接强杀进程或运行卸载程序！务必先在界面中手动关闭 <strong>虚拟网卡（TUN）</strong> 开关，等待路由表还原后再关闭 <strong>系统代理</strong> 开关；若此前安装过后台核心服务或内核提权组件，须在软件设置中执行卸载服务操作，再彻底退出主程序。
3. <strong>第三步：验证系统网络环境是否干净</strong>
   打开浏览器确认直连国内网页正常，检查 Windows“Internet 选项 → 连接 → 局域网设置”或 macOS“系统设置 → 网络 → 代理”中的 HTTP/HTTPS/SOCKS 代理勾选项已全部清空，确保没有任何 `127.0.0.1` 死端口残留。
4. <strong>第四步：从官方 GitHub 安装活跃替代客户端</strong>
   根据自身使用习惯选择替代端：追求丰富覆写脚本与稳定 Tauri Service Mode 的用户前往 `github.com/clash-verge-rev/clash-verge-rev` 下载 [Clash Verge Rev](/clients/clash-verge-rev/)；追求轻量界面及 Windows / macOS / Android 统一体验的用户前往 `github.com/concord-net/FlClash` 下载 [FlClash](/clients/flclash/)；需要多内核对比调试的用户可选 [v2rayN](/clients/v2rayn/)。
5. <strong>第五步：重新拉取订阅并验证分流规则</strong>
   在新客户端中粘贴保存好的原始订阅链接重新拉取最新节点，将此前备份的规则片段（如 AI 服务或流媒体分流策略组）填入新客户端的 Merge / Script 覆写中，重新开启系统代理或 TUN 模式即可完成无缝切换。

---

## 五、机场品牌兼容边界与故障排查

### 1. 第三方订阅开放策略核对

即使在底层协议上 Mihomo 内核已覆盖主流加密标准，不同机场品牌在后台对第三方 Clash YAML 客户端的开放政策仍截然不同。依据机场塔 `data/compatibility.json` 建档事实：

- <strong>支持第三方订阅导入（以品牌资料记载为准）</strong>：包括第 01 <strong>光速云（guangsuyun）</strong>、第 05 <strong>大佬云（dalaoyun）</strong>、第 07 <strong>极连云（jilianyun）</strong>、第 08 <strong>速界（speedworld）</strong>、第 12 <strong>光年梯（guangnianti）</strong>，以及 <strong>小明 Cloud（xiaoming-cloud）</strong>、<strong>可信云</strong>、<strong>闪电鼠</strong>、<strong>云界线</strong>、<strong>榴莲云</strong>、<strong>神行加速</strong>、<strong>环球梯</strong>、<strong>梯子云</strong>。各品牌具体新协议的解析表现仍须以订阅实际下发格式为准。
- <strong>仅限一次性订阅</strong>：第 13 <strong>快狸（kuaili）</strong> 明确注明 Clash 与 Shadowrocket 仅限一次性订阅，常规订阅应使用其专属端。
- <strong>明确封闭、不提供第三方订阅</strong>：第 03 <strong>飞猫云（flycat）</strong>、第 09 <strong>隐形人（invisible）</strong>、<strong>Firefly</strong>、<strong>灵猫网络</strong>、<strong>SOGO云</strong>、<strong>闪跃</strong> 与 <strong>全球云</strong> 采用自研专属客户端登录即用，无法导出链接用于 Mihomo Party 或任何其他第三方 Clash 端。
- <strong>尚未明确政策</strong>：第 02 暮光加速、第 04 微风网络、第 06 星岛梦、第 10 U1S1、第 11 唯兔云以及二猫云、无忧链接、一翻云和历史归档品牌均未明确开放政策，切勿先入为主默认兼容。

### 2. 常见异常诊断要点

- <strong>安装或切换核心服务后 TUN 报错</strong>：通常与旧版 Clash 客户端服务残留、Windows Defender 隔离内核文件或端口被其他代理工具抢占有关（参见 [代理客户端无法启动或 TUN 服务报错排查](/academy/client-startup-failed/)）。
- <strong>节点延迟测试全红或连接超时</strong>：核查本机系统时间偏差、订阅是否拉取到了失效缓存、或者节点启用了特定网络环境下被阻断的传输参数（参见 [节点超时系统排查](/academy/node-timeout/) 与 [订阅更新失败原因](/academy/subscription-failed/)）。

---

## 六、供应链安全与防骗红线

由于“Clash”相关关键词长期处于搜索投毒重灾区，针对 Mihomo Party（Clash Party）尤其要警惕以下两类风险：

1. <strong>警惕第三方二次修改包</strong>：凡是通过百度/必应竞价广告页、匿名网盘链接、所谓“汉化整合绿色版”获取的安装包均不可信。请务必自行核查 GitHub 官方仓库 <a href="https://github.com/mihomo-party-org/clash-party" target="_blank" rel="nofollow noopener">https://github.com/mihomo-party-org/clash-party</a> 的最新维护动态与发布记录。
2. <strong>切勿在未经核查的情况下长期忽略安全更新</strong>：如发现仓库长时间停滞更新或存在未修复的系统兼容性报错，请参照本文第四节及时迁移至持续活跃维护的客户端。

---

## 七、常见故障与机场兼容性测试

- 如导入订阅后出现 `连接超时` 或 `订阅拉取失败`，请先后核查：[节点超时系统排查](/academy/node-timeout/) · [订阅更新失败原因](/academy/subscription-failed/) · [系统代理与 TUN 模式](/academy/system-proxy-vs-tun/)。
- 欲查询某机场（如光速云、极连云、飞猫云等）是否兼容本客户端，请直接使用下方兼容查询器：

<ToolClientCompatibility />

<FaqAccordion :items="[
  { q: '为什么机场塔将 Mihomo Party（Clash Party）标为 watch_maintenance，而不直接推荐为桌面首选？', a: '机场塔客户端档案明确记录：需单独核查当前维护状态，不宜未经核实就标为持续更新的首选客户端。由于项目仓库归属、近期提交活跃度与后续补丁节奏需要持续核验，相比处于稳定活跃状态的 Clash Verge Rev 或 FlClash，盲目把它作为长期主力存在后续断更或兼容性滞后的隐患。' },
  { q: 'Mihomo Party 和 Clash Party 是同一个软件吗？它底层使用什么内核？', a: '是同一款软件的别名体系。它在站内档案中登记名称为 Mihomo Party（Clash Party），官方开源仓库地址为 github.com/mihomo-party-org/clash-party，底层驱动引擎同样为 Mihomo 内核，支持 VLESS、VMess、Trojan、Shadowsocks 与 Hysteria 2 协议，配置文件为 Clash YAML。' },
  { q: '如果我正在电脑上使用旧版 Mihomo Party，迁移到 Clash Verge Rev 或 FlClash 需要注意什么？', a: '第一步应先在 Mihomo Party 内关闭系统代理与 TUN 虚拟网卡，并在设置中卸载残留的系统服务，再完全退出进程；第二步从 GitHub 官方仓库下载 Clash Verge Rev 或 FlClash，重新导入机场原始订阅链接（而非直接覆盖整套内置数据库），最后按需迁移自定义规则覆写片段。' },
  { q: 'Mihomo Party 支持哪些机场的第三方订阅？为什么飞猫云或隐形人导入不了？', a: '它兼容所有向第三方客户端下发标准 Clash YAML 订阅的机场（如光速云、大佬云、极连云、速界、光年梯、小明 Cloud 等）。但飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃与全球云仅提供自研专属客户端，不输出第三方订阅；快狸则明确 Clash 与 Shadowrocket 仅限一次性订阅。' },
  { q: '网上搜到的“Mihomo Party 绿色免安装整合版”可以放心下载吗？', a: '绝对不能。任何第三方网盘分发、博客转载或搜索引擎推广的非 GitHub Release 安装包都可能被二次篡改。即使打算核查测试 Mihomo Party，也只能前往 github.com/mihomo-party-org/clash-party 的官方 Releases 页面核对发行版与哈希值。' }
]" />
