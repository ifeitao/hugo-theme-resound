---
title: "コンポーネントとスタイル"
url: "/ja/docs/components/"
date: 2026-12-21
toc: true
faq:
  - question: "コールアウトを有効にするには？"
    answer: "GitHub Alerts 記法を直接使うか、タイトルと種類を指定できる callout ショートコードを使います。"
  - question: "コードブロックのツールバーは無効にできますか？"
    answer: "折りたたみ、行番号、折り返しのデフォルト値は code_fold_lines、code_line_numbers、code_wrap で制御できます。"
howto:
  name: "記事にコールアウトを追加する方法"
  description: "記事本文にコールアウトを追加する簡単な手順です。"
  steps:
    - name: "Alert 記法を書く"
      text: "引用ブロックの 1 行目に [!NOTE] や [!WARNING] を書き、次の行から本文を続けます。"
    - name: "または callout ショートコードを使う"
      text: "callout ショートコードで type と title を指定します。"
---

## コールアウトと注釈

> [!NOTE]
> デフォルトのノート表示です。

{{< callout type="tip" title="カスタムタイトル" >}}
ショートコードでタイトルと種類を自由に指定できます。
{{< /callout >}}

## 長いコードブロックとツールバー

24 行を超えるコードブロックは折りたたみボタンが表示され、ツールバーからコピー、折り返し、行番号の切り替えができます。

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

## タスクリスト

- [x] 完了したタスク
- [ ] 未完了のタスク
- [ ] もう一つのタスク

## テーブルと脚注

通常の Markdown、テーブル、コードブロック、脚注に対応しています[^1]。

| 機能 | 対応 |
|------|:----:|
| 検索フィルター | ✅ |
| ピンイン検索 | ✅ |
| 動画ファサード | ✅ |

[^1]: これは脚注です。

## その他のデモ

- [画像ギャラリー](/ja/gallery/)
- [検索ページ](/ja/search/)
- [数式サンプル](/ja/posts/math-example/)
- [スライドデモ](/ja/posts/slide-demo/)
