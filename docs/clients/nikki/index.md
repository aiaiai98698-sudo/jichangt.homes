---
title: Nikki (原MihomoTProxy) 客户端百科：官方下载渠道、内核协议与品牌兼容｜机场塔
shortTitle: Nikki (原MihomoTProxy)
description: Nikki (原MihomoTProxy) 完整技术档案：支持 openwrt 平台、mihomo 内核、VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 协议，附官方渠道与维护状态核实。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 为什么在老旧 OpenWrt 21.02 或 23.05 路由器上无法安装或启动 Nikki（原 MihomoTProxy）？
    a: 根据机场塔客户端核实档案，Nikki 项目明确要求运行在 OpenWrt 24.10 及以上版本（Firewall4 / nftables）环境中，且仅支持 x86_64 与 aarch64 架构。23.05 及更早版本或基于 iptables（fw3）的第三方魔改固件不符合其依赖底座，若无法升级固件请改用兼容范围更广的 OpenClash 或 PassWall2。
  - q: 为什么在社区旧教程里经常看到叫 MihomoTProxy 的插件，它和 Nikki 是同一个项目吗？
    a: 是的。Nikki 即为原 MihomoTProxy 项目的更名延续版本，仓库归属迁移至 nikkinets/nikki，底层依然由 mihomo 内核驱动透明代理。在 OpenWrt 24.10+ 环境下新装时应认准官方新仓库发布的最新包名，切勿混装旧名残留包造成配置目录或服务脚本冲突。
  - q: Nikki 相比 OpenClash 在软路由工程体验上有什么独特优势？
    a: Nikki 彻底抛弃了兼容旧版 iptables 与各类老固件的冗余脚本包袱，直接利用 OpenWrt 24.10+ 原生 Firewall4（nftables）完成 TPROXY 或 TUN 透明接管，并对 dnsmasq 与路由标记（fwmark）的交互更加克制干净，启动速度极快、配置与原版 Mihomo YAML 高度一致，非常适合追求极简、可控的现代 x86_64 或 ARM64 软路由用户。
  - q: OpenWrt 24.10 及后续版本开始引入 apk 包管理器，安装 Nikki 时需要注意什么？
    a: 传统 OpenWrt 使用 opkg 安装 .ipk 软件包，而部分基于最新主线或 SNAPSHOT / 新版 24.10+ 的分支已逐步转向 Alpine 的 apk 包管理器（扩展名为 .apk）。下载 Nikki 官方 Release 资产时，务必先在路由器 SSH 中确认系统当前使用的是 opkg 还是 apk，并精确匹配 CPU 架构（x86_64 或 aarch64）。
  - q: 哪些在档机场能配合 Nikki 透明代理使用，哪些品牌明确无法使用？
    a: 档案显示光速云、大佬云、极连云、速界、光年梯、小明 Cloud、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云均支持第三方订阅输出且普遍提供 Clash YAML 格式，可接入 Nikki；而飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃、全球云明确仅限专属端，快狸仅限一次性订阅，均不可用于 Nikki 软路由部署。
---

# Nikki (原MihomoTProxy) 客户端完整百科档案

> <strong>核心定位（Answer-First）</strong>：面向OpenWrt 24.10+的轻量Mihomo透明代理插件。 官方获取渠道为 <strong>GitHub</strong>（许可证/价格属性：<code>GPL-3.0</code> / <code>free_open_source</code>）。<strong>请记住：客户端本身支持某项协议，并不自动代表能导入所有机场订阅，须同时核查机场是否开放第三方订阅输出。</strong>

> <strong>维护与安全提示</strong>：项目明确要求 OpenWrt 24.10 及以上（Firewall4 / nftables）版本环境。

