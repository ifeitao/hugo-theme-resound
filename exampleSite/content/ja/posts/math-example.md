---
title: "数式サンプル"
date: 2026-12-14T14:00:00+08:00
categories: ["サンプル"]
tags: ["MathJax", "数式", "公式"]
mathjax: true
toc: true
url: "/ja/posts/math-example/"
featured: true
---

Resound で MathJax 4 による数式がどのように表示されるかを紹介します。

<!--more-->

## インライン数式

テキスト中でインライン数式を使えます。有名な質量とエネルギーの等価式は $E = mc^2$ です。

三平方の定理：$a^2 + b^2 = c^2$

オイラーの等式：$e^{i\pi} + 1 = 0$

## ブロック数式

### 積分

ガウス積分：

$$
\int_{-\infty}^{\infty} e^{-x^2} dx = \sqrt{\pi}
$$

部分積分：

$$
\int u\,dv = uv - \int v\,du
$$

### 行列

$$
\begin{pmatrix}
a & b \\
c & d
\end{pmatrix}
\begin{pmatrix}
x \\
y
\end{pmatrix}
=
\begin{pmatrix}
ax + by \\
cx + dy
\end{pmatrix}
$$

### 極限

$$
\lim_{x \to 0} \frac{\sin x}{x} = 1
$$
