---
title: 专属客户端 vs 第三方通用订阅（Clash/Shadowrocket）模式深度对比｜机场塔
shortTitle: 专属端 vs 第三方订阅
description: 结合站内 brands.json 与 compatibility.json 全部 33 家品牌兼容性实录，深度对比飞猫云、隐形人等 7 家仅专属端品牌与光速云、速界、极连云、小明 Cloud 等开放订阅品牌在跨平台自由度、OpenWrt 软路由、AI 命令行 TUN 适配及迁移成本上的差异。
publishedAt: 2026-12-08
updatedAt: 2026-12-08
verifiedAt: 2026-12-08
schemaType: TechArticle
faqs:
  - q: 站内 33 家品牌中，哪些明确属于“仅专属客户端（不提供第三方订阅链接）”，哪些属于“双端或第三方开放”？
    a: 根据机场塔 brands.json 与 compatibility.json 核验档案，飞猫云（#03）、隐形人（#09）、Firefly、灵猫网络、SOGO云、闪跃与全球云共 7 家明确标注仅提供专属客户端（supportsThirdPartySub 为 false）。光速云（#01）、大佬云（#05）、极连云（#07）、速界（#08）、光年梯（#12）等 11 家提供自研端加第三方订阅双支持，小明 Cloud 与可信云仅走第三方客户端；快狸（#13）限定 Clash 与 Shadowrocket 仅限一次性订阅；其余暮光加速、微风网络、星岛梦、U1S1、唯兔云、无忧链接、二猫云、一翻云及 4 家历史归档因未明确政策而保留 unknown/null。
  - q: 速界（#08）与飞猫云（#03）同样有自研专属客户端，两者的兼容边界有什么核心区别？
    a: 飞猫云在 brands.json 中明确标注不支持第三方订阅（supportsThirdPartySub 为 false），用户只能下载其专属端登录使用，适合不愿折腾配置的零基础新手或看重其 ¥84/年学生版的用户；而速界（¥25/月 150GB，IEPL+VLESS，资料明确强调 AI 工具场景）在 compatibility.json 中属于“双端支持”形态（proprietaryClient 为 supported，且 clashVergeRev/shadowrocket/v2rayN 标为 vendor_reported_supported），可兼顾专属端上手便利与第三方客户端的规则分流能力（实际导入仍需以订阅下发格式为准）。
  - q: 为什么使用 Codex CLI、Claude Code、Git 或 Docker 的开发者，通常无法忍受“仅专属客户端”模式？
    a: 因为绝大多数机场自研专属客户端仅围绕浏览器“系统代理（HTTP/SOCKS）”设计，缺乏成熟的管理员级 L3 虚拟网卡 TUN 模式、精细域名分流规则与本地环回端口可控性。开发者终端里的 CLI 工具、Python/Node SDK 与容器守护进程默认不走系统代理，在开放订阅模式配合 Clash Verge Rev、FlClash、v2rayN 或 sing-box（SFA/SFM）时，可一键开启 TUN 全局接管并把香港日常检索与新加坡/美西 AI 请求精准分流，而专属端通常难以做到这一点。
  - q: 家里想在 OpenWrt 软路由或无桌面 Linux 服务器上实现全屋科学分流，专属客户端品牌能用吗？
    a: 几乎全部无法使用。OpenWrt 生态的 OpenClash、PassWall2、Nikki（需 OpenWrt 24.10+）与 HomeProxy，以及 Linux 无桌面 Web 管理端 v2rayA 或 sing-box CLI，全部依赖标准 Clash YAML、sing-box JSON 或通用 URI 订阅链接拉取节点配置。购买飞猫云、隐形人、Firefly 等不支持第三方订阅的品牌后，无法把账号密码登录逻辑塞进路由器插件里。
  - q: iOS 用户如果不想注册非大陆区 Apple ID 或花钱买 Shadowrocket（小火箭），选第三方订阅还有出路吗？
    a: 并非只有付费一条路，但仍需拥有合规的非大陆区 Apple ID 从官方 App Store 下载客户端。站内客户端百科核实了多款非大陆区免费起步替代品，例如 sing-box 官方端（SFI）、Hiddify、Karing、Clash Mi 与 Streisand，它们均可直接导入开放订阅链接且无须购买破解版软件；只有完全无法处理海外区 Apple ID 的纯新手，才需要重点考虑飞猫云等提供自有分发包或专属登录形态的方案。
  - q: 为什么说支持第三方通用订阅的品牌，长期迁移容灾与安全性比闭源专属端更有优势？
    a: 第一是热切换容灾成本低：在 Clash Verge Rev 或 Shadowrocket 内，您可以同时导入光速云等主力月付订阅和一档一次性不限时流量包（如光速云 ¥147/247GB），遇到单线波动时一秒切换规则或节点，换机场时只需替换订阅 URL 而不必重学新软件、重写分流规则；第二是供应链透明度：开源客户端源码与发布校验在 GitHub 公开可审，而闭源专属端内部内核版本、DNS 行为与遥测权限对普通用户而言属于黑盒。