在 OpenWrt 软路由生态里，随着官方固件从沿用十余年的 `iptables（fw3）` 全面转向基于 `nftables（Firewall4 / fw4）` 的现代网络栈，过去为了兼顾老旧设备而层层打补丁的传统代理脚本显得越发笨重。<strong>Nikki（原 MihomoTProxy）</strong>正是顺应这一底层变革而诞生的现代派 LuCI 透明代理插件——它主动划定清晰的固件代际边界，把全部精力聚焦在现代内核与原生 `nftables` 架构上，将 `mihomo` 的高性能转发能力以一种近乎原生的轻量姿态融入路由器后台。依据机场塔（[jichangt.homes](https://jichangt.homes)）截至 <strong>2026-12-08</strong> 的客户端档案核查，本文深度解析 Nikki 的固件硬约束、工程架构优势、Mixin 混入覆写、DNS 防环实操及机场兼容边界。

---

## 一、技术规格与官方来源

| 属性维度 | 核实记录 |
|---|---|
| <strong>软件名称与别名</strong> | Nikki (原MihomoTProxy)（MihomoTProxy） |
| <strong>支持操作系统</strong> | openwrt |
| <strong>支持 CPU 架构</strong> | x86_64, aarch64 |
| <strong>底层网络内核</strong> | mihomo |
| <strong>支持代理协议</strong> | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 |
| <strong>配置与订阅格式</strong> | Clash YAML |
| <strong>当前维护状态</strong> | active |
| <strong>官方核实地址</strong> | <a href="https://github.com/nikkinets/nikki" target="_blank" rel="nofollow noopener">https://github.com/nikkinets/nikki ↗</a> |

规格表中有两项极其刚性的技术约束必须在动手部署前看清：第一，Nikki 的支持架构仅限现代主力平台 <strong><code>x86_64</code> 与 <code>aarch64</code></strong>，不再顾及老旧的 `mips` 或 `mipsle` 路由芯片；第二，项目官方明确要求运行在 <strong><code>OpenWrt 24.10</code> 及以上版本（`Firewall4 / nftables`）</strong> 环境中。在此前提下，它基于活跃维护的 <strong><code>mihomo</code></strong> 内核，完整覆盖 `VLESS`、`VMess`、<code>Trojan</code>、<code>Shadowsocks</code> 与 <code>Hysteria 2</code> 五大主流协议，配置格式完全对接标准 <strong><code>Clash YAML</code></strong>。

---

## 二、为什么极客用户转向 Nikki？对比 OpenClash 的现代架构优势

虽然 [OpenClash](/clients/openclash/) 与 Nikki 跑的是完全同源的 `mihomo` 核心，但两者的工程设计哲学截然不同：

1. <strong>原生 `nftables` `TPROXY` / `TUN` 零冗余接管</strong>：
   OpenClash 为了兼容几代跨度的历史固件，内部必须保留 `fw3`/`fw4` 判断分支与大量复杂的兼容 Shell 脚本，导致启动耗时偏长且排查防火墙规则困难。Nikki 彻底甩掉历史包袱，直接面向 OpenWrt 24.10+ 的 `fw4` 生成结构极其精炼的 `nftables` 规则集（如独立的 `nikki` 表），不仅服务拉起几乎瞬时完成，还支持通过标准 `nft list ruleset` 清晰审计每一条转发与绕过链条。
2. <strong>配置还原度极高与优雅的“混入（Mixin）”覆写机制</strong>：
   老用户迁移到 Nikki 时最愉悦的体验在于：Nikki 几乎完整尊重原始 Mihomo YAML 配置语法，而用户需要附加到机场订阅之上的通用设置（例如监听端口、DNS 防污染配置、Fake-IP 过滤清单、`routing-mark` 路由标记、MetaCubeXD/Yacd 面板路径等）则通过独立的 <strong>Mixin 混入机制</strong> 自动合并进最终配置。即使机场订阅每晚自动刷新，本地定制的底层架构参数也绝不会被覆盖冲掉。
3. <strong>克制的系统侵入性与 `apk` 新时代兼容</strong>：
   Nikki 对系统原有 `dnsmasq` 与网络接口配置的侵入修改非常克制，且同步跟进了 OpenWrt 新一代向 `apk` 包管理器过渡的构建发布体系。对于习惯使用 N100/J4125 软路由或现代 ARM64（如树莓派、NanoPi R5S/R6S 等）且追求“可预期、低维护成本”的用户来说，Nikki 往往比大而全的旧派插件更清爽；当然，如果您的设备依然停留在 OpenWrt 23.05 或旧版魔改固件，切勿强行刷入 Nikki，请直接选用 [OpenClash](/clients/openclash/) 或 [PassWall2](/clients/passwall2/)。更多对比可参考 [OpenWrt 软路由透明代理指南](/clients/openwrt/)。

---

## 三、部署核查、订阅导入与 TPROXY / TUN 模式实操

部署 Nikki 前，务必通过 SSH 终端完成环境核验，随后按规范导入订阅并配置透明代理：

1. <strong>SSH 环境自检四步法（版本 / 架构 / 防火墙 / 包管理器）</strong>：
   登录路由器 SSH 后执行：
   ```bash
   cat /etc/openwrt_release   # 核实版本号为 24.10 及以上（或对应兼容现代主线分支）
   uname -m                   # 确认输出为 x86_64 或 aarch64
   which fw4 nft              # 确认底层为 Firewall4 与 nftables
   which apk opkg             # 核对包管理器类型，下载对应后缀的软件包资产
   ```
   确认环境完全匹配后，从 GitHub 官方仓库 <code>nikkinets/nikki</code> 下载对应的软件源配置或离线包组合（包含核心控制包 `nikki`、LuCI 界面包 `luci-app-nikki`、中文语言包及对应架构的 `mihomo` 内核），切忌将旧名 `mihomotproxy` 的历史文件与新版 `nikki` 混装。
2. <strong>导入机场 `Clash YAML` 订阅并校验配置文件</strong>：
   进入 LuCI 面板中的 Nikki 管理页，在“配置文件”或“订阅管理”中新建订阅并粘贴机场后台复制的 <strong>Clash 订阅链接</strong>（须确保是 YAML 格式而非通用 Base64 节点串）。初次拉取成功后，先核实节点列表是否完整解析，若遇下载超时或格式错误，可参照 [订阅更新失败原因](/academy/subscription-failed/) 核对本机联网状态与订阅地址有效性。
3. <strong>透明代理模式抉择：`TPROXY` vs `TUN`</strong>：
   在 Nikki 的代理模式设置中，核心提供 `TPROXY`（包含 TCP 与 UDP 的内核级透明代理）与 `TUN`（虚拟三层网卡接管）两种模式：
   - <strong>`TPROXY` 模式</strong>：直接利用 Linux 内核 `nftables TPROXY` 特性处理 TCP/UDP 数据包，无需经过用户态虚拟网卡的额外封包解包拷贝，在高吞吐场景下 CPU 占用相对更低、转发效率极高。
   - <strong>`TUN` 模式</strong>：兼容性强，由内核接管全协议三层报文，适合与某些特殊虚拟接口或复杂多线路由环境协同调试。两种数据包拦截机理的差异可阅读 [系统代理与 TUN 模式](/academy/system-proxy-vs-tun/)。

---

## 四、DNS 劫持、路由标记（fwmark）与防环路工程

在基于 `nftables` 与 `mihomo` 的现代软路由上，稳定运行的关键在于让 <strong>DNS 解析链条</strong> 与 <strong>数据包转发标记</strong> 严丝合缝：

1. <strong>正确配置 `routing-mark` 防自举死锁</strong>：
   代理内核在向外网节点服务器发起连接以及执行远程 DoH 查询时，其自身发出的流量绝不能再次被 `nftables` 劫持回本地透明代理，否则立刻死锁断网。Nikki 默认通过为 `mihomo` 进程分配专属运行用户或附加特定 <code>routing-mark</code>（防火墙标记）来告知 `fw4` 规则链直接放行内核出站流量，切勿在手动修改配置文件或混入 YAML 时误删该标记字段。
2. <strong>隔离直连 Bootstrap DNS 与启用防污染分流</strong>：
   与所有 Mihomo 体系相同，配置中的 `default-nameserver`（用于首次解析节点域名与加密 DNS 域名）必须全部采用纯正的国内直连 IP 地址（如 `223.5.5.5`、`119.29.29.29`），绝对禁止填回路由器网关自身地址引发 DNS 环路。海外域名的真实解析则交由加密远端 DNS 或直接采用 `Fake-IP` 模式由节点远端完成，避免本地运营商抢答污染，原理详见 [DNS 配置与防泄露指南](/academy/dns-configuration/)。
3. <strong>完善 `fake-ip-filter` 与慎重管理 IPv6 流量</strong>：
   开启 Fake-IP 时，需确保 Mixin 中保留对 `*.lan`、`*.local`、NTP 校时服务器（保障路由重启后时间同步）及局域网 DDNS 域名的真实解析放行。同时，如果宽带已启用原生态 IPv6 下发而订阅节点不支持完整 IPv6 代理，建议按需管控或过滤无用 `AAAA` 解析，防止设备优先走直连 IPv6 绕过分流规则导致海外站点异常或地区偏移。

---

## 五、常见报错排查、官方防骗与品牌兼容边界

1. <strong>安装阶段报依赖缺失或 `fw4` / 内核版本不兼容</strong>：
   九成以上原因是路由器固件版本低于 OpenWrt 24.10（例如仍停留在 23.05 或某些使用旧版 fw3 的衍生固件），或者下错了 `opkg`/`apk` 格式与 CPU 架构包。此类环境请先升级官方 24.10+ 固件，或直接选用兼容旧版的 [OpenClash](/clients/openclash/)。
2. <strong>服务显示已运行但全屋设备无法打开网页</strong>：
   重点排查是否同时启用了其他透明代理插件（如遗留的 PassWall、OpenClash 未彻底停止或卸载导致端口与防火墙规则冲突）、系统当前时间是否准确、以及是否因为国内网盘/BT 下载软件大并发连接打满内存。详细网络通断定位可参考 [节点超时系统排查](/academy/node-timeout/)。
3. <strong>认准唯一开源仓库，防范第三方改包风险</strong>：
   Nikki 是依据 <code>GPL-3.0</code> 开源发布的免费软件，官方唯一代码与发布地址为 GitHub 的 <code>nikkinets/nikki</code>。严禁从陌生网盘或自媒体推销群直接下载所谓的“预置机场订阅魔改版 Nikki 插件”，防止被篡改路由脚本窃取宽带信息或劫持订阅流量。

### 在档机场品牌兼容边界

结合机场塔 `data/compatibility.json` 与品牌档案，将 Nikki 部署在 OpenWrt 24.10+ 软路由前须核实以下品牌开放边界：

- <strong>开放第三方订阅且适配 Clash YAML 的品牌</strong>：第一商业主推 [光速云](/reviews/guangsuyun/)（#01）、[大佬云](/reviews/dalaoyun/)（#05）、[极连云](/reviews/jilianyun/)（#07）、[速界](/reviews/speedworld/)（#08）、[光年梯](/reviews/guangnianti/)（#12）、[小明 Cloud](/reviews/xiaoming-cloud/)（不在 13 家商业榜内，365天20元600G / 40元2000G 为全年总流量）、[可信云](/reviews/kexinyun/)、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云均记载开放第三方订阅导出，普遍支持输出标准 Clash YAML 接入 Nikki。
- <strong>明确无法导入软路由与受限的品牌</strong>：[飞猫云](/reviews/flycat/)（#03）、[隐形人](/reviews/invisible/)（#09）、Firefly、灵猫网络、SOGO云、闪跃、全球云 7 家品牌明确仅支持专属客户端登录即用，不提供任何第三方订阅链接；[快狸](/reviews/kuaili/)（#13）档案注明 Clash 与 Shadowrocket 仅限一次性订阅可用；其余政策未明的品牌下单前务必先向客服确认。您可使用下方兼容查询器快捷检索：

<ToolClientCompatibility />

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '为什么在老旧 OpenWrt 21.02 或 23.05 路由器上无法安装或启动 Nikki（原 MihomoTProxy）？', a: '根据机场塔客户端核实档案，Nikki 项目明确要求运行在 OpenWrt 24.10 及以上版本（Firewall4 / nftables）环境中，且仅支持 x86_64 与 aarch64 架构。23.05 及更早版本或基于 iptables（fw3）的第三方魔改固件不符合其依赖底座，若无法升级固件请改用兼容范围更广的 OpenClash 或 PassWall2。' },
  { q: '为什么在社区旧教程里经常看到叫 MihomoTProxy 的插件，它和 Nikki 是同一个项目吗？', a: '是的。Nikki 即为原 MihomoTProxy 项目的更名延续版本，仓库归属迁移至 nikkinets/nikki，底层依然由 mihomo 内核驱动透明代理。在 OpenWrt 24.10+ 环境下新装时应认准官方新仓库发布的最新包名，切勿混装旧名残留包造成配置目录或服务脚本冲突。' },
  { q: 'Nikki 相比 OpenClash 在软路由工程体验上有什么独特优势？', a: 'Nikki 彻底抛弃了兼容旧版 iptables 与各类老固件的冗余脚本包袱，直接利用 OpenWrt 24.10+ 原生 Firewall4（nftables）完成 TPROXY 或 TUN 透明接管，并对 dnsmasq 与路由标记（fwmark）的交互更加克制干净，启动速度极快、配置与原版 Mihomo YAML 高度一致，非常适合追求极简、可控的现代 x86_64 或 ARM64 软路由用户。' },
  { q: 'OpenWrt 24.10 及后续版本开始引入 apk 包管理器，安装 Nikki 时需要注意什么？', a: '传统 OpenWrt 使用 opkg 安装 .ipk 软件包，而部分基于最新主线或 SNAPSHOT / 新版 24.10+ 的分支已逐步转向 Alpine 的 apk 包管理器（扩展名为 .apk）。下载 Nikki 官方 Release 资产时，务必先在路由器 SSH 中确认系统当前使用的是 opkg 还是 apk，并精确匹配 CPU 架构（x86_64 或 aarch64）。' },
  { q: '哪些在档机场能配合 Nikki 透明代理使用，哪些品牌明确无法使用？', a: '档案显示光速云、大佬云、极连云、速界、光年梯、小明 Cloud、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云均支持第三方订阅输出且普遍提供 Clash YAML 格式，可接入 Nikki；而飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃、全球云明确仅限专属端，快狸仅限一次性订阅，均不可用于 Nikki 软路由部署。' }
]" />
