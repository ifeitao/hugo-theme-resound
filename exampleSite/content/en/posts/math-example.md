---
title: "Math Formula Example"
date: 2024-01-14T14:00:00+08:00
categories: ["Examples"]
tags: ["MathJax", "Math", "Formula"]
mathjax: true
toc: true
featured: true
---

This page shows how Resound renders mathematical formulas with MathJax.

<!--more-->

## Inline formulas

Inline formulas work inside text, for example the mass–energy equivalence $E = mc^2$.

Pythagorean theorem: $a^2 + b^2 = c^2$

Euler's identity: $e^{i\pi} + 1 = 0$

## Display formulas

### Integrals

Gaussian integral:

$$
\int_{-\infty}^{\infty} e^{-x^2} dx = \sqrt{\pi}
$$

Integration by parts:

$$
\int u dv = uv - \int v du
$$

### Sums

$$
\sum_{i=1}^{n} i = \frac{n(n+1)}{2}
$$

Infinite series:

$$
\sum_{n=0}^{\infty} \frac{1}{2^n} = 2
$$

### Matrices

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

Identity matrix:

$$
I = \begin{pmatrix}
1 & 0 & 0 \\
0 & 1 & 0 \\
0 & 0 & 1
\end{pmatrix}
$$

### Systems of equations

$$
\begin{cases}
x + y = 5 \\
2x - y = 1
\end{cases}
$$

### Differential equations

$$
\frac{dy}{dx} + P(x)y = Q(x)
$$

### Limits

$$
\lim_{x \to \infty} \frac{1}{x} = 0
$$

$$
\lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n = e
$$

## Advanced examples

### Fourier transform

$$
F(\omega) = \int_{-\infty}^{\infty} f(t) e^{-i\omega t} dt
$$

### Schrödinger equation

$$
i\hbar\frac{\partial}{\partial t}\Psi(\mathbf{r},t) = \hat{H}\Psi(\mathbf{r},t)
$$

### Maxwell's equations

$$
\begin{align}
\nabla \cdot \mathbf{E} &= \frac{\rho}{\epsilon_0} \\
\nabla \cdot \mathbf{B} &= 0 \\
\nabla \times \mathbf{E} &= -\frac{\partial \mathbf{B}}{\partial t} \\
\nabla \times \mathbf{B} &= \mu_0\mathbf{J} + \mu_0\epsilon_0\frac{\partial \mathbf{E}}{\partial t}
\end{align}
$$

### Bayes' theorem

$$
P(A|B) = \frac{P(B|A)P(A)}{P(B)}
$$

## Symbols

### Greek letters

$\alpha, \beta, \gamma, \delta, \epsilon, \zeta, \eta, \theta$

$\pi, \phi, \psi, \omega, \Omega, \Sigma, \Lambda$

### Operators

$\times, \div, \pm, \mp, \cdot, \ast, \circ$

$\leq, \geq, \neq, \approx, \equiv, \sim$

$\in, \notin, \subset, \supset, \subseteq, \supseteq$

$\cup, \cap, \emptyset, \infty, \partial, \nabla$

### Arrows

$\rightarrow, \leftarrow, \Rightarrow, \Leftarrow, \leftrightarrow, \Leftrightarrow$

## Usage

Enable MathJax in front matter:

```yaml
---
mathjax: true
---
```

Then use `$...$` for inline formulas and `$$...$$` for display formulas.

---

**MathJax makes math elegant!** ✨
