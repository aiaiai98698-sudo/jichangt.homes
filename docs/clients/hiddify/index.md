---
title: Hiddify 客户端百科：官方下载渠道、内核协议与品牌兼容｜机场塔
shortTitle: Hiddify
description: Hiddify 完整技术档案：支持 windows, macos, android, ios, linux 平台、sing-box 内核、VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 协议，附官方渠道与维护状态核实。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: Hiddify 相比官方原版 sing-box（SFA/SFI/SFM）有什么优缺点？
    a: Hiddify 同样基于 sing-box 内核，但自带完整的跨平台图形界面，可直接解析 sing-box JSON、Clash YAML 与单节点 URI 订阅，并提供自动测速选点与简化的分流区域开关，大幅降低了新手门槛；代价是在极精细的自定义规则脚本、复杂 Clash 策略组嵌套及最新实验性字段调优上不如原生 JSON 或 Mihomo 系客户端灵活。
  - q: 在 iPhone 或 iPad 上使用 Hiddify 需要花钱购买吗？从哪里下载才是正版？
    a: 不需要花钱。Hiddify 为 GPL-3.0 开源免费软件，在非大陆区 App Store（如美区、港区）可直接免费下载，无需购买任何第三方共享账号或破解包；在 Windows、macOS、Android 与 Linux 上则应认准 GitHub 官方仓库 hiddify/hiddify-app 的 Releases 页面获取安装包。
  - q: 为什么在 Hiddify 中导入机场订阅后浏览器可以访问，但终端命令行或游戏客户端却不走代理？
    a: 这是因为默认开启的“系统代理（System Proxy）”模式仅向系统注册 HTTP/SOCKS 代理地址，部分忽略系统代理设置的命令行工具、容器环境或游戏进程会继续直连。需要切换到“VPN / TUN 模式”并授予管理员或系统网络扩展权限，才能在虚拟网卡层统一接管全部流量。
  - q: 机场塔兼容性表中为什么将 sing-box 系客户端普遍标注为 conditional_sub_format？
    a: 因为部分机场面板主要针对 Clash YAML 或传统 V2Ray Base64 优化输出，若订阅链接下发的 YAML 中包含 Mihomo 专有扩展语法、非标准字段或未针对 sing-box 兼容格式转换，导入 Hiddify 后可能出现节点缺失、策略组被合并或分流异常，必须结合机场实际下发的订阅格式核对。
  - q: 使用 Hiddify 时遇到“本地国内网站打不开”或“网银 App 提示异常”该怎么排查？
    a: 优先检查主界面的“区域（Region）”设置是否已设为中国（China）以自动绕过大陆直连 IP 与常见国内域名；其次在配置选项中排查 DNS 路由与 FakeIP 设置，确保国内域名通过本地直连 DNS 解析且未误将内网地址送入代理隧道。
---

# Hiddify 客户端完整百科档案

> <strong>核心定位（Answer-First）</strong>：基于 sing-box 的跨平台新手友好客户端，支持自动选点与多格式订阅导入。官方获取渠道为 <strong>GitHub / App Store</strong>（许可证/价格属性：<code>GPL-3.0</code> / <code>free_open_source</code>）。<strong>请记住：客户端本身支持某项协议，并不自动代表能导入所有机场订阅，须同时核查机场是否开放第三方订阅输出。</strong>