---

# 专属客户端 vs 第三方通用订阅（Clash/Shadowrocket）模式深度对比

> <strong>核心结论（Answer-First）</strong>：购买跨境加速服务时，最容易被低价月费掩盖的硬门槛不是带宽或节点数，而是 <strong>是否开放第三方通用订阅链接（`supportsThirdPartySub`）</strong>。在机场塔（`jichangt.homes`）建档的 33 家品牌中，<strong>飞猫云、隐形人、Firefly、灵猫网络、SOGO云、闪跃、全球云</strong>共 7 家明确仅提供自研专属客户端（`false`），以账号密码登录即用换取零配置体验；而以<strong>光速云、极连云、大佬云、速界、光年梯、小明 Cloud</strong>为代表的开放订阅品牌，则支持导入 <strong>Clash Verge Rev、FlClash、v2rayN、Shadowrocket、sing-box 或 OpenWrt 软路由插件</strong>，在规则分流自由度、AI 命令行 TUN 接管、多机场热备容灾与跨平台适配成本上具备不可替代的工程优势。

| 评估维度 | 仅专属客户端模式（登录即用型） | 双端兼容 / 开放第三方通用订阅模式 |
|---|---|---|
| <strong>站内明确建档代表（`brands.json`）</strong> | <strong>飞猫云（#03）、隐形人（#09）、Firefly、灵猫网络、SOGO云、闪跃、全球云</strong>（7 家 `supportsThirdPartySub: false`） | <strong>双端支持（11 家）</strong>：光速云（#01）、大佬云（#05）、极连云（#07）、速界（#08）、光年梯（#12）、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云<br><strong>纯第三方（2 家）</strong>：小明 Cloud、可信云（快狸 #13 仅限一次性订阅） |
| <strong>新手首次上手门槛</strong> | <strong>极低</strong>：官网下载对应系统安装包，输入账号密码登录点击连接即可 | <strong>中等</strong>：需从 GitHub 或非大陆区 App Store 安装通用客户端（如 Clash Verge Rev / 小火箭）并导入订阅 URL（约 10–15 分钟学习成本） |
| <strong>开源透明度与安全审计</strong> | 闭源黑盒封装：用户无法独立校验内置内核版本、DNS 拦截逻辑与后台连接权限 | 可配合 GPL/AGPL 开源内核（Mihomo / sing-box / Xray）在 GitHub 核验源码与签名，或采用经过 App Store 沙盒审核的商业通用端 |
| <strong>AI CLI 与开发工具链适配</strong> | 大多数仅支持常规浏览器系统代理，对 Codex CLI、Claude Code、Git、Docker 的 TUN L3 接管支持薄弱 | 可在 Clash Verge Rev、FlClash、v2rayN 或 sing-box 中一键开启管理员 <strong>TUN 模式</strong>，并把港台检索与新加坡/美西 AI 精准分流 |
| <strong>OpenWrt 软路由与 Linux 服务器</strong> | <strong>几乎全部不支持</strong>：无法安装到无桌面路由器或旁路由插件中 | <strong>完全支持</strong>：可直接下发 Clash YAML / sing-box JSON / URI 订阅至 OpenClash、PassWall2、Nikki、HomeProxy 与 v2rayA |
| <strong>换机场与备用线容灾成本</strong> | 极高：换一家品牌必须卸载旧端安装新端，无法在同一界面保留自定义规则 | <strong>极低</strong>：客户端与规则集不动，仅需追加或替换订阅 URL 即可秒级切换主力与备用包 |

