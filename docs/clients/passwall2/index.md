---
title: PassWall2 客户端百科：官方下载渠道、内核协议与品牌兼容｜机场塔
shortTitle: PassWall2
description: PassWall2 完整技术档案：支持 openwrt 平台、xray, sing-box 内核、VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 协议，附官方渠道与维护状态核实。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: PassWall2（PW2）与初代 PassWall、OpenClash 的核心区别在哪里？
    a: 初代 PassWall 侧重单一主节点加常规规则列表与多辅助二进制兼容；PassWall2 则将全部路由判定交由 xray 或 sing-box 原生内核的路由模块（Shunt 分流）执行，不仅无需学习 Clash YAML 语法即可直接导入 URI 通用订阅，还能在界面中直观地让“OpenAI、流媒体、游戏 UDP、默认出口”同时绑定不同的特定机场节点，且支持新旧多架构路由固件。
  - q: 安装完 PassWall2 的 LuCI 插件后，还需要额外安装 xray 或 sing-box 内核吗？
    a: 是的。PassWall2 主程序包（luci-app-passwall2）只负责网页配置界面与防火墙转发规则编排，底层代理握手依赖独立安装的 xray-core 或 sing-box 二进制包（以及按需配合的 chinadns-ng 等组件）。如果缺少核心二进制文件，在状态页面会看到内核缺失报错且无法开启服务。
  - q: 为什么很多人推荐用 PassWall2 来跑主机游戏加速或针对特定海外服务分流？
    a: PassWall2 原生允许将 TCP 与 UDP 节点独立指派，或者直接在“分流总开关”里为不同应用/规则分组绑定独立的出口节点——例如让默认网页浏览走低延迟新加坡节点，同时把游戏机的 UDP 联机流量精准绑定到支持 Full-Cone（全锥形 NAT）的日本或香港专线节点，而无需全屋共用同一条线路。
  - q: 为什么在 PassWall2 导入某些机场的 Clash 订阅链接后会失败或节点数为 0？
    a: 根据机场塔核实档案，PassWall2 登记支持的配置格式为 URI 与通用 Subscription（Base64 节点订阅）。如果您复制的是机场后台的 Clash YAML 专属链接，PassWall2 无法直接解析完整的 YAML 策略树。请务必在机场后台选择复制通用节点订阅（V2Ray / URI 订阅链接）再执行更新。
  - q: 哪些在档机场能配合 PassWall2 软路由使用？哪些品牌无法使用？
    a: 光速云、大佬云、极连云、速界、光年梯、小明 Cloud、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云均支持开放第三方订阅，提取通用 URI/Subscription 链接后即可导入 PassWall2；而飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃、全球云明确仅限专属客户端，快狸仅限 Clash 与 Shadowrocket 一次性订阅，均无法导入 PassWall2 长期使用。
---

# PassWall2 客户端完整百科档案

> <strong>核心定位（Answer-First）</strong>：基于Xray/sing-box的OpenWrt分流路由插件，支持节点分流与游戏UDP。 官方获取渠道为 <strong>GitHub</strong>（许可证/价格属性：<code>GPL-3.0</code> / <code>free_open_source</code>）。<strong>请记住：客户端本身支持某项协议，并不自动代表能导入所有机场订阅，须同时核查机场是否开放第三方订阅输出。</strong>

