# Resound - Hugo Theme

> **Make Your Content Resound**

[中文版](README.md)

An elegant, feature-rich Hugo blog theme with multilingual support, seven switchable palettes (including e-ink), slides, archives, site search, galleries, wiki links, article series, article revision history, and complete SEO / GEO output.

[![Hugo](https://img.shields.io/badge/Hugo-%5E0.172.0-ff4088?style=flat-square&logo=hugo)](https://gohugo.io/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)
[![Demo](https://img.shields.io/badge/Demo-Live-success?style=flat-square)](https://hugo-theme-resound.netlify.app/)

## 📸 Live Demo

- **Demo site**: [https://hugo-theme-resound.netlify.app/](https://hugo-theme-resound.netlify.app/)
- **Build status**: [![Netlify Status](https://api.netlify.com/api/v1/badges/03f43471-68d3-4eb0-9eae-861dff7a3bcc/deploy-status)](https://app.netlify.com/projects/hugo-theme-resound/deploys)

## ✨ Features

- 🎨 **Seven palettes, light & dark**: `resound`, `inkandcoin`, `moss`, `eink`, `ocean`, `forest`, `violet`. All tokens are CSS custom properties, swapped without reload and remembered in localStorage; `palette_options` compiles only the palettes a site uses
- 🌓 **Light / dark mode**: follows the system, with a manual toggle in the sidebar; applied before first paint to avoid flashing
- 🎯 **Sidebar navigation**: left or right placement, multi-level menus, external links, RSS, friend links, back-to-top; search and light/dark icons stay visible, while palette, fonts and language live in a collapsible “Personalize” panel; the article TOC follows the sidebar side
- 📚 **Table of contents**: server-rendered by Hugo, scroll highlighting, collapsible `<details>` in the sidebar on mobile, hide/show on desktop, and positioned on the same side as `sidebar_position`
- 📄 **List pages & pagination**: section pages show excerpts and pagination; archive and featured pages group by month; category/tag term pages list their posts
- 🔍 **Site search**: global search modal (`⌘K` / `Ctrl+K` or `/`, lazy index loading, keyboard navigation) plus a standalone search page; per-language index, multi-keyword AND matching, pinyin + simple fuzzy matching, category/tag filters, sorting and highlighted snippets; the index stores summaries and headings by default to stay compact, with an optional full-content mode
- 📝 **Wiki links**: `[[filename]]` cross-references cached per language, safe inside code blocks and HTML attributes
- 🖼️ **Image handling**: local raster images get AVIF / WebP `<picture>`, responsive `srcset`, dimensions and a blurry LQIP placeholder; the `image` shortcode supports explicit dimensions or aspect ratios for external/gallery images; galleries generate 480×360 thumbnails and full images capped at 1920px, with focus trap, keyboard support and mobile pinch / double-tap zoom in the lightbox
- 💻 **Code block toolbar**: language label, copy, line-wrap and line-number toggles, plus automatic fold/expand for long blocks; styled for light, dark and e-ink palettes
- 🧮 **Math**: optional MathJax 4 loading
- 📊 **Mermaid diagrams**: loaded on demand, follows light/dark mode and re-renders when the theme changes
- 🎬 **Slide mode**: built on Reveal.js with title page, sections, MathJax 4 math, and the same syntax colours as the main site
- 💬 **Comments**: Giscus, Utterances and Waline with configurable CDN/self-hosted URLs and load-failure notices; Giscus lazy-loads when the comments area approaches the viewport
- 📡 **Feeds**: full RSS 2.0 and JSON Feed 1.1 with content, categories and tags; paginated lists also output `prev` / `next` links
- 📈 **Privacy-friendly analytics**: Google Analytics, Umami, Plausible and GoatCounter, respecting DNT by default
- 🔍 **SEO / GEO**: canonical, multilingual hreflang, Open Graph / Twitter Card, JSON-LD (`BlogPosting` + Person `@graph`, `FAQPage`, `HowTo`), sitemap, robots.txt, `llms.txt`, `llms-full.txt`, plus an IndexNow submission script
- 🖼️ **Automatic OG share cards**: pages without a cover get a generated 1200×630 PNG share card using the active palette and a bundled CJK font subset
- 🧪 **E2E, visual & accessibility tests**: Playwright + axe cover palettes, search, code tools, TOC, gallery, third-party fallbacks and WCAG 2 A/AA; screenshot-sampled light/dark/e-ink visual checks, built-output validation and external link monitoring are included
- ✨ **Fonts**: system fonts by default (zero requests); sidebar lets readers switch body fonts (LXGW WenKai, Noto Serif SC, LXGW Neo XiHei), heading display font (Smiley Sans) and code fonts (JetBrains Mono, LXGW WenKai Mono); supports local CSS and custom stacks
- 🗂️ **Revision history**: version picker powered by the optional `tools/revise` tool
- 🎮 **404 page**: localized in Chinese / English / Japanese, palette-aware “recover the scattered 4 · 0 · 4” mini-game (pointer / keyboard / touch)
- 📱 **Mobile experience**: bottom navigation (optional), TOC tucked into the sidebar with automatic active-section expansion, floating back-to-top button, responsive layout
- 📖 **Reading experience**: reading time and word count, previous / next post navigation, series navigation, reading progress bar, responsive images and galleries
- 🖨️ **Print styles**: printing or saving as PDF hides sidebar / navigation / TOC / comments and other chrome, prints external link URLs and wraps long code
- ♿ **Accessibility**: keyboard support, visible focus styles, `prefers-reduced-motion` fallback

## 🚀 Quick Start

### Prerequisites

- Hugo >= 0.172.0 ([Installation Guide](https://gohugo.io/installation/))
- [Dart Sass](https://sass-lang.com/dart-sass/) (`sass` must be on PATH; the theme uses `css.Sass`)
- Git (optional)

### 1. Create a Hugo Site

```bash
hugo new site my-blog
cd my-blog
```

### 2. Install the Theme

**Method 1: Git submodule (recommended)**

```bash
git init
git submodule add https://github.com/ifeitao/hugo-theme-resound.git themes/resound
```

**Method 2: Direct download**

Download and extract into `themes/resound`.

### 3. Configure the Site

The theme ships a complete default configuration in `themes/resound/hugo.toml` (output formats, pagination, taxonomies, Mermaid, palette, etc.), which Hugo merges automatically. You can also copy it and edit:

```bash
cp themes/resound/hugo.toml hugo.toml
```

Minimal configuration example:

```toml
baseURL = 'https://yoursite.com'
locale = 'en-US'
title = 'My Blog'
theme = 'resound'
enableRobotsTXT = true

[pagination]
  pagerSize = 10
  path = 'page'

# Keep JSON for search and LLMS/LLMSFull for llms.txt; drop the last two if unneeded
[outputs]
  home = ['HTML', 'RSS', 'JSON', 'JSONFeed', 'LLMS', 'LLMSFull']
  section = ['HTML', 'RSS']

# Let the theme stylesheets paint code; must disable inline styles
[markup.highlight]
  noClasses = false
  style = 'github'

[params]
  slogan = 'Record life, share knowledge'
  description = 'One-line description of your site'
  author = 'Your Name'
  logo = '/logo.png'
  palette = 'resound'         # resound / inkandcoin / moss / eink
  sidebar_position = 'right'  # right / left

  [params.nav]
    name = 'Home'
    url = '/'
    [[params.nav.items]]
      name = 'Archives'
      url = '/archive/'
    [[params.nav.items]]
      name = 'Categories'
      url = '/categories/'
    [[params.nav.items]]
      name = 'Tags'
      url = '/tags/'
    [[params.nav.items]]
      name = 'Search'
      url = '/search/'
    [[params.nav.items]]
      name = 'About'
      url = '/about/'
```

For a multilingual site, see `exampleSite/hugo.toml`: set `locale`, `title`, `params.description` and `params.nav` per language. The theme automatically provides the language picker, hreflang tags, per-language search indexes and `llms.txt`.

### 4. Create Necessary Pages

```bash
# Archive page
cat > content/archive.md << 'EOF'
---
title: "Archives"
layout: "archive"
url: "/archive/"
date: 2024-01-01
---
EOF

# Featured page (linked from the home page "More Articles" section)
cat > content/featured.md << 'EOF'
---
title: "Featured"
layout: "featured"
url: "/featured/"
date: 2024-01-01
---
EOF

# Search page (layout: search gets noindex automatically)
cat > content/search.md << 'EOF'
---
title: "Search"
layout: "search"
url: "/search/"
date: 2024-01-01
---
EOF
```

Category and tag pages are generated by Hugo automatically; create `about`, `gallery`, `slide` pages as needed.

### 5. Create Your First Post

```bash
hugo new posts/my-first-post.md
```

Edit `content/posts/my-first-post.md`:

```yaml
---
title: "My First Post"
date: 2024-01-01T10:00:00+08:00
categories: ["Technology"]
tags: ["Hugo", "Blog"]
toc: true
draft: false
---
```

### 6. Local Preview

```bash
hugo server -D
```

Visit http://localhost:1313.

### 7. Build the Site

```bash
hugo --minify
```

Static files are generated in `public/`.

## 📝 Post Front Matter

```yaml
---
title: "Post Title"
date: 2024-01-01
lastmod: 2024-06-01        # optional; used for updated date and expiration notice
description: "Article summary"  # optional; used for SEO description and llms.txt
categories: ["Category1"]
tags: ["Tag1", "Tag2"]
toc: true                  # enable table of contents
series: "Series Name"      # optional; series navigation for posts sharing the same value
mathjax: true              # enable MathJax 4
mermaid: true              # enable Mermaid (auto-detected from ```mermaid blocks)
featured: true             # show on /featured/
noindex: true              # exclude from search engines, sitemap and llms.txt
layout: "slide"            # optional: slide / gallery / page / search / archive / featured
theme: "black"             # slide theme
transition: "slide"        # slide transition
titlepage: true            # slide title page
revisions: []              # article revision history, see below
---
```

## ⚙️ Configuration Guide

### RSS Feed

RSS is enabled by default (`section` outputs HTML and RSS; the home page outputs RSS / JSON / LLMS). Adjust the item limit on top of the theme defaults:

```toml
[services.rss]
  limit = 20  # number of items in the RSS feed
```

**Access RSS:**

- Site feed: `https://yoursite.com/index.xml`
- Category feed: `https://yoursite.com/categories/tech/index.xml`
- Tag feed: `https://yoursite.com/tags/hugo/index.xml`

Feeds include full article content (`<content:encoded>`), summaries, categories and tags, dates and author information. The sidebar also has an RSS link.

### Site Search

- Press `⌘K` / `Ctrl+K` (or `/` outside inputs) on any page to open the global search modal; the index is fetched on first open. The sidebar and mobile bottom bar include search icon buttons.
- The modal is the quick-search layer: it shows the first 12 results and ends with a “View all results →” link that passes the current query, category, tag and sort to the standalone search page.
- Create the standalone page with `layout: "search"` (keep `JSON` in `[outputs] home`). It accepts `?q=...&category=...&tag=...&sort=relevance|default|newest|oldest` to initialise the input, filters, sorting and results — useful for full result lists and shareable links, so the sidebar no longer needs a duplicate `/search/` text nav item.
- The theme emits one `index.json` per language; both the modal and the search page load only the current language's index.
- Space-separated keywords use AND matching across title, categories, tags and content; results highlight matches and show a context snippet.
- Category/tag filters, sorting (relevance / default / newest / oldest), Chinese pinyin (full and initials, e.g. `rumen` matches “入门”) and simple subsequence fuzzy matching are supported. The pinyin table loads lazily on first search.
- By default the index stores the summary (up to 300 characters) and table-of-contents headings (up to 160 characters) for a much smaller file; set `search_full_content = true` under `[params]` to index body text (up to 2000 characters per page).
- `?q=keyword` deep links work; the search page automatically outputs `noindex, nofollow`.

### Comment System

Choose `giscus`, `utterances` or `waline`; a localized fallback notice is shown if the widget fails to load.

```toml
[params]
  comments_provider = 'giscus'  # giscus / utterances / waline

  [params.giscus]
    repo = 'username/repo'
    repo_id = 'your-repo-id'
    category = 'General'
    category_id = 'your-category-id'
    mapping = 'pathname'
    lang = 'en'
    theme_light = 'light'
    theme_dark = 'dark_dimmed'
    # giscus_js = 'https://giscus.app/client.js'
```

Utterances:

```toml
[params]
  comments_provider = 'utterances'
  [params.utterances]
    repo = 'owner/repo'
    issue_term = 'pathname'   # pathname / url / title / og:title
    label = 'comments'        # optional
    # utterances_src = 'https://utteranc.es/client.js'
```

Waline (v3):

```toml
[params]
  comments_provider = 'waline'
  [params.waline]
    server_url = 'https://waline.example.com'
    lang = 'en'
    # css_url = 'https://unpkg.com/@waline/client@v3/dist/waline.css'
    # js_url = 'https://unpkg.com/@waline/client@v3/dist/waline.js'
```

### Analytics

Google Analytics, Umami, Plausible and GoatCounter are supported. Set `analytics_disable = true` to turn everything off, or `respect_do_not_track = false` to disable DNT checks (Google still uses `[privacy.googleAnalytics]`).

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

Scripts are not loaded when disabled or when DNT is enabled; Google `gtag` is configured with `anonymize_ip: true`.

### Friend Links

```toml
[params.friends]
  "Friend Name" = "https://friend-site.com"
  "Another Friend" = "https://another-friend.com"
```

Friend links appear collapsed in the sidebar.

## 🌟 Advanced Features

### Slide Mode

```yaml
---
title: "My Presentation"
layout: "slide"
theme: "black"        # black / white / league / sky / beige / simple / serif
transition: "slide"   # none / fade / slide / convex / concave / zoom
titlepage: true
mathjax: true
---

# First Slide

Content...

..

# Next slide in the same section

...

# New Section
```

**Controls:**

- In content, `..` starts a vertical slide and `...` a new horizontal section
- ←→ switch main slides, ↑↓ switch sub-slides
- Esc shows the overview, F toggles fullscreen

### Math

Enable in front matter:

```yaml
---
mathjax: true
---
```

Use `$E = mc^2$` inline and `$$ ... $$` for display formulas. Both the main site and slide template load MathJax 4 directly, with incremental typesetting on slide changes; slide code highlighting uses the theme syntax stylesheet instead of Reveal's Monokai plugin.

### Mermaid Charts

Use a fenced code block directly (no front matter flag needed; `mermaid: true` also works):

````markdown
```mermaid
graph TD
    A[Start] --> B{Decision}
    B -->|Yes| C[Result 1]
    B -->|No| D[Result 2]
```
````

Mermaid loads on demand. `autoDark = true` (default) follows the system or manual `data-theme` choice and re-renders diagrams when the theme changes.

### Image Gallery

Set `layout: "gallery"` and add standard Markdown images in the body (reference-style images work too):

```markdown
![Cover](cover-192.png)
![External](https://via.placeholder.com/900x600.png?text=External+Image)
```

- Body text is shown as gallery intro; images are collected by the render hook and not shown inline
- Local page-bundle JPEG / PNG / WebP images get 480×360 thumbnails and are resized to at most 1920px wide for the lightbox; external images are used as-is
- Missing alt text falls back to the filename without extension
- Click a thumbnail to open the lightbox; ←/→ navigate, Esc closes, Tab is trapped in the dialog, and focus returns to the trigger button
- Quick start: `hugo new gallery/my-album/index.md` (uses `archetypes/gallery.md`)

### Wiki Links

```markdown
See [[hugo-guide]] and [[markdown-guide]] for more information.
```

- Matches by page filename or Page Bundle directory name, case-insensitive, with or without `.md`
- Generates a permalink to the target; missing targets render as a `<span class="wikilink-missing">`
- The lookup map is cached once per language; text inside `code`, `pre`, `script`, `style` and HTML tags is never replaced
- Style via `.wikilink` / `.wikilink-missing`

### Reading Meta, Post Navigation & Print

- Post headers and list items show estimated reading time (minimum 1 minute); post headers also show the length, estimated by `partials/reading-meta.html` (CJK characters plus Latin words for mixed text, words for English) with localized Chinese / English / Japanese labels.
- Posts get previous / next navigation at the bottom, scoped to the `posts` section and ordered by publish date (prev points to the older post, next to the newer one); at the first or last post only the existing direction is shown.
- The theme includes `@media print` rules in `assets/css/_print.scss`: printing or saving as PDF hides the sidebar, mobile bottom bar, TOC, reading progress, code toolbar, post navigation, series, related posts, comments and search modal; external links print their URL, code blocks wrap, and images/tables avoid page breaks where possible.

### Code Block Toolbar

Every fenced code block with a language (except Mermaid diagrams) gets a toolbar:

- Language label on the left
- Copy, Wrap and Lines buttons on the right; copy briefly shows “Copied”
- Blocks longer than `code_fold_lines` fold automatically with an expand/collapse button
- Wrap and line-number preferences are saved in localStorage; defaults come from `code_line_numbers`, `code_wrap` and `code_fold_lines = 0` (disable folding)

```toml
[params]
  code_line_numbers = false
  code_wrap = false
  code_fold_lines = 24
```

Colours follow the active palette in light, dark and e-ink modes; code blocks in the slide template omit the toolbar.

### Image Optimization & Sizing

- Local raster images (JPEG / PNG / WebP) emit AVIF + WebP `<source>` elements, the original format fallback, `srcset`, `width` / `height` and a 24px LQIP blurred background
- Adjust or disable extra formats with `image_formats = ["avif", "webp"]` (empty array disables conversion)
- Gallery thumbnails also emit AVIF / WebP and LQIP with responsive dimensions
- Use the `image` shortcode for external images, gallery images or explicit dimensions:

```markdown
{{</* image src="pic.png" alt="Example" width="800" height="450" */>}}
{{</* image src="https://example.com/photo.jpg" alt="External" ratio="16:9" */>}}
```

`width` / `height` prevent layout shift; `ratio` accepts values like `16:9` or `4:3`; inside a gallery page it joins the lightbox grid automatically.

### Callouts

GitHub-style alert syntax is supported:

```markdown
> [!NOTE]
> A note.

> [!TIP]
> A helpful tip.

> [!IMPORTANT]
> Important information.

> [!WARNING]
> A warning.

> [!CAUTION]
> Proceed with care.
```

You can also use the `callout` shortcode with a custom type and title; the body supports Markdown:

```markdown
{{</* callout type="warning" title="Custom title" */>}}
Some **Markdown** content.
{{</* /callout */>}}
```

Supported types: `note`, `tip`, `info`, `warning`, `important`, `caution`. Colours follow the active palette, and e-ink mode distinguishes callouts by their left border shape.

### Video Embeds

**Bilibili:** supports numeric `av` IDs or `BV` IDs.

```markdown
{{< bilibili av9523422 >}}
{{< bilibili BV1whUhBVE3B >}}
```

**YouTube:** use the video ID (the value after `v=`).

```markdown
{{< youtube dQw4w9WgXcQ >}}
```

Both shortcodes output a responsive 16:9 container that shows a poster with a play button first and **only loads the third-party player iframe after a click** (YouTube uses `youtube-nocookie.com`). YouTube accepts an optional second argument for a custom poster image, and Bilibili accepts a poster URL as well; pass `title` to customise the accessible title. Override `.video-embed` in custom CSS if needed.

### Third-party Scripts & Graceful Fallbacks

MathJax, Mermaid, Reveal and Giscus URLs can point to self-hosted or mirrored assets:

```toml
[params]
  giscus_js = 'https://giscus.app/client.js'
  mathjax_cdn = 'https://cdn.jsdelivr.net/npm/mathjax@4/tex-mml-chtml.js'
  mermaid_cdn = 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs'
  reveal_cdn = 'https://cdn.jsdelivr.net/npm/reveal.js@4.5.0'
```

When a script fails to load, math keeps its raw LaTeX and shows a notice, Mermaid keeps the raw diagram source with a notice, the slide template shows a failure notice instead of throwing, and comments show a localized fallback message.

### Image Gallery

The gallery lightbox supports arrow-key navigation, `Esc` close, Tab focus trapping, double-click / wheel zoom, and touch pinch-zoom, one-finger pan and double-tap zoom on mobile; switching images resets the zoom state.

## 🛠️ Custom Configuration

### Sidebar and Footer

```toml
[params]
  sidebar_position = 'left'   # left / right (default right)
  addition = 'Hold it in mind, and an echo will come'
```

- `addition` is rendered on its own line below the copyright automatically — no `<br>` / `</br>` in config; multi-line text is supported (`pre-line`)
- The drawer direction and toggle button follow `sidebar_position`
- The sidebar drawer closes on `Esc`, traps Tab focus while open and restores focus on close; opening it moves keyboard focus into the drawer
- A subtle Resound theme credit link is shown in the sidebar footer; disable it with `enable_theme_credit = false` or customise it with `theme_url` / `theme_name`

### Mobile Navigation, Article Series & Reading Progress

```toml
[params]
  enable_mobile_nav = true    # bottom navigation below 840px (default true)
```

- The bottom bar shows Home, the first three internal items from `[params.nav.items]`, and a search button; reorder the nav items to customise it, or set `enable_mobile_nav = false`.
- On mobile, a floating back-to-top button appears in the bottom-right corner after 600px of scrolling; clicking it scrolls smoothly to the top and respects `prefers-reduced-motion`.
- The mobile TOC is a collapsible nested list that automatically expands the parent sections of the section currently being read, while any level can still be expanded or collapsed manually.
- Article series: add `series: "Series Name"` to a post's front matter; posts sharing the value are listed by publish date ascending, with the current position (e.g. `2 / 5`) shown above related posts.
- Reading progress: posts show a thin progress bar at the top that follows the article scroll position and respects `prefers-reduced-motion`.

### Configuration Builder

Open `tools/config-builder.html` in a browser to visually pick a palette, compile-only palette subset, sidebar position, font mode, mobile navigation, code options, search index mode and robots/llms switches, then copy the generated `hugo.toml` snippet.

### Theme Palette

The theme ships seven palettes, each with a light and a dark half:

| palette | Light | Dark |
|---|---|---|
| `resound` (default) | warm terracotta headings on warm paper `#FFFDF9` | warm coral accents on deep brown `#17110F` |
| `inkandcoin` | Prussian blue `#1C3B57` on cotton paper `#F6F3EC` | mist blue `#9BB6CC` accents on pine-soot ink `#1A1B1E` |
| `moss` | moss green `#1F4D3A` on paper `#F5F2EA` | moss `#A9C7B4` accents on ink `#1E1E1C` |
| `eink` | ink on paper, hairlines between | inverted: paper on ink |
| `ocean` | tech blue `#1F5FA8` on `#F7FBFF` | light blue `#79B8FF` on `#0D141D` |
| `forest` | deep green `#2F6B4F` on `#F8FBF7` | light green `#8FD3A8` on `#0E1712` |
| `violet` | violet `#7B3FA0` on `#FDF9FF` | light violet `#CFA6F5` on `#140E1B` |

```toml
[params]
  palette = 'moss'   # resound, inkandcoin, moss, eink, ocean, forest or violet
  # Optional: compile and offer only the palettes this site uses
  palette_options = ['inkandcoin', 'moss', 'resound']
```

`eink` is for monochrome panels: no hue, using 1px ink rules, weight and border shapes for tags, code and callouts; selection is inverted and shadows become borders.

Light/dark follows the system and can be overridden manually in the sidebar; the saved choice is applied before first paint to avoid flashing. Every palette is emitted as CSS custom properties in one stylesheet keyed by `html[data-palette]`; the sidebar dropdown flips that attribute and stores the choice in localStorage. `palette` is only the initial default.

To add a palette, define its light/dark halves in `assets/css/_theme-colors.scss` and add its name, label and browser chrome colours to `layouts/partials/palettes.html`. Per-site colour overrides can be passed through `theme_color`, `secondary_color`, `link_color` and their `_dark` counterparts (converted to Sass module configuration internally). Styles are split into content, sidebar, widgets, gallery, UI, docs and palette modules under `assets/css/`.

Code colours come from the theme styles (`_syntax.scss` by day, the Monokai block in `_dark.scss` at night). Keep `[markup.highlight] noClasses = false` in the site config, otherwise Hugo emits inline colours that override the palette.

### SEO / GEO

The theme ships complete SEO and generative-engine outputs:

- `robots.txt` (set `enableRobotsTXT = true`): allows common AI crawlers and declares the sitemap
- Custom `sitemap.xml` with multilingual `hreflang`, `lastmod`, and `noindex`/search page exclusion
- Home pages emit `llms.txt` and `llms-full.txt` with site description, key pages, article index and full text (include `"LLMS", "LLMSFull"` in `[outputs] home`; the theme defaults already do this)
- Every page gets canonical, hreflang + x-default, Open Graph (including image dimensions and `article:*` metadata), Twitter Card, default robots directives, keywords and author
- JSON-LD: `WebSite` + `Person` on the home page; posts use `BlogPosting` linked to the home `Person` `@id` via `@graph`; `WebPage` elsewhere; three-level `BreadcrumbList`; front matter `faq` / `howto` emits `FAQPage` / `HowTo`
- JSON Feed 1.1 at `/feed.json` (and per language) with auto-discovery links in the head
- `<link rel="prev">` / `<link rel="next">` on paginated list pages
- IndexNow: `tools/indexnow.py` collects URLs from built output or a live sitemap and submits them to Bing and others; place `<key>.txt` at the site root
- Automatic OG share cards: when a page has no `featuredImage` / `image` or bundle cover, a 1200×630 PNG is rendered with `images.Text` using the active palette (title + site title and date); the theme ships a common CJK subset font, `params.og_font` can point to a full TTF, and `params.enable_og_image = false` disables generation
- Extra entity metadata:

```toml
[params]
  description = 'Site or home page description'
  author_url = 'https://yoursite.com/about/'
  author_same_as = ['https://github.com/yourname']
  twitter_site = '@yourname'
```

Pages with `layout: "search"` automatically output `noindex, nofollow`; other pages can set `noindex: true`, and sitemap / `llms.txt` skip them automatically.

### Font Configuration

The default is **system fonts** with zero web-font requests on first load. Readers can pick body, heading and code fonts from the sidebar; choices are stored in localStorage and web-font stylesheets are only injected when selected.

```toml
[params]
  font_mode = 'system'               # initial body preset
  font_options = ['system', 'lxgw', 'noto-serif', 'lxgw-neoxihei']
  font_heading_mode = 'inherit'      # inherit / smiley
  font_heading_options = ['inherit', 'smiley']
  font_code_mode = 'inherit'         # inherit / system / jetbrains-mono / lxgw-mono
  font_code_options = ['inherit', 'jetbrains-mono', 'lxgw-mono']
  enable_lxgw_wenkai = true
  lxgw_wenkai_cdn = 'https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/style.min.css'
```

Built-in presets:

- Body: `system`, `lxgw` (LXGW WenKai), `noto-serif` (Noto Serif SC), `lxgw-neoxihei` (LXGW Neo XiHei)
- Heading: `inherit`, `smiley` (Smiley Sans)
- Code: `inherit`, `system`, `jetbrains-mono`, `lxgw-mono` (LXGW WenKai Mono)

Override any preset CSS URL for self-hosting or mirrors:

```toml
[params.font_css_urls]
  lxgw = '/fonts/lxgw.css'
  noto-serif = ['/fonts/noto-serif-400.css', '/fonts/noto-serif-700.css']
  lxgw-neoxihei = '/fonts/lxgw-neoxihei.css'
  smiley = '/fonts/smiley.css'
  jetbrains-mono = '/fonts/jetbrains-mono.css'
```

- The default `system` preset makes no font CSS or font file requests
- Selecting a web font injects its stylesheet on demand; loading is non-blocking and a failure simply keeps fallback fonts
- `font_local_css` can point at a local LXGW WenKai stylesheet
- Setting `font_body` / `font_heading` / `font_code` creates a `custom` preset and uses it by default when `font_mode` is unset
- Saved options that are no longer allowed are ignored and fall back to the default

### Post Expiration Warning

```toml
[params]
  expire_days = 365  # defaults to 365 days
```

When `.Lastmod` is older than the configured number of days, a localized warning is shown at the top of the article.

### Featured Posts

1. Add `featured: true` in a post's front matter
2. Create a `layout: "featured"` page (e.g. `/featured/`) to list featured posts grouped by month

### Related Posts

Post pages show related articles at the bottom: Hugo `.Related` first, then same-category posts, and finally recent posts excluding the current page.

### Article Revision History

Shows a version selector in an article so readers can switch between the live version and older ones. Useful for tutorials and docs that stay alive, or for posts that get substantial rewrites.

> **Companion tool**: `tools/revise` (written in Go). It runs at *writing* time and never participates in the `hugo` build — without it the site still builds, just without the selector.

**Why a tool at all**

Archiving a version is three steps: copy the body, pin the copy to a URL, record the label → URL list in front matter. Doing that by hand a dozen times goes wrong (twice in one day, or when the keys already exist). The tool gets those three steps right and adds `undo`.

**Install**

```bash
# With Go
go install github.com/ifeitao/hugo-theme-resound/tools/cmd/revise@latest

# Or download the binary for your platform from Releases (no Go needed)
```

**Usage**

```bash
# Archive the current version and label the new one with today's date
revise content/posts/my-article.md

# Second revision on the same day
revise --label 2026-11-03-2 content/posts/my-article.md

# When [permalinks] rewrites the path, pass the page URL once
revise --base-url /2024/01/10/my-article/ content/posts/my-article.md

# Undo the last revision
revise undo content/posts/my-article.md
```

Commit before running. The tool is not a version control system; `git checkout -- content` is the real safety net.

**What it does**

```
content/posts/
├── my-article.md                    # live page: date untouched, lastmod updated
└── my-article.revisions/
    ├── 2024-01-10.md                # first version (archived copy)
    └── 2026-11-03.md                # second version
```

- Archives live in `<name>.revisions/<label>`, a **sibling** of the page — never inside a page bundle, whose root may hold only one `.md`
- Archived pages are pinned to `<base URL>revisions/<label>/` with `build: {list: never, render: true}`: reachable directly, absent from lists, taxonomies, RSS, search and the sitemap
- The live page only gets a new `lastmod`; `date` is **never** rewritten — under date-based permalinks that would silently move the article URL and break every inbound link

**Front matter contract (schema 1)**

```yaml
revisions_schema: 1
revision_current: "2026-11-03"          # which version this file is
revisions:                              # label → URL; the theme only reads this
  - label: "2024-01-10"
    url: "/2024/01/10/my-article/revisions/2024-01-10/"
  - label: "2026-11-03"
    url: "/2024/01/10/my-article/"
```

The theme never parses URLs or rebuilds paths — it iterates the list. A `revisions_schema` other than `1` renders nothing, so an old theme degrades instead of linking to missing pages.

**Without the tool**

Pages without a `revisions` field render nothing and need no configuration. Manual archiving works too: follow the directory layout and front matter contract above.

**Learn more**

- Tool source and options: [tools/README.md](tools/README.md)
- Hugo page bundle docs: https://gohugo.io/content-management/page-bundles/


## 🧪 Testing

The theme ships Playwright + axe smoke tests (`tests/smoke.spec.js`), screenshot-sampled visual regression checks (`tests/visual.spec.js`), built-output validation and Lighthouse CI budgets (`lighthouserc.json`).

- Smoke tests cover palette/theme switching, search (pinyin + filters), code tools (copy / wrap / lines / fold), responsive images (AVIF / WebP / LQIP), gallery zoom, reading metadata / TOC / post nav / series / progress, mobile bottom nav and back-to-top, mobile TOC expansion, sidebar focus trap, callouts, video facade, FAQ/HowTo structured data, JSON Feed, pagination links, generated OG cards, third-party failure fallbacks and WCAG 2 A/AA via axe
- `tests/visual.spec.js` screenshots light / dark / e-ink pages and asserts luminance and monochrome constraints
- `python3 tools/check_site.py exampleSite/public --base-url http://127.0.0.1:4173/` checks internal links, duplicate IDs, image alt text, taxonomy term pages, JSON / JSON-LD / XML
- `python3 tools/check_external_links.py exampleSite/public` runs external link monitoring (scheduled weekly in CI)
- Lighthouse budgets cover both Desktop and Mobile (Slow 4G emulation) Performance, Accessibility, Best Practices, SEO and script / stylesheet / image / font / total transfer sizes on the home, article and gallery pages

```bash
npm ci
npx playwright install chromium
npm test              # Playwright + axe smoke and visual tests
npm run check:site    # build + internal links / HTML / JSON-LD / XML
npm run check:links   # build + external links
npm run lighthouse    # Lighthouse CI budgets
```

### Documentation Demo Site

`exampleSite` includes live documentation pages:

- `/en/docs/shortcodes/`: callouts, images, video, code blocks, math, Mermaid, wiki links
- `/en/docs/components/`: callouts, long code toolbar, task list, tables, FAQ / HowTo structured data
- `/en/docs/palettes/`: all palettes side by side in light and dark with component previews

### Caching & Security Headers

The theme's `static/_headers` provides base security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`) and long-lived caching for fingerprinted assets on Netlify / Cloudflare Pages; `feed.json` is served as `application/feed+json`. GitHub Pages does not support custom response headers; set `params.content_security_policy` to emit a CSP meta tag instead (example in `themes/resound/hugo.toml`).

`npm test` / `npm run lighthouse` / `npm run check:site` build `exampleSite` into `exampleSite/public` (baseURL `http://127.0.0.1:4173/`), serve it with `tests/serve.py`, and run the checks; third-party CDN requests are blocked in CI for deterministic results.

## 📝 License

MIT License

Copyright (c) 2024 ifeitao

## 🚀 Deployment

### GitHub Pages (automatic)

1. Fork this repository or push it to your GitHub repository
2. Settings → Pages → Source: "GitHub Actions"
3. Pushing to `main` builds and deploys `exampleSite` via `.github/workflows/demo.yml`

### Netlify one-click deploy

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/ifeitao/hugo-theme-resound)

The included `netlify.toml` builds `exampleSite` (installs Dart Sass automatically, uses Hugo 0.172.1):

- Production builds use `$URL` as `baseURL`
- Preview builds use `$DEPLOY_PRIME_URL` as `baseURL` (with `--buildFuture`)
- Publish directory: `exampleSite/public`

### Other platforms

The theme also works on Vercel, Cloudflare Pages or self-hosted setups; make sure the build environment has Hugo >= 0.172.0 and a working `sass` binary.

## ❤️ Contribution

Issues and Pull Requests are welcome!

## 🔗 Links

- **Theme Repository**: https://github.com/ifeitao/hugo-theme-resound
- **Example Site**: https://hugo-theme-resound.netlify.app/
- **Hugo Official Documentation**: https://gohugo.io/documentation/

---

*Resound - Make Your Content Resound* 🎵