- [查看 24 款第三方客户端百科全书](/clients/) · [对比光速云 vs 飞猫云详细规格](/compare/guangsuyun-vs-flycat/) · [返回品牌横向比较中心](/compare/)

---

## 一、站内 `brands.json` 与 `compatibility.json` 全量兼容格局审计

在开始技术与成本对比之前，必须先打破行业里一个常见的误区：<strong>“支持 VLESS/Trojan 协议”绝不等于“支持导入 Clash 或 Shadowrocket”</strong>。决定您能否使用第三方开源客户端的第一道开关，不是节点底层用了什么加密协议，而是机场管理面板<strong>是否向用户下发标准的第三方订阅链接</strong>。

机场塔依据 `data/brands.json` 与 `data/compatibility.json` 对全站 33 家已建档品牌执行了严格的四分类状态治理（严禁把政策未明品牌默认吹嘘为“全兼容”）：

### 1. 四类订阅开放架构全景对照表

| 兼容分类 | 数据字段判定逻辑 | 涵盖品牌清单（含商业顺位与核心档案特征） | 对用户的实际工程含义 |
|---|---|---|---|
| <strong>类别一：仅限专属客户端</strong> | `hasProprietaryClient: true` 且 `supportsThirdPartySub: false` | <strong>飞猫云（#03）</strong>、<strong>隐形人（#09）</strong>、<strong>Firefly</strong>、<strong>灵猫网络</strong>、<strong>SOGO云</strong>、<strong>闪跃</strong>、<strong>全球云</strong>（共 7 家） | 明确不提供通用订阅 URL。即使 Clash/v2rayN/Shadowrocket 支持 VLESS（如 Firefly、SOGO云）或 Trojan/SS（如全球云），也<strong>完全无法导入第三方软件、软路由或 Apple TV</strong>。 |
| <strong>类别二：双端开放 / 纯第三方开放</strong> | `supportsThirdPartySub: true`（`clashVergeRev` / `shadowrocket` 记为 `vendor_reported_supported`，`singBoxClients` 为 `conditional_sub_format`） | <strong>双端（自研+第三方，11 家）</strong>：<strong>光速云（#01）</strong>、大佬云（#05）、极连云（#07）、<strong>速界（#08）</strong>、光年梯（#12）、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云<br><strong>纯第三方（无自研端，2 家）</strong>：<strong>小明 Cloud</strong>、可信云 | 既保留或可选自研端降低入门压力（如光速云、速界），又允许高阶用户提取订阅链接接入 Clash Verge Rev、FlClash、Shadowrocket 或 OpenWrt 软路由；实际导入新协议（如 AnyTLS/Hysteria 2）时需以订阅下发格式为准。 |
| <strong>类别三：条件限制开放</strong> | `conditional_one_time_only` | <strong>快狸（#13）</strong> | 资料明确注明：<strong>Clash 与 Shadowrocket 第三方订阅仅限一次性订阅</strong>，常规月付/年付周期套餐需依赖自研客户端说明（且快狸年付 ¥120/30GB 重置周期记为 `unknown`）。 |
| <strong>类别四：政策未明与历史隔离</strong> | `supportsThirdPartySub: null`（`unknown`） | 暮光加速（#02）、微风网络（#04）、星岛梦（#06）、U1S1（#10）、唯兔云（#11）、二猫云、无忧链接（描述存历史差异）、一翻云，以及 4 家 `historical`（宇宙云、灵动云、浪网、边缘节点） | 原始资料未明确写出第三方订阅开放政策，机场塔强制保留 `unknown`，<strong>绝不替任何商家默认勾选“支持 Clash”</strong>。有软路由或小火箭硬需求者下单前必须先向商家确认。 |

