---
title: "欢迎使用 Resound 主题"
date: 2026-12-15T10:00:00+08:00
categories: ["教程"]
tags: ["Hugo", "Resound", "开始"]
toc: true
url: "/posts/welcome/"
---

欢迎使用 Resound - 一个让你的内容产生回响的 Hugo 博客主题！

<!--more-->

这个示例站点由 Resound 自身渲染，展示了主题当前的主要功能与组件。除了下面的文章，还可以直接打开 [文档](/docs/)、[图片画廊](/gallery/) 和 [配色对比](/docs/palettes/) 页面。

## 主题特色

### 配色与阅读

- **七套命名配色** - `resound`、`inkandcoin`、`moss`、`eink`、`ocean`、`forest`、`violet`，每套都包含日间与夜间版本
- **明暗模式** - 跟随系统，也可在侧边栏手动切换；首屏前应用，避免闪烁
- **字体按需切换** - 默认使用系统字体（零网络请求），支持霞鹜文楷、思源宋体、霞鹜新晰黑、得意黑与 JetBrains Mono
- **阅读体验** - 阅读时长与字数、文章目录、系列导航、上一篇 / 下一篇、阅读进度条与打印样式

### 导航与搜索

- **侧边栏** - 支持左侧或右侧、多级菜单、友情链接、返回顶部；配色、字体与语言收进可折叠的个性化面板
- **站内搜索** - 全局搜索弹层（`⌘K` / `Ctrl+K` 或 `/` 唤起）与独立搜索页，支持多关键词、拼音、分类 / 标签筛选与结果高亮
- **归档、分类与标签** - 归档与精选页按月分组，术语页带有筛选
- **移动端** - 底部导航（可关闭）、侧边栏目录与悬浮回到顶部按钮

### 内容增强

- **幻灯片模式** - 基于 Reveal.js，支持标题页、分节与 MathJax 4 公式
- **数学公式与图表** - 可选加载 MathJax 4，Mermaid 图表按需加载并跟随明暗模式
- **图片与画廊** - 本地栅格图自动生成 AVIF / WebP、响应式 `srcset` 与模糊占位；画廊支持灯箱、键盘操作与缩放
- **代码块工具栏** - 语言标签、一键复制、自动折行、行号开关，超长代码块自动折叠
- **提示框** - 支持 GitHub Alerts 语法与 `callout` 短代码
- **Wiki 链接** - 用 `[[文件名]]` 跨文章链接
- **视频嵌入** - 点击封面后才加载播放器，避免首屏请求第三方 iframe
- **评论与统计** - Giscus / Utterances / Waline，以及 Google Analytics、Umami、Plausible、GoatCounter
- **文章修订历史** - 配合可选的 `tools/revise` 工具在版本间切换

### 发布与输出

- **多语言** - 内置中文、英文与日文界面文案
- **订阅输出** - RSS 2.0、JSON Feed 1.1、`llms.txt` 与 `llms-full.txt`
- **SEO / GEO** - canonical、hreflang、Open Graph、Twitter Card、JSON-LD、sitemap、robots.txt
- **自动 OG 分享图** - 无封面图的页面自动生成 1200×630 PNG 分享卡片
- **404 页面** - 跟随配色的“找回 404 信号碎片”小游戏

## 快速开始

### 前置要求

- Hugo >= 0.172.0
- [Dart Sass](https://sass-lang.com/dart-sass/)（主题样式通过 `css.Sass` 编译）

### 安装主题

```bash
git submodule add https://github.com/ifeitao/hugo-theme-resound.git themes/resound
```

### 配置站点

在 `hugo.toml` 中设置：

```toml
theme = 'resound'

[params]
  slogan = '你的网站标语'
  author = '你的名字'
  palette = 'resound'
  sidebar_position = 'right'
```

完整配置项见主题仓库的 [README](https://github.com/ifeitao/hugo-theme-resound)。

### 创建文章

```bash
hugo new posts/my-first-post.md
```

## 使用技巧

### 启用目录

在文章的 front matter 中添加：

```yaml
toc: true
```

### 代码高亮

支持多种编程语言的语法高亮：

```python
def hello_world():
    print("Hello, Resound!")
    return True
```

```javascript
function greet(name) {
  console.log(`Hello, ${name}!`);
  return true;
}
```

### 表格支持

| 功能 | 支持情况 | 说明 |
|------|---------|------|
| 响应式 | ✅ | 完全支持 |
| 搜索 | ✅ | 弹层 + 独立页面 |
| 评论 | ✅ | Giscus / Utterances / Waline |
| 幻灯片 | ✅ | Reveal.js |

### 列表和引用

**无序列表：**

- 第一项
- 第二项
  - 子项 2.1
  - 子项 2.2
- 第三项

**有序列表：**

1. 首先
2. 其次
3. 最后

**引用：**

> Resound - Make Your Content Resound
>
> 让你的内容产生回响

## 更多演示

- [主题文档](/docs/)：短代码、组件样式与配色对比
- [图片画廊](/gallery/)：灯箱、键盘切换与缩放
- [数学公式示例](/posts/math-example/)
- [Mermaid 图表示例](/posts/mermaid-example/)
- [幻灯片演示](/posts/slide-demo/)

## 获取帮助

- 📖 [完整文档](https://github.com/ifeitao/hugo-theme-resound)
- 🐛 [报告问题](https://github.com/ifeitao/hugo-theme-resound/issues)
- 💡 [功能建议](https://github.com/ifeitao/hugo-theme-resound/issues)

---

**开始你的创作之旅吧！** 🚀
