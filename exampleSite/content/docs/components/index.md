---
title: "组件与样式"
url: "/docs/components/"
toc: true
faq:
  - question: "如何启用提示框？"
    answer: "直接使用 GitHub Alerts 语法，或通过 callout shortcode 自定义标题与类型。"
  - question: "代码块工具栏可以关闭吗？"
    answer: "可以通过 code_fold_lines、code_line_numbers 和 code_wrap 参数控制默认行为。"
howto:
  name: "如何在文章中启用提示框"
  description: "在文章正文中添加提示框的简单步骤。"
  steps:
    - name: "写入 Alert 语法"
      text: "在引用块第一行写入 [!NOTE] 或 [!WARNING]，然后换行写内容。"
    - name: "或者使用 callout 短代码"
      text: "调用 callout shortcode 并指定 type 与 title。"
date: 2026-12-21
---

## 提示框与标注

> [!NOTE]
> 默认的提示框样式。

{{< callout type="tip" title="自定义标题" >}}
你可以用 shortcode 自定义标题与类型。
{{< /callout >}}

## 长代码块与工具栏

下面的代码块超过 24 行，会显示折叠按钮；工具栏提供复制、折行与行号开关。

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
// 更多示例行
// 更多示例行
// 更多示例行
// 更多示例行
// 更多示例行
// 更多示例行
```

## 任务列表

- [x] 已完成任务
- [ ] 待办任务
- [ ] 另一项待办

## 表格与脚注

内容支持普通 Markdown、表格、代码块与脚注[^1]。

| 功能 | 状态 |
|------|:----:|
| 搜索筛选 | ✅ |
| 拼音匹配 | ✅ |
| 视频 facade | ✅ |

[^1]: 这是一个脚注。

## 更多演示

- [图片画廊](/gallery/)
- [搜索页面](/search/)
- [Markdown 完整指南](/posts/markdown-guide/)
- [幻灯片演示](/posts/slide-demo/)
