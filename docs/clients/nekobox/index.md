---
title: NekoBox for Android 客户端百科：官方下载渠道、内核协议与品牌兼容｜机场塔
shortTitle: NekoBox for Android
description: NekoBox for Android 完整技术档案：支持 android 平台、sing-box 内核、VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 协议，附官方渠道与维护状态核实。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 为什么 Google Play 商店搜到的同名 NekoBox 绝不能下载安装？
    a: 根据原开源项目 MatsuriDayo/NekoBoxForAndroid 官方披露与机场塔维护核实档案，Google Play 上架的同名 NekoBox 已被第三方控制，并非原作者维护渠道，存在严重的安全性与代码完整性风险。Android 用户必须仅从官方 GitHub Releases 页面下载签名 APK 安装包。
  - q: NekoBox for Android 标记为 limited_maintenance（有限维护）意味着什么？现在还能用吗？
    a: limited_maintenance 代表官方项目维护资源有限、版本迭代与新协议适配节奏较慢。对于当前已稳定的 VLESS、VMess、Trojan、Shadowsocks 与 Hysteria 2 节点它依然可以运行；但如果遇到新版协议参数更新、特定安卓系统权限兼容bug或希望长期活跃迭代，建议同步考虑官方 sing-box（SFA）、Karing、Hiddify 或 v2rayNG 作为替代或备份。
  - q: NekoBox 可以直接导入机场的 Clash YAML 订阅链接吗？
    a: 不能直接作为完整 Clash 策略组运行。根据机场塔技术档案，NekoBox 的配置与订阅格式为 URI 与 sing-box JSON，并不原生完整兼容 Clash YAML 策略组语法。如果机场只提供了 Clash 订阅链接而没有通用 URI/Base64 或 sing-box 订阅，建议改用 FlClash、Clash Meta for Android 或 Karing。
  - q: 安装 APK 时出现“应用未安装”或打开即闪退，如何区分 arm64-v8a 与 armeabi-v7a 版本？
    a: 绝大多数近几年发布的 Android 手机均采用 64 位处理器，应选择 arm64-v8a 架构安装包；只有少数极老旧手机、32 位电视盒子或精简车机才需要 armeabi-v7a。若在 64 位设备上误装错误架构或覆盖安装了签名不一致的非官方改包，就会直接提示无法安装或运行崩溃。
  - q: 在 NekoBox 中如何防止国内微信、支付宝、网银 App 被误代理导致卡顿或风控？
    a: 可以通过两层隔离解决：第一层在“路由设置”中启用绕过局域网与大陆 IP/域名规则；第二层利用 NekoBox 提供的“分应用代理（VPN 应用列表）”功能，切换为“绕过模式”，将微信、支付宝、手机银行及国内音视频 App 加入直连绕过清单，彻底不经 VPN 虚拟网卡转发。
---

# NekoBox for Android 客户端完整百科档案

> <strong>核心定位（Answer-First）</strong>：适合具备一定网络基础的 Android 进阶用户使用 sing-box 内核。官方获取渠道为 <strong>GitHub (警告勿用第三方 Play 版)</strong>（许可证/价格属性：<code>GPL-3.0</code> / <code>free_open_source</code>）。<strong>请记住：客户端本身支持某项协议，并不自动代表能导入所有机场订阅，须同时核查机场是否开放第三方订阅输出。</strong>

> <strong>维护与安全提示</strong>：官方项目已提示维护资源有限，并特别警告不要使用 Google Play 上已被第三方控制的同名 NekoBox 版本。