### 2. 聚焦典型代表：飞猫云、隐形人 vs 光速云、速界、小明 Cloud

把上述矩阵落到具体决策上，有几家品牌极具标本意义：
- <strong>[飞猫云](/reviews/flycat/)（商业第 03 位 · 仅专属端标杆）</strong>：飞猫云是典型的“降维简化新手心智”路线。其档案明确标明自研专属客户端下载登录即用、不支持第三方订阅，且推出针对纯新手与轻量用户的 <strong>¥84/年学生版（50GB/月）</strong> 及月付星耀版（¥25/150GB）至宇宙版（¥150/1000GB）完整 7 档套餐。对于只需要在 Windows/Mac 电脑和手机上“输账号密码、点一下开关查资料”的非技术用户，飞猫云省去了挑选客户端、配海外 Apple ID 与理解规则集的全部认知负担；但代价是永远无法上软路由，也无法用规则把 TikTok 与香港网页拆开。
- <strong>[隐形人](/reviews/invisible/)（商业第 09 位 · IPLC 仅专属端）</strong>：隐形人标称企业级 IPLC 专线直连与多设备同时在线，月付白银纪元 ¥24/144GB（存旧摘要 100GB 与双优惠码 `yxr888`/`moon80` 差异），同样明确不提供第三方订阅链接。这提示我们：即便底层标称高端 IPLC 专线，在接入形态上依然会因为仅限专属端而限制了高级玩家的规则定制自由度。
- <strong>[速界](/reviews/speedworld/)（商业第 08 位 · AI 导向的双端形态）</strong>：值得特别辨析的是，不少读者误以为速界和飞猫云一样“仅限专属端”，但站内 `brands.json` 与 `compatibility.json` 明确记录：速界（¥25/月 150GB 入门参考，IEPL 专线 + VLESS 协议，8/11 15:39:36 CST 截图）不仅拥有自研端，还<strong>在品牌资料中记载支持第三方订阅导入</strong>，并且资料明确强调 <strong>AI 工具使用场景（同时诚实注明受 IP 与平台风控影响不作永久承诺）</strong>。正是因为同时开放了第三方订阅，AI 重度用户在购买速界后才得以在电脑端配合 Clash Verge Rev / v2rayN 开启 TUN 模式跑终端代理，而不必被困在单薄的专属界面里。
- <strong>[光速云](/reviews/guangsuyun/)（商业第 01 位 · 全栈双端透明样本）</strong> 与 <strong>[小明 Cloud](/reviews/xiaoming-cloud/)（纯第三方开放）</strong>：光速云同时支持自研端与 Clash/Shadowrocket 第三方订阅，配合 7 档全周期结构（¥25/168GB 起、¥99/年 69GB/月、¥147/247GB 一次性、¥680/500GB 定制），并附带 6 张可审计原始截图；而小明 Cloud 则是典型的纯第三方订阅制（`hasProprietaryClient: false`），月付 ¥5/600GB 起步，明确要求用户自备 Clash 或 Shadowrocket（且务必注意其 365 天 ¥20/600G 与 ¥40/2000G 属于全年总流量 `annual_total`）。

---

## 二、五大工程维度深度拆解：自由度、路由器、AI 命令行与安全审计

### 1. 跨平台生态覆盖度与硬件架构兼容性

