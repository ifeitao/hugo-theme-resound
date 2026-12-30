---
title: "Mermaid 図サンプル"
date: 2026-12-13T16:00:00+08:00
categories: ["サンプル"]
tags: ["Mermaid", "図表", "可視化"]
mermaid: true
toc: true
url: "/ja/posts/mermaid-example/"
featured: true
---

Resound で Mermaid 図がどのように表示されるかを紹介します。

<!--more-->

## フローチャート

```mermaid
graph TD
    A[開始] --> B{ログイン済み？}
    B -->|はい| C[ダッシュボードを表示]
    B -->|いいえ| D[ログインへ]
    C --> E[終了]
    D --> E
```

## シーケンス図

```mermaid
sequenceDiagram
    participant U as ユーザー
    participant S as サーバー
    U->>S: ログインリクエスト
    S-->>U: トークンを返す
    U->>S: データを取得
    S-->>U: データを返す
```

## 円グラフ

```mermaid
pie title コンテンツの内訳
    "記事" : 45
    "ドキュメント" : 30
    "ギャラリー" : 15
    "その他" : 10
```

## 状態図

```mermaid
stateDiagram-v2
    [*] --> 下書き
    下書き --> レビュー中: 提出
    レビュー中 --> 公開: 承認
    レビュー中 --> 下書き: 差し戻し
    公開 --> [*]
```
