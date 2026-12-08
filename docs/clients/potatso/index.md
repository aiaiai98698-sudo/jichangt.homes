---
title: Potatso 客户端百科：官方下载渠道、内核协议与品牌兼容｜机场塔
shortTitle: Potatso
description: Potatso 完整技术档案：支持 ios 平台、proprietary 内核、Shadowsocks, ShadowsocksR, VLESS, VMess, Trojan, Hysteria 2 协议，附官方渠道与维护状态核实。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 老牌 iOS 客户端 Potatso（土豆丝）目前还能用吗？支持现代机场常用的 VLESS 和 Hysteria 2 吗？
    a: 根据机场塔截至 2026-12-08 的核实档案，Potatso 当前维护状态为 active，支持系统为 ios（arm64）。虽然它在早期版本中以兼容 Shadowsocks 与 ShadowsocksR 闻名，但新版已经拓展了对 VLESS、VMess、Trojan 与 Hysteria 2 的协议支持，可以适配当今主流的第三方通用订阅机场。
  - q: Potatso 是完全免费的吗？应用内购买（free_with_iap）通常限制哪些功能？
    a: Potatso 在非大陆区 App Store 采用免费下载结合可选应用内购买（free_with_iap）的模式，并通过 potatso.com 提供辅助说明。基础的节点手动添加与常规连网通常可以免费起步，而部分高阶便利特性（如多订阅并发管理或扩展规则特性）则可能受当期版本内购策略约束，具体请以非大陆区商店实时页面为准。
  - q: Potatso 与同样在美区免费的 Streisand、Karing 相比有什么区别？
    a: Potatso 采用自研专有内核（proprietary），保留了对极少数老旧机场或历史节点仍可能涉及的 ShadowsocksR（SSR）协议的兼容，且界面偏传统分组列表逻辑；而 Streisand 与 Karing 分别基于 xray/sing-box 开源现代内核，其中 Karing 还原生支持 Clash YAML 策略组，用户可根据自己的订阅格式与习惯灵活取舍。
  - q: 如何辨别官方正版 Potatso，避免下载到山寨“土豆”类软件？
    a: 请务必使用自备的个人非大陆区 Apple ID，直接通过官方核实地址（id1239860606）或官网 potatso.com 跳转至 App Store 官方页面下载。大陆区 App Store 搜索出来的各种名为“土豆加速器”“Potato VPN”等应用均非正版 Potatso，不仅可能充斥诱导订阅消费，还存在流量劫持风险。
  - q: 哪些在档机场的订阅可以直接导入 Potatso？哪些品牌绝对不可强行使用？
    a: 光速云、大佬云、极连云、速界、光年梯、小明 Cloud、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云均在档案中记载开放第三方订阅输出，将其 URI/Subscription 订阅导入 Potatso 即可配合使用；而飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃、全球云明确仅提供专属客户端，快狸仅限一次性订阅，均无法将常规周期订阅导入 Potatso。
---

# Potatso 客户端完整百科档案

> <strong>核心定位（Answer-First）</strong>：老牌iOS代理客户端，新版已拓展对VLESS/Hysteria 2等协议的支持。 官方获取渠道为 <strong>App Store / potatso.com</strong>（许可证/价格属性：<code>Proprietary</code> / <code>free_with_iap</code>）。<strong>请记住：客户端本身支持某项协议，并不自动代表能导入所有机场订阅，须同时核查机场是否开放第三方订阅输出。</strong>