在现代代理内核从传统的 V2Ray/Shadowsocks 向 <code>sing-box</code> 演进的过程中，长期存在一个显著的使用门槛：官方原版 <code>sing-box</code> 客户端高度依赖手工编写或外部转换生成的 JSON 配置文件，让大量只想“复制一条机场订阅就能跨设备稳定联网”的普通用户望而却步。<strong>Hiddify（Hiddify App）</strong> 正是为了弥合这一差距而推出的全平台开源图形客户端——它完整覆盖了 Windows、macOS、Android、iOS 与 Linux 五大桌面及移动端系统，底层直接运行现代 <code>sing-box</code> 内核，却把复杂的多协议解析、自动选点与分流开关简化成了几步点击操作。结合机场塔（[jichangt.homes](https://jichangt.homes)）截至 <strong>2026-12-08</strong> 的全库核查资料，以下为您深入拆解 Hiddify 的技术规格、导入与 TUN 实操、DNS 覆写边界及假包防骗红线。

---

## 一、技术规格与官方来源

| 属性维度 | 核实记录 |
|---|---|
| <strong>软件名称与别名</strong> | Hiddify（Hiddify App） |
| <strong>支持操作系统</strong> | windows, macos, android, ios, linux |
| <strong>支持 CPU 架构</strong> | x64, arm64 |
| <strong>底层网络内核</strong> | sing-box |
| <strong>支持代理协议</strong> | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 |
| <strong>配置与订阅格式</strong> | sing-box JSON, Clash YAML, URI |
| <strong>当前维护状态</strong> | active |
| <strong>官方核实地址</strong> | <a href="https://github.com/hiddify/hiddify-app" target="_blank" rel="nofollow noopener">https://github.com/hiddify/hiddify-app ↗</a> |

从上述技术清单可以看出，Hiddify 在协议覆盖上一步到位纳入了 <code>VLESS</code>（含 VLESS-Reality 生态）、<code>VMess</code>、<code>Trojan</code>、<code>Shadowsocks</code> 以及基于 UDP/QUIC 的新一代拥塞控制协议 <code>Hysteria 2</code>，同时能够吞下 <code>sing-box JSON</code>、<code>Clash YAML</code> 与裸 <code>URI</code> 三大主流格式。对于同时拥有苹果手机、安卓平板和 Windows 笔记本的多设备用户来说，它是目前能够以纯免费开源（<code>GPL-3.0</code>）形态实现全平台体验统一的核心工具之一。

---

## 二、多平台安装渠道与核心优势拆解

与许多仅在单一系统生态内维护的工具不同，Hiddify 在五个主流平台均保持活跃维护状态（<code>active</code>），不同系统下的官方合规获取方式如下：
- <strong>Windows / macOS / Linux</strong>：统一前往官方 GitHub 仓库 <code>hiddify/hiddify-app</code> 的 Releases 页面下载对应架构安装包（例如 Windows 的 <code>x64</code> 安装程序或便携压缩包、macOS 的通用 <code>dmg</code> 镜像、Linux 的 <code>AppImage</code> 或 <code>deb/rpm</code> 包）。
- <strong>Android</strong>：从官方 GitHub Releases 下载对应架构的 <code>.apk</code> 安装包（绝大多数现代安卓手机选择 <code>arm64-v8a</code> 对应的版本）。
- <strong>iOS / iPadOS</strong>：由于中国大陆区 App Store 合规下架政策限制，须切换至个人持有的非大陆区 Apple ID（如美区、港区）在官方 App Store 免费下载，无需像购买 Shadowrocket 或 Stash 那样预先充值外区礼品卡。关于外区账号安全管理与防锁机红线，可同步参考 [iOS 客户端选型与安全规范](/clients/ios/)。

Hiddify 面向新手最突出的两项产品能力在于 <strong>自动选点机制</strong> 与 <strong>预设区域分流</strong>：导入订阅并点击连接后，客户端默认会启用自动延迟测速分组，动态避开超时或掉线的边缘节点；同时在配置选项中只需将“区域（Region）”设定为 <code>China</code>，底层就会自动调用对应规则集，实现国内网站与 App 直连、海外网站走代理，无需新手自己编写一行路由代码。

---

## 三、订阅导入流程与系统代理 / TUN 模式实操

第一次在桌面端或移动端部署 Hiddify，建议遵循标准的工程化步骤进行配置，以减少权限冲突或局部不生效问题：

1. <strong>通过剪贴板或二维码添加配置（Profile）</strong>：打开机场后台复制通用订阅链接（若机场专门提供了 Clash 订阅或 sing-box 订阅链接亦可），在 Hiddify 首页点击右上角或居中的“+ 新建配置”，选择“从剪贴板添加”或“手动输入 URL”。若拉取订阅时提示证书校验异常或连接被重置，可对照 [订阅更新失败原因](/academy/subscription-failed/) 核实本地网络是否对订阅域名存在阻断。
2. <strong>理清 System Proxy 与 TUN（VPN）模式的适用边界</strong>：
   - <strong>系统代理（System Proxy）</strong>：桌面端默认模式，仅写入操作系统的 HTTP/SOCKS 代理地址。优点是无需提权、对系统网络栈改动小，浏览器日常网页访问即开即用；缺点是终端工具（<code>git</code>、<code>pip</code>、<code>npm</code>、<code>curl</code>）、部分桌面客户端、游戏进程与特定容器流量往往无视系统代理。
   - <strong>TUN / VPN 模式</strong>：通过创建虚拟网络接口在三层网络栈接管全局或规则内所有出站连接。在 Windows 上开启 TUN 需要以管理员权限运行或启动后台服务；在 macOS 上需要首次授权安装系统网络扩展并输入开机密码；在 Android 与 iOS 上，所有后台代理实际上均依托系统的 <code>VpnService</code> 或 <code>Network Extension</code> 以 TUN 机制运行。关于两者的完整对比，详见 [系统代理与 TUN 模式](/academy/system-proxy-vs-tun/)。
3. <strong>Clash YAML 转换时的策略组边界</strong>：虽然 Hiddify 支持直接导入机场下发的 <code>Clash YAML</code> 订阅，但它的核心引擎依然是 <code>sing-box</code> 而非 <code>mihomo</code>。如果机场在 YAML 中塞入了复杂的自定义 JavaScript 覆写脚本、冷门 Mihomo 专有扩展语法或极为庞大的多层嵌套手工策略组，Hiddify 在解析时可能会对其进行扁平化简化，仅保留核心节点与自动/手动选择视图。如果您重度依赖原汁原味的 Clash 策略组控制，桌面端可考虑 [Clash Verge Rev](/clients/clash-verge-rev/)，苹果移动端则可对比 [Stash](/clients/stash/)。

---

## 四、DNS 分流、FakeIP 机制与规则调优

Hiddify 将大部分高阶网络参数收敛在“配置选项（Config Options）”菜单中，合理理解其中关键开关能规避大量隐蔽故障：

- <strong>区域分流与绕过局域网</strong>：务必确认开启“绕过局域网（Bypass LAN）”以及“区域 = China”。这样局域网内部的路由器管理页面、NAS 共享服务与打印机流量才不会误入远程代理隧道。
- <strong>DNS 解析策略与防污染</strong>：Hiddify 默认会区分“远程 DNS（Remote DNS）”与“直连 DNS（Direct DNS）”。直连 DNS 建议保留国内稳定可用的公共解析或加密 DoH，确保国内域名就近解析到最佳 CDN 节点；海外域名则交由远程 DNS 经代理隧道解析，彻底隔绝本地运营商的 DNS 污染。若遇到特定域名解析缓慢或返回海外地址不准确，可结合 [DNS 配置与防泄露指南](/academy/dns-configuration/) 检查配置是否被修改。
- <strong>FakeIP 与真实 IP 切换</strong>：开启 FakeIP 能显著加快建立连接时的 DNS 首包响应速度，并天然减少部分复杂应用在本地直接缓存 DNS 结果带来的泄露问题；但在少数场景下（如部分企业内网客户端校验真实 IP、或本地网络调试工具需要看到目标真实解析 IP 时），FakeIP 返回的 <code>198.18.x.x</code> 网段虚拟地址可能导致兼容异常，此时在配置选项中暂时关闭 FakeIP（或开启真实 IP 解析模式）即可恢复正常。
- <strong>iOS 端内存配额红线</strong>：在 iPhone/iPad 上运行 Hiddify 时，苹果系统对后台 <code>Network Extension</code> 进程施加了严格的内存上限。若同时打开了过于庞大的全量去广告拦截列表与本地重度调试日志，锁屏后极易被系统 <code>Jetsam</code> 机制静默杀掉进程造成断网。移动端应保持规则精简、只保留必要的分流需求。

---

## 五、常见报错排查与假包防骗指南

1. <strong>导入订阅提示解析失败或节点数为零</strong>：首先排查机场是否原本只提供自研专属客户端而不输出第三方订阅链接；其次确认链接是否包含多余空格或过期参数；若为纯 Clash YAML 订阅且使用了非常规格式，可尝试在机场面板切换为通用格式或兼容的 sing-box 订阅链接后再导入。
2. <strong>Windows 开启 TUN 模式报错或无法接管流量</strong>：检查是否以普通用户身份启动了客户端而未赋予管理员权限，或电脑上同时开启了另一款 VPN/加速器/杀毒软件虚拟网卡造成路由表冲突。建议完全退出其他代理软件后右键“以管理员身份运行”Hiddify，或检查 Windows 网络适配器中是否存在残留的旧虚拟网卡。
3. <strong>部分节点能测出延迟但连接超时 / 无法访问 AI 服务</strong>：参考 [节点超时系统排查](/academy/node-timeout/) 确认节点本身协议与本地网络状态。特别提醒：即便成功连上机场节点，AI 平台（如 ChatGPT、Gemini）与流媒体能否打开还取决于节点出口 IP 的地区风控。例如站内实测记录显示，光速云在 62/70 节点实测图中香港节点延迟极低，但香港 OpenAI 仅部分显示 <code>APP(HK)</code> 且 Gemini 失败；因此不能仅凭 Hiddify 的“自动最低延迟选点”一直锁死在低延迟香港节点上，需要访问桌面版网页 AI 时应手动切到新加坡或健康美国节点（注意跳过实测中偶发 <code>1.60KB</code> 等异常单点）。
4. <strong>假包与钓鱼官网防骗</strong>：在中文搜索引擎输入“Hiddify 官网下载”，结果页前排经常出现域名拼写相似的仿冒站点或捆绑推广的搬运站。请严格记住：Hiddify 唯一正版源码与桌面/安卓发布渠道为 <code>github.com/hiddify/hiddify-app</code>，苹果端唯一渠道为非大陆区官方 App Store。切勿下载任何声称“破解版”“内置免费节点版”的第三方改包。

---

## 六、机场品牌兼容边界与站内核实提示

结合机场塔 `data/compatibility.json` 与 33 家在档品牌核查资料，使用 Hiddify 前务必确认目标机场的订阅开放政策：
- <strong>档案记载支持第三方订阅（但需核实 sing-box 兼容格式）的品牌</strong>：第一商业主推 [光速云](/reviews/guangsuyun/)（#01）、[大佬云](/reviews/dalaoyun/)（#05）、[极连云](/reviews/jilianyun/)（#07）、[速界](/reviews/speedworld/)（#08）、[光年梯](/reviews/guangnianti/)（#12）、[小明 Cloud](/reviews/xiaoming-cloud/)（不在 13 家商业榜内，365天20元600G/40元2000G为全年总流量）、[可信云](/reviews/kexinyun/)、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云均支持导出第三方订阅。由于 Hiddify 基于 sing-box 内核，兼容库统一提示其 <code>singBoxClients</code> 为 <code>conditional_sub_format</code>，导入时若遇 Clash 格式异常，建议在机场官网优先选取通用或 sing-box 订阅链接。
- <strong>明确不支持第三方订阅与特殊限制品牌</strong>：[飞猫云](/reviews/flycat/)（#03）、[隐形人](/reviews/invisible/)（#09）、Firefly、灵猫网络、SOGO云、闪跃、全球云 7 家品牌明确采用专属客户端登录即用，无法导入 Hiddify；[快狸](/reviews/kuaili/)（#13）仅限一次性订阅可尝试第三方导出，常规周期套餐不开放；其余政策未明品牌（暮光加速、微风网络、星岛梦、U1S1、唯兔云、一翻云及历史归档 4 家）请在购买前向品牌官方核实后再下单。以下兼容查询器可实时交叉检索各品牌支持情况：

<ToolClientCompatibility />

<FaqAccordion title="七、常见问题解答（FAQ）" :items="[
  { q: 'Hiddify 相比官方原版 sing-box（SFA/SFI/SFM）有什么优缺点？', a: 'Hiddify 同样基于 sing-box 内核，但自带完整的跨平台图形界面，可直接解析 sing-box JSON、Clash YAML 与单节点 URI 订阅，并提供自动测速选点与简化的分流区域开关，大幅降低了新手门槛；代价是在极精细的自定义规则脚本、复杂 Clash 策略组嵌套及最新实验性字段调优上不如原生 JSON 或 Mihomo 系客户端灵活。' },
  { q: '在 iPhone 或 iPad 上使用 Hiddify 需要花钱购买吗？从哪里下载才是正版？', a: '不需要花钱。Hiddify 为 GPL-3.0 开源免费软件，在非大陆区 App Store（如美区、港区）可直接免费下载，无需购买任何第三方共享账号或破解包；在 Windows、macOS、Android 与 Linux 上则应认准 GitHub 官方仓库 hiddify/hiddify-app 的 Releases 页面获取安装包。' },
  { q: '为什么在 Hiddify 中导入机场订阅后浏览器可以访问，但终端命令行或游戏客户端却不走代理？', a: '这是因为默认开启的“系统代理（System Proxy）”模式仅向系统注册 HTTP/SOCKS 代理地址，部分忽略系统代理设置的命令行工具、容器环境或游戏进程会继续直连。需要切换到“VPN / TUN 模式”并授予管理员或系统网络扩展权限，才能在虚拟网卡层统一接管全部流量。' },
  { q: '机场塔兼容性表中为什么将 sing-box 系客户端普遍标注为 conditional_sub_format？', a: '因为部分机场面板主要针对 Clash YAML 或传统 V2Ray Base64 优化输出，若订阅链接下发的 YAML 中包含 Mihomo 专有扩展语法、非标准字段或未针对 sing-box 兼容格式转换，导入 Hiddify 后可能出现节点缺失、策略组被合并或分流异常，必须结合机场实际下发的订阅格式核对。' },
  { q: '使用 Hiddify 时遇到“本地国内网站打不开”或“网银 App 提示异常”该怎么排查？', a: '优先检查主界面的“区域（Region）”设置是否已设为中国（China）以自动绕过大陆直连 IP 与常见国内域名；其次在配置选项中排查 DNS 路由与 FakeIP 设置，确保国内域名通过本地直连 DNS 解析且未误将内网地址送入代理隧道。' }
]" />
