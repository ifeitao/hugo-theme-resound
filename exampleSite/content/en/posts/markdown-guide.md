---
title: "Complete Markdown Syntax Guide"
date: 2026-12-11T09:00:00+08:00
categories: ["Tutorial"]
tags: ["Markdown", "Writing", "Syntax"]
toc: true
featured: true
url: "/en/posts/markdown-guide/"
---

Complete Markdown syntax reference guide.

<!--more-->

## Headers

```markdown
# H1 Header
## H2 Header
### H3 Header
#### H4 Header
##### H5 Header
###### H6 Header
```

## Text Styles

**Bold Text**

*Italic Text*

***Bold and Italic Text***

~~Strikethrough~~

## Lists

### Unordered Lists

- Item 1
- Item 2
  - Sub-item 2.1
  - Sub-item 2.2
- Item 3

### Ordered Lists

1. First item
2. Second item
3. Third item

### Task Lists

- [x] Completed task
- [ ] Incomplete task
- [ ] To-do item

## Links and Images

### Links

[Hugo Official Site](https://gohugo.io)

[Resound Theme](https://github.com/ifeitao/hugo-theme-resound)

### Images

```markdown
![Alt Text](/images/example.png)
```

## Blockquotes

> This is a quote.
> 
> It can span multiple lines.

Nested quotes:

> First level quote
>> Second level quote
>>> Third level quote

## Code

### Inline Code

Use `code` for inline code.

### Code Blocks

```python
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

print(fibonacci(10))
```

```go
package main

import "fmt"

func main() {
    fmt.Println("Hello, Resound!")
}
```

```rust
fn main() {
    println!("Hello, Resound!");
}
```

## Tables

| Left Align | Center Align | Right Align |
|:-----------|:------------:|------------:|
| Content 1  | Content 2    | Content 3   |
| A          | B            | C           |
| Long content | Medium     | Short       |

Complex table:

| Feature | Resound | Other Themes | Description |
|---------|:-------:|:------------:|-------------|
| Responsive | ✅ | ⚠️ | Perfect support |
| Search | ✅ | ❌ | Frontend search |
| TOC | ✅ | ⚠️ | Auto highlight |
| Slides | ✅ | ❌ | Reveal.js |

## Horizontal Rules

---

***

___

## HTML Tags

You can use HTML in Markdown:

<div style="color: #8b0000;">
This is red text
</div>

<details>
<summary>Click to expand</summary>

This is hidden content.

Can contain any Markdown syntax.

</details>

## Footnotes

This is text with a footnote[^1].

This is another footnote[^note].

[^1]: This is the content of the footnote.
[^note]: This is another detailed explanation of the footnote.

## Definition Lists

Term 1
: Definition 1

Term 2
: Definition 2a
: Definition 2b

## Abbreviations

<abbr title="Hyper Text Markup Language">HTML</abbr> is Hyper Text Markup Language.

Hugo's default Goldmark renderer does not parse Markdown abbreviation definitions, so this example uses the HTML `<abbr>` tag directly.

## Emoji

Use Unicode emoji directly: 😄 ❤️ 👍 🚀

The theme's default config enables `enableEmoji` for supported emoji shortcodes as well.

## Keyboard Keys

<kbd>Ctrl</kbd> + <kbd>C</kbd> Copy

<kbd>Ctrl</kbd> + <kbd>V</kbd> Paste

<kbd>Ctrl</kbd> + <kbd>Z</kbd> Undo

## Superscript and Subscript

H<sub>2</sub>O (subscript)

X<sup>2</sup> (superscript)

Goldmark does not enable the `~` / `^` extensions by default; plain `<sub>` / `<sup>` HTML renders reliably.

## Highlight

<mark>Highlighted text</mark>

## Callouts

GitHub-style alerts are supported:

> [!NOTE]
> This is a note message.

> [!TIP]
> This is a tip message.

> [!IMPORTANT]
> This is important information.

> [!WARNING]
> This is a warning message.

> [!CAUTION]
> Proceed with caution.

You can also use the `callout` shortcode for a custom title:

{{< callout type="warning" title="Custom title" >}}
Markdown works inside callouts.
{{< /callout >}}

## Summary

Markdown is a lightweight markup language that is easy to learn and use. Resound uses Hugo's default Goldmark renderer: CommonMark plus common GitHub-flavored extensions such as tables, task lists, footnotes, strikethrough and alerts. For syntax outside that set, write HTML directly or use a shortcode.

---

**Happy Writing!** ✍️