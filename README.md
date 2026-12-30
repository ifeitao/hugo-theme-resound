# Resound - Hugo Theme

> **Make Your Content Resound** - 让你的内容产生回响

[English](README_en.md)

一个优雅、功能丰富的 Hugo 博客主题：七套配色、明暗模式、站内搜索、画廊、幻灯片、多语言，以及完整的 SEO / GEO 输出。

[![Hugo](https://img.shields.io/badge/Hugo-%5E0.172.0-ff4088?style=flat-square&logo=hugo)](https://gohugo.io/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)
[![Demo](https://img.shields.io/badge/Demo-Live-success?style=flat-square)](https://hugo-theme-resound.netlify.app/)

## 在线演示

- **演示站点**：<https://hugo-theme-resound.netlify.app/>
- **组件文档**：[/docs/](https://hugo-theme-resound.netlify.app/docs/) · [短代码](https://hugo-theme-resound.netlify.app/docs/shortcodes/) · [配色对比](https://hugo-theme-resound.netlify.app/docs/palettes/)
- **部署状态**：[![Netlify Status](https://api.netlify.com/api/v1/badges/03f43471-68d3-4eb0-9eae-861dff7a3bcc/deploy-status)](https://app.netlify.com/projects/hugo-theme-resound/deploys)

## 特性

- 七套配色（`resound`、`inkandcoin`、`moss`、`eink`、`ocean`、`forest`、`violet`）与明暗模式，可在侧边栏即时切换
- 侧边栏左右位置、可折叠个性化面板、目录、归档 / 精选 / 分类 / 标签与阅读进度
- 全局搜索弹层（`⌘K` / `Ctrl+K`）与独立搜索页，支持拼音、多关键词、筛选与高亮
- 文章增强：MathJax 4、Mermaid、幻灯片模式、代码块工具栏、提示框、Wiki 链接与视频点击加载
- 图片优化：AVIF / WebP 响应式图片、LQIP 占位，以及带灯箱与缩放的画廊
- 多语言界面（中文 / 英文 / 日文）、按需切换字体与打印样式
- 评论系统（Giscus / Utterances / Waline）与隐私友好统计
- RSS 2.0、JSON Feed 1.1、`llms.txt`、JSON-LD、sitemap 与自动 OG 分享图
- 移动端底部导航、回到顶部、无障碍支持与 404 小游戏
- 可选的[文章修订历史](tools/README.md)工具

## 快速开始

需要 **Hugo >= 0.172.0** 与 [Dart Sass](https://sass-lang.com/dart-sass/)（`sass` 需在 PATH 中）。

```bash
hugo new site my-blog
cd my-blog
git init
git submodule add https://github.com/ifeitao/hugo-theme-resound.git themes/resound
cp themes/resound/hugo.toml hugo.toml
hugo server -D
```

至少设置 `baseURL`、`title` 和 `theme = 'resound'`。主题自带完整的默认配置，所有可用参数都在 [`hugo.toml`](hugo.toml) 内按注释说明；示例配置见 [`exampleSite/hugo.toml`](exampleSite/hugo.toml)。

归档、精选、搜索页分别使用 `layout: archive`、`layout: featured`、`layout: search`，可直接参考 [`exampleSite/content`](exampleSite/content) 中的对应文件。文章的 `toc`、`series`、`mathjax`、`mermaid`、`featured`、`noindex`、`layout`、`revisions` 等 front matter 同样可在示例中找到用法。

> 若自行编写配置，请保留 `[markup.highlight] noClasses = false`，否则 Hugo 的行内代码高亮颜色会覆盖主题配色。

## 配置与文档

- [`hugo.toml`](hugo.toml)：完整默认配置与参数注释（配色、字体、评论、统计、代码块、搜索、SEO 等）
- [`tools/config-builder.html`](tools/config-builder.html)：浏览器直接打开的可视化配置生成器
- [`exampleSite/content/docs/`](exampleSite/content/docs/)：短代码、组件样式与配色对比
- [`exampleSite/`](exampleSite)：完整三语示例站点（中文 / English / 日本語）
- [`tools/README.md`](tools/README.md)：文章修订工具 `revise` 的安装与用法

## 开发与测试

```bash
npm ci
npx playwright install chromium
npm test              # Playwright + axe 冒烟 / 视觉 / 无障碍测试
npm run check:site    # 构建并校验内部链接、HTML、JSON-LD 与 XML
npm run check:links   # 外部链接巡检
npm run lighthouse    # Lighthouse CI 性能预算
```

## 部署

仓库自带 [`netlify.toml`](netlify.toml) 与 [GitHub Pages workflow](.github/workflows/demo.yml)，用于构建 `exampleSite`。部署到其他平台时，准备 Hugo >= 0.172.0 与 Dart Sass 即可。

## 许可

[MIT](LICENSE) © ifeitao
