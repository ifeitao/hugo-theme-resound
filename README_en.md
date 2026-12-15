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

- 🎨 **Seven palettes, light & dark**: `resound` (warm terracotta), `inkandcoin` (Prussian blue on cotton paper), `moss` (moss green), `eink` (monochrome e-ink), `ocean` (tech blue), `forest` (deep green), `violet` (violet). All tokens are CSS custom properties, swapped without reload and remembered in localStorage
- 🌓 **Light / dark mode**: follows the system, with a manual toggle in the sidebar; applied before first paint to avoid flashing
- 🎯 **Sidebar navigation**: left or right placement, multi-level menus, external links, RSS, language picker, palette and theme controls, friend links, back-to-top
- 📚 **Table of contents**: server-rendered by Hugo, scroll highlighting, collapsible `<details>` in the sidebar on mobile, hide/show on desktop
- 📄 **List pages & pagination**: section pages show excerpts and pagination; archive and featured pages group by month; category/tag term pages list their posts
- 🔍 **Site search**: global search modal (`⌘K` / `Ctrl+K` or `/`, lazy index loading, keyboard navigation) plus a standalone search page; per-language index, multi-keyword AND matching, highlighted snippets, debounced input; the index stores summaries and headings by default to stay compact, with an optional full-content mode
- 📝 **Wiki links**: `[[filename]]` cross-references cached per language, safe inside code blocks and HTML attributes
- 🖼️ **Image handling**: local raster images in articles get `srcset`; galleries generate 480×360 thumbnails and full images capped at 1920px, with focus trap and keyboard support in the lightbox
- 💻 **Code block toolbar**: language label and one-click copy with localized feedback, styled for light, dark and e-ink palettes
- 🧮 **Math**: optional MathJax 4 loading
- 📊 **Mermaid diagrams**: loaded on demand, follows light/dark mode and re-renders when the theme changes
- 🎬 **Slide mode**: built on Reveal.js with title page, sections, MathJax 4 math, and the same syntax colours as the main site
- 💬 **Comments**: Giscus integration, synced with the light/dark theme
- 📡 **RSS**: full RSS 2.0 with content, categories and tags
- 📈 **Google Analytics**: supports `disable` and `respectDoNotTrack`; the script is not loaded when DNT is enabled
- 🔍 **SEO / GEO**: canonical, multilingual hreflang, Open Graph / Twitter Card, JSON-LD, sitemap, robots.txt, `llms.txt` and `llms-full.txt`
- 🖼️ **Automatic OG share cards**: pages without a cover get a generated 1200×630 PNG share card using the active palette and a bundled CJK font subset
- 🧪 **E2E & accessibility tests**: Playwright + axe smoke tests cover palette/theme switching, search, code toolbar, TOC, gallery and WCAG 2 A/AA
- ✨ **Fonts**: optional LXGW WenKai loaded non-blockingly
- 🗂️ **Revision history**: version picker powered by the optional `tools/revise` tool
- 🎮 **404 page**: localized in Chinese / English / Japanese, palette-aware dinosaur game
- 📱 **Mobile experience**: bottom navigation on small screens (optional), TOC tucked into the sidebar, responsive layout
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
  home = ['HTML', 'RSS', 'JSON', 'LLMS', 'LLMSFull']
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

- Press `⌘K` / `Ctrl+K` (or `/` outside inputs) on any page to open the global search modal; the index is fetched on first open. The sidebar and mobile bottom bar also include search buttons.
- The standalone search page remains available via `layout: "search"`; keep `JSON` in `[outputs] home`.
- The theme emits one `index.json` per language; both the modal and the search page load only the current language's index.
- Space-separated keywords use AND matching across title, categories, tags and content; results highlight matches and show a context snippet.
- By default the index stores the summary (up to 300 characters) and table-of-contents headings (up to 160 characters) for a much smaller file; set `search_full_content = true` under `[params]` to index body text (up to 2000 characters per page).
- `?q=keyword` deep links work; the search page automatically outputs `noindex, nofollow`.

### Comment System (Giscus)

```toml
[params]
  comments_provider = 'giscus'

  [params.giscus]
    repo = 'username/repo'
    repo_id = 'your-repo-id'
    category = 'General'
    category_id = 'your-category-id'
    mapping = 'pathname'
    lang = 'en'
    theme_light = 'light'
    theme_dark = 'dark_dimmed'
```

