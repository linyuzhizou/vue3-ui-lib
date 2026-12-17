

# 时间线

可视化显示时间线。

## 基本用法

时间线可以分割为多个活动。时间戳是区别于其他组件的重要特征。注意与步骤条的区别。

<preview path="../examples/timeline/basic.vue"></preview>

## 模式 ^(2.13.1)

使用 `mode` 控制时间线与内容的相对位置。

:::tip

在 ^(2.13.1) 之后，`y-timeline` 明确设置了 padding 样式。如果您在项目中覆盖了 `ul` 标签的 padding 样式，请检查以确保布局正确。

:::

<preview path="../examples/timeline/mode.vue"></preview>

## 自定义节点

可以自定义节点的大小、颜色和图标。

<preview path="../examples/timeline/custom-node.vue"></preview>

## 自定义时间戳

当内容过高时，时间戳可以放置在内容顶部。

<preview path="../examples/timeline/custom-timestamp.vue"></preview>

## 垂直居中

时间线项垂直居中。

<preview path="../examples/timeline/center.vue"></preview>

## 反向排序 ^(2.11.9)

使用 reverse 属性控制节点的顺序。

<preview path="../examples/timeline/reverse.vue"></preview>

## 时间线 API

### 时间线属性

| 名称              | 描述                       | 类型                                                            | 默认值 |
| ----------------- | -------------------------- | --------------------------------------------------------------- | ------- |
| reverse ^(2.11.9) | 是否反向排序               | ^[boolean]                                                      | false   |
| mode ^(2.13.1)    | 时间线与内容的相对位置     | ^[enum]`'start' \| 'alternate' \| 'alternate-reverse' \| 'end'` | start   |

### 时间线插槽

| 名称    | 描述               | 子标签       |
| ------- | ------------------ | ------------- |
| default | 时间线的自定义内容 | Timeline-Item |

## 时间线项 API

### 时间线项属性

| 名称           | 描述               | 类型                                                               | 默认值 |
| -------------- | ------------------ | ------------------------------------------------------------------ | ------- |
| timestamp      | 时间戳内容         | ^[string]                                                          | ''      |
| hide-timestamp | 是否显示时间戳     | ^[boolean]                                                         | false   |
| center         | 是否垂直居中       | ^[boolean]                                                         | false   |
| placement      | 时间戳的位置       | ^[enum]`'top' \| 'bottom'`                                         | bottom  |
| type           | 节点类型           | ^[enum]`'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | ''      |
| color          | 节点的背景颜色     | ^[enum]`'hsl' \| 'hsv' \| 'hex' \| 'rgb'`                          | ''      |
| size           | 节点尺寸           | ^[enum]`'normal' \| 'large'`                                       | normal  |
| icon           | 图标组件           | ^[string] / ^[Component]                                           | —       |
| hollow         | 图标是否为空心     | ^[boolean]                                                         | false   |

### 时间线项插槽

| 名称    | 描述                   |
| ------- | ---------------------- |
| default | 时间线项的自定义内容   |
| dot     | 时间线项的定义节点     |