# CHANGELOG — poe2settings.com

本站全部版本变更记录（最新在上）。规则见 `AGENTS.md` 的「版本管理规范」：
生产分支 `master`、一个主题一个提交、每次改动同步更新本文件、里程碑打 git 标签。

## 未发布（进行中）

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