在苹果手机早期开始支持第三方 `Network Extension` 代理扩展的时代，<strong>Potatso（中文社区俗称“土豆丝”）</strong>曾是最早一批凭借可视化规则与轻量化界面走进大众视野的 iOS 代理工具之一。随着几年来网络传输协议从早期的 Shadowsocks、ShadowsocksR 快速迭代至如今主流的 VLESS、Trojan 与基于 QUIC 的 Hysteria 2，许多同时代的早期 iOS 客户端已经停止更新或被时代淘汰，而 Potatso 通过持续的版本迭代完成了向现代协议栈的跨代升级。结合机场塔（[jichangt.homes](https://jichangt.homes)）截至 <strong>2026-12-08</strong> 的全库核实数据，本文全面梳理 Potatso 的技术档案、兼容定位、订阅导入与规则实操、安全边界及机场品牌适配情况。

---

## 一、技术规格与官方来源

| 属性维度 | 核实记录 |
|---|---|
| <strong>软件名称与别名</strong> | Potatso（土豆丝） |
| <strong>支持操作系统</strong> | ios |
| <strong>支持 CPU 架构</strong> | arm64 |
| <strong>底层网络内核</strong> | proprietary |
| <strong>支持代理协议</strong> | Shadowsocks, ShadowsocksR, VLESS, VMess, Trojan, Hysteria 2 |
| <strong>配置与订阅格式</strong> | URI, Subscription |
| <strong>当前维护状态</strong> | active |
| <strong>官方核实地址</strong> | <a href="https://apps.apple.com/us/app/potatso/id1239860606" target="_blank" rel="nofollow noopener">https://apps.apple.com/us/app/potatso/id1239860606 ↗</a> |

从上述核实记录中可以看到 Potatso 非常鲜明的跨代特征：它采用自研商业专有内核（<code>proprietary</code>），在所有 24 款入库客户端中是极少数既保留了老一代 <code>ShadowsocksR</code>（SSR）协议兼容，又成功扩展出 <code>VLESS</code>、<code>VMess</code>、<code>Trojan</code> 与 <code>Hysteria 2</code> 完整支持的工具。同时其当前维护状态处于活跃（<code>active</code>），在非大陆区 App Store 提供免费起步与可选应用内购买（<code>free_with_iap</code>），配置接口对应标准的 <strong><code>URI, Subscription</code></strong>。

---

## 二、老牌重启：Potatso 的生态定位与竞品对照

在当今的 iOS 代理软件矩阵中，用户面临的选择远比十年前丰富，理解 Potatso 的真实定位有助于避免盲目选型：

1. <strong>新老协议通吃，兼顾历史节点资产</strong>：
   如果用户手头依然保存着早期仅支持 <code>ShadowsocksR</code>（SSR）的备用线路或老旧中转节点，大多数纯 `sing-box` 或纯 `mihomo` 系现代软件早已移除或弱化对 SSR 的兼容，此时 Potatso 依然能够顺利接管；与此同时，当主力机场逐步将节点升级为 <code>VLESS</code> 或 <code>Hysteria 2</code> 时，新版 Potatso 也不会让用户陷入协议淘汰的窘境。
2. <strong>与 Shadowrocket、Stash、Streisand 的定位对比</strong>：
   与 [Shadowrocket](/clients/shadowrocket/) 相比，小火箭是一次性付费买断且目前已对 `AnyTLS` 等极新协议做了快速跟进，规则工具链与流量抓包日志也更为详尽；与 [Stash](/clients/stash/) 相比，Potatso 不原生运行复杂的 `Clash YAML` 策略树，更偏向节点分组加上手即用的规则路由；而与同样主打免费起步的 [Streisand](/clients/streisand/) 或 [Karing](/clients/karing/) 相比，Potatso 的优势在于直观的历史交互习惯与老协议兼容性，而免费版与高级功能之间的边界则受应用内购买项（IAP）影响。如需多维横向对比，建议浏览 [iOS 客户端选型指南](/clients/ios/)。

---

## 三、订阅导入、节点切换与 DNS 规则配置实操

使用 Potatso 接入第三方机场订阅时，应重点关注配置格式匹配与默认路由安全：

1. <strong>核对通用 URI / Subscription 链接并完成导入</strong>：
   Potatso 面向 <strong><code>URI, Subscription</code></strong> 格式设计。用户在支持第三方订阅的机场后台复制链接时，应当选取“通用订阅（V2Ray/Base64/通用节点链接）”入口，而非强行粘贴专为 Clash 设计的 YAML 配置文件地址。打开 Potatso 后，可通过“添加代理 -> 订阅”粘贴 URL 拉取整组节点，也可直接扫描二维码或从剪贴板解析单条 <code>ss://</code>、<code>ssr://</code>、<code>vmess://</code>、<code>vless://</code>、<code>trojan://</code>、<code>hy2://</code> 节点分享串。若出现拉取超时或返回异常，可依次参考 [订阅更新失败原因](/academy/subscription-failed/) 排查本地网络通断与订阅地址有效性。
2. <strong>配置默认智能分流（Smart Routing），拒绝长期全局代理</strong>：
   成功导入节点后，Potatso 提供基于智能路由规则组的分流机制（即让中国大陆境内常见网站与局域网 IP 走直连 `DIRECT`，海外目标域名走代理节点 `PROXY`）。务必在主界面启用标准分流策略组而非“全局代理”，否则在访问国内视频、地图导航或支付软件时不仅会出现严重延迟卡顿，还会大幅浪费机场套餐流量；关于 VPN 虚拟网卡如何全局拦截并按规则分流系统数据包，可查阅 [系统代理与 TUN 模式](/academy/system-proxy-vs-tun/)。
3. <strong>DNS 防泄露与本地解析隔离</strong>：
   在老牌 iOS 客户端的使用过程中，如果默认放任本地设备沿用宽带路由器下发的未加密 DNS 解析海外域名，很容易遇到“节点显示延迟正常、打开网页却连接重置”的 DNS 污染问题。建议在 Potatso 的规则与 DNS 配置项中明确设定干净的海外公共或加密 DNS（如 1.1.1.1 / 8.8.8.8 配合代理转发或 DoH），避免让海外域名解析暴露在明文 UDP 53 链路中，具体防泄露原理可参考 [DNS 配置与防泄露指南](/academy/dns-configuration/)。
4. <strong>按实际需求手动调度节点地区</strong>：
   很多机场订阅内同时混有香港、日本、台湾、新加坡、美国等数十条线路。需要注意的是，测速数值最低通常只意味着物理中转距离近，并不代表对应的地区就能打开全部 AI 应用或流媒体。例如在日常实践中，部分香港线路常无法正常使用网页版 Gemini 或受限提示，此时只需在 Potatso 节点列表中手动切换至表现稳定的新加坡或美国节点即可，切忌只依赖纯自动测速而不看实际解锁反馈。

---

## 四、iOS 扩展内存限制与正版防骗红线

与所有基于苹果 <code>NEPacketTunnelProvider</code> 运行的工具一样，Potatso 在日常维护与获取渠道上同样需要严守以下安全原则：

1. <strong>警惕商店同名仿冒软件与“山寨土豆”陷阱</strong>：
   由于“Potatso / 土豆丝”在中文互联网存在多年知名度，无论是中国大陆区 App Store 还是海外区商店，搜索“Potato”或“土豆”时经常会出现一堆名称相近的商业广告 VPN（如带有诱导免费试用三天随后高额自动扣费的套壳工具）。下载前必须核对开发者信息并严格通过官方核实链接（<code>apps.apple.com/us/app/potatso/id1239860606</code>）或官方网站 <code>potatso.com</code> 跳转确认，绝不轻信搜索广告推广词。
2. <strong>坚守自备个人外区 Apple ID 底线，拒绝共享账号</strong>：
   正版 Potatso 仅在非大陆区 App Store 上架。请使用本人邮箱与合法验证方式注册个人专属美区或港区 Apple ID 进行下载；即便需要在 App Store 内解锁可选的内购功能，也应通过正规官方礼品卡自行兑换充值。<strong>严禁在 iPhone“系统设置”顶部的 iCloud 账户处登录任何网上买来或他人分享的共享 Apple ID</strong>，以免设备被对方通过“查找我的 iPhone”远程锁死勒索。
3. <strong>控制本地自定义规则体积，保护后台驻留稳定性</strong>：
   苹果系统会对后台运行的网络扩展施加严格的物理内存上限。建议避免在客户端中塞入上万条冗余的自定义正则匹配规则，保持默认轻量化分流即可显著减少锁屏休眠后被系统 `Jetsam` 强行杀掉的概率。

---

## 五、常见报错排查与机场品牌兼容边界

1. <strong>导入订阅后节点无法连通或频繁报错超时</strong>：
   首先检查机场节点使用的协议是否在 Potatso 核实支持的 <code>Shadowsocks, ShadowsocksR, VLESS, VMess, Trojan, Hysteria 2</code> 列表中（例如若节点使用了极新的试验性协议而当前版本暂未覆盖，则会出现不识别或连接失败）；其次核对手机系统时间是否设为自动校准，最后对照 [节点超时系统排查](/academy/node-timeout/) 逐项定位是本地运营商限制（如部分公共 Wi-Fi 阻断 Hysteria 2 UDP 流量）还是机场节点后端波动。
2. <strong>在免费版与内购版本之间遇到功能限制提示</strong>：
   由于 Potatso 标记为 <code>free_with_iap</code>，若在批量添加多条订阅链接或配置特定高阶扩展规则时弹出付费升级提示，属于官方商业授权设计，请根据当前商店内清晰标示的功能清单决定是否升级，或评估使用完全无内购门槛的开源替代客户端（如 [Karing](/clients/karing/) 或 [Hiddify](/clients/hiddify/)）。

### 在档机场品牌兼容边界

依据机场塔 `data/compatibility.json` 与品牌建档信息，选择 Potatso 时可明确对照以下品牌兼容边界：

- <strong>开放第三方订阅可导入的品牌</strong>：第一商业主推 [光速云](/reviews/guangsuyun/)（#01）、[大佬云](/reviews/dalaoyun/)（#05）、[极连云](/reviews/jilianyun/)（#07）、[速界](/reviews/speedworld/)（#08）、[光年梯](/reviews/guangnianti/)（#12）、[小明 Cloud](/reviews/xiaoming-cloud/)（不在 13 家商业榜内，365天20元600G / 40元2000G 为全年总流量）、[可信云](/reviews/kexinyun/)、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云均记载支持第三方订阅输出，从后台提取通用订阅或节点 URI 后即可导入 Potatso 使用。
- <strong>不可导入与限定条件品牌</strong>：[飞猫云](/reviews/flycat/)（#03）、[隐形人](/reviews/invisible/)（#09）、Firefly、灵猫网络、SOGO云、闪跃、全球云 7 家品牌明确只提供专属客户端登录即用，不输出任何第三方订阅链接；[快狸](/reviews/kuaili/)（#13）明确注明 Clash 与 Shadowrocket 仅限一次性订阅可用，常规周期订阅应优先选用品牌自研端；其余政策未在档案中明确的品牌请在下单前先行向客服核对。下方兼容查询器支持实时交叉检索：

<ToolClientCompatibility />

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: '老牌 iOS 客户端 Potatso（土豆丝）目前还能用吗？支持现代机场常用的 VLESS 和 Hysteria 2 吗？', a: '根据机场塔截至 2026-12-08 的核实档案，Potatso 当前维护状态为 active，支持系统为 ios（arm64）。虽然它在早期版本中以兼容 Shadowsocks 与 ShadowsocksR 闻名，但新版已经拓展了对 VLESS、VMess、Trojan 与 Hysteria 2 的协议支持，可以适配当今主流的第三方通用订阅机场。' },
  { q: 'Potatso 是完全免费的吗？应用内购买（free_with_iap）通常限制哪些功能？', a: 'Potatso 在非大陆区 App Store 采用免费下载结合可选应用内购买（free_with_iap）的模式，并通过 potatso.com 提供辅助说明。基础的节点手动添加与常规连网通常可以免费起步，而部分高阶便利特性（如多订阅并发管理或扩展规则特性）则可能受当期版本内购策略约束，具体请以非大陆区商店实时页面为准。' },
  { q: 'Potatso 与同样在美区免费的 Streisand、Karing 相比有什么区别？', a: 'Potatso 采用自研专有内核（proprietary），保留了对极少数老旧机场或历史节点仍可能涉及的 ShadowsocksR（SSR）协议的兼容，且界面偏传统分组列表逻辑；而 Streisand 与 Karing 分别基于 xray/sing-box 开源现代内核，其中 Karing 还原生支持 Clash YAML 策略组，用户可根据自己的订阅格式与习惯灵活取舍。' },
  { q: '如何辨别官方正版 Potatso，避免下载到山寨“土豆”类软件？', a: '请务必使用自备的个人非大陆区 Apple ID，直接通过官方核实地址（id1239860606）或官网 potatso.com 跳转至 App Store 官方页面下载。大陆区 App Store 搜索出来的各种名为“土豆加速器”“Potato VPN”等应用均非正版 Potatso，不仅可能充斥诱导订阅消费，还存在流量劫持风险。' },
  { q: '哪些在档机场的订阅可以直接导入 Potatso？哪些品牌绝对不可强行使用？', a: '光速云、大佬云、极连云、速界、光年梯、小明 Cloud、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云均在档案中记载开放第三方订阅输出，将其 URI/Subscription 订阅导入 Potatso 即可配合使用；而飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃、全球云明确仅提供专属客户端，快狸仅限一次性订阅，均无法将常规周期订阅导入 Potatso。' }
]" />