站内[客户端百科](/clients/)已完整核查覆盖六大操作系统（Windows、macOS、Android、iOS/iPadOS、Linux、OpenWrt）的 <strong>24 款第三方通用客户端</strong>。当您选择开放订阅链接的模式时，您的设备兼容半径会瞬间覆盖整个开源与商店生态：
- <strong>Windows / Linux 桌面与无桌面端</strong>：可自由选择基于 Mihomo 内核的 <strong>Clash Verge Rev</strong>、<strong>FlClash</strong>、<strong>Clash Nyanpasu</strong>（含 clash-rs），多内核兼容的 <strong>v2rayN</strong>（支持 Xray / sing-box / Mihomo），或基于 sing-box 的 <strong>sing-box 官方端</strong>、<strong>Hiddify</strong>、<strong>Karing</strong>。
- <strong>macOS 芯片架构精确匹配</strong>：开源通用端严格区分 <strong>Intel (`x64`)</strong> 与 <strong>Apple Silicon (`arm64`)</strong> 安装包，避免了专属客户端常见“长期只发 Intel 包靠 Rosetta 2 转译导致 CPU 占用飙升或系统网络扩展卡死”的毛病。
- <strong>Android 生态与供应链防骗</strong>：可通过 GitHub 官方渠道获取 <strong>v2rayNG</strong>（Xray 内核）、<strong>FlClash</strong>、<strong>Clash Meta for Android</strong> 与 <strong>Hiddify</strong>（同时须牢记站内安全红线：避开 Google Play 上已被第三方控制的同名 NekoBox，以及留意桌面端 Mihomo Party 的维护/安全观察提示）。
- <strong>iOS / iPadOS 与客厅 Apple TV</strong>：除经典的非大陆区付费工具 <strong>Shadowrocket（小火箭，支持 AnyTLS 等）</strong>、<strong>Stash</strong>、<strong>Quantumult X</strong> 与 <strong>Surge 5</strong> 外，预算有限的开放订阅用户还可合法免费使用非大陆区 App Store 的 <strong>sing-box (SFI)</strong>、<strong>Hiddify</strong>、<strong>Karing</strong>、<strong>Clash Mi</strong> 或 <strong>Streisand</strong>，彻底绕开买断制门槛与盗版破解软件风险。

相比之下，绝大多数仅专属客户端品牌仅发布 Windows、macOS、Android 常规版本，在 Linux 桌面发行版、ARM64 掌机/树莓派以及 tvOS（Apple TV）等平台上普遍处于空白状态。

### 2. OpenWrt 软路由与旁路由部署成本（客厅全屋代理的分水岭）

只要家庭中存在以下任意一项需求——<strong>Apple TV / PS5 / Switch 客厅大屏 4K 流媒体、NAS 后台同步海外媒体元数据、全屋多设备免装客户端接入</strong>——“仅专属客户端”模式就会在物理架构上直接出局。

```
[家庭旁路由 / OpenWrt 主路由透明代理架构]
  电视盒子 / 游戏机 / NAS / 手机
         │ (DHCP 默认网关 / DNS 劫持)
         ▼
  OpenWrt 插件：OpenClash / PassWall2 / Nikki (OpenWrt 24.10+ nftables) / HomeProxy
         │ (定时拉取标准 Clash YAML / sing-box JSON / URI 订阅 URL)
         ▼
  仅支持专属端的品牌（飞猫云/隐形人等）──► 无订阅 URL 可填 ──► 架构直接不可用 ❌
  支持第三方订阅的品牌（光速云/速界/极连云等）──► 自动更新节点与分流规则 ──► 全屋无缝覆盖 ✅
```

