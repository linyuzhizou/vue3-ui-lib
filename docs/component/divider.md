

# Divider 分割线

区隔内容的分割线。

## 基础用法

对不同章节的文本进行分割。

<preview path="../examples/divider/basic-usage.vue"></preview>

## 自定义内容

可以在分割线上自定义内容。

<preview path="../examples/divider/custom-content.vue"></preview>

## 虚线

可以设置分割线的样式。

<preview path="../examples/divider/line-dashed.vue"></preview>

## 垂直分割线

<preview path="../examples/divider/vertical-divider.vue"></preview>

## API

### 属性

| 名称             | 描述                                                | 类型                                                                                                                                        | 默认值    |
| ---------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| direction        | 设置分割线方向                                    | ^[enum]`'horizontal' \| 'vertical'`                                                                                                         | horizontal |
| border-style     | 设置分割线样式                                   | ^[enum]`'none' \| 'solid' \| 'hidden' \| 'dashed' \| ...` [css/border-style](https://developer.mozilla.org/zh-CN/docs/Web/CSS/border-style) | solid      |
| content-position | 自定义内容在分割线上的位置 | ^[enum]`'left' \| 'right' \| 'center' `                                                                                                     | center     |

### 插槽

| 名称    | 描述                            |
| ------- | -------------------------------------- |
| default | 分割线上的自定义内容 |
