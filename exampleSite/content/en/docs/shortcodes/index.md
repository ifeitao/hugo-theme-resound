---
title: "Shortcodes"
url: "/en/docs/shortcodes/"
date: 2026-12-21
toc: true
---

These examples cover Resound's built-in shortcodes and Markdown extensions. Some components depend on third-party services; when they are blocked in tests the page stays readable.

## Callout shortcode

{{< callout type="note" title="Note" >}}
Markdown works inside callouts, including **bold** and [links](https://gohugo.io).
{{< /callout >}}

{{< callout type="warning" title="Warning" >}}
Back up your configuration before changing it.
{{< /callout >}}

{{< callout type="tip" >}}
When `title` is omitted, the localized default title is used.
{{< /callout >}}

## GitHub Alerts

> [!NOTE]
> This is a note.

> [!TIP]
> This is a tip.

> [!IMPORTANT]
> This is important information.

> [!WARNING]
> This is a warning.

> [!CAUTION]
> Proceed with caution.

## Images and sizing

Local page bundle images automatically get AVIF / WebP, responsive srcset, width / height and an LQIP placeholder:

{{< image src="pic.png" alt="Resound logo" width="500" height="500" >}}

External or gallery images can specify `width` / `height` / `ratio`, for example:

{{< image src="https://example.com/photo.jpg" alt="External image placeholder (not loaded offline)" ratio="16:9" >}}

## Video embeds

Players load only after the cover is clicked, keeping third-party iframes off the first paint:

{{< youtube w7Ft2ymGmfc >}}

{{< bilibili BV1whUhBVE3B >}}

## Code block tools

```python
# Blocks longer than code_fold_lines fold automatically
def greet(name):
    return f"Hello, {name}!"
```

## Math and diagrams

<div class="math-placeholder">
Inline: $E = mc^2$; block:
</div>

$$ \int_{-\infty}^{\infty} e^{-x^2} dx = \sqrt{\pi} $$

```mermaid
graph TD
  A[Start] --> B{Continue?}
  B -->|Yes| C[Run]
  B -->|No| D[End]
  C --> D
```

## Wiki links

See [[markdown-guide]] and [[math-example]]; wiki links resolve within the current language.
