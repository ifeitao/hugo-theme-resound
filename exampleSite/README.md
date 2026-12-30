# Resound 主题示例站点

这是 Resound Hugo 主题的示例站点，覆盖主题当前的主要功能与组件。所有页面都由主题自身渲染，可作为配置与自定义的参考。

在线演示：<https://hugo-theme-resound.netlify.app/>

## 📁 目录结构

```
exampleSite/
├── content/
│   ├── posts/                  # 中文示例文章
│   │   ├── welcome.md          # 主题功能总览与快速开始
│   │   ├── hugo-guide.md       # Hugo 入门与主题配置
│   │   ├── markdown-guide.md   # Markdown 语法与扩展
│   │   ├── math-example.md     # MathJax 数学公式
│   │   ├── mermaid-example.md  # Mermaid 图表
│   │   ├── slide-demo.md       # Reveal.js 幻灯片
│   │   └── coffee-guide.md     # 长篇生活类文章排版
│   ├── docs/                   # 中文字档：短代码、组件、配色对比
│   ├── gallery/                # 图片画廊与灯箱
│   ├── en/                     # 英文内容（文章、文档、画廊与页面）
│   ├── about.md                # 关于页面
│   ├── archive.md              # 归档页面
│   ├── featured.md             # 精选页面
│   └── search.md               # 独立搜索页
├── themes/resound -> ../..     # 指向仓库根目录的符号链接
└── hugo.toml                   # 示例站点配置
```

## 🚀 快速开始

### 前置要求

- Hugo >= 0.172.0
- [Dart Sass](https://sass-lang.com/dart-sass/)（主题使用 `css.Sass`，需要 `sass` 在 PATH 中）

### 本地预览

```bash
cd exampleSite
hugo server -D
```

`exampleSite/themes/resound` 是指向仓库根目录的符号链接，因此会直接构建当前 checkout，而不是某个已发布的模块版本。

- 中文站点：<http://localhost:1313/>
- 英文站点：<http://localhost:1313/en/>

### 构建站点

```bash
cd exampleSite
hugo --gc --minify
```

输出位于 `exampleSite/public/`。

## 🌍 多语言支持

示例站点支持主题内置的中文、英文与日文三种语言：

- **中文站点**：`/`
- **英文站点**：`/en/`
- **日文站点**：`/ja/`

侧边栏的“个性化”面板可以在页面内切换语言、配色与字体；同一篇文章、文档或画廊页会在对应语言之间互相链接，并输出 `hreflang`。

## 📝 示例内容

### 入门与总览

- **欢迎使用 Resound 主题** (`welcome.md`) - 当前功能总览、安装与配置示例
- **Hugo 静态站点生成器入门** (`hugo-guide.md`) - Hugo 基础、主题配置、内置短代码与部署
- **Markdown 语法完整指南** (`markdown-guide.md`) - 常用 Markdown / GFM 语法与主题扩展

### 功能演示

- **数学公式示例** (`math-example.md`) - MathJax 4 渲染
- **Mermaid 图表示例** (`mermaid-example.md`) - 流程图、时序图、甘特图等
- **幻灯片演示** (`slide-demo.md`) - Reveal.js 幻灯片布局
- **咖啡品鉴指南** (`coffee-guide.md`) - 长篇非技术文章的排版

### 文档与组件

- **`/docs/shortcodes/`** - 提示框、图片、视频 facade、代码块、公式、Mermaid、Wiki 链接
- **`/docs/components/`** - 提示框、长代码块工具栏、任务列表、表格与脚注、FAQ / HowTo 结构化数据
- **`/docs/palettes/`** - 七套内置配色的日间 / 夜间色板并排对比
- **`/gallery/`** - 图片画廊、灯箱、键盘切换与缩放

英文与日文站点提供对应的 `/en/docs/`、`/ja/docs/` 与 `/en/gallery/`、`/ja/gallery/` 页面。

## ✨ 功能清单

- 七套命名配色与明暗模式，侧边栏即时切换
- 侧边栏左右位置、多级导航、友情链接与 RSS
- 全局搜索弹层（`⌘K` / `Ctrl+K`）与独立搜索页，支持拼音、筛选与高亮
- 归档、精选、分类与标签页
- 文章目录、系列导航、上一篇 / 下一篇、阅读进度与阅读信息
- 幻灯片、MathJax、Mermaid、提示框、Wiki 链接与代码块工具栏
- AVIF / WebP 响应式图片、LQIP 占位与画廊灯箱
- 视频点击加载 facade、评论系统与隐私友好统计
- RSS、JSON Feed、`llms.txt`、JSON-LD 与自动 OG 分享图
- 跟随配色的 404 小游戏、移动端底部导航与打印样式

## 🎨 自定义

编辑 `hugo.toml` 可自定义站点配置：

```toml
[params]
  slogan = '你的网站标语'
  author = '你的名字'
  palette = 'resound'          # resound / inkandcoin / moss / eink / ocean / forest / violet
  sidebar_position = 'right'   # right / left
  logo = '/logo.png'
```

### 启用文章级功能

在文章的 front matter 中启用：

```yaml
---
toc: true         # 目录
mathjax: true     # 数学公式
mermaid: true     # Mermaid 图表
layout: "slide"   # 幻灯片布局
---
```

## 🔗 相关链接

- [Resound 主题仓库](https://github.com/ifeitao/hugo-theme-resound)
- [Hugo 官方文档](https://gohugo.io/documentation/)
- [Reveal.js 文档](https://revealjs.com/)
- [MathJax 文档](https://www.mathjax.org/)
- [Mermaid 文档](https://mermaid.js.org/)

## 📄 许可证

MIT License

---

**Resound - Make Your Content Resound**
