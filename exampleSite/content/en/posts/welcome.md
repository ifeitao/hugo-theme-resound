---
title: "Welcome to Resound Theme"
date: 2026-12-15T10:00:00+08:00
categories: ["Tutorial"]
tags: ["Hugo", "Resound", "Getting Started"]
toc: true
featured: true
url: "/en/posts/welcome/"
---

Welcome to Resound - a Hugo theme that makes your content resound!

<!--more-->

This demo site is rendered by Resound itself and showcases the theme's current features and components. Besides the posts below, explore the [docs](/en/docs/), the [gallery](/en/gallery/) and the [palette preview](/en/docs/palettes/).

## Theme Features

### Palettes and reading

- **Seven named palettes** - `resound`, `inkandcoin`, `moss`, `eink`, `ocean`, `forest`, `violet`, each with light and dark halves
- **Light / dark mode** - Follows the system or switches manually in the sidebar; applied before first paint
- **On-demand fonts** - System fonts by default (zero network requests), with optional LXGW WenKai, Noto Serif SC, LXGW Neo XiHei, Smiley Sans and JetBrains Mono
- **Reading experience** - Reading time and word count, table of contents, series navigation, previous / next post, reading progress and print styles

### Navigation and search

- **Sidebar** - Left or right placement, nested menus, friends, back-to-top; palette, font and language controls live in a collapsible personalization panel
- **Site search** - Global search modal (`⌘K` / `Ctrl+K` or `/`) plus a standalone search page, with multi-keyword matching, pinyin, category / tag filters and highlighted summaries
- **Archive, categories and tags** - Archive and featured pages grouped by month, with filters on term pages
- **Mobile** - Bottom navigation (can be disabled), sidebar TOC and a floating back-to-top button

### Content extras

- **Slide mode** - Reveal.js presentation layout with title page, sections and MathJax 4 support
- **Math and diagrams** - Optional MathJax 4 and lazy-loaded Mermaid diagrams that follow light / dark mode
- **Images and gallery** - Local raster images generate AVIF / WebP, responsive `srcset` and LQIP placeholders; the gallery adds a lightbox with keyboard controls and zoom
- **Code block toolbar** - Language label, copy button, wrap toggle, line numbers and automatic folding for long blocks
- **Callouts** - GitHub Alerts syntax and the `callout` shortcode
- **Wiki links** - Link across posts with `[[filename]]`
- **Video embeds** - Click-to-load facades keep third-party iframes off the first paint
- **Comments and analytics** - Giscus / Utterances / Waline plus Google Analytics, Umami, Plausible and GoatCounter
- **Revision history** - Optional `tools/revise` workflow for switching between article versions

### Publishing and output

- **Multi-language** - Built-in Chinese, English and Japanese UI strings
- **Feeds** - RSS 2.0, JSON Feed 1.1, `llms.txt` and `llms-full.txt`
- **SEO / GEO** - canonical, hreflang, Open Graph, Twitter Card, JSON-LD, sitemap and robots.txt
- **Automatic OG cards** - Pages without a cover image get a generated 1200×630 PNG share card
- **404 page** - A palette-aware "find the 404 signal fragments" mini game

## Quick Start

### Requirements

- Hugo >= 0.172.0
- [Dart Sass](https://sass-lang.com/dart-sass/) (the theme compiles styles with `css.Sass`)

### Install Theme

```bash
git submodule add https://github.com/ifeitao/hugo-theme-resound.git themes/resound
```

### Configure Site

Set in `hugo.toml`:

```toml
theme = 'resound'

[params]
  slogan = 'Your site slogan'
  author = 'Your name'
  palette = 'resound'
  sidebar_position = 'right'
```

See the theme [README](https://github.com/ifeitao/hugo-theme-resound/blob/main/README_en.md) for every option.

### Create Posts

```bash
hugo new posts/my-first-post.md
```

## Usage Tips

### Enable Table of Contents

Add to the front matter of your post:

```yaml
toc: true
```

### Code Highlighting

Syntax highlighting support for multiple programming languages:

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

### Table Support

| Feature | Support | Description |
|---------|---------|-------------|
| Responsive | ✅ | Fully supported |
| Search | ✅ | Modal + standalone page |
| Comments | ✅ | Giscus / Utterances / Waline |
| Slides | ✅ | Reveal.js |

### Lists and Quotes

**Unordered List:**

- First item
- Second item
  - Sub-item 2.1
  - Sub-item 2.2
- Third item

**Ordered List:**

1. First
2. Second
3. Last

**Quote:**

> Resound - Make Your Content Resound
>
> Let your content resound

## More Demos

- [Theme Docs](/en/docs/): shortcodes, components and palettes
- [Gallery](/en/gallery/): lightbox, keyboard navigation and zoom
- [Math Formula Example](/en/posts/math-example/)
- [Mermaid Chart Example](/en/posts/mermaid-example/)
- [Slide Demo](/en/posts/slide-demo/)

## Get Help

- 📖 [Full Documentation](https://github.com/ifeitao/hugo-theme-resound/blob/main/README_en.md)
- 🐛 [Report Issues](https://github.com/ifeitao/hugo-theme-resound/issues)
- 💡 [Feature Suggestions](https://github.com/ifeitao/hugo-theme-resound/issues)

---

**Start your creative journey!** 🚀