在路由器端，<strong>OpenClash</strong>（Mihomo 内核）、<strong>PassWall2</strong>（Xray/sing-box）、<strong>Nikki</strong>（原 MihomoTProxy，明确要求 OpenWrt 24.10+ Firewall4 / nftables 环境）与 <strong>HomeProxy</strong>（ImmortalWrt 现代 sing-box 插件）以及服务器无桌面 Web 面板 <strong>v2rayA</strong>，全都以“订阅 URL + 开源代理内核”为唯一工作范式。使用专属端机场，不仅路由器吃灰，家里的电视盒子和游戏机也只能靠电脑开热点或额外折腾极其脆弱的局域网共享端口来勉强转发，一旦电脑休眠全屋断网。

### 3. AI 命令行（Codex / Claude Code）与研发工具链适配成本

这是近年来程序员与科研人群从专属端大举迁往第三方通用订阅的最直接动因。以浏览器看网页与在终端运行开发工具为例，两者在操作系统网络栈处于完全不同的拦截层面：
- <strong>专属客户端的常见天花板</strong>：多数机场自研端在设计时追求“极简开关”，连接后仅修改操作系统的“HTTP/SOCKS 系统代理设置（Windows Internet Options / macOS Network Proxy）”。浏览器（Chrome/Edge/Safari）会乖乖读取系统代理，但终端里的 <strong>Codex CLI、Claude Code、Git、npm/pip、curl、Go Modules 与 Docker 守护进程</strong>默认无视系统代理，全部直连超时。
- <strong>通用客户端的 TUN 虚拟网卡 + 规则分流解法</strong>：在 Clash Verge Rev、FlClash、v2rayN 或 sing-box 桌面端中，用户拥有完整的 <strong>管理员/Root 级服务模式与 TUN 虚拟网卡开关</strong>，能够直接在操作系统 L3 网络层接管所有命令行与 Docker 子进程流量。更关键的是，借助光速云 MiaoKo 62/70 节点实拍揭示的规律——<strong>香港专线对日常网页延迟最低（20–31ms）但 OpenAI 多呈 `仅APP(HK)` 且 Gemini 失败，新加坡与美西节点则广泛解锁 OpenAI 与 TikTok</strong>——只有通用客户端支持通过自定义规则，把 <code>openai.com / claude.ai / anthropic.com / tiktok.com</code> 静默分流到新加坡或美国，同时把日常学术检索与 GitHub 留在低延迟香港，实现“一处配置、全生态并行”。详情可延展查阅 [AI 办公网络专区](/ai/)。

### 4. 安全审计、隐私信任与黑盒风险

由于代理客户端掌控着用户设备上所有跨国明文 DNS 请求与网络路由表，软件本身的供应链可信度至关重要：
- <strong>开源通用客户端</strong>：如 Clash Verge Rev、FlClash、v2rayN、v2rayNG、sing-box 与 OpenClash 等均在 GitHub 公开源码并采用 GPL-3.0 / AGPL-3.0 等开源协议，版本哈希值与系统权限申请（如 TUN 服务、路由表改写）接受全球安全社区监督；即便 iOS 上的 Shadowrocket 与 Surge 属于闭源商业端，也经历了苹果 App Store 严苛的沙盒签名与 NetworkExtension 权限审查。
- <strong>机场自研专属客户端</strong>：绝大多数采用跨平台框架加内置核心闭源打包，从第三方独立网站直接下载安装。普通用户既无法核查其内部究竟打包了哪个历史版本的代理内核（是否存在已知内存或权限漏洞），也难以审计软件是否在后台上报设备特征码、强改系统 DNS 或捆绑额外常驻进程。

### 5. 多机场热备容灾与更换服务商的沉没迁移成本

没有任何一家机场能够承诺“单线路全年零故障”，因此成熟消费者的标配往往是“1 家月付主力 + 1 份不限时流量包做备份”（例如光速云 ¥25/168GB 月付搭配 ¥147/247GB 一次性包，或无忧链接 ¥108/100GB 一次性包）。
- 在 <strong>第三方通用客户端</strong> 下，两家机场的订阅链接可以同时躺在 Clash Verge Rev 或 Shadowrocket 里，您自己写好的一套防 IPv6 泄漏配置、AI 固定新加坡节点规则与公司内网白名单规则完全保留，遇到主力故障时切换备用只需点一下鼠标。
- 而在 <strong>专属客户端</strong> 下，您买两家专属端就得在电脑和手机上装两个不同的 App。由于同一个操作系统在同一时刻只能激活一套系统代理或 VPN 虚拟网卡接口，两个专属端不仅无法按域名联合分流，还会频繁互相抢占系统代理端口导致断网。

