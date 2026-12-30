---
title: "Components & Styles"
url: "/en/docs/components/"
date: 2026-12-21
toc: true
faq:
  - question: "How do I enable callouts?"
    answer: "Use GitHub Alerts syntax directly, or the callout shortcode for custom titles and types."
  - question: "Can the code block toolbar be turned off?"
    answer: "The defaults for folding, line numbers and wrapping are controlled by code_fold_lines, code_line_numbers and code_wrap."
howto:
  name: "How to add a callout to a post"
  description: "A few simple steps to add a callout in article content."
  steps:
    - name: "Write the Alert syntax"
      text: "Put [!NOTE] or [!WARNING] on the first line of a blockquote, then continue on the next line."
    - name: "Or use the callout shortcode"
      text: "Call the callout shortcode with type and title."
---

## Callouts and alerts

> [!NOTE]
> A default note callout.

{{< callout type="tip" title="Custom title" >}}
Use the shortcode to customize title and type.
{{< /callout >}}

## Long code blocks and toolbar

The block below exceeds 24 lines, so it gets a fold button; the toolbar provides copy, wrap and line-number toggles.

```javascript
// Resound code block demo
function fib(n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}
const results = [];
for (let i = 0; i < 12; i++) {
  results.push({
    index: i,
    value: fib(i),
    label: `fib(${i})`
  });
}
function summarize(rows) {
  return rows.map((row) => {
    return `${row.label} = ${row.value}`;
  }).join('\n');
}
const items = [
  { name: 'alpha', active: true },
  { name: 'beta', active: false },
  { name: 'gamma', active: true },
  { name: 'delta', active: false },
  { name: 'epsilon', active: true }
];
console.log(summarize(results));
console.log(items.filter((item) => item.active).map((item) => item.name));
export { fib, summarize };
// extra demo line
// extra demo line
// extra demo line
// extra demo line
// extra demo line
// extra demo line
```

## Task lists

- [x] Finished task
- [ ] Open task
- [ ] Another task

## Tables and footnotes

Content supports regular Markdown, tables, code blocks and footnotes[^1].

| Feature | Status |
|---------|:------:|
| Search filters | ✅ |
| Pinyin matching | ✅ |
| Video facade | ✅ |

[^1]: This is a footnote.

## More demos

- [Image gallery](/en/gallery/)
- [Search page](/en/search/)
- [Markdown syntax guide](/en/posts/markdown-guide/)
- [Slide demo](/en/posts/slide-demo/)
