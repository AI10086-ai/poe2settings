# CHANGELOG — poe2settings.com

本站全部版本变更记录（最新在上）。规则见 `AGENTS.md` 的「版本管理规范」：
生产分支 `master`、一个主题一个提交、每次改动同步更新本文件、里程碑打 git 标签。

## 未发布（进行中）

### 2026-12-30 AdSense 整改 B1 作者署名落地
- About 页新增作者介绍（笔名 Colefinn，老板 2026-12-30 定），保留原有内容。
- 22 篇现行指南标题下加署名行「By Colefinn · Updated December 30, 2026 · Reviewed against PoE2 1.0.1」（日期与各页 dateModified 一致），JSON-LD author 同步为 Colefinn（Person）。
- 历史补丁页未加署名；未动 ads.txt / AdSense 代码 / 设置结论。

### 2026-12-30 AdSense 整改 A6 薄指南扩写
- driver-settings / competitive-settings / best-endgame-settings 三篇各扩约 450–500 词（每游戏配置与驱动更新流程、可见性与验证方法、瓶颈诊断与组队缩放等可核实内容），无新增跑分数字、无实测口吻，补相关内链。
- 三篇 dateModified 同步 2026-12-30。

### 2026-12-30 AdSense 整改 A1/A3/A4/A5（第 4 次拒绝后）
- A1 首页内链补强：controls / gsync-freesync / windows-11-optimization / performance-graph-guide 四篇扩写指南加首页语境链接（dx12 原有）。
- A3 /guides/ 标题计数 38 → 27，与正文/实际链接一致，页脚更新日期同步。
- A5 版本口径统一 1.0.1 去 hotfix 编号：首页横幅、指南标题/meta/JSON-LD 的当前版本表述 1.0.0 → 1.0.1；历史补丁页与历史性说明保留。
- A4 本次实际改动页的 JSON-LD dateModified 同步为 2026-12-30；未改动页日期不动，不造假。
- sitemap 本次改动页 lastmod 更新。未动 ads.txt / AdSense 代码 / 设置结论。

### 2026-12-28 版本表述更新至 1.0.1 Hotfix 5
- 首页横幅「now on 1.0.0c」更新为 1.0.1 Hotfix 5（中英同步），Exiles HQ 导流卡「Best settings for 1.0.0c」更新为 1.0.1。
- 只改当前版本表述，不动设置结论；卡顿/loot 两篇历史性 1.0.0c 说明保留。

### 2026-12-21 1.0.0c 口径清理
- 首页过期开服横幅更新为 1.0 已上线 / 1.0.0c / Conquerors of Wraeclast（中英同步），Exiles HQ 入口文案更新。
- 13 个指南页 1.0 语境错联赛名（Return of the Ancients / Runes of Aldur）改为 Conquerors of Wraeclast 或中性 1.0 表述；0.5.0b 历史页保留原样。
- loot-filter 页加 1.0.0c 通货改名注（Crimson Copper/Leather/Silver → Sanguar Resin/Thread/Oil）；stuttering 页加 1.0.0c Hotfix 3 纹理卸载修复注。
- sitemap.xml 本次改动页（含 5 篇扩写）lastmod 更新为 2026-12-21。

### 2026-12-21 薄指南扩写（AdSense 重审前预审跟进）
- 背景：12 月 18 日预审发现 5 篇指南正文偏薄（controls/gsync/windows-11/dx12-vs-vulkan/performance-graph），赶在 12 月 25 日重审判断前扩写并留重新抓取时间。
- 五篇正文扩至 1,245–1,422 词（article 口径）：只加可核实内容（选项含义、取舍逻辑、常见误区、排查步骤），无新增跑分/FPS 数字、无实测口吻；每篇补相关指南内链至 8–12 条（无后缀风格）。
- 修正 controls 页拼写 "flaks"→"flasks"；五篇正文更新日期统一为 Updated December 2026 for 1.0.0，schema dateModified 统一 2026-12-21。
- 顺带清除 windows 页残留无出处数字与 "tested systems"、performance-graph 页 "Benchmark" 标题等旧口径；禁用词 grep 五文件 0 命中，内链全量解析 0 坏链，HTML 标签配平通过。
- 未动 ads.txt、_redirects、sitemap 与其他页面。