---

## 三、交互兼容自查：即刻核对您的设备与目标品牌

在最终拍板下单前，请先使用下方直接挂载 `brands.json`、`clients.json` 与 `compatibility.json` 的实时兼容性工具，依次选定您的<strong>操作系统、目标机场与预期协议</strong>，确认不存在“买完才发现不支持导入”的硬冲突：

<ToolClientCompatibility />

---

## 四、选型决策矩阵与两类人群实操 SOP

归根结底，专属客户端与第三方通用订阅并非绝对的“高低贵贱”，而是服务于两类完全不同技术投入意愿的人群。请对照下列标准直接对号入座：

### 场景 A：什么人适合“专属客户端模式”（如飞猫云、隐形人等）？
1. <strong>零配置诉求的纯浏览/轻办公人群</strong>：只想在 Windows/Mac 笔记本或安卓手机上查资料、看常规视频，不愿花费 15 分钟学习订阅 URL、节点测速、Fake-IP DNS 或 TUN 模式概念。
2. <strong>卡在 iOS 海外账号与付费门槛的新手</strong>：实在不想折腾注册非大陆区 Apple ID 或购买 App Store 工具，优先寻求服务商自带分发指导的极简入口（例如预算敏感且仅需轻量月均 50GB 查资料的学生群体，可对比飞猫云 ¥84/年学生版，同时注意其不开放第三方订阅的硬边界）。
3. <strong>无软路由、无多机场聚合、无终端 CLI 需求</strong>：不需要在 OpenWrt 路由器、Apple TV 或终端命令行下进行精细规则分流。

### 场景 B：什么人必须坚持“开放第三方通用订阅模式”（如光速云、极连云、速界、光年梯、小明 Cloud 等）？
1. <strong>需要精确分流流媒体与 AI 的多平台用户</strong>：需要把日常谷歌检索放在香港低延迟专线，把 OpenAI / Claude / Gemini 定点指去新加坡或美西（避开香港 `仅APP(HK)`），把 TikTok 单独指去美日节点，并把 YouTube 避开已知送中编号。
2. <strong>软件工程师、科研人员与 Terminal/CLI 高频使用者</strong>：每天依赖 Codex CLI、Claude Code、Git、Docker、Python/Node 包管理器的研发人员，必须使用具备管理员 <strong>TUN 模式</strong>的通用桌面客户端。
3. <strong>客厅家庭大屏与全屋路由器玩家</strong>：使用 OpenWrt（OpenClash / PassWall2 / Nikki / HomeProxy）、Apple TV（Stash / Surge）或 Linux 无桌面服务器（v2rayA / sing-box）的家庭与工作室网络管理员。
4. <strong>坚持“低沉没成本 + 双线热备”的理性消费者</strong>：习惯用月付试错、不愿被单一厂商客户端锁死、希望随时能在同一款开源软件内无缝挂载第二家一次性备用流量包作为容灾兜底。