在 Android 开源代理客户端发展史上，基于 <code>sing-box</code> 内核构建的 <strong>NekoBox for Android</strong>（简称 NekoBox，原与 NekoRay 桌面端同属社区知名开源分支）曾凭借高度可定制的底层参数、细粒度分应用代理与对新协议的早期支持，赢得了大批极客和进阶玩家的青睐。然而，截至 <strong>2026-12-08</strong> 机场塔（[jichangt.homes](https://jichangt.homes)）全库核实周期，NekoBox 已处于 <strong>需要高度警惕维护状态与分发安全红线</strong> 的特殊阶段：一方面官方仓库资源投入有限，另一方面 Google Play 商店中出现了“已被第三方控制”的同名应用。如果您仍在安卓手机上使用或准备下载 NekoBox，务必仔细读完本档案中的每一项安全边界与技术细则。

---

## 一、技术规格与官方来源

| 属性维度 | 核实记录 |
|---|---|
| <strong>软件名称与别名</strong> | NekoBox for Android（NekoBox） |
| <strong>支持操作系统</strong> | android |
| <strong>支持 CPU 架构</strong> | arm64-v8a, armeabi-v7a |
| <strong>底层网络内核</strong> | sing-box |
| <strong>支持代理协议</strong> | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 |
| <strong>配置与订阅格式</strong> | URI, sing-box JSON |
| <strong>当前维护状态</strong> | limited_maintenance |
| <strong>官方核实地址</strong> | <a href="https://github.com/MatsuriDayo/NekoBoxForAndroid" target="_blank" rel="nofollow noopener">https://github.com/MatsuriDayo/NekoBoxForAndroid ↗</a> |

对照标准技术规格可见，NekoBox 在协议栈上覆盖了主流的 <code>VLESS</code>、<code>VMess</code>、<code>Trojan</code>、<code>Shadowsocks</code> 与 <code>Hysteria 2</code>，底层依托 <code>sing-box</code> 引擎；但在 <strong>配置与订阅格式</strong> 上仅支持 <code>URI</code> 与 <code>sing-box JSON</code>，<strong>不把标准 Clash YAML 策略组作为原生格式支持</strong>，这一点直接决定了它能完美承接哪些机场的订阅下发方式。

---

## 二、安全红线：远离 Google Play 第三方同名版与维护状态评估

使用任何网络代理客户端的第一前提都是源码与分发渠道可信，对于 NekoBox 而言，这条安全红线尤为严厉：

1. <strong>坚决杜绝 Google Play 上的同名“NekoBox”</strong>：在正常安卓应用习惯中，用户常认为“Google Play 商店里的最安全”。但根据原项目维护者在 GitHub 的明确通告与机场塔安全核实，<strong>Google Play 上的同名 NekoBox 已被第三方接管控制，不再等同于原开源作者发布的版本</strong>。从被第三方接管的商店页面安装应用，不仅无法核验其 APK 是否与 GitHub 开源源码一一对应，还存在广告植入、恶意数据收集甚至劫持机场订阅链接的潜在风险。所有安装包必须仅从 <code>github.com/MatsuriDayo/NekoBoxForAndroid</code> 的官方 Releases 页面下载。
2. <strong>正确下载对应的 ABI 架构 APK</strong>：官方 Releases 页面通常会同时提供 <code>arm64-v8a</code> 与 <code>armeabi-v7a</code>（或包含通用架构的大包）。现代主流 64 位 Android 手机请精准下载 <code>arm64-v8a</code> 版本，体积更小且指令集效率更高；老旧 32 位安卓手机或部分低端安卓电视盒子则选择 <code>armeabi-v7a</code>。若安装时提示“签名冲突”，大概率是此前误装过来源不明的修改版或第三方商店版，必须先彻底卸载旧包再重新安装官方 APK。
3. <strong>评估 <code>limited_maintenance</code> 带来的演进局限</strong>：由于项目处于有限维护状态，面对 Android 新大版本（如 Android 15/16 后台网络权限变动）或上游 <code>sing-box</code> 核心频繁迭代引入的新协议字段时，NekoBox 的跟进速度可能滞后于完全活跃的客户端。若您希望长期获得及时安全更新、多订阅自动兼容以及更友好的日常维护体验，在 [Android 客户端完整选型指南](/clients/android/) 中可以同步对比官方版 <strong>sing-box (SFA)</strong>、<strong>v2rayNG</strong>、<strong>Hiddify</strong> 与 <strong>Karing</strong>。

---

## 三、订阅导入、URI 与 sing-box JSON 实操边界

明确安全来源后，NekoBox 的配置导入主要围绕两种格式展开：

1. <strong>常规订阅链接（URI / Base64 Subscription）导入</strong>：打开 NekoBox 左侧菜单进入“分组（Groups）”-> 点击右上角新建分组 -> 将分组类型设为“订阅”，粘贴机场面板提供的通用/V2Ray 订阅链接并保存，随后在分组卡片上点击“更新”拉取节点列表。需要注意：<strong>请勿将纯 Clash YAML 专用链接直接当作标准 URI 订阅强行拉取</strong>，否则常会遇到节点解析数量为 0 或配置格式错误。
2. <strong>原生 <code>sing-box JSON</code> 自定义配置导入</strong>：对于进阶玩家，NekoBox 允许在配置界面直接新建“自定义配置（Custom Config）”或通过导入完整 <code>sing-box</code> 出站/配置 JSON 文件运行。这使得用户可以在不更换客户端的情况下，手动微调内核原本支持的复杂分片参数、链式代理（前置跳板）或特定协议底层字段。
3. <strong>真连接测试与批量清理</strong>：导入几十个节点后，在主界面右上角菜单执行“连接测试（URL Test）”而非仅测 ICMP Ping，因为国内运营商网络环境下 ICMP 延迟无法证明代理隧道本身是否能够完成 TLS 握手；若遇到个别节点在测速中显示超时或极低速（如同机场实测中偶发的边缘失效点），应在界面中选择实际测试延迟正常的稳定节点作为默认出站。

---

## 四、Android VPN 模式、分应用代理与 DNS 路由调校

由于 Android 非 Root 设备无法像 Linux 服务器那样直接修改底层 <code>iptables</code>，NekoBox 主要通过系统提供的 <code>VpnService</code>（建立本地虚拟 TUN 网卡）来接管全机流量：

- <strong>核心优势：分应用代理（VPN 应用绕过与指定）</strong>：进入 NekoBox“设置 -> 路由设置 -> VPN 应用模式”，强烈建议打开分应用代理并设为 <strong>“绕过模式（Bypass）”</strong>，将微信、支付宝、国内各大银行 App、拼多多、淘宝、国内地图及本地政务服务软件全部勾选加入绕过名单。这样既能保证金融与日常本地 App 彻底直连、杜绝“检测到 VPN 环境拒绝交易”或收消息延迟的问题，也能减轻加密隧道的额外电量消耗。反之，若只需要特定几个海外应用翻墙，也可切换为“仅代理模式（Only Proxy）”只勾选浏览器、Telegram 与 AI 客户端。
- <strong>路由规则与自定义配置覆写</strong>：在路由设置中启用“绕过局域网”与“绕过中国大陆地址（GeoIP/GeoSite CN）”，并可根据需要导入自定义规则集或配置 <code>sing-box</code> 路由规则，把需要固定出口地区的域名（如 OpenAI、Gemini、TikTok）分流至特定节点组，避免香港节点因地区限制仅能打开部分移动版甚至无法使用网页 AI。
- <strong>DNS 防污染与 IPv6 管控</strong>：在“设置 -> DNS 设置”中，将直连 DNS 指定为国内可信地址（如 <code>223.5.5.5</code> 或 DoH），将远程 DNS 设为走代理通道的海外加密解析（如 <code>https://dns.google/dns-query</code> 或 <code>tls://1.1.1.1</code>），避免在移动蜂窝网络或校园网环境下因运营商 DNS 污染造成网页超时。同时，若当前机场节点不支持完整 IPv6 转发或本地移动网络分配的 IPv6 地址出现绕过分流的现象，可在连接设置中将“IPv6 路由”按需设为禁用或仅 IPv4 优先以排查连通性异常，详细原理见 [DNS 配置与防泄露指南](/academy/dns-configuration/)。

---

## 五、常见报错排查与国产 ROM 后台保活技巧

1. <strong>锁屏或切换后台几分钟后突然断网</strong>：这是国产定制系统（MIUI/HyperOS、ColorOS、OriginOS、HarmonyOS 等）激进杀后台策略导致的典型问题。务必进入手机系统“应用信息 -> 省电策略”将 NekoBox 设为 <strong>“无限制”</strong>，并在最近任务界面对其卡片下拉加锁，同时在系统 VPN 设置中核实是否冲突或开启了“始终开启 VPN”（仅在确认稳定后按需启用）。
2. <strong>导入订阅更新报错 <code>timeout</code> 或 <code>EOF</code></strong>：可能机场订阅域名本身已被本地网络阻断，尝试在 NekoBox“分组设置”中勾选“更新订阅时使用代理”（先连上一个可用节点后再更新订阅），或参照 [订阅更新失败原因](/academy/subscription-failed/) 核对机场是否限制了客户端 User-Agent。
3. <strong>能连上节点但部分 <code>Hysteria 2</code> 节点速度剧烈波动或直接断流</strong>：<code>Hysteria 2</code> 基于 QUIC/UDP 传输，部分国内宽带运营商或企业/高校内网会对高并发 UDP 流量施加严厉 QoS 限速甚至端口阻断。遇到此类情况时，可对比测试同一机场内的 <code>VLESS</code> 或 <code>Trojan</code>（基于 TCP/TLS）节点，并结合 [节点超时系统排查](/academy/node-timeout/) 区分是局部网络限制还是单点落地机故障。
4. <strong>提示“核心版本不兼容”或 JSON 配置报错</strong>：由于 NekoBox 更新频率相对有限，若用户从网上直接复制了针对最新上游 <code>sing-box</code> 编写的 JSON 配置（包含刚上线的新字段或已彻底移除旧字段的新规范），NekoBox 内置的较旧版内核可能无法识别而报错退出，需注意配置文件的版本兼容性。

---

## 六、机场品牌兼容边界与站内核实提示

在机场塔 `data/compatibility.json` 与 33 家品牌档案中，挑选搭配 NekoBox 的机场须同时核对 <strong>是否开放第三方订阅</strong> 与 <strong>是否提供非 Clash 专用格式（通用 URI 或 sing-box 格式）</strong>：
- <strong>支持第三方订阅的在档品牌</strong>：第一商业主推 [光速云](/reviews/guangsuyun/)（#01）、[大佬云](/reviews/dalaoyun/)（#05）、[极连云](/reviews/jilianyun/)（#07）、[速界](/reviews/speedworld/)（#08）、[光年梯](/reviews/guangnianti/)（#12）、[小明 Cloud](/reviews/xiaoming-cloud/)（不在 13 家榜内，365天20元600G/40元2000G为全年总流量）、[可信云](/reviews/kexinyun/)、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云均支持导出第三方订阅。但因 NekoBox 仅支持 <code>URI</code> 与 <code>sing-box JSON</code>，兼容性表将其统一标注为 <code>conditional_sub_format</code>，导入前请在机场用户中心选择通用订阅（V2Ray/URI）或 sing-box 专用链接。
- <strong>无法导入与特殊限制品牌</strong>：[飞猫云](/reviews/flycat/)（#03）、[隐形人](/reviews/invisible/)（#09）、Firefly、灵猫网络、SOGO云、闪跃、全球云 7 家品牌明确采用专属客户端登录即用，不提供第三方订阅链接；[快狸](/reviews/kuaili/)（#13）仅限一次性订阅支持第三方客户端，周期套餐不可导入；其余未明确披露第三方订阅政策的品牌下单前请先向客服核实。使用下方工具可按系统与协议快速筛选兼容清单：

<ToolClientCompatibility />

<FaqAccordion title="七、常见问题解答（FAQ）" :items="[
  { q: '为什么 Google Play 商店搜到的同名 NekoBox 绝不能下载安装？', a: '根据原开源项目 MatsuriDayo/NekoBoxForAndroid 官方披露与机场塔维护核实档案，Google Play 上架的同名 NekoBox 已被第三方控制，并非原作者维护渠道，存在严重的安全性与代码完整性风险。Android 用户必须仅从官方 GitHub Releases 页面下载签名 APK 安装包。' },
  { q: 'NekoBox for Android 标记为 limited_maintenance（有限维护）意味着什么？现在还能用吗？', a: 'limited_maintenance 代表官方项目维护资源有限、版本迭代与新协议适配节奏较慢。对于当前已稳定的 VLESS、VMess、Trojan、Shadowsocks 与 Hysteria 2 节点它依然可以运行；但如果遇到新版协议参数更新、特定安卓系统权限兼容bug或希望长期活跃迭代，建议同步考虑官方 sing-box（SFA）、Karing、Hiddify 或 v2rayNG 作为替代或备份。' },
  { q: 'NekoBox 可以直接导入机场的 Clash YAML 订阅链接吗？', a: '不能直接作为完整 Clash 策略组运行。根据机场塔技术档案，NekoBox 的配置与订阅格式为 URI 与 sing-box JSON，并不原生完整兼容 Clash YAML 策略组语法。如果机场只提供了 Clash 订阅链接而没有通用 URI/Base64 或 sing-box 订阅，建议改用 FlClash、Clash Meta for Android 或 Karing。' },
  { q: '安装 APK 时出现“应用未安装”或打开即闪退，如何区分 arm64-v8a 与 armeabi-v7a 版本？', a: '绝大多数近几年发布的 Android 手机均采用 64 位处理器，应选择 arm64-v8a 架构安装包；只有少数极老旧手机、32 位电视盒子或精简车机才需要 armeabi-v7a。若在 64 位设备上误装错误架构或覆盖安装了签名不一致的非官方改包，就会直接提示无法安装或运行崩溃。' },
  { q: '在 NekoBox 中如何防止国内微信、支付宝、网银 App 被误代理导致卡顿或风控？', a: '可以通过两层隔离解决：第一层在“路由设置”中启用绕过局域网与大陆 IP/域名规则；第二层利用 NekoBox 提供的“分应用代理（VPN 应用列表）”功能，切换为“绕过模式”，将微信、支付宝、手机银行及国内音视频 App 加入直连绕过清单，彻底不经 VPN 虚拟网卡转发。' }
]" />
