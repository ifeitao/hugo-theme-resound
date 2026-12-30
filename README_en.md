# Resound - Hugo Theme

> **Make Your Content Resound**

[中文](README.md)

An elegant, feature-rich Hugo blog theme with seven palettes, light/dark mode, site search, gallery, slides, multilingual support and complete SEO / GEO output.

[![Hugo](https://img.shields.io/badge/Hugo-%5E0.172.0-ff4088?style=flat-square&logo=hugo)](https://gohugo.io/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)
[![Demo](https://img.shields.io/badge/Demo-Live-success?style=flat-square)](https://hugo-theme-resound.netlify.app/)

## Live Demo

- **Demo site**: <https://hugo-theme-resound.netlify.app/en/>
- **Documentation**: [/en/docs/](https://hugo-theme-resound.netlify.app/en/docs/) · [Shortcodes](https://hugo-theme-resound.netlify.app/en/docs/shortcodes/) · [Palettes](https://hugo-theme-resound.netlify.app/en/docs/palettes/)
- **Deploy status**: [![Netlify Status](https://api.netlify.com/api/v1/badges/03f43471-68d3-4eb0-9eae-861dff7a3bcc/deploy-status)](https://app.netlify.com/projects/hugo-theme-resound/deploys)

## Features

- Seven palettes (`resound`, `inkandcoin`, `moss`, `eink`, `ocean`, `forest`, `violet`) with light/dark mode, switchable from the sidebar
- Left or right sidebar, collapsible personalization panel, TOC, archive / featured / categories / tags and reading progress
- Global search modal (`⌘K` / `Ctrl+K`) and standalone search page with pinyin, multi-keyword matching, filters and highlights
- Content extras: MathJax 4, Mermaid, slide mode, code block toolbar, callouts, wiki links and click-to-load video embeds
- Image optimization: AVIF / WebP responsive images, LQIP placeholders, and a lightbox gallery with zoom
- Multilingual UI (Chinese / English / Japanese), on-demand font switching and print styles
- Comments (Giscus / Utterances / Waline) and privacy-friendly analytics
- RSS 2.0, JSON Feed 1.1, `llms.txt`, JSON-LD, sitemap and automatic OG share cards
- Mobile bottom navigation, back-to-top, accessibility support and a 404 mini game
- Optional [article revision history](tools/README.md) tooling

## Quick Start

Requires **Hugo >= 0.172.0** and [Dart Sass](https://sass-lang.com/dart-sass/) (`sass` available on PATH).

```bash
hugo new site my-blog
cd my-blog
git init
git submodule add https://github.com/ifeitao/hugo-theme-resound.git themes/resound
cp themes/resound/hugo.toml hugo.toml
hugo server -D
```

Set at least `baseURL`, `title` and `theme = 'resound'`. The theme ships a complete default config; every available option is documented inline in [`hugo.toml`](hugo.toml), with a site example in [`exampleSite/hugo.toml`](exampleSite/hugo.toml).

The archive, featured and search pages use `layout: archive`, `layout: featured` and `layout: search`; see the matching files in [`exampleSite/content`](exampleSite/content). Front matter keys such as `toc`, `series`, `mathjax`, `mermaid`, `featured`, `noindex`, `layout` and `revisions` are also demonstrated there.

> If you write your own config, keep `[markup.highlight] noClasses = false`; otherwise Hugo's inline highlight colours override the theme palette.

## Configuration and Docs

- [`hugo.toml`](hugo.toml): full default configuration with inline comments (palettes, fonts, comments, analytics, code blocks, search, SEO, etc.)
- [`tools/config-builder.html`](tools/config-builder.html): visual config snippet builder that opens directly in a browser
- [`exampleSite/content/en/docs/`](exampleSite/content/en/docs/): shortcodes, components and palette preview
- [`exampleSite/`](exampleSite): complete trilingual demo site (中文 / English / 日本語)
- [`tools/README.md`](tools/README.md): installation and usage of the `revise` tool

## Development and Testing

```bash
npm ci
npx playwright install chromium
npm test              # Playwright + axe smoke, visual and accessibility tests
npm run check:site    # Build and validate internal links, HTML, JSON-LD and XML
npm run check:links   # External link check
npm run lighthouse    # Lighthouse CI budgets
```

## Deployment

The repository includes [`netlify.toml`](netlify.toml) and a [GitHub Pages workflow](.github/workflows/demo.yml) that build `exampleSite`. For other platforms, provide Hugo >= 0.172.0 and Dart Sass.

## License

[MIT](LICENSE) © ifeitao
