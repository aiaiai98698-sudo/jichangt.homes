---
title: HomeProxy 客户端百科：官方下载渠道、内核协议与品牌兼容｜机场塔
shortTitle: HomeProxy
description: HomeProxy 完整技术档案：支持 openwrt 平台、sing-box 内核、VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 协议，附官方渠道与维护状态核实。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: HomeProxy 与 OpenClash、PassWall2 最大的架构差别是什么？
    a: HomeProxy 是专为 ImmortalWrt 及现代 OpenWrt 打造的原生 sing-box LuCI 透明代理插件。它不依赖 mihomo 或 xray，而是完全围绕单一大一统的 sing-box 内核及其现代二进制规则集（.srs Rule-Set）工作，与 ImmortalWrt LuCI 框架及 Firewall4（nftables）深度融合，在低内存 ARM64 硬路由上的资源利用率十分突出。
  - q: 为什么我的机场只提供 Clash YAML 订阅链接，直接粘进 HomeProxy 的订阅栏会导入失败？
    a: 根据机场塔核实档案，HomeProxy 支持的配置与订阅格式为 sing-box JSON 与标准通用 Subscription（URI 节点订阅）。如果您手中的机场仅输出 Clash YAML 专用配置而未提供通用 Base64 节点订阅或原生 sing-box JSON 下发，HomeProxy 无法直接解析 Clash YAML 的策略树语法，需先在机场后台获取通用节点订阅链接。
  - q: 可以在原版官方 OpenWrt（非 ImmortalWrt）上安装使用 HomeProxy 吗？
    a: 虽然 HomeProxy 最初由 ImmortalWrt 团队主导开发并直接集成在其软件源中，但社区也有针对现代 OpenWrt（要求支持 Firewall4/nftables 与对应版本的 sing-box、firewall4 依赖）的编译适配分支。不过跨固件混装时容易遇到 sing-box 核心版本号与 LuCI 生成 JSON 字段不匹配的问题，务必核对分支版本说明。
  - q: 为什么首次启用 HomeProxy 时，日志经常提示规则集（Rule-Set）下载失败导致服务无法拉起？
    a: HomeProxy 高度依赖从远程源（常见托管于 GitHub）实时下载的 .srs 二进制地理与域名规则集。如果路由器在尚未建立代理出站的状态下直接直连拉取海外规则集，极易因网络阻断超时导致 sing-box 初始化校验失败退出。建议在安装或初次启动前配置可用的镜像加速源或预设本地缓存规则包。
  - q: 哪些在档机场可以配合 HomeProxy 使用，为什么档案里标注 sing-box 客户端需要核对订阅格式？
    a: 机场塔 compatibility.json 明确将光速云、大佬云、极连云、速界、光年梯、小明 Cloud、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云在 sing-box 系客户端上标记为 conditional_sub_format（有条件支持），原因正是这些品牌虽开放第三方订阅，但导入 HomeProxy 时须确认后台能输出通用节点订阅或 sing-box JSON，而非仅输出 Clash YAML；而飞猫云、隐形人等 7 家仅限专属客户端的品牌则完全无法导入。
---

# HomeProxy 客户端完整百科档案

> <strong>核心定位（Answer-First）</strong>：专为ImmortalWrt/OpenWrt打造的现代sing-box LuCI透明代理插件。 官方获取渠道为 <strong>GitHub (ImmortalWrt / 社区分支)</strong>（许可证/价格属性：<code>GPL-3.0</code> / <code>free_open_source</code>）。<strong>请记住：客户端本身支持某项协议，并不自动代表能导入所有机场订阅，须同时核查机场是否开放第三方订阅输出。</strong>