### 2026-12-11 全面整改（续七，验收）
- 验收自查：T1 原 grep + 变体（We've tested/frame-time measurements/benchmarked/stress tests/were tested/community-tested）在全部 HTML 中 0 命中（frame-time 技术用法保留 30 处）；旧 16 slug 站内残留引用 0；sitemap 34 条全部对应真实文件；站内链接全量解析 0 坏链；HTML 标签配平抽查通过（index.html datalist option 为 HTML5 合法省略闭合）；adsense meta 与页脚 Terms 覆盖全站（404 除外）。contact 页两处"you tested on"改为中性表述使 grep 归零。

### 2026-12-11 全面整改（续六，收尾整合）
- P0-1 整合：新增 _redirects，旧 16 个 GPU/设备 URL（含 .html 形式共 32 条）301 到对应合并指南；删除旧 16 个 HTML；guides/index 与首页卡片换为 5 张档位卡（指南总数 38→27，含 i18n）；首页 GPU 搜索映射改指向合并页；性能指南/1.0 指南/endgame 指南内链更新；sitemap 按实际文件重建（34 条：首页+/guides/+5 政策页含新增 /terms+27 指南，/guides 带尾斜杠与 canonical 一致，lastmod 统一 2026-12-11，归档页降优先级）。

### 2026-12-11 全面整改（续五）
- P0-1 方案 A 合并 GPU 页：16 个单薄同质化 GPU/设备页（正文 440–731 词）合并为 5 篇深度指南（正文 1,339–1,751 词）：budget-gpu（GTX 1060/1660、RTX 3050）、mainstream-gpu（RTX 3070/4060、RX 7600）、high-end-gpu（RTX 3060 12GB/3080/4070/4080/4090）、amd-radeon（RX 6800 XT/7800 XT/7900 XTX）、steam-deck-mac。旧页无来源 FPS 图表数字一律删除，设置表保留并给取舍理由，口径为官方机制+社区反馈。

### 2026-12-11 全面整改（续四）
- P0-3 版本号清理：非 GPU 指南 title/meta/OG/Twitter/JSON-LD/正文当前口径由 0.5.0/0.5.5f 更新为 1.0.0（历史语境如"0.5.0 更新引入"保留）；性能指南导语/章节改 1.0.0 框架，删除"stress tests/actual measurements/48 小时内重测"等实测与过期承诺，数据标注 0.5.0 时期社区报告来源；beginner-builds 标注原型源于 0.5.x、已对照 1.0.0 补丁说明复核及被动树重做 caveat；dx12 数据标注来源时期；首页 §02/§06/§08/§09/§10 版本措辞更新（生成器仅改标签未动逻辑，§02 配置实质未动），删除"1.0 重做后重新评估"过时提示；hotfix 与 forbidden-rites 两篇归档页加 Archive 说明横幅；全站 Community-Tested 改 Community-Sourced、Benchmark 标题改 Comparison 类表述；disclaimer 更新日期改为 December 2026。

### 2026-12-11 全面整改（续三）
- P1 合规页面：新增 /terms（989 词：使用条款、非 GGG 官方关联、配置修改风险自负、知识产权、联系方式）；privacy 重写——删除"纯客户端不向第三方发送数据"错误表述与未使用的 Google Analytics 段落，准确披露 AdSense Cookie 及 Google 广告设置/隐私政策链接（线上确认无 Cloudflare Analytics beacon，不声称使用任何分析工具），Last updated 更新为 December 2026；contact 扩充至 739 词（配置纠错/投稿/商务广告/版权 DMCA 分类、3–5 工作日回复预期、勿发敏感信息提醒）。

### 2026-12-11 全面整改（续二）
- P0-2 诚实口径：删除性能指南 "We've tested…frame-time measurements" 夸大实测声明（T1 grep 口径外漏网，全站唯一残留），改为官方机制+社区反馈+无硬件实验室的如实表述，与 About 一致；1.0 指南删除"开服后发布实测 per-GPU 指南"承诺，改为指向按档位合并的 GPU 指南；首页 Hero 无来源 "15-30% Potential FPS Gain" 统计改为 "27 In-depth Guides"；指南卡片 "Benchmark" 徽章改 "Comparison"（zh 实测→对比）。

### 2026-12-11 全面整改（续）
- P0-4 首页空壳交互：Hero 按钮 "Watch Optimization Guide"（无视频）改 "View Settings Guide" 并换滑杆图标；社区投稿表单由"复制剪贴板假装提交"改为真实 mailto 投稿（预填主题/正文发往 contact@poe2settings.com，附审核说明，按钮改 "Email My Config"）；删除 i18n desc-community 与静态 HTML 重复渲染的免责声明（保留一处）；移除无用 community-share-text 键。中英 i18n 同步，JS 语法校验通过。

