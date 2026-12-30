# brand/ — 主题默认图标的源文件

主题自带的 `static/` 图标取自「回响」的意象：一枚落在纸上的声源点，向右荡开三道回声弧。
图形以 `resound` 配色的陶土红 `#C0462F` 与暖纸白 `#FFFDF9` 绘制，200 单位画布。

用主题搭自己的站，直接替换 `static/` 下的同名文件即可，这一目录可以整个删掉。

| 文件 | 用途 |
|---|---|
| `icon-tile.svg` | 陶土红圆角方 + 声源与三道回声，生成 `favicon.svg`、`favicon-32x32.png`、`favicon-96x96.png` |
| `icon-tile-mini.svg` | 同一枚方标，减为一枚声源与两道回声，用于 ≤16px 档 |
| `icon-disc.svg` | 满版圆章，生成 `logo.png`（页眉 64px 圆形）与安装图标 |

改完源文件后重新生成 `static/` 下的全部位图：

```sh
python3 brand/make-icons.py
```

需要本机装有 Google Chrome（无头渲染）和 Pillow（拼装 `.ico`）。
