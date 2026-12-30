---
title: "Resound テーマへようこそ"
date: 2026-12-15T10:00:00+08:00
categories: ["チュートリアル"]
tags: ["Hugo", "Resound", "はじめに"]
toc: true
url: "/ja/posts/welcome/"
---

Resound へようこそ。あなたのコンテンツを響かせる Hugo ブログテーマです。

<!--more-->

このデモサイトは Resound 自身でレンダリングされており、現在の主な機能とコンポーネントを紹介しています。[ドキュメント](/ja/docs/)、[ギャラリー](/ja/gallery/)、[配色比較](/ja/docs/palettes/) もぜひご覧ください。

## テーマの特徴

### 配色と読書体験

- **7 種類の配色** - `resound`、`inkandcoin`、`moss`、`eink`、`ocean`、`forest`、`violet`。それぞれライト / ダーク対応
- **ライト / ダークモード** - システム設定に追従し、サイドバーから手動切り替えも可能
- **フォント切り替え** - デフォルトはシステムフォント（外部リクエストなし）。必要に応じて霞鹜文楷、思源宋体、霞鹜新晰黑、得意黑、JetBrains Mono を利用可能
- **読書体験** - 読了時間と文字数、目次、シリーズナビ、前後の記事、読書プログレス、印刷スタイル

### ナビゲーションと検索

- **サイドバー** - 左 / 右配置、多階層メニュー、フレンドリンク、ページトップへ戻るボタン。配色、フォント、言語は折りたたみ可能なパーソナライズパネルに
- **サイト内検索** - グローバル検索モーダル（`⌘K` / `Ctrl+K` または `/`）と専用検索ページ。複数キーワード、ピンイン、カテゴリ / タグ絞り込み、ハイライトに対応
- **アーカイブ、カテゴリ、タグ** - アーカイブと特集は月別にグループ化
- **モバイル** - 下部ナビゲーション（無効化可能）、サイドバー目次、ページトップへ戻るボタン

### コンテンツ拡張

- **スライドモード** - Reveal.js によるプレゼンテーション表示、タイトルページ、セクション、MathJax 4 に対応
- **数式と図表** - MathJax 4 をオプション読み込み、Mermaid は遅延読み込みでライト / ダークに追従
- **画像とギャラリー** - AVIF / WebP、レスポンシブ `srcset`、LQIP プレースホルダー、ライトボックスとキーボード操作、ズーム
- **コードブロックツールバー** - 言語ラベル、コピー、折り返し、行番号、長いコードの自動折りたたみ
- **コールアウト** - GitHub Alerts 記法と `callout` ショートコード
- **Wiki リンク** - `[[ファイル名]]` で記事間リンク
- **動画埋め込み** - クリック後にプレーヤーを読み込むファサード方式
- **コメントと統計** - Giscus / Utterances / Waline、Google Analytics / Umami / Plausible / GoatCounter
- **記事リビジョン** - オプションの `tools/revise` ツールでバージョン切り替え

### 出力

- **多言語** - 中国語、英語、日本語の UI 文言を内蔵
- **フィード** - RSS 2.0、JSON Feed 1.1、`llms.txt`、`llms-full.txt`
- **SEO / GEO** - canonical、hreflang、Open Graph、Twitter Card、JSON-LD、sitemap、robots.txt
- **OG シェア画像の自動生成** - カバー画像がないページに 1200×630 PNG を生成
- **404 ページ** - 配色に追従する 404 シグナル探索ミニゲーム

## クイックスタート

### 必要条件

- Hugo >= 0.172.0
- [Dart Sass](https://sass-lang.com/dart-sass/)（テーマは `css.Sass` でスタイルをコンパイル）

### テーマのインストール

```bash
git submodule add https://github.com/ifeitao/hugo-theme-resound.git themes/resound
```

### サイト設定

`hugo.toml` に設定します：

```toml
theme = 'resound'

[params]
  slogan = 'あなたのサイトのスローガン'
  author = 'あなたの名前'
  palette = 'resound'
  sidebar_position = 'right'
```

すべての設定項目はテーマリポジトリの [README](https://github.com/ifeitao/hugo-theme-resound) を参照してください。

### 記事を作成

```bash
hugo new posts/my-first-post.md
```

## ヒント

### 目次を有効にする

記事の front matter に追加：

```yaml
toc: true
```

### コードハイライト

```python
def hello_world():
    print("Hello, Resound!")
    return True
```

```javascript
function greet(name) {
  console.log(`Hello, ${name}!`);
  return true;
}
```

### テーブル

| 機能 | 対応 | 説明 |
|------|------|------|
| レスポンシブ | ✅ | 完全対応 |
| 検索 | ✅ | モーダル + 専用ページ |
| コメント | ✅ | Giscus / Utterances / Waline |
| スライド | ✅ | Reveal.js |

## その他のデモ

- [テーマドキュメント](/ja/docs/)
- [画像ギャラリー](/ja/gallery/)
- [数式サンプル](/ja/posts/math-example/)
- [Mermaid 図サンプル](/ja/posts/mermaid-example/)
- [スライドデモ](/ja/posts/slide-demo/)

## ヘルプ

- 📖 [ドキュメント](https://github.com/ifeitao/hugo-theme-resound)
- 🐛 [問題を報告](https://github.com/ifeitao/hugo-theme-resound/issues)
- 💡 [機能リクエスト](https://github.com/ifeitao/hugo-theme-resound/issues)
