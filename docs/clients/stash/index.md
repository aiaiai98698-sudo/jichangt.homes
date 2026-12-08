---
title: Stash 客户端百科：官方下载渠道、内核协议与品牌兼容｜机场塔
shortTitle: Stash
description: Stash 完整技术档案：支持 ios, macos 平台、proprietary 内核、VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 协议，附官方渠道与维护状态核实。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: Stash 与 Shadowrocket（小火箭）在定位上最大的区别是什么？我该买哪一个？
    a: Stash 是专为 iOS、iPadOS 与 macOS 设计的原生 Clash YAML 规则客户端，核心优势在于能够原汁原味运行机场提供的 Clash 策略组、Rule-Provider、配置覆写（Override）及 iCloud 多设备同步；而 Shadowrocket 通用性最强、新协议（如 AnyTLS）跟进极快但对 Clash 仅为部分兼容。如果您桌面端习惯使用 Clash Verge Rev 等 Clash 系工具并希望手机端无缝保持一致分流逻辑，首选 Stash。
  - q: 购买了 iOS 版 Stash 后，在 Mac 上还需要重新单独付费吗？
    a: 具体授权与捆绑情况以您在非大陆区 App Store 当期购买页面展示的通用购买（Universal Purchase）说明及地区实际定价为准。但需要注意：无论单端还是多端获取，都必须在官方非大陆区 App Store 使用个人自备 Apple ID 购买，切勿在系统设置登录任何陌生共享账号。
  - q: 为什么我把电脑上正常使用的 Clash YAML 订阅直接导入手机版 Stash 后，锁屏过一会儿就会掉线？
    a: 这通常是因为电脑上的 Clash 配置挂载了过于庞大的全量正则规则或动辄数万行的远程去广告 Rule-Provider，超出了苹果 iOS 系统对后台 Network Extension 进程的严格内存限制，导致锁屏后被系统 Jetsam 强行回收。解决方案是在移动端使用覆写精简大体积去广告列表，仅保留轻量化主流分流规则。
  - q: Stash 的“配置覆写（Override）”功能有什么实际用途？
    a: 当您使用机场下发的远程 Clash YAML 订阅时，每次刷新订阅都会覆盖本地手动修改的节点排序或规则。通过 Stash 的“覆写（Override）”功能，您可以在不改写机场原始订阅内容的前提下，外挂一份持久化规则或 DNS 覆写片段（例如强制把 ChatGPT / Gemini 域名指向指定新加坡或美国策略组，或自定义防污染 DNS），即便机场订阅定期自动更新，您的个性化规则依然持续生效。
  - q: 哪些机场能够直接将 Clash YAML 订阅导入 Stash 使用？
    a: 档案显示光速云、大佬云、极连云、速界、光年梯、小明 Cloud、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云均支持导出第三方订阅（普遍涵盖标准 Clash 格式）；而飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃、全球云明确只提供专属端无法导入；快狸仅限一次性订阅可用。此外，若机场存在仅在极少数节点使用的非档案协议（如 AnyTLS），需同步核实常规协议列表。
---

# Stash 客户端完整百科档案

> <strong>核心定位（Answer-First）</strong>：原生面向 iOS/macOS 的 Clash YAML 规则客户端，支持策略组与配置覆写。官方获取渠道为 <strong>App Store (非大陆区)</strong>（许可证/价格属性：<code>Proprietary</code> / <code>paid_app_store</code>）。<strong>请记住：客户端本身支持某项协议，并不自动代表能导入所有机场订阅，须同时核查机场是否开放第三方订阅输出。</strong>

> <strong>维护与安全提示</strong>：在美区等非大陆区 App Store 为付费应用，实际售价依地区而定。

