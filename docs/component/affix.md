
# Affix 固钉

将元素固定在特定可见区域。

## 基础用法

固钉默认固定在页面顶部。

你可以设置 `offset` 属性来改变顶部偏移量，默认值为 0。

<preview path="../examples/affix/basic.vue"></preview>

## 目标容器

你可以设置 `target` 属性，使固钉始终保持在容器内。超出范围时将隐藏。

请注意，容器应避免出现滚动条。

<preview path="../examples/affix/target.vue"></preview>

## 固定位置

固钉组件提供两种固定位置：`top` 和 `bottom`。

你可以设置 `position` 属性来改变固定位置，默认值为 `top`。

<preview path="../examples/affix/fixed.vue"></preview>

## API

### Attributes

| 名称                 | 描述                                                                                    | 类型                            | 默认值 |
| -------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------- | ------- |
| offset               | 偏移距离                                                                                       | ^[number]                       | 0       |
| position             | 固钉位置                                                                                       | ^[enum]`'top' \| 'bottom'`      | top     |
| target               | 目标容器（CSS 选择器）                                                                          | ^[string]                       | —       |
| z-index              | 固钉的 `z-index`                                                                               | ^[number]                       | 100     |
| teleported ^(2.13.0) | 固钉元素是否被传送，如果为 `true` 则会被传送到 `append-to` 指定的位置                            | ^[boolean]                      | false   |
| append-to ^(2.13.0)  | 固钉元素附加到哪个元素                                                                         | ^[CSSSelector] / ^[HTMLElement] | body    |

### Events

| 名称   | 描述                       | 类型                                                                |
| ------ | --------------------------------- | ------------------------------------------------------------------- |
| change | 固定状态改变时触发                | ^[Function]`(fixed: boolean) => void`                               |
| scroll | 滚动时触发                        | ^[Function]`(value: { scrollTop: number, fixed: boolean }) => void` |

### Slots

| 名称    | 描述               |
| ------- | ------------------------- |
| default | 自定义默认内容            |

### Exposes

| 名称       | 描述                 | 类型                    |
| ---------- | --------------------------- | ----------------------- |
| update     | 手动更新固钉状态            | ^[Function]`() => void` |
| updateRoot | 更新根元素矩形信息          | ^[Function]`() => void` |
