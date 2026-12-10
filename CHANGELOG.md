# CHANGELOG — poe2settings.com

本站全部版本变更记录（最新在上）。规则见 `AGENTS.md` 的「版本管理规范」：
生产分支 `master`、一个主题一个提交、每次改动同步更新本文件、里程碑打 git 标签。

## 未发布（进行中）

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