Giscus is the built-in comment provider; it automatically follows the site's light/dark mode.

### Google Analytics

```toml
[params]
  analytics_provider = 'google'
  google_analytics = 'G-XXXXXXXXXX'

[privacy.googleAnalytics]
  disable = false
  respectDoNotTrack = true
```

The analytics script is not loaded when `disable = true` or the browser sends Do Not Track; `gtag` is configured with `anonymize_ip: true`.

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

Every fenced code block with a language (except Mermaid diagrams) gets a toolbar with a language label and a “Copy code” button that briefly shows “Copied” on success. Colours follow the active palette in light, dark and e-ink modes; code blocks in the slide template omit the toolbar.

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

Open `tools/config-builder.html` in a browser to visually pick a palette, sidebar position, mobile navigation, search index mode and font switch, then copy the generated `hugo.toml` snippet.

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
```

`eink` is for monochrome panels: no hue, using 1px ink rules, weight and border shapes for tags, code and callouts; selection is inverted and shadows become borders.

Light/dark follows the system and can be overridden manually in the sidebar; the saved choice is applied before first paint to avoid flashing. Every palette is emitted as CSS custom properties in one stylesheet keyed by `html[data-palette]`; the sidebar dropdown flips that attribute and stores the choice in localStorage. `palette` is only the initial default.

To add a palette, define its light/dark halves in `assets/css/_theme-colors.scss` and add its name, label and browser chrome colours to `layouts/partials/palettes.html`. Per-site colour overrides can be passed through `theme_color`, `secondary_color`, `link_color` and their `_dark` counterparts (converted to Sass module configuration internally).

Code colours come from the theme styles (`_syntax.scss` by day, the Monokai block in `_dark.scss` at night). Keep `[markup.highlight] noClasses = false` in the site config, otherwise Hugo emits inline colours that override the palette.

### SEO / GEO

The theme ships complete SEO and generative-engine outputs:

- `robots.txt` (set `enableRobotsTXT = true`): allows common AI crawlers and declares the sitemap
- Custom `sitemap.xml` with multilingual `hreflang`, `lastmod`, and `noindex`/search page exclusion
- Home pages emit `llms.txt` and `llms-full.txt` with site description, key pages, article index and full text (include `"LLMS", "LLMSFull"` in `[outputs] home`; the theme defaults already do this)
- Every page gets canonical, hreflang + x-default, Open Graph (including image dimensions and `article:*` metadata), Twitter Card, default robots directives, keywords and author
- JSON-LD: `WebSite` + `Person` on the home page, `Article` for posts, `WebPage` elsewhere, plus three-level `BreadcrumbList`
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

```toml
[params]
  enable_lxgw_wenkai = true
  lxgw_wenkai_cdn = 'https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/style.min.css'
```

LXGW WenKai is loaded from a CDN: the theme adds `preconnect` for `cdn.jsdelivr.net`, loads the stylesheet non-blockingly and includes a `<noscript>` fallback. Set `enable_lxgw_wenkai = false` to disable it, or point `lxgw_wenkai_cdn` at a self-hosted / alternative CDN URL.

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

The theme ships Playwright + axe smoke tests (`tests/smoke.spec.js`) and Lighthouse CI performance budgets (`lighthouserc.json`), covering palette and theme switching, the global search modal, the standalone search page, code toolbar, reading metadata / TOC / post nav / series / progress bar, mobile bottom navigation, mobile bottom navigation and back-to-top, mobile TOC expansion, sidebar focus trapping, callouts, video facades, gallery lightbox focus management, generated OG share cards, axe WCAG 2 A/AA checks, and Lighthouse Performance / Accessibility / Best Practices / SEO scores plus script, stylesheet, image, font and total transfer-size budgets on the home, article and gallery pages.

```bash
npm ci
npx playwright install chromium
npm test              # Playwright + axe smoke tests
npm run lighthouse    # Lighthouse CI performance & size budgets
```

`npm test` / `npm run lighthouse` build `exampleSite` into `exampleSite/public` (baseURL `http://127.0.0.1:4173/`), serve it with `tests/serve.py`, and run the checks; third-party CDN requests are blocked in CI for deterministic results.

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