在 OpenWrt 软路由生态中，并非所有玩家都愿意去折腾语法严苛的 Clash YAML 策略组，也并非所有老旧路由器都能顺畅刷入最新的 OpenWrt 24.10+ 固件。<strong>PassWall2（社区常简称为 PW2）</strong>正是在这种高度务实的工程需求下成长起来的经典分流插件——它以 `xray` 与 `sing-box` 原生路由引擎为核心，让用户可以像搭积木一样直接在路由器后台导入机场的通用节点订阅，并在直观的图形菜单里把“日常浏览”、“AI 工具”、“高清流媒体”乃至“主机游戏 UDP”精准分配到不同的机场节点上。依据机场塔（[jichangt.homes](https://jichangt.homes)）截至 <strong>2026-12-08</strong> 的全库核实数据，本文全面梳理 PassWall2 的技术规格、分流路由架构、DNS 防环配置、常见问题排查与品牌兼容边界。

---

## 一、技术规格与官方来源

| 属性维度 | 核实记录 |
|---|---|
| <strong>软件名称与别名</strong> | PassWall2（PW2） |
| <strong>支持操作系统</strong> | openwrt |
| <strong>支持 CPU 架构</strong> | x86_64, aarch64, mips |
| <strong>底层网络内核</strong> | xray, sing-box |
| <strong>支持代理协议</strong> | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 |
| <strong>配置与订阅格式</strong> | URI, Subscription |
| <strong>当前维护状态</strong> | active |
| <strong>官方核实地址</strong> | <a href="https://github.com/xiaorouji/openwrt-passwall2" target="_blank" rel="nofollow noopener">https://github.com/xiaorouji/openwrt-passwall2 ↗</a> |

从核实参数表可以提炼出 PassWall2 最突出的三个工程优势：第一，它的硬件包容度极佳，不仅支持主流 <code>x86_64</code> 软路由与 <code>aarch64</code> ARM 设备，还覆盖了传统的 <strong><code>mips</code></strong> 架构路由器，同时支持兼顾旧版 `fw3` 与新版 `fw4` 防火墙；第二，它融合了 <strong><code>xray</code> 与 <code>sing-box</code></strong> 双核心驱动，原生打通 `VLESS`、`VMess`、`Trojan`、`Shadowsocks` 与 `Hysteria 2` 协议栈；第三，它不要求用户编写复杂的 Clash YAML 配置文件，直接对接最为普遍的 <strong><code>URI, Subscription</code></strong> 节点订阅。

---

## 二、PassWall2 的分流架构解析：为什么它擅长多节点协同与游戏 UDP？

相比于侧重单个“总代理组”按规则切换线路的传统思维，以及依赖 YAML 策略树编排的 [OpenClash](/clients/openclash/) 和 [Nikki](/clients/nikki/)，PassWall2 在架构上展现出极强的实用灵活性：

1. <strong>基于 Xray / sing-box 内置路由器的精准“节点分流（Shunt）”</strong>：
   在 PassWall2 中，用户新建一个“分流总节点”后，可以直接在界面中看到“OpenAI”、“Netflix”、“YouTube”、“直连规则”、“默认”等预设分流槽位。您完全不需要写一行代码，只需用下拉菜单指定：让 OpenAI 流量强制走“新加坡 01 节点”，让 YouTube 走“香港高速节点”，而未命中的默认海外网页走“负载均衡/故障转移组”。这种“一条配置下多个并发节点按应用分流”的直观体验，极大地降低了普通软路由用户的学习曲线。
2. <strong>游戏 UDP 独立转发与 NAT 类型优化考量</strong>：
   对于家中有 PS5、Xbox 或 Nintendo Switch 主机的用户而言，普通网页代理节点未必适合游戏联机，甚至很多廉价中转对 UDP 包丢失敏感。PassWall2 支持在节点设置或分流规则中针对 UDP 端口、指定局域网游戏机 IP（访问控制列表）单独指派低抖动、支持全锥形 NAT（Full-Cone）转发的专线节点，同时借助 `TPROXY` 内核透明代理高效接管游戏 UDP 数据包。
3. <strong>灵活的双核底层调度与老旧路由兼容</strong>：
   当机场下发了原生 `VLESS Reality` 节点时，PassWall2 可以无缝调用 `xray` 或 `sing-box` 高效握手；当遇到 `Hysteria 2` 节点时，则可由原生支持完整的 `sing-box` 内核稳妥承接。若想将 PW2 与 HomeProxy、OpenClash、Nikki 的适用固件进一步对比，可参阅 [OpenWrt 软路由透明代理指南](/clients/openwrt/)。

---

## 三、安装依赖核查、URI 订阅导入与透明代理实务

为了确保在 OpenWrt 路由器上一次成功拉起 PassWall2 且避免闪烁断网，部署应遵循以下工程流程：

1. <strong>检查架构、闪存余量并补全核心二进制依赖</strong>：
   通过 SSH 执行 `uname -m` 与 `df -h /overlay` 核对路由器的 CPU 架构与剩余空间（注意 `xray-core` 与 `sing-box` 二进制文件体积极具分量，若部署在老旧 `mips` 小闪存硬路由上，切勿同时堆砌过多冗余工具以免撑爆 `/overlay` 导致配置无法保存）。安装 `luci-app-passwall2` 时，同步确保已安装对应架构的 <code>xray-core</code>、<code>sing-box</code> 核心依赖以及 <code>chinadns-ng</code> 等基础解析组件。
2. <strong>导入机场通用 `URI / Subscription` 订阅链接</strong>：
   打开 PassWall2“节点订阅”选项卡，点击添加并粘贴从机场后台获取的 <strong>通用订阅链接（V2Ray / Base64 / URI 格式）</strong>。切记不可粘贴 Clash YAML 链接——如果您机场账户后台同时提供多种订阅入口，请务必选用注明适用于通用 V2Ray/Shadowrocket 格式的地址。拉取时若提示订阅拉取超时或解析为空，请参照 [订阅更新失败原因](/academy/subscription-failed/) 排查路由自身联网与订阅链接有效性。
3. <strong>选择恰当的代理接管与工作模式（`TCP/UDP 透明代理` 与 `分流模式`）</strong>：
   在“基本设置 -> 模式”中，PassWall2 既支持传统的基于 `GeoIP/GeoSite` 的“大陆白名单”分流，也允许使用基于 `sing-box` 的规则分流逻辑，确保中国大陆境内常见网站与国内 CDN 直接由路由器物理 WAN 口直连放行，避免国内视频或下载流量误入代理通道消耗套餐配额。有关路由器截获 TCP/UDP 报文并交付代理进程的底层机制，可延伸阅读 [系统代理与 TUN 模式](/academy/system-proxy-vs-tun/)。

---

## 四、DNS 防环配置、规则更新与内存管控

软路由环境下，DNS 配置稍有疏忽便会引发全屋解析瘫痪或网页首开极慢：

1. <strong>严格配置远程 DNS 与直连 DNS 分离，严防回环</strong>：
   在 PassWall2 的“DNS 设置”面板中，应指定干净的直连国内 DNS（如运营商本地 IP、`223.5.5.5` 或 `119.29.29.29`）来负责解析国内白名单域名以及节点自身域名，切忌将其填回路由器的 `127.0.0.1:53` 形成内部死循环；而需要走代理的海外域名，则勾选通过代理通道向远程 DNS（如 `1.1.1.1` / `8.8.8.8` 或对应 DoH/TCP 查询）发起解析，彻底切断本地运营商的 DNS 抢答污染。相关机理详见 [DNS 配置与防泄露指南](/academy/dns-configuration/)。
2. <strong>利用 `sing-box` 的 Fake-IP（按需启用）与局域网设备管控</strong>：
   若选用 `sing-box` 作为主控分流内核并开启 Fake-IP 加速，务必确认内网设备域名、NTP 校时服务（防止断电重启后时间回退导致所有 TLS/VMess 握手失败）以及局域网内有特定直连需求的 NAS 设备已处于绕过/访问控制白名单之中。此外，如果家中 NAS 运行 BT/PT 下载工具，建议在“访问控制”中直接将 NAS 设为主机直连白名单（不走代理），防止上千并发连接把软路由和机场账号双双打垮。
3. <strong>定期更新 GeoSite / GeoIP 规则数据库</strong>：
   随着国内互联网服务网段与海外 AI 服务域名的动态变动，建议在 PassWall2“规则管理”中设置合理的 GeoIP/GeoSite 更新周期（避开零点或高峰期整点拥堵），若路由器直连 GitHub 缓慢，可借助代理通道开启后再执行规则库更新。

---

## 五、常见报错排查、防山寨插件与品牌兼容边界

1. <strong>组件状态提示 `Xray` / `sing-box` 未运行或启动即闪退</strong>：
   首先进入“组件更新/状态”核对是否漏装了对应 CPU 架构的核心二进制包；其次检查系统日志中是否报出“节点端口冲突”或“找不到共享库”——切记同一台 OpenWrt 路由器上<strong>绝对不能同时启用 PassWall2 与 OpenClash、Nikki 或 HomeProxy</strong>，否则 `53` DNS 劫持端口与 `TPROXY` 规则表必将互相踩踏导致断网。其余节点连通性故障定位见 [节点超时系统排查](/academy/node-timeout/)。
2. <strong>核实官方 GitHub 仓库来源，拒绝来历不明的魔改集成包</strong>：
   PassWall2 以 <code>GPL-3.0</code> 协议免费开源，唯一官方代码托管地址为 GitHub 上的 <code>xiaorouji/openwrt-passwall2</code>。切勿从陌生贴吧网盘或电商引流群安装来历不明的“一键内置机场配置魔改版 PW2”，以免路由器底层网关被植入恶意流量探针或篡改订阅。

### 在档机场品牌兼容边界

结合机场塔 `data/compatibility.json` 与品牌档案，将 PassWall2 部署为家庭主力路由器插件前，须重点核查以下开放政策：

- <strong>开放第三方通用订阅、可直接导入 PW2 的品牌</strong>：第一商业主推 [光速云](/reviews/guangsuyun/)（#01）、[大佬云](/reviews/dalaoyun/)（#05）、[极连云](/reviews/jilianyun/)（#07）、[速界](/reviews/speedworld/)（#08）、[光年梯](/reviews/guangnianti/)（#12）、[小明 Cloud](/reviews/xiaoming-cloud/)（不在 13 家商业榜内，365天20元600G / 40元2000G 为全年总流量）、[可信云](/reviews/kexinyun/)、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云在品牌档案中均记载支持第三方订阅输出。导入 PassWall2 时请从上述机场后台提取通用 URI / Subscription 格式订阅地址，即可发挥 PW2 的多节点分流优势。
- <strong>明确禁止导入与限制性品牌</strong>：[飞猫云](/reviews/flycat/)（#03）、[隐形人](/reviews/invisible/)（#09）、Firefly、灵猫网络、SOGO云、闪跃、全球云 7 家品牌明确仅支持桌面/手机专属客户端登录即用，不提供任何第三方订阅链接，无法导入 PassWall2；[快狸](/reviews/kuaili/)（#13）明确注明 Clash 与 Shadowrocket 仅限一次性订阅可用，不适合作为常规周期软路由订阅源；其余政策未明的品牌下单前务必先向品牌客服核实。通过下方兼容查询器可实时交叉筛选：

<ToolClientCompatibility />

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: 'PassWall2（PW2）与初代 PassWall、OpenClash 的核心区别在哪里？', a: '初代 PassWall 侧重单一主节点加常规规则列表与多辅助二进制兼容；PassWall2 则将全部路由判定交由 xray 或 sing-box 原生内核的路由模块（Shunt 分流）执行，不仅无需学习 Clash YAML 语法即可直接导入 URI 通用订阅，还能在界面中直观地让“OpenAI、流媒体、游戏 UDP、默认出口”同时绑定不同的特定机场节点，且支持新旧多架构路由固件。' },
  { q: '安装完 PassWall2 的 LuCI 插件后，还需要额外安装 xray 或 sing-box 内核吗？', a: '是的。PassWall2 主程序包（luci-app-passwall2）只负责网页配置界面与防火墙转发规则编排，底层代理握手依赖独立安装的 xray-core 或 sing-box 二进制包（以及按需配合的 chinadns-ng 等组件）。如果缺少核心二进制文件，在状态页面会看到内核缺失报错且无法开启服务。' },
  { q: '为什么很多人推荐用 PassWall2 来跑主机游戏加速或针对特定海外服务分流？', a: 'PassWall2 原生允许将 TCP 与 UDP 节点独立指派，或者直接在“分流总开关”里为不同应用/规则分组绑定独立的出口节点——例如让默认网页浏览走低延迟新加坡节点，同时把游戏机的 UDP 联机流量精准绑定到支持 Full-Cone（全锥形 NAT）的日本或香港专线节点，而无需全屋共用同一条线路。' },
  { q: '为什么在 PassWall2 导入某些机场的 Clash 订阅链接后会失败或节点数为 0？', a: '根据机场塔核实档案，PassWall2 登记支持的配置格式为 URI 与通用 Subscription（Base64 节点订阅）。如果您复制的是机场后台的 Clash YAML 专属链接，PassWall2 无法直接解析完整的 YAML 策略树。请务必在机场后台选择复制通用节点订阅（V2Ray / URI 订阅链接）再执行更新。' },
  { q: '哪些在档机场能配合 PassWall2 软路由使用？哪些品牌无法使用？', a: '光速云、大佬云、极连云、速界、光年梯、小明 Cloud、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云均支持开放第三方订阅，提取通用 URI/Subscription 链接后即可导入 PassWall2；而飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃、全球云明确仅限专属客户端，快狸仅限 Clash 与 Shadowrocket 一次性订阅，均无法导入 PassWall2 长期使用。' }
]" />
