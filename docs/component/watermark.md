

# 水印

向页面添加特定的文本或图案。

## 基础用法

最基础的使用方式。

<preview path="../examples/watermark/basic.vue"></preview>

## 多行水印

通过 `content` 设置字符串数组来指定多行文本水印内容。

<preview path="../examples/watermark/multi-line.vue"></preview>

## 图片水印

通过 `image` 指定图片地址。为了保证图片高清且不拉伸，请设置宽度和高度，并上传至少 2 倍或 3 倍宽高的 logo 图片地址。

<preview path="../examples/watermark/image.vue"></preview>

## 自定义配置

通过配置自定义参数预览水印效果。

<preview path="../examples/watermark/custom.vue"></preview>

## API

### 属性

| 名称      | 描述                                                                                     | 类型                         | 默认值                    |
| --------- | ---------------------------------------------------------------------------------------- | ---------------------------- | ------------------------- |
| width     | 水印的宽度，`content` 的默认值为其自身的宽度                                             | ^[number]                    | 120                       |
| height    | 水印的高度，`content` 的默认值为其自身的高度                                             | ^[number]                    | 64                        |
| rotate    | 绘制水印时的旋转角度，单位 `°`                                                           | ^[number]                    | -22                       |
| z-index   | 追加的水印元素的 z-index                                                                 | ^[number]                    | 9                         |
| image     | 图片源，建议导出 2x 或 3x 图片，优先级较高                                               | ^[string]                    | —                         |
| content   | 水印文本内容                                                                             | ^[string] / ^[array]`string[]` | Element Plus              |
| font      | 文本样式                                                                                 | [Font](#font)                | [Font](#font)             |
| gap       | 水印之间的间距                                                                           | ^[array]`[number, number]`   | [100, 100]               |
| offset    | 水印距离容器左上角的偏移量。默认为 `gap/2`                                               | ^[array]`[number, number]`   | [gap[0]/2, gap[1]/2]     |

### Font

| 名称              | 描述       | 类型                                                                                 | 默认值         |
| ----------------- | ---------- | ------------------------------------------------------------------------------------ | -------------- |
| color             | 字体颜色   | ^[string]                                                                            | rgba(0,0,0,.15) |
| fontSize          | 字体大小   | ^[number] / ^[string]                                                                | 16             |
| fontWeight        | 字体粗细   | ^[enum]`'normal' \| 'light' \| 'weight' \| number`                                   | normal         |
| fontFamily        | 字体系列   | ^[string]                                                                            | sans-serif     |
| fontGap ^(2.11.5) | 字体间距   | ^[number]                                                                            | 3              |
| fontStyle         | 字体样式   | ^[enum]`'none' \| 'normal' \| 'italic' \| 'oblique'`                                 | normal         |
| textAlign         | 文本对齐   | ^[enum]`'left' \| 'right' \| 'center' \| 'start' \| 'end' `                          | center         |
| textBaseline      | 文本基线   | ^[enum]`'top' \| 'hanging' \| 'middle' \| 'alphabetic' \| 'ideographic' \| 'bottom'` | hanging        |

### 插槽

| 名称    | 描述                    |
| ------- | ---------------------- |
| default | 添加水印的容器         |