<FaqAccordion :items="[
  { q: '站内 33 家品牌中，哪些明确属于“仅专属客户端（不提供第三方订阅链接）”，哪些属于“双端或第三方开放”？', a: '根据机场塔 brands.json 与 compatibility.json 核验档案，飞猫云（#03）、隐形人（#09）、Firefly、灵猫网络、SOGO云、闪跃与全球云共 7 家明确标注仅提供专属客户端（supportsThirdPartySub 为 false）。光速云（#01）、大佬云（#05）、极连云（#07）、速界（#08）、光年梯（#12）等 11 家提供自研端加第三方订阅双支持，小明 Cloud 与可信云仅走第三方客户端；快狸（#13）限定 Clash 与 Shadowrocket 仅限一次性订阅；其余暮光加速、微风网络、星岛梦、U1S1、唯兔云、无忧链接、二猫云、一翻云及 4 家历史归档因未明确政策而保留 unknown/null。' },
  { q: '速界（#08）与飞猫云（#03）同样有自研专属客户端，两者的兼容边界有什么核心区别？', a: '飞猫云在 brands.json 中明确标注不支持第三方订阅（supportsThirdPartySub 为 false），用户只能下载其专属端登录使用，适合不愿折腾配置的零基础新手或看重其 ¥84/年学生版的用户；而速界（¥25/月 150GB，IEPL+VLESS，资料明确强调 AI 工具场景）在 compatibility.json 中属于“双端支持”形态（proprietaryClient 为 supported，且 clashVergeRev/shadowrocket/v2rayN 标为 vendor_reported_supported），可兼顾专属端上手便利与第三方客户端的规则分流能力（实际导入仍需以订阅下发格式为准）。' },
  { q: '为什么使用 Codex CLI、Claude Code、Git 或 Docker 的开发者，通常无法忍受“仅专属客户端”模式？', a: '因为绝大多数机场自研专属客户端仅围绕浏览器“系统代理（HTTP/SOCKS）”设计，缺乏成熟的管理员级 L3 虚拟网卡 TUN 模式、精细域名分流规则与本地环回端口可控性。开发者终端里的 CLI 工具、Python/Node SDK 与容器守护进程默认不走系统代理，在开放订阅模式配合 Clash Verge Rev、FlClash、v2rayN 或 sing-box（SFA/SFM）时，可一键开启 TUN 全局接管并把香港日常检索与新加坡/美西 AI 请求精准分流，而专属端通常难以做到这一点。' },
  { q: '家里想在 OpenWrt 软路由或无桌面 Linux 服务器上实现全屋科学分流，专属客户端品牌能用吗？', a: '几乎全部无法使用。OpenWrt 生态的 OpenClash、PassWall2、Nikki（需 OpenWrt 24.10+）与 HomeProxy，以及 Linux 无桌面 Web 管理端 v2rayA 或 sing-box CLI，全部依赖标准 Clash YAML、sing-box JSON 或通用 URI 订阅链接拉取节点配置。购买飞猫云、隐形人、Firefly 等不支持第三方订阅的品牌后，无法把账号密码登录逻辑塞进路由器插件里。' },
  { q: 'iOS 用户如果不想注册非大陆区 Apple ID 或花钱买 Shadowrocket（小火箭），选第三方订阅还有出路吗？', a: '并非只有付费一条路，但仍需拥有合规的非大陆区 Apple ID 从官方 App Store 下载客户端。站内客户端百科核实了多款非大陆区免费起步替代品，例如 sing-box 官方端（SFI）、Hiddify、Karing、Clash Mi 与 Streisand，它们均可直接导入开放订阅链接且无须购买破解版软件；只有完全无法处理海外区 Apple ID 的纯新手，才需要重点考虑飞猫云等提供自有分发包或专属登录形态的方案。' },
  { q: '为什么说支持第三方通用订阅的品牌，长期迁移容灾与安全性比闭源专属端更有优势？', a: '第一是热切换容灾成本低：在 Clash Verge Rev 或 Shadowrocket 内，您可以同时导入光速云等主力月付订阅和一档一次性不限时流量包（如光速云 ¥147/247GB），遇到单线波动时一秒切换规则或节点，换机场时只需替换订阅 URL 而不必重学新软件、重写分流规则；第二是供应链透明度：开源客户端源码与发布校验在 GitHub 公开可审，而闭源专属端内部内核版本、DNS 行为与遥测权限对普通用户而言属于黑盒。' }
]" />