### 2026-12-11 全面整改（AdSense 拒审专项，站长批准全量执行）
- 背景：站长转交新一轮整改任务书并批准全部执行（含 GPU 页合并方案 A）。核查结论：任务书绝大部分属实；空 img、9 个空链接两条不属实；GPU 页正文实测 440–731 词（任务书低估）；线上无 Cloudflare Analytics beacon。
- P2 技术修复：全站 head 补 google-adsense-account meta（404 除外）；页脚统一加 Terms 链接（首页含 i18n footer-terms）；指南 All Guides 链接 /#guides 改 /guides/；guides/index canonical 改带尾斜杠与实际服务一致；语言切换补 -moz-appearance:none 防 Firefox 双箭头。

### 2026-12-10（二）AdSense 整改任务书无争议三项（T1 / T8 页脚 / T6）
- 背景：站长转交第三方《poe2settings.com 整改任务书（AdSense 过审）》（检查日期 2026-12-10），经复核后先行执行其中无争议、不依赖站长补充信息的三项；删数字（T2）、精简指南（T3）、生成器核实（T4）等需站长拍板的项目未动，任何数字、表格、页面均未删除。
- T1 清除"真实测试"类不实措辞：按任务书 grep 口径全站命中 27 处（首页正文与中英 i18n、guides/index、beginner-builds、best-endgame-settings、dx12-vs-vulkan、gtx-1660 / rx-7800xt / rx-7900xtx 三篇 GPU 指南），逐处替换——"Real benchmark data / our real benchmark data" 改为社区报告口径并注明非本站实测；"based on our timed zone-transition tests" 改为 "community reports suggest"（原 ~25% 数字按要求保留未动）；"battle-tested" 改 "community-sourced"；首页统计卡 "Patch Verified" 改为 "Reviewed for patch 1.0.0"；"validated on patch 0.5.5f" 改 "reviewed against patch 0.5.5f notes"；"League-start verified" legend 项及其 i18n 键整条删除；GPU 指南模板句 "These values are tested on..." 改 "Community-sourced settings for..."；其余 "tested on" 改中性说法。i18n zh 条目同步去除实测含义。验收：任务书 grep 在全部 *.html 中 0 命中，index.html 内嵌 JS 语法校验通过。
- T8 页脚补 Contact：首页页脚此前无任何 Contact 链接（指南页页脚已有），新增 /contact 链接（href 与样式与指南页一致），并新增 i18n 键 footer-contact（en "Contact" / zh "联系我们"）；页脚其他内容未动。
- T6 pages.dev 跳转：新增 functions/_middleware.js——主机名为 poe2settings.pages.dev 时 301 跳转到 poe2settings.com 的相同路径，预览部署子域名不受影响，其余请求放行。部署后需按任务书验证 curl -I https://poe2settings.pages.dev/guides/ 返回 301。

### 2026-12-10 PoE2 1.0 内容更新（官方 1.0.0 补丁说明已发布）
- 背景：GGG 于 2026-12-08 发布官方 1.0.0 补丁说明，1.0 于 12 月 11 日 11:00 PST（北京时间 12 月 12 日 03:00）上线；Forbidden Rites 联赛已于 12 月 7 日结束。本轮把 1.0 指南页与首页版本口径更新到补丁说明口径。
- 1.0 指南页（guides/poe2-1-0-full-release-december）：标题/meta/OG/Twitter/JSON-LD 更新为 Shadow & Duelist、Acts 5–6、Conquerors League 口径，dateModified 改为 2026-12-10；导语与 TL;DR 按定稿更新（加入预下载时间与约 150 GB 体积，移除已结束的 Forbidden Rites 活动句）；"What's Confirmed" 整节按补丁说明重写（上线与停服预下载时间、双职业双升华、Atlas 满点 75 点与巅峰 Boss 奖励 6→3 点、63 个新珠宝孔、Duelist 140 / Shadow 166 个新天赋、辅助宝石 80+ / 技能宝石 50+、120+ 新底材、DLSS 4.5 / FSR 4.1 / XeSS 3.0 / XeLL、原生 Mac 客户端）；如实标注 Master at Arms 升华树未写入官方补丁说明、细节待 GGG 补全；「24 区域、18 Boss」与「约 150 GB」按出处标注为 GGG 上线 FAQ；备战清单 §3 改为约 150 GB 完整安装口径、§5 改为补丁说明已发布口径；结尾 Forbidden Rites 一节改为活动已结束、角色已迁移的如实表述；TL;DR 后新增 Exiles HQ（tools.poe2settings.com）上线中心导流框。「Should Your Hardware Bother?」FPS 区间未动（仍为抢先体验外推，待 1.0 实测）。
- 首页（index.html）：仅标签类更新——title/meta/keywords/OG/Twitter 中的 0.5.5f / Forbidden Rites 改为 1.0.0 Full Release；hero 徽章、标题行、补丁提示改为 1.0.0 口径（中英 i18n 同步）；Patch Verified 数据块改为 1.0.0；三处配置规格 Storage 由 100 GB 改为 150 GB；i18n footer-updated 改为 2026 年 12 月；hero 区下方新增 Exiles HQ 导流条。正文论断（§02 配置建议、§06 builds、§08 生成器说明）本轮未动，留待 1.0 口径专项更新。
- sitemap.xml：首页与 1.0 指南页 lastmod 更新为 2026-12-10。
- 收尾对齐：指南页 H1 与新标题统一；首页 og:description 的 0.5.5 口径改为 1.0.0。

