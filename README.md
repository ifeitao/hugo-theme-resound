# Resound - Hugo Theme

> **Make Your Content Resound** - 让你的内容产生回响

[English Version](README_en.md)

一个优雅、功能丰富的 Hugo 博客主题：多语言、七套可切换配色（含 e-ink）、幻灯片、归档、站内搜索、画廊、Wiki 链接、文章系列、文章修订历史，以及完整的 SEO / GEO 输出。

[![Hugo](https://img.shields.io/badge/Hugo-%5E0.172.0-ff4088?style=flat-square&logo=hugo)](https://gohugo.io/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)
[![Demo](https://img.shields.io/badge/Demo-Live-success?style=flat-square)](https://hugo-theme-resound.netlify.app/)

## 📸 在线演示

- **演示站点**：[https://hugo-theme-resound.netlify.app/](https://hugo-theme-resound.netlify.app/)
- **部署状态**：[![Netlify Status](https://api.netlify.com/api/v1/badges/03f43471-68d3-4eb0-9eae-861dff7a3bcc/deploy-status)](https://app.netlify.com/projects/hugo-theme-resound/deploys)

## ✨ 特性

- 🎨 **七套配色，日夜两版**：`resound`（暖陶土红）、`inkandcoin`（普鲁士蓝与棉纸）、`moss`（苔绿）、`eink`（墨水屏单色）、`ocean`（科技蓝）、`forest`（森林绿）、`violet`（紫罗兰）；全部通过 CSS 自定义属性切换，无需刷新，选择保存在 localStorage；可用 `palette_options` 只编译站点实际需要的配色
- 🌓 **明暗模式**：跟随系统，也可在侧边栏手动切换；首屏前应用，避免闪烁
- 🎯 **侧边栏导航**：支持左侧或右侧，多级菜单、外链、RSS、友情链接、返回顶部；搜索与明暗图标保持常显，配色、字体与语言收进可折叠的“个性化”面板，默认不占空间；正文目录位置跟随侧边栏
- 📚 **目录 (TOC)**：Hugo 服务端生成，滚动高亮，桌面端可隐藏且位置跟随侧边栏（左侧栏时目录在左，右侧栏时目录在右），移动端收入侧边栏 `<details>`
- 📄 **列表页与分页**：section 列表页带摘要和分页；归档 / 精选按月分组；分类、标签的 terms 页与 term 页均可浏览
- 🔍 **站内搜索**：全局搜索弹层（`⌘K` / `Ctrl+K` 或 `/` 唤起，懒加载索引、键盘上下选择）+ 独立搜索页；分语言索引、多关键词 AND 匹配、拼音与简单模糊匹配、分类 / 标签筛选、排序、摘要高亮；默认只索引摘要与小标题以控制体积，可选全文索引
- 📝 **Wiki 链接**：`[[文件名]]` 跨文章链接，按语言缓存映射，代码 / HTML 标签内不会误替换
- 🖼️ **图片处理**：正文本地栅格图自动生成 AVIF / WebP `<picture>`、响应式 `srcset`、宽高与 LQIP 模糊占位；图片 shortcode 支持外链 / 图库显式宽高或比例；画廊生成 480×360 缩略图、灯箱大图限宽 1920，支持焦点陷阱、键盘操作与移动端双击 / 双指缩放
- 💻 **代码块工具栏**：语言标签、一键复制、自动折行与行号开关，超长代码块自动折叠 / 展开；与浅色 / 深色 / e-ink 配色统一
- 🧮 **数学公式**：可选加载 MathJax 4
- 📊 **Mermaid 图表**：按需加载，跟随站点明暗模式并在切换后重绘
- 🎬 **幻灯片模式**：基于 Reveal.js，支持标题页、分节、MathJax 4 数学公式，并与主站共用同一套代码高亮样式
- 💬 **评论系统**：支持 Giscus、Utterances、Waline，可配置 CDN / 自托管地址并带加载失败提示；Giscus 滚动到评论区附近才按需加载，不拖慢文章首屏
- 📡 **订阅输出**：完整 RSS 2.0 与 JSON Feed 1.1，包含正文、分类 / 标签；分页页输出 `prev` / `next` 链接
- 📈 **隐私友好统计**：支持 Google Analytics、Umami、Plausible、GoatCounter，默认尊重 DNT，可一键切换
- 🔍 **SEO / GEO**：canonical、多语言 hreflang、Open Graph / Twitter Card、JSON-LD（`BlogPosting` + Person `@graph`、`FAQPage`、`HowTo`）、sitemap、robots.txt、`llms.txt`、`llms-full.txt`；附带 IndexNow 推送脚本
- 🖼️ **自动 OG 分享图**：无封面图的页面自动生成 1200×630 PNG 分享卡片，支持 7 套配色与 CJK 字体
- 🧪 **E2E、视觉与无障碍测试**：Playwright + axe 覆盖配色、搜索、代码工具、目录、画廊、第三方失败降级与 WCAG 2 A/AA；另有明暗 / e-ink 截图采样视觉回归、构建产物校验与外部链接巡检
- ✨ **字体**：默认系统字体（零请求），侧边栏可按页切换霞鹜文楷、思源宋体、霞鹜新晰黑、得意黑标题、JetBrains Mono / 霞鹜文楷 Mono 代码字体；支持本地 CSS 与自定义字体栈
- 🗂️ **文章修订历史**：配合可选的 `tools/revise` 工具在版本间切换
- 🎮 **404 页面**：中英日文案、跟随配色的“找回 404 信号碎片”小游戏（指针 / 方向键 / 触屏操作）
- 📱 **移动端体验**：小屏底部导航（可关）、目录收入侧边栏并自动展开当前章节、悬浮回到顶部、响应式布局
- 📖 **阅读体验**：阅读时长与字数、上一篇 / 下一篇导航、系列导航、阅读进度条、响应式图片与画廊
- 🖨️ **打印样式**：打印或存 PDF 时隐藏侧栏 / 导航 / 目录 / 评论等界面元素，展开外链 URL 并让代码自动换行
- ♿ **可访问性**：键盘操作、可见焦点样式、`prefers-reduced-motion` 降级

## 🚀 快速开始

### 前置要求

- Hugo >= 0.172.0（[安装指南](https://gohugo.io/installation/)）
- [Dart Sass](https://sass-lang.com/dart-sass/)（主题使用 `css.Sass`，需要 `sass` 在 PATH 中）
- Git（可选）

### 1. 创建 Hugo 站点

```bash
hugo new site my-blog
cd my-blog
```

### 2. 安装主题

**方法一：Git 子模块（推荐）**

```bash
git init
git submodule add https://github.com/ifeitao/hugo-theme-resound.git themes/resound
```

**方法二：直接下载**

下载并解压到 `themes/resound` 目录。

### 3. 配置站点

主题自带完整的默认配置 `themes/resound/hugo.toml`（输出格式、分页、分类、Mermaid、配色等），Hugo 会自动合并。你也可以直接复制它再修改：

```bash
cp themes/resound/hugo.toml hugo.toml
```

最小配置示例：

```toml
baseURL = 'https://yoursite.com'
locale = 'zh-CN'
title = '我的博客'
theme = 'resound'
enableRobotsTXT = true

[pagination]
  pagerSize = 10
  path = 'page'

# 保留 JSON（搜索索引）和 LLMS/LLMSFull（llms.txt）；不需要可去掉后两者
[outputs]
  home = ['HTML', 'RSS', 'JSON', 'JSONFeed', 'LLMS', 'LLMSFull']
  section = ['HTML', 'RSS']

# 让主题样式控制代码高亮，必须关闭行内样式
[markup.highlight]
  noClasses = false
  style = 'github'

[params]
  slogan = '记录生活，分享知识'
  description = '一句话介绍你的站点'
  author = '你的名字'
  logo = '/logo.png'
  palette = 'resound'         # resound / inkandcoin / moss / eink
  sidebar_position = 'right'  # right / left

  # 导航
  [params.nav]
    name = '首页'
    url = '/'
    [[params.nav.items]]
      name = '归档'
      url = '/archive/'
    [[params.nav.items]]
      name = '分类'
      url = '/categories/'
    [[params.nav.items]]
      name = '标签'
      url = '/tags/'
    [[params.nav.items]]
      name = '搜索'
      url = '/search/'
    [[params.nav.items]]
      name = '关于'
      url = '/about/'
```

多语言站点可参考 `exampleSite/hugo.toml`：为每种语言配置 `locale`、`title`、`params.description`/`params.nav` 即可；主题会自动生成语言切换器、hreflang、分语言搜索索引和 `llms.txt`。

### 4. 创建必要的页面

```bash
# 归档页
cat > content/archive.md << 'EOF'
---
title: "归档"
layout: "archive"
url: "/archive/"
date: 2024-01-01
---
EOF

# 精选页（首页「更多文章」中有链接）
cat > content/featured.md << 'EOF'
---
title: "精选"
layout: "featured"
url: "/featured/"
date: 2024-01-01
---
EOF

# 搜索页（主题会自动为 layout: search 添加 noindex）
cat > content/search.md << 'EOF'
---
title: "搜索"
layout: "search"
url: "/search/"
date: 2024-01-01
---
EOF
```

分类页 / 标签页由 Hugo 自动生成；`about`、`gallery`、`slide` 等页面按需创建即可。

### 5. 创建第一篇文章

```bash
hugo new posts/my-first-post.md
```

编辑 `content/posts/my-first-post.md`：

```yaml
---
title: "我的第一篇文章"
date: 2024-01-01T10:00:00+08:00
categories: ["技术"]
tags: ["Hugo", "博客"]
toc: true
draft: false
---
```

### 6. 本地预览

```bash
hugo server -D
```

访问 http://localhost:1313 预览站点。

### 7. 构建站点

```bash
hugo --minify
```

生成的静态文件位于 `public` 目录。

## 📝 文章 Front Matter

```yaml
---
title: "文章标题"
date: 2024-01-01
lastmod: 2024-06-01        # 可选；用于更新时间与过期提醒
description: "文章摘要"     # 可选；用于 SEO description 与 llms.txt
categories: ["分类1"]
tags: ["标签1", "标签2"]
toc: true                  # 启用目录
series: "系列名"           # 可选；同系列多篇文章自动生成系列导航
mathjax: true              # 启用 MathJax 4
mermaid: true              # 启用 Mermaid（正文有 ```mermaid 代码块时会自动检测）
featured: true             # 在 /featured/ 页面展示
noindex: true              # 不收录此页（同时从 sitemap / llms.txt 排除）
layout: "slide"            # 可选：slide / gallery / page / search / archive / featured
theme: "black"             # 幻灯片主题
transition: "slide"        # 幻灯片转场
titlepage: true            # 幻灯片标题页
revisions: []              # 文章修订历史，见下文
---
```

## ⚙️ 配置说明

### RSS 订阅

主题默认启用 RSS（`section` 输出 HTML 与 RSS，首页包含 RSS / JSON / LLMS）。可在主题配置基础上调整条数：

```toml
[services.rss]
  limit = 20  # RSS feed 中的文章数量
```

**访问 RSS：**

- 全站订阅：`https://yoursite.com/index.xml`
- 分类订阅：`https://yoursite.com/categories/技术/index.xml`
- 标签订阅：`https://yoursite.com/tags/hugo/index.xml`

RSS feed 包含文章完整内容（`<content:encoded>`）、摘要、分类与标签信息、日期和作者信息；侧边栏也提供 RSS 入口。

### 站内搜索

- 任意页面按 `⌘K` / `Ctrl+K`（或非输入状态下按 `/`）可打开全局搜索弹层，弹层首次打开时才加载索引；侧边栏与移动端底部导航也有搜索图标按钮。
- 浮层负责快速搜索：展示前 12 条结果，底部提供“查看全部结果 →”链接，会把当前关键词、分类、标签和排序作为 URL 参数带到独立搜索页。
- 独立搜索页通过 `layout: "search"` 创建（保持 `[outputs] home` 中包含 `JSON`），支持 `?q=关键词&category=分类&tag=标签&sort=relevance|default|newest|oldest` 参数初始化输入框、筛选器、排序与结果，适合查看全部结果和分享搜索链接；侧边栏无需再重复放一个 `/search/` 文字导航项。
- 主题为每种语言生成独立的 `index.json`；弹层与搜索页都只加载当前语言的索引。
- 支持空格分隔的多关键词 AND 匹配，标题、分类、标签和正文都会参与匹配；结果高亮关键词并显示上下文片段。
- 支持分类 / 标签筛选、按相关度 / 默认 / 最新 / 最早排序，以及中文拼音全拼与首字母匹配（例如 `rumen` 可匹配“入门”）、简单子序列模糊匹配。拼音词典按需懒加载，不增加首屏负担。
- 默认索引只包含摘要（最多 300 字符）和目录小标题（最多 160 字符），体积更小；在 `[params]` 设置 `search_full_content = true` 可切换为正文全文索引（每页最多 2000 字符）。
- 支持 `?q=关键词` 直达搜索；搜索页自动输出 `noindex, nofollow`。

### 评论系统

支持 `giscus`、`utterances`、`waline` 三种提供方；加载失败时会在评论区显示本地化提示。

```toml
[params]
  comments_provider = 'giscus'  # giscus / utterances / waline

  [params.giscus]
    repo = 'username/repo'
    repo_id = 'your-repo-id'
    category = 'General'
    category_id = 'your-category-id'
    mapping = 'pathname'
    lang = 'zh-CN'
    theme_light = 'light'
    theme_dark = 'dark_dimmed'
    # giscus_js = 'https://giscus.app/client.js'
```

Utterances 示例：

```toml
[params]
  comments_provider = 'utterances'
  [params.utterances]
    repo = 'owner/repo'
    issue_term = 'pathname'   # pathname / url / title / og:title
    label = 'comments'        # 可选
    # utterances_src = 'https://utteranc.es/client.js'
```

Waline 示例（v3）：

```toml
[params]
  comments_provider = 'waline'
  [params.waline]
    server_url = 'https://waline.example.com'
    lang = 'zh-CN'
    # css_url = 'https://unpkg.com/@waline/client@v3/dist/waline.css'
    # js_url = 'https://unpkg.com/@waline/client@v3/dist/waline.js'
```

### 站点统计

支持 Google Analytics、Umami、Plausible、GoatCounter。可通过 `analytics_disable = true` 全局关闭，或设置 `respect_do_not_track = false` 关闭 DNT 检查（Google 继续使用 `[privacy.googleAnalytics]` 配置）。

```toml
[params]
  analytics_provider = 'google'   # google / umami / plausible / goatcounter
  google_analytics = 'G-XXXXXXXXXX'

[privacy.googleAnalytics]
  disable = false
  respectDoNotTrack = true

# Umami
# [params]
#   analytics_provider = 'umami'
#   umami_website_id = 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'
#   umami_src = 'https://cloud.umami.is/script.js'
#   umami_host_url = 'https://analytics.example.com'

# Plausible
# [params]
#   analytics_provider = 'plausible'
#   plausible_domain = 'example.com'
#   plausible_src = 'https://plausible.io/js/script.js'

# GoatCounter
# [params]
#   analytics_provider = 'goatcounter'
#   goatcounter_url = 'https://yourname.goatcounter.com/count'
#   goatcounter_src = 'https://gc.zgo.at/count.js'
```

当对应开关禁用或浏览器发送 Do Not Track 信号时不加载统计脚本；Google `gtag` 配置中会传入 `anonymize_ip: true`。

### 友情链接

```toml
[params.friends]
  "朋友名" = "https://friend-site.com"
  "另一个朋友" = "https://another-friend.com"
```

友情链接显示在侧边栏，可折叠展开。

## 🌟 高级功能

### 幻灯片模式

```yaml
---
title: "我的演讲"
layout: "slide"
theme: "black"        # black / white / league / sky / beige / simple / serif
transition: "slide"   # none / fade / slide / convex / concave / zoom
titlepage: true
mathjax: true
---

# 第一张幻灯片

内容...

..

# 同一章节的下一张幻灯片

...

# 新的章节
```

**操作说明：**

- 正文中的 `..` 表示垂直下一张，`...` 表示水平下一张（新章节）
- ←→ 切换主幻灯片，↑↓ 切换子幻灯片
- Esc 查看概览，F 全屏

### 数学公式

在 front matter 中启用

```yaml
---
mathjax: true
---
```

正文使用 `$E = mc^2$` 行内公式和 `$$ ... $$` 块级公式。主站与幻灯片模板都直接使用 MathJax 4，幻灯片按当前幻灯片增量排版；代码高亮也统一使用主题的语法样式而不是 Reveal 的 Monokai 插件。

### Mermaid 图表

直接使用 fenced 代码块即可，无需额外设置（也可在 front matter 写 `mermaid: true`）：

````markdown
```mermaid
graph TD
    A[开始] --> B{决策}
    B -->|Yes| C[结果1]
    B -->|No| D[结果2]
```
````

Mermaid 按需加载，`autoDark = true`（默认）时会跟随系统或手动 `data-theme` 选择深浅主题，并在主题切换后重新渲染图表。

### 图片画廊

设置 `layout: "gallery"` 后，在正文中使用标准 Markdown 图片即可（包括引用式图片）：

```markdown
![封面图](cover-192.png)
![外链图](https://via.placeholder.com/900x600.png?text=External+Image)
```

- 正文文字显示为画廊顶部导语，图片由 render hook 收集，不在正文重复显示
- 本地 page bundle 中的 JPEG / PNG / WebP 会生成 480×360 缩略图，大图超过 1920 宽时自动缩放；外链图片原样使用
- 不写 alt 时使用去掉扩展名的文件名作为说明
- 点击缩略图打开灯箱，支持 ←/→ 切换、Esc 关闭、Tab 焦点循环，关闭后焦点回到原按钮
- 快速创建：`hugo new gallery/my-album/index.md`（使用 `archetypes/gallery.md`）

### Wiki 链接

```markdown
参见 [[hugo-guide]] 和 [[markdown-guide]] 了解更多信息。
```

- 按普通页面文件名或 Page Bundle 目录名匹配，不区分大小写，支持带或不带 `.md`
- 自动生成到目标文章的永久链接；目标不存在时输出带 `wikilink-missing` 类的 `<span>`
- 查找表按语言缓存一次构建；`code`、`pre`、`script`、`style` 和 HTML 标签内不会误替换
- 可通过 `.wikilink` / `.wikilink-missing` 自定义样式

### 阅读信息、上下篇与打印

- 文章头部和列表页会自动显示预计阅读时长（最少 1 分钟）；文章头部同时显示字数（CJK 按字符、英文按词数估算，中英混排合并计算；基于 `partials/reading-meta.html`，文案已接入中英日 i18n）。
- 文章底部自动生成上一篇 / 下一篇导航：只在同一 `posts` 栏目内按发布日期排序，分别指向更早和更新的文章；首尾文章只显示存在的方向。
- 主题自带 `@media print` 打印样式（`assets/css/_print.scss`）：打印或保存为 PDF 时隐藏侧边栏、移动端底部导航、目录、阅读进度条、代码工具栏、上下篇、系列、相关文章、评论、搜索弹层等；正文外链会在括号中显示 URL，代码块自动折行，图片和表格尽量避免跨页截断。

### 代码块工具栏

主题为所有带语言标记的 fenced 代码块（Mermaid 图表除外）自动添加顶部工具栏：

- 左侧显示语言标签
- 右侧提供“复制代码”“折行”“行号”按钮；复制成功后短暂显示“已复制”
- 超过 `code_fold_lines` 行的代码块自动折叠，并显示展开 / 收起按钮
- 折行与行号偏好保存在 localStorage；可通过 `code_line_numbers`、`code_wrap`、`code_fold_lines = 0` 调整默认行为

```toml
[params]
  code_line_numbers = false
  code_wrap = false
  code_fold_lines = 24   # 设为 0 关闭长代码块折叠
```

工具栏颜色使用当前配色 token，在日间、夜间与 e-ink 下保持一致；幻灯片模板中的代码块不显示工具栏。

### 图片增强与尺寸控制

- 正文本地栅格图（JPEG / PNG / WebP）自动生成 AVIF 与 WebP `<source>`、原格式 fallback、`srcset`、`width` / `height` 以及 24px 的 LQIP 模糊占位背景
- 可通过 `image_formats = ["avif", "webp"]` 调整或设为空数组关闭额外格式转换
- 画廊缩略图同样输出 AVIF / WebP 与 LQIP，并保留响应式尺寸
- 外链图片、图库图片或需要显式尺寸的图片可使用 `image` shortcode：

```markdown
{{</* image src="pic.png" alt="示例" width="800" height="450" */>}}
{{</* image src="https://example.com/photo.jpg" alt="外链图" ratio="16:9" */>}}
```

`width` / `height` 用于避免布局抖动，`ratio` 支持 `16:9`、`4:3` 等写法；在画廊页中使用时会自动加入灯箱网格。

### 提示框与标注

支持 GitHub 风格的 alert 语法：

```markdown
> [!NOTE]
> 这是一条提示信息。

> [!TIP]
> 小技巧。

> [!IMPORTANT]
> 重要信息。

> [!WARNING]
> 警告信息。

> [!CAUTION]
> 请谨慎操作。
```

也可以使用 `callout` shortcode 自定义类型与标题，内容支持 Markdown：

```markdown
{{</* callout type="warning" title="自定义标题" */>}}
这里是 **Markdown** 内容。
{{</* /callout */>}}
```

支持类型：`note`、`tip`、`info`、`warning`、`important`、`caution`；样式跟随当前配色，并在 e-ink 模式下使用不同的左边框形状区分。

### 视频嵌入

**Bilibili：** 支持 `av` 数字 ID 或 `BV` ID。

```markdown
{{< bilibili av9523422 >}}
{{< bilibili BV1whUhBVE3B >}}
```

**YouTube：** 使用视频 ID（观看页 `v=` 后的值）。

```markdown
{{< youtube dQw4w9WgXcQ >}}
```

两个 shortcode 都输出 16:9 响应式容器，默认先显示封面和播放按钮，**点击后才加载第三方播放器 iframe**（YouTube 使用 `youtube-nocookie.com` 域名）。YouTube 可通过第二个参数自定义封面图，Bilibili 也可以传入封面图 URL；`title` 参数可用于自定义无障碍标题。可在自定义 CSS 中覆盖 `.video-embed`。

### 第三方脚本与加载失败降级

MathJax、Mermaid、Reveal、Giscus 的地址均可配置为自托管或镜像：

```toml
[params]
  giscus_js = 'https://giscus.app/client.js'
  mathjax_cdn = 'https://cdn.jsdelivr.net/npm/mathjax@4/tex-mml-chtml.js'
  mermaid_cdn = 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs'
  reveal_cdn = 'https://cdn.jsdelivr.net/npm/reveal.js@4.5.0'
```

当脚本加载失败时：

- 数学公式保留原始 LaTeX，并在正文顶部显示提示
- Mermaid 保留原始图表代码并显示提示
- 幻灯片模板显示加载失败提示，不再抛出初始化错误
- 评论区显示“评论组件加载失败”提示

### 图片画廊

画廊页的灯箱支持方向键切换、`Esc` 关闭、Tab 焦点循环、双击 / 滚轮缩放，以及移动端双指缩放、单指拖动和双击缩放；切换图片时自动重置缩放状态。

## 🛠️ 自定义配置

### 侧边栏与页脚

```toml
[params]
  sidebar_position = 'left'   # 侧边栏位置：left / right（默认 right）
  addition = '念念不忘 必有回响'
```

- `addition` 会自动显示在版权行下方，无需在配置中写 `<br>` / `</br>`；支持多行文本（`pre-line`）
- 侧边栏展开按钮和抽屉方向会随 `sidebar_position` 自动切换
- 侧边栏抽屉支持 `Esc` 关闭、Tab 焦点陷阱与关闭后焦点恢复，打开时键盘焦点会移入抽屉
- 侧边栏底部默认显示 Resound 主题推广链接，可通过 `enable_theme_credit = false` 关闭，或用 `theme_url` / `theme_name` 自定义

### 移动端导航、文章系列与阅读进度

```toml
[params]
  enable_mobile_nav = true    # 840px 以下显示底部导航（默认 true）
```

- 底部导航固定显示在移动端底部：首页 + 导航配置中的前 3 个站内条目 + 搜索按钮；在 `[params.nav.items]` 中调整顺序即可定制，设 `enable_mobile_nav = false` 关闭。
- 移动端滚动超过 600px 后右下角显示悬浮“回到顶部”按钮，点击平滑返回顶部并尊重 `prefers-reduced-motion`。
- 移动端目录为可折叠的嵌套列表，会自动展开当前阅读章节所在的父级目录，也可手动展开 / 收起任意层级。
- 文章系列：在文章 front matter 中写 `series: "系列名"`，同系列文章按发布日期升序排列；文章页会在相关文章前显示系列列表与当前进度（如 `2 / 5`）。
- 阅读进度：文章页顶部显示细进度条，按文章滚动位置更新，并自动尊重 `prefers-reduced-motion`。

### 配置生成器

打开 `tools/config-builder.html`（浏览器直接打开即可）可以可视化选择配色、按需编译配色、侧边栏位置、字体模式、移动端导航、代码块选项、搜索索引模式和 robots/llms 开关，并复制生成的 `hugo.toml` 配置片段。

### 主题配色

主题内置七套配色，每套都自带日间与夜间两版：

| palette | 日间 | 夜间 |
|---|---|---|
| `resound`（默认） | 暖陶土红标题，`#FFFDF9` 暖纸底 | 暖珊瑚红强调，`#17110F` 深咖底 |
| `inkandcoin` | 普鲁士蓝 `#1C3B57`，棉纸白 `#F6F3EC` 底 | 雾蓝 `#9BB6CC` 强调，松烟墨 `#1A1B1E` 底 |
| `moss` | 苔绿 `#1F4D3A`，宣纸白 `#F5F2EA` 底 | 苔绿 `#A9C7B4` 强调，墨黑 `#1E1E1C` 底 |
| `eink` | 墨黑字，纯白底，墨线分隔 | 反相：白字黑底 |
| `ocean` | 科技蓝 `#1F5FA8`，`#F7FBFF` 底 | 浅蓝 `#79B8FF`，`#0D141D` 底 |
| `forest` | 森林绿 `#2F6B4F`，`#F8FBF7` 底 | 浅绿 `#8FD3A8`，`#0E1712` 底 |
| `violet` | 紫罗兰 `#7B3FA0`，`#FDF9FF` 底 | 浅紫 `#CFA6F5`，`#140E1B` 底 |

```toml
[params]
  palette = 'moss'   # resound / inkandcoin / moss / eink / ocean / forest / violet
  # 可选：只编译并显示站点需要的配色，减小 CSS 体积
  palette_options = ['inkandcoin', 'moss', 'resound']
```

`eink` 面向单色屏：没有色相，靠 1px 墨线、字重和边框形状区分标签、代码与提示框；选中文字反相，阴影换成描边。

日间 / 夜间跟随系统，也可在侧边栏手动覆盖；首屏前会应用已保存的选择，避免闪烁。所有配色 token 都写成同一份 CSS 里的自定义属性（按 `html[data-palette]` 切换），下拉框只改这个属性并记在 localStorage；`palette` 只是首次访问的默认值。

新增配色时，在 `assets/css/_theme-colors.scss` 写好日夜两半，再把名称、显示名和浏览器 chrome 颜色加入 `layouts/partials/palettes.html`。站点级颜色覆盖可通过 `theme_color`、`secondary_color`、`link_color` 及对应 `_dark` 参数传入（内部转为 Sass 模块配置）。样式已按内容、侧边栏、组件、画廊、界面、文档与配色拆分到 `assets/css/` 下多个文件。

代码高亮颜色来自主题样式（`_syntax.scss` 日间、`_dark.scss` 夜间 Monokai）。站点配置必须保留 `[markup.highlight] noClasses = false`，否则 Hugo 会生成行内颜色，覆盖主题配色。

### SEO / GEO

主题内置完整的 SEO 与生成式引擎优化输出：

- `robots.txt`（站点需开启 `enableRobotsTXT = true`）：允许常见 AI 爬虫并声明 Sitemap
- 自定义 `sitemap.xml`：带多语言 `hreflang`、`lastmod`，并排除 `noindex` / 搜索页
- 首页输出 `llms.txt` 与 `llms-full.txt`：包含站点简介、主要页面、文章索引与全文（需在站点 `[outputs] home` 中包含 `"LLMS", "LLMSFull"`，主题默认配置已包含）
- 每页输出：canonical、hreflang + x-default、Open Graph（含图片宽高、`article:*` 元信息）、Twitter Card、默认 robots 指令、keywords、author
- JSON-LD：首页 `WebSite` + `Person`，文章使用 `BlogPosting` 并通过 `@graph` 关联首页 `Person` 的 `@id`，其他页面 `WebPage`，以及三级 `BreadcrumbList`；front matter 提供 `faq` / `howto` 时额外输出 `FAQPage` / `HowTo`
- JSON Feed 1.1（`/feed.json` 及各语言 feed），并在页面 head 输出自动发现链接
- 分页列表页输出 `<link rel="prev">` / `<link rel="next">`
- IndexNow 推送：`tools/indexnow.py` 可从构建产物或线上 sitemap 收集 URL 并提交给 Bing 等搜索；需要把 `<key>.txt` 放在站点根目录
- 自动 OG 分享图：页面未指定 `featuredImage` / `image` 且无 bundle 封面图时，用 `images.Text` 按当前配色生成 1200×630 PNG（标题 + 站点标题与日期）；主题内置常用 CJK 子集字体，可用 `params.og_font` 指向完整 TTF，`params.enable_og_image = false` 可关闭
- 字体/描述等实体信息可通过以下参数补充：

```toml
[params]
  description = '站点或首页描述'
  author_url = 'https://yoursite.com/about/'
  author_same_as = ['https://github.com/yourname']
  twitter_site = '@yourname'
```

`layout: "search"` 页面会自动输出 `noindex, nofollow`；其他页面可在 front matter 设置 `noindex: true`，sitemap 与 `llms.txt` 会自动跳过。

### 字体配置

默认使用**系统字体**，首屏不请求任何 Web 字体。读者可在侧边栏“字体”下拉框中切换正文字体、标题字体和代码字体，选择会保存在 localStorage；Web 字体只有在被选中后才按需加载样式表。

```toml
[params]
  font_mode = 'system'               # 首次访问默认正文字体
  font_options = ['system', 'lxgw', 'noto-serif', 'lxgw-neoxihei']
  font_heading_mode = 'inherit'      # inherit / smiley
  font_heading_options = ['inherit', 'smiley']
  font_code_mode = 'inherit'         # inherit / system / jetbrains-mono / lxgw-mono
  font_code_options = ['inherit', 'jetbrains-mono', 'lxgw-mono']
  enable_lxgw_wenkai = true
  lxgw_wenkai_cdn = 'https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/style.min.css'
```

内置预设：

- 正文字体：`system`（系统字体）、`lxgw`（霞鹜文楷）、`noto-serif`（思源宋体）、`lxgw-neoxihei`（霞鹜新晰黑）
- 标题字体：`inherit`（跟随正文）、`smiley`（得意黑）
- 代码字体：`inherit`（跟随正文）、`system`（系统等宽）、`jetbrains-mono`、`lxgw-mono`（霞鹜文楷 Mono）

可通过 `font_css_urls` 覆盖任意预设的 CSS 地址，便于自托管或换镜像：

```toml
[params.font_css_urls]
  lxgw = '/fonts/lxgw.css'
  noto-serif = ['/fonts/noto-serif-400.css', '/fonts/noto-serif-700.css']
  lxgw-neoxihei = '/fonts/lxgw-neoxihei.css'
  smiley = '/fonts/smiley.css'
  jetbrains-mono = '/fonts/jetbrains-mono.css'
```

- 默认 `system` 不发起任何字体 CSS / 字体文件请求，页面完全稳定
- 用户主动选择 Web 字体后，才动态注入对应 CSS；样式表非阻塞加载，失败时保持 fallback 字体
- `font_local_css` 可指向本地霞鹜文楷样式表
- `font_body` / `font_heading` / `font_code` 设置后会生成 `custom` 预设；若未显式设置 `font_mode`，默认使用 `custom`
- 已保存但不再允许的字体选项会自动忽略并回退到默认值

### 文章过期警告

```toml
[params]
  expire_days = 365  # 默认 365 天
```

当 `.Lastmod` 距今超过设定天数时，文章顶部会显示过期警告（中英日文案已内置）。

### 文章精选

1. 在文章 front matter 中添加 `featured: true`
2. 创建 `layout: "featured"` 的页面（如 `/featured/`）查看所有精选文章，按月份分组

### 相关文章推荐

文章详情页底部自动显示相关文章：优先使用 Hugo `.Related`，无结果时回退到同分类文章，最后回退到最近文章（排除当前页）。

### 文章修订历史

在文章里显示版本选择器，让读者在「最新版」和「历史版本」之间切换。适合长期维护的教程、文档，以及会被大幅改写的文章。

> **配套工具**：`tools/revise`（Go 编写）。它是**写作时**用的命令，不参与 `hugo` 构建 —— 不装它站点照常构建，只是没有版本选择器。

**为什么需要工具**

归档一个版本本质上是三件事：复制当前正文、给副本一个固定 URL、把版本列表写进 front matter。手工做十几次必然出错（同一天改两次、文件里已经有这些字段时尤其明显）。工具把这三步做对，并提供 `undo`。

**安装**

```bash
# 已有 Go
go install github.com/ifeitao/hugo-theme-resound/tools/cmd/revise@latest

# 或者从 Releases 下载对应平台的二进制，无需安装 Go
```

**用法**

```bash
# 归档当前版本，把今天记为新的版本标签
revise content/posts/my-article.md

# 同一天要出第二版
revise --label 2026-11-03-2 content/posts/my-article.md

# permalink 带日期/自定义 slug 时，显式指定一次页面 URL
revise --base-url /2024/01/10/my-article/ content/posts/my-article.md

# 撤销上一次修订
revise undo content/posts/my-article.md
```

运行前先 `git commit`。工具不是版本库，`git checkout -- content` 才是最后的保险。

**它做了什么**

```
content/posts/
├── my-article.md                    # 最新版：date 不变，只更新 lastmod
└── my-article.revisions/
    ├── 2024-01-10.md                # 第一版（归档副本）
    └── 2026-11-03.md                # 第二版
```

- 归档副本放在 `<名字>.revisions/<标签>`，是文章的**同级目录**，不放进 page bundle 内部（bundle 根只允许一个 `.md`）
- 归档页固定到 `<主 URL>revisions/<标签>/`，并带 `build: {list: never, render: true}`：可直接访问，但不进列表、分类、RSS、搜索和 sitemap
- 当前页只更新 `lastmod`，**从不改 `date`** —— 日期型 permalink 下改 `date` 会悄悄换掉文章 URL，把外链和收录打散

**Front matter 约定（schema 1）**

```yaml
revisions_schema: 1
revision_current: "2026-11-03"          # 本页是哪一版
revisions:                              # 标签 → URL，主题只读这个列表
  - label: "2024-01-10"
    url: "/2024/01/10/my-article/revisions/2024-01-10/"
  - label: "2026-11-03"
    url: "/2024/01/10/my-article/"
```

主题不解析 URL、不拼路径，只遍历这个列表；`revisions_schema` 不是 `1` 时不渲染选择器（旧主题遇到新工具是「不显示」，而不是坏链接）。

**不用工具时**

没有 `revisions` 字段的页面什么都不渲染，无需任何配置。手工归档也可以，按上面的目录结构和 front matter 约定放好文件即可。

**了解更多**

- 工具源码与说明：[tools/README.md](tools/README.md)
- Hugo page bundle 文档：https://gohugo.io/content-management/page-bundles/


## 🧪 测试

主题自带 Playwright + axe 冒烟测试（`tests/smoke.spec.js`）、视觉回归采样测试（`tests/visual.spec.js`）、构建产物校验与 Lighthouse CI 性能预算（`lighthouserc.json`）。

- 冒烟测试覆盖配色与明暗切换、搜索（含拼音与筛选）、代码工具（复制 / 折行 / 行号 / 折叠）、响应式图片（AVIF / WebP / LQIP）、画廊缩放、阅读信息/TOC/上下篇/系列/进度条、移动端底部导航与回到顶部、移动端目录展开、侧边栏焦点陷阱、提示框、视频 facade、FAQ/HowTo 结构化数据、JSON Feed、分页链接、自动 OG 分享图、第三方脚本失败降级、axe WCAG 2 A/AA 检查
- `tests/visual.spec.js` 对日间 / 夜间 / e-ink 渲染结果做截图采样，校验亮度与单色约束
- `python3 tools/check_site.py exampleSite/public --base-url http://127.0.0.1:4173/` 检查内部链接、重复 ID、图片 alt、taxonomy term 页、JSON / JSON-LD / XML
- `python3 tools/check_external_links.py exampleSite/public` 用于外部链接巡检（CI 中每周定时运行）
- Lighthouse 预算同时覆盖 Desktop 与 Mobile（Slow 4G 模拟）的首页 / 文章 / 画廊页 Performance、Accessibility、Best Practices、SEO 分数与脚本 / 样式 / 图片 / 字体 / 总传输体积

```bash
npm ci
npx playwright install chromium
npm test              # Playwright + axe 冒烟与视觉测试
npm run check:site    # 构建 + 内部链接 / HTML / JSON-LD / XML 校验
npm run check:links   # 构建 + 外部链接检查
npm run lighthouse    # Lighthouse CI 性能与体积预算
```

### 示例文档站

`exampleSite` 内置了文档页面，可作为主题功能的在线演示：

- `/docs/shortcodes/`：提示框、图片、视频、代码块、公式、Mermaid、Wiki 链接
- `/docs/components/`：提示框、长代码块工具栏、任务列表、表格、FAQ / HowTo 结构化数据
- `/docs/palettes/`：所有配色的日间 / 夜间色板与组件并排对比

### 缓存与安全头

主题的 `static/_headers` 为 Netlify / Cloudflare Pages 提供基础安全头（`X-Content-Type-Options`、`X-Frame-Options`、`Referrer-Policy`、`Permissions-Policy`、`HSTS`）和带指纹静态资源的长期缓存；`feed.json` 会标记为 `application/feed+json`。GitHub Pages 不支持自定义响应头，可在站点配置中设置 `params.content_security_policy` 输出 CSP meta 标签（示例见 `themes/resound/hugo.toml`）。

`npm test` / `npm run lighthouse` / `npm run check:site` 会先将 exampleSite 构建到 `exampleSite/public`（baseURL 为 `http://127.0.0.1:4173/`），再由 `tests/serve.py` 启动本地静态服务器进行测试；CI 中外部 CDN 请求会被屏蔽以保证结果稳定。

## 📝 许可证

MIT License

Copyright (c) 2024 ifeitao

## 🚀 部署

### GitHub Pages（自动部署）

1. Fork 本仓库或推送到你的 GitHub 仓库
2. 仓库 Settings → Pages → Source 选择 "GitHub Actions"
3. 推送 main 分支后由 `.github/workflows/demo.yml` 自动构建并部署 exampleSite

### Netlify 一键部署

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/ifeitao/hugo-theme-resound)

仓库内的 `netlify.toml` 会构建 `exampleSite`（自动安装 Dart Sass，使用 Hugo 0.172.1）：

- 生产构建使用 `$URL` 作为 `baseURL`
- 预览构建使用 `$DEPLOY_PRIME_URL` 作为 `baseURL`（带 `--buildFuture`）
- 输出目录：`exampleSite/public`

### 其他平台

主题也支持 Vercel、Cloudflare Pages 或自托管；需确保构建环境为 Hugo >= 0.172.0 且可执行 `sass`。

## ❤️ 贡献

欢迎提交 Issue 和 Pull Request！

## 🔗 链接

- **主题仓库**: https://github.com/ifeitao/hugo-theme-resound
- **示例站点**: https://hugo-theme-resound.netlify.app/
- **Hugo 官方文档**: https://gohugo.io/documentation/

---

*Resound - Make Your Content Resound* 🎵