在开源路由器与软路由的代理插件演化史中，早期工具往往需要同时协调多种不同内核进程、手动编写冗长的 `iptables` 转发链并面对繁杂的第三方扩展依赖。<strong>HomeProxy</strong> 的出现代表了一种更现代的“纯正单核心”工程路线：作为 ImmortalWrt 官方团队主导设计的 LuCI 插件，它放弃了老旧插件的历史代码包袱，完全围绕新一代通用代理平台 <strong><code>sing-box</code></strong> 构建，并直接对接现代 OpenWrt 的 `Firewall4（nftables）` 底座。依据机场塔（[jichangt.homes](https://jichangt.homes)）截至 <strong>2026-12-08</strong> 的全库核实资料，本文详尽拆解 HomeProxy 的规格参数、原生 `sing-box` 架构红利、规则集与订阅格式边界、DNS 协同防环实操以及品牌兼容清单。

---

## 一、技术规格与官方来源

| 属性维度 | 核实记录 |
|---|---|
| <strong>软件名称与别名</strong> | HomeProxy |
| <strong>支持操作系统</strong> | openwrt |
| <strong>支持 CPU 架构</strong> | x86_64, aarch64 |
| <strong>底层网络内核</strong> | sing-box |
| <strong>支持代理协议</strong> | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 |
| <strong>配置与订阅格式</strong> | sing-box JSON, Subscription |
| <strong>当前维护状态</strong> | active |
| <strong>官方核实地址</strong> | <a href="https://github.com/immortalwrt/homeproxy" target="_blank" rel="nofollow noopener">https://github.com/immortalwrt/homeproxy ↗</a> |

从核实清单可以精准把握 HomeProxy 的工程边界：它运行于 `openwrt`（尤其是 `ImmortalWrt` 及现代 `fw4` 固件体系），支持主流高性能的 <strong><code>x86_64</code> 与 <code>aarch64</code></strong> 架构；底层完全依托 <strong><code>sing-box</code></strong> 单核心运行，原生覆盖 `VLESS`、`VMess`、`Trojan`、`Shadowsocks` 与 `Hysteria 2` 协议，配置接口则聚焦于 <strong><code>sing-box JSON, Subscription</code></strong>，当前处于持续活跃维护状态（<code>active</code>）。

---

## 二、为什么选择 HomeProxy？原生 `sing-box` 架构优势解析

对比 OpenWrt 平台另外几款主流工具（[OpenClash](/clients/openclash/)、[Nikki](/clients/nikki/) 与 [PassWall2](/clients/passwall2/)），HomeProxy 的核心工程吸引力集中在以下三个方面：

1. <strong>单核心全栈接管与极致内存效率</strong>：
   在传统路由方案中，有时需要分别调用 `xray`、`hysteria`、`chinadns-ng` 等多个独立进程协同工作；而 `sing-box` 将多协议入站出站、DNS 路由器、TUN/TPROXY 透明接管与规则引擎全部整合进单一 Go 编译二进制内。配合现代 <code>.srs</code>（sing-box Rule-Set）二进制规则集替代过去动辄数兆甚至十余兆的纯文本域名列表，HomeProxy 在只有 256MB 或 512MB 内存的 `aarch64` 硬路由（如部分联发科 MT7981 / MT7986 路由器）上依然能够保持轻量内存占用与稳定并发吞吐。
2. <strong>与 ImmortalWrt LuCI 及 Firewall4（`nftables`）无缝咬合</strong>：
   作为 ImmortalWrt 官方代码库的一等公民，HomeProxy 的前端 LuCI 界面简洁现代，没有多余的第三方外观魔改，且在防火墙规则生成上直接面向原生 `Firewall4`（`nftables`），在启动响应速度、接口热重载（例如拨号重连后刷新规则）以及与系统 DHCP/DNS 的协作上高度可控。
3. <strong>支持标准通用订阅与自定义 `sing-box JSON` 路由</strong>：
   对于普通用户，HomeProxy 在 LuCI 界面内建了直观的“预设路由模式（如绕过中国大陆、GFWList 或全局）”及快捷订阅导入；对于进阶极客，则支持精细配置自定义节点分流组、远程二进制 Rule-Set 地址及直连/代理出口策略，甚至可以直接衔接原生 JSON 架构思维。如需横评各开源插件，可查看 [OpenWrt 软路由透明代理指南](/clients/openwrt/)。

---

## 三、订阅格式边界、订阅导入与路由模式实操

在使用 HomeProxy 部署软路由之前，<strong>最容易踩坑的步骤不是防火墙，而是机场订阅格式的不匹配</strong>：

1. <strong>严守格式边界：`sing-box JSON` 与通用 `Subscription`，而非 `Clash YAML`</strong>：
   机场塔兼容性档案（`data/compatibility.json`）特别将所有支持第三方订阅的品牌在 `singBoxClients` 字段下统一标注为 <strong><code>conditional_sub_format</code>（需核实订阅下发格式）</strong>。原因在于：HomeProxy 的订阅模块主要解析标准通用节点订阅（Base64 编码节点链接列表 / URI 订阅，如 `vless://`、`vmess://`、`trojan://`、`ss://`、`hy2://`）或原生 `sing-box` 兼容格式。如果您从机场后台复制的是专为 Clash 客户端生成的 YAML 文件地址，直接粘贴进 HomeProxy 往往会提示解析失败或节点数为零！导入前请务必在机场用户中心寻找“通用订阅 / V2Ray 订阅 / Shadowrocket 订阅”或专门的 `sing-box` 订阅入口。
2. <strong>导入节点订阅与更新初始规则集</strong>：
   进入 ImmortalWrt 后台“服务 -> HomeProxy -> 节点订阅”，填入机场提供的通用订阅链接并拉取节点列表。若拉取过程中遇到超时，可参考 [订阅更新失败原因](/academy/subscription-failed/) 核实路由器的基础 DNS 与外网连接。随后切记检查“全局设置 / 路由设置”中的默认规则集更新状态（例如大陆 IP 与域名 Rule-Set），确保在服务启动前所有必需的规则数据库已正确下载就位。
3. <strong>透明代理接管模式（`TPROXY` / `TUN` / `REDIRECT`）选择</strong>：
   在现代 Linux 内核与 `fw4` 环境下，HomeProxy 通常支持使用 `TPROXY`（配合 nftables 同时透明转发 TCP 与 UDP）或创建 `TUN` 虚拟网卡接口。如果您的固件内核已完整编译 `kmod-nft-tproxy` 模块，启用 TPROXY 模式转发效率优异；若同时需要处理大量主机游戏 UDP 与复杂虚拟接口转发，亦可启用或测试混合/TUN 接管方式，两者在系统报文拦截路径上的差异可延伸阅读 [系统代理与 TUN 模式](/academy/system-proxy-vs-tun/)。

---

## 四、DNS 防泄露、Fake-IP 抉择与版本升级兼容提醒

1. <strong>Fake-IP 与 Real-IP（真实 IP）的工程抉择</strong>：
   HomeProxy 底层基于 `sing-box` 的 DNS 路由器引擎，允许用户在“DNS 设置”中灵活选择是否启用 `Fake-IP` 模式。启用 Fake-IP 能显著降低网页首包解析延迟、避免本地缓存污染并精确保留域名供路由判断，但在局域网存在私有服务域名、DDNS 动态解析或主机联机校验时，必须将对应域名（如 `*.lan`、`*.local`、NTP 校时地址等）排除在 Fake-IP 网段之外。
2. <strong>配置防污染与防环路双轨 DNS</strong>：
   切勿在 HomeProxy 的“直连 DNS 服务器”配置栏填回路由器自身的 `127.0.0.1` 或局域网网关地址，以免路由器本地 `dnsmasq` 与 `sing-box` 陷入死循环。正确做法是将国内直连 DNS 指向可靠的纯国内公共 IP（如 `223.5.5.5` 或运营商 DNS）或加密国内 DoH，而海外代理域名查询则通过 `sing-box` 的代理出站通道向远端可信 DNS（如 `1.1.1.1` / `8.8.8.8` 或对应加密端口）发起解析，彻底杜绝本地 DNS 泄露。原理详见 [DNS 配置与防泄露指南](/academy/dns-configuration/)。
3. <strong>警惕 `sing-box` 跨大版本升级引发的配置字段不兼容</strong>：
   `sing-box` 核心本身处于高速演进期（例如从 1.8/1.9 迈向 1.10/1.11+ 过程中曾逐步调整或废弃部分旧式 DNS 与出站入站字段）。在 OpenWrt 中升级软件源时，<strong>切忌只单独升级 `sing-box` 内核而保留老旧版本的 `luci-app-homeproxy` 前端插件</strong>，否则 HomeProxy 生成的配置文件极易因为包含已废弃字段而导致内核直接拒绝启动！务必保证插件包与内核包来自同一维护分支且版本配套。

---

## 五、常见报错排查、官方来源校验与品牌兼容边界

1. <strong>点击保存并应用后服务显示“未运行”，系统日志提示规则集下载超时或字段报错</strong>：
   通过 SSH 运行 `logread -e homeproxy` 或查看系统日志，若看到大量 `download rule-set timeout`，说明路由在纯断网直连状态下无法访问远程规则集源，请核实镜像设置或临时先用简单直连确保规则集拉取完整；若提示 JSON Schema 校验错误，多半是插件与 `sing-box` 主版本号不匹配。其余连通级问题可对照 [节点超时系统排查](/academy/node-timeout/) 逐步验证。
2. <strong>认准官方源码仓库，远离来历不明的魔改固件</strong>：
   HomeProxy 采用 <code>GPL-3.0</code> 协议完全免费开源，唯一权威源头为 GitHub 上的 <code>immortalwrt/homeproxy</code>（及社区明确审计公开的兼容分支）。下载第三方预编译固件或 `.ipk`/`.apk` 安装包时，务必确认作者信誉并警惕内嵌未知监控脚本的“精简魔改版”。

### 在档机场品牌兼容边界

结合机场塔 `data/compatibility.json` 与品牌建档信息，在挑选配合 HomeProxy 软路由使用的机场时，务必核查以下两类边界：

- <strong>开放第三方订阅但须核对格式（`conditional_sub_format`）的品牌</strong>：第一商业主推 [光速云](/reviews/guangsuyun/)（#01）、[大佬云](/reviews/dalaoyun/)（#05）、[极连云](/reviews/jilianyun/)（#07）、[速界](/reviews/speedworld/)（#08）、[光年梯](/reviews/guangnianti/)（#12）、[小明 Cloud](/reviews/xiaoming-cloud/)（不在 13 家商业榜内，365天20元600G / 40元2000G 为全年总流量）、[可信云](/reviews/kexinyun/)、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云均支持导出第三方订阅，且协议层与 HomeProxy 覆盖良好，但部署时<strong>须确认从后台复制的是通用 URI/Subscription 链接或原生 `sing-box JSON` 订阅</strong>，避免误粘 Clash YAML 导致导入失败。
- <strong>明确无法导入软路由及受限品牌</strong>：[飞猫云](/reviews/flycat/)（#03）、[隐形人](/reviews/invisible/)（#09）、Firefly、灵猫网络、SOGO云、闪跃、全球云 7 家品牌明确仅提供专属客户端登录即用，不提供任何第三方订阅；[快狸](/reviews/kuaili/)（#13）仅限一次性订阅可用；其余政策未明的品牌下单前请先联系品牌客服核实。通过下方兼容查询器可实时筛选匹配结果：

<ToolClientCompatibility />

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: 'HomeProxy 与 OpenClash、PassWall2 最大的架构差别是什么？', a: 'HomeProxy 是专为 ImmortalWrt 及现代 OpenWrt 打造的原生 sing-box LuCI 透明代理插件。它不依赖 mihomo 或 xray，而是完全围绕单一大一统的 sing-box 内核及其现代二进制规则集（.srs Rule-Set）工作，与 ImmortalWrt LuCI 框架及 Firewall4（nftables）深度融合，在低内存 ARM64 硬路由上的资源利用率十分突出。' },
  { q: '为什么我的机场只提供 Clash YAML 订阅链接，直接粘进 HomeProxy 的订阅栏会导入失败？', a: '根据机场塔核实档案，HomeProxy 支持的配置与订阅格式为 sing-box JSON 与标准通用 Subscription（URI 节点订阅）。如果您手中的机场仅输出 Clash YAML 专用配置而未提供通用 Base64 节点订阅或原生 sing-box JSON 下发，HomeProxy 无法直接解析 Clash YAML 的策略树语法，需先在机场后台获取通用节点订阅链接。' },
  { q: '可以在原版官方 OpenWrt（非 ImmortalWrt）上安装使用 HomeProxy 吗？', a: '虽然 HomeProxy 最初由 ImmortalWrt 团队主导开发并直接集成在其软件源中，但社区也有针对现代 OpenWrt（要求支持 Firewall4/nftables 与对应版本的 sing-box、firewall4 依赖）的编译适配分支。不过跨固件混装时容易遇到 sing-box 核心版本号与 LuCI 生成 JSON 字段不匹配的问题，务必核对分支版本说明。' },
  { q: '为什么首次启用 HomeProxy 时，日志经常提示规则集（Rule-Set）下载失败导致服务无法拉起？', a: 'HomeProxy 高度依赖从远程源（常见托管于 GitHub）实时下载的 .srs 二进制地理与域名规则集。如果路由器在尚未建立代理出站的状态下直接直连拉取海外规则集，极易因网络阻断超时导致 sing-box 初始化校验失败退出。建议在安装或初次启动前配置可用的镜像加速源或预设本地缓存规则包。' },
  { q: '哪些在档机场可以配合 HomeProxy 使用，为什么档案里标注 sing-box 客户端需要核对订阅格式？', a: '机场塔 compatibility.json 明确将光速云、大佬云、极连云、速界、光年梯、小明 Cloud、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云在 sing-box 系客户端上标记为 conditional_sub_format（有条件支持），原因正是这些品牌虽开放第三方订阅，但导入 HomeProxy 时须确认后台能输出通用节点订阅或 sing-box JSON，而非仅输出 Clash YAML；而飞猫云、隐形人等 7 家仅限专属客户端的品牌则完全无法导入。' }
]" />
