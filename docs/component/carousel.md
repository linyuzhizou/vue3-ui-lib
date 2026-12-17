

# Carousel 走马灯

在有限空间内循环显示一系列图片或文本

## 基础用法

将 `y-carousel` 与 `y-carousel-item` 结合，您将得到一个走马灯。每个幻灯片的内容都是完全可自定义的，您只需要将其放置在 `y-carousel-item` 标签内。默认情况下，当鼠标悬停在指示器上时，走马灯会切换。将 `trigger` 设置为 `click`，则走马灯仅在点击指示器时切换。

<preview path="../examples/carousel/basic.vue"></preview>

## 运动模糊 ^(2.6.0)

为走马灯添加运动模糊效果，以增强动感和流畅性。

启用运动模糊可以增强走马灯的动感和流畅性。默认情况下，`motion-blur` 参数设置为 `false`，启用此功能可提供视觉上更吸引人的体验。

<preview path="../examples/carousel/motion-blur.vue"></preview>

## 指示器

指示器可以显示在走马灯外部

`indicator-position` 属性决定了指示器的位置。默认情况下，指示器位于走马灯内部，将 `indicator-position` 设置为 `outside` 可以将它们移到外部；将 `indicator-position` 设置为 `none` 可以隐藏指示器。

<preview path="../examples/carousel/indicator.vue"></preview>

## 箭头

您可以定义箭头何时显示

`arrow` 属性决定了箭头何时显示。默认情况下，当鼠标悬停在走马灯上时箭头会出现。将 `arrow` 设置为 `always` 或 `never` 可以永久显示/隐藏箭头。

<preview path="../examples/carousel/arrows.vue"></preview>

## 自动高度

当 `carousel` 的 `height` 设置为 `auto` 时，`carousel` 的高度将根据 `carousel item` 的高度自动设置

<preview path="../examples/carousel/auto-height.vue"></preview>

## 卡片模式

当页面宽度足够但高度有限时，您可以激活走马灯的卡片模式

将 `type` 设置为 `card` 可以激活卡片模式。除了外观之外，卡片模式和普通模式最大的区别是，在卡片模式下，点击两侧的幻灯片可以直接切换走马灯。

<preview path="../examples/carousel/card.vue"></preview>

## 垂直

默认情况下，`direction` 是 `horizontal`。通过将 `direction` 设置为 `vertical`，可以让走马灯垂直显示。

<preview path="../examples/carousel/vertical.vue"></preview>

## Carousel API

### Carousel Attributes

| 名称                 | 描述                                           | 类型                                    | 默认值    |
| -------------------- | ----------------------------------------------------- | --------------------------------------- | ---------- |
| height               | 走马灯的高度                                          | ^[string]                               | ''         |
| initial-index        | 初始活动幻灯片的索引（从 0 开始）                     | ^[number]                               | 0          |
| trigger              | 指示器如何触发                                        | ^[enum]`'hover' \| 'click'`             | hover      |
| autoplay             | 是否自动循环幻灯片                                     | ^[boolean]                              | true       |
| interval             | 自动循环的间隔，单位为毫秒                              | ^[number]                               | 3000       |
| indicator-position   | 指示器的位置                                          | ^[enum]`'' \| 'none' \| 'outside'`      | ''         |
| arrow                | 何时显示箭头                                          | ^[enum]`'always' \| 'hover' \| 'never'` | hover      |
| type                 | Carousel 的类型                                        | ^[enum]`'' \| 'card'`                   | ''         |
| card-scale ^(2.7.8)  | 当类型为 card 时，次要卡片的缩放大小                 | ^[number]                               | 0.83       |
| loop                 | 循环显示项目                                          | ^[boolean]                              | true       |
| direction            | 显示方向                                              | ^[enum]`'horizontal' \| 'vertical'`     | horizontal |
| pause-on-hover       | 悬停时暂停自动播放                                    | ^[boolean]                              | true       |
| motion-blur ^(2.6.0) | 为走马灯注入动感和流畅性                              | ^[boolean]                              | false      |

### Carousel Events

| 名称   | 描述                                                                                                                                              | 类型                                                    |
| ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| change | 当活动幻灯片切换时触发，它有两个参数，一个是新活动幻灯片的索引，另一个是旧活动幻灯片的索引 | ^[Function]`(current: number, prev: number) => boolean` |

### Carousel Slots

| 名称    | 描述               | 子标签       |
| ------- | ------------------------- | ------------- |
| default | 自定义默认内容             | Carousel-Item |

### Carousel Exposes

| 方法               | 描述                                                                                                                     | 类型                                           |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| activeIndex ^(2.7.8) | 活动幻灯片索引                                                                                                              | ^[number]                                      |
| setActiveItem        | 手动切换幻灯片，要切换到的幻灯片索引，从 0 开始；或对应 `y-carousel-item` 的 `name`       | ^[Function]`(index: string \| number) => void` |
| prev                 | 切换到上一个幻灯片                                                                                                        | ^[Function]`() => void`                        |
| next                 | 切换到下一个幻灯片                                                                                                        | ^[Function]`() => void`                        |

## Carousel-Item API

### Carousel-Item Attributes

| 名称  | 描述                                      | 类型                  | 默认值 |
| ----- | ------------------------------------------------ | --------------------- | ------- |
| name  | 项目的名称，可在 `setActiveItem` 中使用         | ^[string]             | ''      |
| label | 对应指示器的文本内容                          | ^[string] / ^[number] | ''      |

### Carousel-Item Slots

| Name    | Description               |
| ------- | ------------------------- |
| default | 自定义默认内容 |
