---
title: "Markdown 语法完整指南"
date: 2026-12-11T09:00:00+08:00
categories: ["教程"]
tags: ["Markdown", "写作", "语法"]
toc: true
url: "/posts/markdown-guide/"
series: "Hugo 入门"
---

完整的 Markdown 语法参考指南。

<!--more-->

## 标题

```markdown
# 一级标题
## 二级标题
### 三级标题
#### 四级标题
##### 五级标题
###### 六级标题
```

## 文本样式

**粗体文本**

*斜体文本*

***粗斜体文本***

~~删除线~~

## 列表

### 无序列表

- 项目 1
- 项目 2
  - 子项目 2.1
  - 子项目 2.2
- 项目 3

### 有序列表

1. 第一项
2. 第二项
3. 第三项

### 任务列表

- [x] 已完成任务
- [ ] 未完成任务
- [ ] 待办事项

## 链接和图片

### 链接

[Hugo 官网](https://gohugo.io)

[Resound 主题](https://github.com/ifeitao/hugo-theme-resound)

### 图片

```markdown
![替代文本](/images/example.png)
```

## 引用

> 这是一个引用。
> 
> 可以跨多行。

嵌套引用：

> 第一层引用
>> 第二层引用
>>> 第三层引用

## 代码

### 行内代码

使用 `code` 表示行内代码。

### 代码块

```python
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

print(fibonacci(10))
```

```go
package main

import "fmt"

func main() {
    fmt.Println("Hello, Resound!")
}
```

```rust
fn main() {
    println!("Hello, Resound!");
}
```

## 表格

| 左对齐 | 居中对齐 | 右对齐 |
|:-------|:--------:|-------:|
| 内容1  | 内容2    | 内容3  |
| A      | B        | C      |
| 较长的内容 | 中等 | 短 |

复杂表格：

| 功能 | Resound | 其他主题 | 说明 |
|------|:-------:|:--------:|------|
| 响应式 | ✅ | ⚠️ | 完美支持 |
| 搜索 | ✅ | ❌ | 前端搜索 |
| TOC | ✅ | ⚠️ | 自动高亮 |
| 幻灯片 | ✅ | ❌ | Reveal.js |

## 分割线

---

***

___

## HTML 标签

可以在 Markdown 中使用 HTML：

<div style="color: #8b0000;">
这是红色文本
</div>

<details>
<summary>点击展开</summary>

这是隐藏的内容。

可以包含任何 Markdown 语法。

</details>

## 脚注

这是一个带脚注的文本[^1]。

这是另一个脚注[^note]。

[^1]: 这是脚注的内容。
[^note]: 这是另一个脚注的详细说明。

## 定义列表

术语1
: 定义1

术语2
: 定义2a
: 定义2b

## 缩写

<abbr title="Hyper Text Markup Language">HTML</abbr> 是超文本标记语言。

Hugo 默认的 Goldmark 不解析 Markdown 扩展的缩写定义，这里直接使用 HTML 的 `<abbr>` 标签。

## Emoji 表情

直接使用 Unicode emoji：😄 ❤️ 👍 🚀

主题默认配置中开启了 `enableEmoji`，也可以在支持的表情短代码中书写。

## 快捷键

<kbd>Ctrl</kbd> + <kbd>C</kbd> 复制

<kbd>Ctrl</kbd> + <kbd>V</kbd> 粘贴

<kbd>Ctrl</kbd> + <kbd>Z</kbd> 撤销

## 上标和下标

H<sub>2</sub>O (下标)

X<sup>2</sup> (上标)

Goldmark 默认不启用 `~` / `^` 扩展，直接写 HTML 的 `<sub>` / `<sup>` 即可稳定渲染。

## 高亮

<mark>高亮文本</mark>

## 提示框

支持 GitHub 风格的 alert 语法：

> [!NOTE]
> 这是一个提示信息。

> [!TIP]
> 这是一个小技巧。

> [!IMPORTANT]
> 这是重要信息。

> [!WARNING]
> 这是一个警告信息。

> [!CAUTION]
> 请谨慎操作。

也可以使用 `callout` shortcode 自定义标题：

```markdown
{{</* callout type="warning" title="自定义标题" */>}}
这里是 **Markdown** 内容。
{{</* /callout */>}}
```

{{< callout type="warning" title="自定义标题" >}}
这里是 **Markdown** 内容。
{{< /callout >}}

## 总结

Markdown 是一种轻量级标记语言，易于学习和使用。Resound 使用 Hugo 默认的 Goldmark 渲染器，支持 CommonMark 与常用 GitHub 风格扩展（表格、任务列表、脚注、删除线、提示框等）；需要扩展语法时可以直接写 HTML，或通过 shortcode 实现。

---

**Happy Writing!** ✍️
