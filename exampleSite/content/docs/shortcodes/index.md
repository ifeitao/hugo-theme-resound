---
title: "短代码演示"
url: "/docs/shortcodes/"
toc: true
date: 2026-12-21
---

这里演示 Resound 内置的各类短代码和 Markdown 扩展。部分依赖第三方服务的组件在测试环境中会被拦截，页面仍应保持可读。

## 提示框 shortcode

{{< callout type="note" title="提示" >}}
支持 **Markdown** 内容，可以包含链接和列表。
{{< /callout >}}

{{< callout type="warning" title="警告" >}}
请注意备份你的配置。
{{< /callout >}}

{{< callout type="tip" >}}
省略 `title` 时会使用当前语言的默认标题。
{{< /callout >}}

## GitHub Alerts

> [!NOTE]
> 这是一条提示。

> [!TIP]
> 这是一条小技巧。

> [!IMPORTANT]
> 这是一条重要信息。

> [!WARNING]
> 这是一条警告。

> [!CAUTION]
> 请谨慎操作。

## 图片与尺寸

本地 page bundle 图片会自动生成 AVIF/WebP、响应式 srcset、宽高和 LQIP 占位：

{{< image src="pic.png" alt="Resound 图标" width="500" height="500" >}}

外链或图库图片可通过 `width` / `height` / `ratio` 指定尺寸，例如：

{{< image src="https://example.com/photo.jpg" alt="示例外链图片（离线时不加载）" ratio="16:9" >}}

## 视频嵌入

点击封面后才加载播放器，避免首屏请求第三方 iframe：

{{< youtube w7Ft2ymGmfc >}}

{{< bilibili BV1whUhBVE3B >}}

## 代码块工具

```python
# 超过 code_fold_lines 行的代码块会自动折叠
def greet(name):
    return f"Hello, {name}!"
```

## 数学公式与图表

<div class="math-placeholder">
行内公式：$E = mc^2$；块级公式：
</div>

$$ \int_{-\infty}^{\infty} e^{-x^2} dx = \sqrt{\pi} $$

```mermaid
graph TD
  A[开始] --> B{是否继续?}
  B -->|是| C[执行]
  B -->|否| D[结束]
  C --> D
```

## Wiki 链接

参见 [[hugo-guide]] 和 [[markdown-guide]]。