对于早已习惯在 Windows 或 macOS 桌面端使用 Clash Verge Rev、FlClash 等 `Clash / Mihomo` 系客户端的用户来说，切换到苹果手机时最容易产生的落差在于：小火箭虽然稳定，却无法原样读取复杂的 `Clash YAML` 策略组、故障转移（`fallback`）与规则集（`rule-providers`）。<strong>Stash</strong> 正是为了打通这一跨平台生态鸿沟而诞生的原生商业客户端——它用高度现代化的 Swift 原生苹果界面，完美承接标准的 `Clash YAML` 配置体系，并进一步补齐了配置覆写（Override）、可视化流量仪表盘以及通过 iCloud 在 iPhone、iPad 与 Mac 之间无缝同步配置的能力。依据机场塔（[jichangt.homes](https://jichangt.homes)）截至 <strong>2026-12-08</strong> 的全库核查资料，本文为您详析 Stash 的技术规格、策略组与覆写工程实务、Fake-IP 与 DNS 调校以及 iOS 内存控制红线。

---

## 一、技术规格与官方来源

| 属性维度 | 核实记录 |
|---|---|
| <strong>软件名称与别名</strong> | Stash |
| <strong>支持操作系统</strong> | ios, macos |
| <strong>支持 CPU 架构</strong> | arm64 |
| <strong>底层网络内核</strong> | proprietary |
| <strong>支持代理协议</strong> | VLESS, VMess, Trojan, Shadowsocks, Hysteria 2 |
| <strong>配置与订阅格式</strong> | Clash YAML |
| <strong>当前维护状态</strong> | active |
| <strong>官方核实地址</strong> | <a href="https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349" target="_blank" rel="nofollow noopener">https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349 ↗</a> |

从核实清单可以看出：Stash 采用自主研发的商业专有内核（<code>proprietary</code>），在协议层完整支持主流的 <code>VLESS</code>、<code>VMess</code>、<code>Trojan</code>、<code>Shadowsocks</code> 与 <code>Hysteria 2</code>，在配置格式上则专一且深入地锚定在 <strong><code>Clash YAML</code></strong>。与档案中同样处于活跃维护（<code>active</code>）的 Shadowrocket 相比，Stash 未将 <code>AnyTLS</code> 纳入当前核实清单，但其对 Clash YAML 完整策略树与覆写机制的原生支持却是后者无法替代的核心壁垒。

---

## 二、为什么 Clash 生态用户偏爱 Stash？核心能力拆解

相比传统 iOS 端对 Clash 格式仅能做到“提取里面节点列表”的部分兼容工具，Stash 的工程优势集中在以下三个维度：

1. <strong>完整还原 `Clash YAML` 策略组体系</strong>：导入支持 Clash 格式的机场订阅后，Stash 可以原封不动保留机场在 YAML 中编排好的全部策略组，包括手动选择（<code>select</code>）、自动测速择优（<code>url-test</code>）、故障转移（<code>fallback</code>）、负载均衡（<code>load-balance</code>）以及各类流媒体、AI、游戏独立分流组。用户在电脑端调好怎么切节点，到手机端几乎无需改变任何认知习惯。
2. <strong>无痛持久化“配置覆写（Override）”</strong>：在实际使用中，机场下发的默认 Clash 订阅常常存在不够完美的地方——比如没有把新兴的 Gemini 或 Claude 域名加入独立海外分组、或者默认把所有流媒体分流绑在了不支持桌面网页版 AI 的香港策略组上。借助 Stash 原生的 <strong>覆写（Override）</strong> 功能，用户可以单独编写或启用一小段 YAML/脚本覆写规则，精准注入自定义 <code>rules</code>、修改 <code>dns</code> 参数或增补策略组规则；哪怕机场后端每周自动更新覆盖了一次原始订阅链接，本地挂载的覆写层依然自动叠加在最新配置之上，一劳永逸。
3. <strong>苹果生态原生体验与 iCloud 同步</strong>：Stash 界面集成了详尽的实时流量统计图、活动连接监控、请求耗时分析与分组延迟热图，并且可以通过 iCloud 在用户的 iPhone、iPad 和 Apple Silicon Mac 之间自动保持配置与覆写文件同步，避免多台苹果设备反复手工重复配置。

---

## 三、订阅导入、Fake-IP 机制与 DNS 防污染实操

为了在 Stash 中获得既高速又低泄露隐患的日常体验，建议按以下规范完成初次部署：

1. <strong>导入 Clash YAML 订阅并核查更新状态</strong>：从机场后台复制“Clash 订阅链接”（注意不要复制通用 V2Ray Base64 链接，否则 YAML 解析会直接报错），打开 Stash 进入“设置 -> 配置文件 -> 从 URL 下载”，粘贴链接并开启合理的自动更新间隔。如果拉取时出现网络超时或下载失败，可对照 [订阅更新失败原因](/academy/subscription-failed/) 核对本机网络环境与订阅 URL 有效性。
2. <strong>理解 <code>Fake-IP</code> 与 <code>Redir-Host</code> 增强模式的区别</strong>：在 Clash YAML 体系下，Stash 默认广泛采用 <code>enhanced-mode: fake-ip</code>。其原理是在本地客户端拦截 DNS 请求并立即返回一个虚拟段 IP（如 <code>198.18.0.0/16</code>），同时记录域名与虚拟 IP 的映射关系，等真正建立连接时直接把原始域名发给代理服务器远端解析。这种方式消除了本地等待海外 DNS 返回的耗时，网页首开体感极其敏捷，且天然切断了本地 DNS 泄露。但在少数特殊场景下（例如部分国内公司内网 VPN 客户端校验真实内网 IP、或某些需要校验本地真实 DNS 解析结果的应用），Fake-IP 可能造成兼容阻碍，此时可在覆写中添加 <code>fake-ip-filter</code> 白名单把对应域名排除，让其走真实解析。更多机制细节详见 [DNS 配置与防泄露指南](/academy/dns-configuration/)。
3. <strong>配合覆写实现 AI 与流媒体精准选线</strong>：机场塔在核查站内实测记录时多次发现，低延迟往往不等价于 AI 全解锁——例如光速云 62/70 节点实测图中，香港专线延迟极佳，但 OpenAI 多数仅标注 `APP(HK)`（且 Gemini 失败），香港 TikTok 亦大面积失效；新加坡与台湾节点在部分批次中 YouTube 也曾出现 `送中(CN)` 标记。因此，在 Stash 中千万不要直接把整个“代理总组”锁在自动最低延迟的香港组上就不管了，而是应当借助 Clash 订阅的策略组或 Stash 覆写，将 `OpenAI`、`Gemini`、`TikTok` 等关键规则独立指向经实测稳定的新加坡或健康美国节点（并手动避开实测中偶发 `1.60KB` 等极低速的异常单节点）。

---

## 四、iOS Network Extension 内存墙与正版购置红线

虽然 Stash 在协议与配置表达力上几乎对标桌面端的 Clash / Mihomo，但跑在 iPhone 与 iPad 上时，绝对不能忽视移动操作系统带来的物理硬约束：

1. <strong>严控规则体积，绕开 `Jetsam` 后台杀进程陷阱</strong>：苹果 iOS 系统严格限制后台 <code>NEPacketTunnelProvider</code> 扩展进程所能占用的最大物理内存。如果用户直接把电脑端配置了 50 万行巨型域名前缀库、几十套全量广告拦截正则列表、以及大体积 GeoIP/GeoSite 数据库的 Clash 配置直接塞进手机版 Stash，内存瞬间就会逼近系统红线。一旦切换到相机、大型游戏或锁屏待机，系统 <code>Jetsam</code> 守护进程就会静默终止 Stash 的网络扩展进程，导致用户突然断网、状态栏 VPN 图标自动消失。正确做法是在移动端只保留精简高效的经典规则集与必要分流，或使用覆写移除冗余的大体积去广告 Rule-Provider，并关闭非必须的全量 MITM 请求体缓冲。
2. <strong>非大陆区 App Store 正版购买与账号安全</strong>：Stash 在美区等非大陆区 App Store 属于付费商业应用（具体售价依不同地区商店及汇率而定，商店唯一识别号为 <code>id1596063349</code>）。请务必自备个人注册的<strong>非大陆区 Apple ID</strong> 并通过合规渠道购买官方礼品卡兑换充值后自行购入。<strong>严禁在“系统设置”顶部的 iCloud 登录任何淘宝/社交平台购买或他人分享的“已购共享账号”</strong>，防止被对方远程启用“丢失模式”锁死设备勒索；同时切勿信任任何搜索广告里的“Stash 免费破解版 / 企业签名安装站”。如果您暂时不打算购买付费端，可先在美区 App Store 免费下载同样支持直接导入 <code>Clash YAML</code> 的开源工具 [Karing](/clients/karing/) 或 [Hiddify](/clients/hiddify/)，具体对比可参考 [iOS 客户端选型指南](/clients/ios/)。

---

## 五、常见报错排查与机场品牌兼容边界

1. <strong>导入订阅提示 YAML 语法错误或解析失败</strong>：先检查复制的是否确为 Clash 订阅链接而非通用 Base64 链接；其次核实该机场下发的 YAML 是否混用了仅特定最新版 Mihomo 才认识的新实验字段或语法缩进错误。如遇拉取异常，可先用浏览器或参照 [节点超时系统排查](/academy/node-timeout/) 核对节点与订阅接口连通性。
2. <strong>苹果端开关刚打开几秒就自动弹回关闭</strong>：极大概率是本地规则集文件拉取失败导致内核校验不通过（例如远程 <code>rule-provider</code> URL 被墙导致首次下载超时），或者同时开启了另一款冲突的 VPN 软件。先检查规则集更新日志，必要时在覆写中改用直连镜像或可靠源加载规则集；Mac 端开启增强/TUN 模式时则需排查是否遗漏了系统网络扩展授权，细节可见 [系统代理与 TUN 模式](/academy/system-proxy-vs-tun/)。
3. <strong>在档机场兼容边界清单</strong>：
   - <strong>可导出 Clash 订阅适配 Stash 的品牌</strong>：第一商业主推 [光速云](/reviews/guangsuyun/)（#01）、[大佬云](/reviews/dalaoyun/)（#05）、[极连云](/reviews/jilianyun/)（#07）、[速界](/reviews/speedworld/)（#08）、[光年梯](/reviews/guangnianti/)（#12）、[小明 Cloud](/reviews/xiaoming-cloud/)（不在 13 家商业榜内，365天20元600G/40元2000G为全年总流量）、[可信云](/reviews/kexinyun/)、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云均支持第三方订阅导出，通常可直接下发标准 Clash YAML 接入 Stash。
   - <strong>无法导入与限制性品牌</strong>：[飞猫云](/reviews/flycat/)（#03）、[隐形人](/reviews/invisible/)（#09）、Firefly、灵猫网络、SOGO云、闪跃、全球云 7 家品牌明确仅提供专属客户端登录即用，不提供任何第三方订阅链接；[快狸](/reviews/kuaili/)（#13）档案明确注明 <strong>Clash 与 Shadowrocket 仅限一次性订阅可用</strong>，常规周期套餐无法使用 Stash；其余政策未明品牌下单前请务必先向客服核实。通过下方兼容查询器可快捷确认目标机场的匹配详情：

<ToolClientCompatibility />

<FaqAccordion title="六、常见问题解答（FAQ）" :items="[
  { q: 'Stash 与 Shadowrocket（小火箭）在定位上最大的区别是什么？我该买哪一个？', a: 'Stash 是专为 iOS、iPadOS 与 macOS 设计的原生 Clash YAML 规则客户端，核心优势在于能够原汁原味运行机场提供的 Clash 策略组、Rule-Provider、配置覆写（Override）及 iCloud 多设备同步；而 Shadowrocket 通用性最强、新协议（如 AnyTLS）跟进极快但对 Clash 仅为部分兼容。如果您桌面端习惯使用 Clash Verge Rev 等 Clash 系工具并希望手机端无缝保持一致分流逻辑，首选 Stash。' },
  { q: '购买了 iOS 版 Stash 后，在 Mac 上还需要重新单独付费吗？', a: '具体授权与捆绑情况以您在非大陆区 App Store 当期购买页面展示的通用购买（Universal Purchase）说明及地区实际定价为准。但需要注意：无论单端还是多端获取，都必须在官方非大陆区 App Store 使用个人自备 Apple ID 购买，切勿在系统设置登录任何陌生共享账号。' },
  { q: '为什么我把电脑上正常使用的 Clash YAML 订阅直接导入手机版 Stash 后，锁屏过一会儿就会掉线？', a: '这通常是因为电脑上的 Clash 配置挂载了过于庞大的全量正则规则或动辄数万行的远程去广告 Rule-Provider，超出了苹果 iOS 系统对后台 Network Extension 进程的严格内存限制，导致锁屏后被系统 Jetsam 强行回收。解决方案是在移动端使用覆写精简大体积去广告列表，仅保留轻量化主流分流规则。' },
  { q: 'Stash 的“配置覆写（Override）”功能有什么实际用途？', a: '当您使用机场下发的远程 Clash YAML 订阅时，每次刷新订阅都会覆盖本地手动修改的节点排序或规则。通过 Stash 的“覆写（Override）”功能，您可以在不改写机场原始订阅内容的前提下，外挂一份持久化规则或 DNS 覆写片段（例如强制把 ChatGPT / Gemini 域名指向指定新加坡或美国策略组，或自定义防污染 DNS），即便机场订阅定期自动更新，您的个性化规则依然持续生效。' },
  { q: '哪些机场能够直接将 Clash YAML 订阅导入 Stash 使用？', a: '档案显示光速云、大佬云、极连云、速界、光年梯、小明 Cloud、可信云、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云均支持导出第三方订阅（普遍涵盖标准 Clash 格式）；而飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃、全球云明确只提供专属端无法导入；快狸仅限一次性订阅可用。此外，若机场存在仅在极少数节点使用的非档案协议（如 AnyTLS），需同步核实常规协议列表。' }
]" />
