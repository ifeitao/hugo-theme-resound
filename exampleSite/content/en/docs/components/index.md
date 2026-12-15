---
title: "Components & Styles"
url: "/en/docs/components/"
---

> [!WARNING]
> A warning rendered as a callout.

Long code blocks fold automatically and get copy / wrap / line-number controls.

```javascript
// Resound code block demo
function fib(n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}
const results = [];
for (let i = 0; i < 12; i++) {
  results.push({ index: i, value: fib(i), label: `fib(${i})` });
}
function summarize(rows) {
  return rows.map((row) => `${row.label} = ${row.value}`).join('\n');
}
console.log(summarize(results));
// extra line
// extra line
// extra line
// extra line
// extra line
// extra line
// extra line
// extra line
// extra line
// extra line
// extra line
// extra line
// extra line
```
