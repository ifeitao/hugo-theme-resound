---
title: "ショートコード"
url: "/ja/docs/shortcodes/"
date: 2026-12-21
toc: true
---

Resound の組み込みショートコードと Markdown 拡張のデモです。一部のコンポーネントは外部サービスに依存しますが、オフラインでもページは読みやすく表示されます。

## コールアウトショートコード

{{< callout type="note" title="注意" >}}
**太字**や[リンク](https://gohugo.io)を含む Markdown が使えます。
{{< /callout >}}

{{< callout type="warning" title="警告" >}}
設定を変更する前にバックアップしてください。
{{< /callout >}}

{{< callout type="tip" >}}
`title` を省略すると現在の言語のデフォルトタイトルが使われます。
{{< /callout >}}

## GitHub Alerts

> [!NOTE]
> これはノートです。

> [!TIP]
> これはヒントです。

> [!IMPORTANT]
> これは重要な情報です。

> [!WARNING]
> これは警告です。

> [!CAUTION]
> 慎重に操作してください。

## 画像とサイズ

ローカルの page bundle 画像は AVIF / WebP、レスポンシブ srcset、幅と高さ、LQIP プレースホルダーを自動生成します：

{{< image src="pic.png" alt="Resound ロゴ" width="500" height="500" >}}

外部画像やギャラリー画像は `width` / `height` / `ratio` を指定できます：

{{< image src="https://example.com/photo.jpg" alt="外部画像のプレースホルダー（オフライン時は読み込まれません）" ratio="16:9" >}}

## 動画埋め込み

クリックするまでプレーヤーを読み込まないため、初回表示時にサードパーティ iframe のリクエストが発生しません：

{{< youtube w7Ft2ymGmfc >}}

{{< bilibili BV1whUhBVE3B >}}

## コードツールバー

```python
# code_fold_lines を超えるコードは自動で折りたたまれます
def greet(name):
    return f"Hello, {name}!"
```

## 数式と図表

<div class="math-placeholder">
インライン：$E = mc^2$；ブロック：
</div>

$$ \int_{-\infty}^{\infty} e^{-x^2} dx = \sqrt{\pi} $$

```mermaid
graph TD
  A[開始] --> B{続けますか？}
  B -->|はい| C[実行]
  B -->|いいえ| D[終了]
  C --> D
```

## Wiki リンク

[[welcome]] と [[math-example]] を参照してください。