### 2026-11-30 视觉丰富化整改（AdSense 第三轮）
- 背景：两次审核被拒（官方仅给「符合 AdSense 计划政策」模板原因）。实查确认文字内容已经过多轮优化，但全站 0 张图片、指南跑分只有加粗文字、无图表，观感像批量文字页。
- 计划：全站指南配插画头图；GPU 指南跑分改为柱状图、设置列表改为对照表；发布联系页（contact.html 已备好但从未上线）；全站页脚补 Contact 链接；sitemap 补 /contact。
- 版本管理：本轮起启用本 CHANGELOG 与 `AGENTS.md` 版本规范；整改前生产状态标记为标签 `v1.0`。

## v1.0 — 2026-11-24（标签 v1.0，基线）

### AdSense 整改第二轮（commit c96a31b）
- 独立复核后，关闭剩余无出处claim：逐页复查首页与指南的性能表述。

### AdSense 整改第一轮（commit 78ea8b0，明细：adsense-fix-changelog-2026-11-24.md）
- 首页定点整改 A1–A6：移除无出处的精确性能数字（Reflex 18ms、GI 4–5ms 等）与绝对化表述，改为社区口径定性描述，中英文 i18n 同步。
- 全站 38 篇指南排查：修改 33 篇（精确毫秒/百分比数字改定性、"proven" 改 "community-tested"），5 篇确认无问题。
- 保留：首页 Community-Reported Gains 区块三组数字（带社区数据免责声明）。

## 2026-11-20（commits 84d1829…07cd9d2）
- 内容可信度：纠正升华职业事实、新增配置验证说明、社区数据明确标注。
- 内容统一到 0.5.5f；刷新 Steam Deck 页；新增 Mac 指南与 404 页；Mac 指南补 AdSense 验证代码。
- 性能/SEO：Tailwind CDN 改预编译 CSS（assets/tailwind.css）；清理 URL；新增 OG 图与 favicon；/guides 链接统一尾斜杠避免 308 跳转。
- i18n：配置验证提示本地化。

## 2026-11-12（PR #2，commit 07de81c）
- 全站页面加入 Google AdSense 验证代码（ca-pub-6770389873940717）。

## 2026-09-10（commit 0a67fc6 等）
- 新增 0.5.5 Forbidden Rites 活动指南与 1.0 正式版（12 月 11 日）指南；首页与 sitemap 更新到 0.5.5。
- 项目规范文档（CLAUDE.md / AGENTS.md 合规指南）与推广文案入库。

## 2026-08-31（commit e2da3dc）
- 新增正式 robots.txt 并引用 sitemap（修复 Cloudflare 托管内容把首页 HTML 附加到 robots 的问题）。

## 2026-07-15（commit d61dfff）
- 新增 ads.txt（AdSense 卖家验证）。

## 2026-06-02（commits 613526f、bc895c8）
- SEO 大改：新增 21 篇指南（共 30 篇），sitemap 全量更新。
- 再增 5 篇：驱动设置、键位、G-Sync/FreeSync、Win11 优化、性能图表。

## 2026-05-19 ~ 2026-05-29（commits fa083e6…0c4eac7）
- 站点上线：PoE2 配置生成器 + SEO 内容 + 首批 GPU 指南；wrangler.jsonc（Cloudflare Pages 静态托管）。
- 0.5.0 上线更新：卡顿修复指南、上线日头图、sitemap 清理；内部链接去 .html 后缀（修复 Search Console 重定向警告）。
- 新增 GPU 搜索框、社区配置、Steam Deck 指南、DX12 vs Vulkan 对比。

## 2026-05-13（commits 580716a、fd6e51e）
- 仓库初始化；Cloudflare Workers 配置。
