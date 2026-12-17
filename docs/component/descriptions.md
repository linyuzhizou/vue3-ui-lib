

# Descriptions 描述列表

列表形式展示多个字段。

## 基础用法

<preview path="../examples/descriptions/basic-usage.vue"></preview>

## 不同尺寸

<preview path="../examples/descriptions/sizes.vue"></preview>

## 垂直列表

<preview path="../examples/descriptions/vertical-list.vue"></preview>

## 跨行 ^(2.8.1)

<preview path="../examples/descriptions/rowspan.vue"></preview>

## 自定义样式

<preview path="../examples/descriptions/customized-style.vue"></preview>

## Descriptions API

### Descriptions 属性

| 名称                 | 描述                                | 类型                                           | 默认值    |
| -------------------- | ------------------------------------------ | ---------------------------------------------- | ---------- |
| border               | 是否带有边框                     | ^[boolean]                                     | false      |
| column               | 一行 `Descriptions Item` 的数量 | ^[number]                                      | 3          |
| direction            | 排列方向                          | ^[enum]`'vertical' \| 'horizontal'`            | horizontal |
| size                 | 列表的尺寸                               | ^[enum]`'' \| 'large' \| 'default' \| 'small'` | —          |
| title                | 标题文本，显示在左上角        | ^[string]                                      | ''         |
| extra                | 额外文本，显示在右上角       | ^[string]                                      | ''         |
| label-width ^(2.8.8) | 每列标签宽度                | ^[string] / ^[number]                          | —          |

### Descriptions 插槽

| 名称    | 描述                                 | 子组件           |
| ------- | ------------------------------------------- | ----------------- |
| default | 自定义默认内容                   | Descriptions Item |
| title   | 自定义标题，显示在左上角       | —                 |
| extra   | 自定义额外区域，显示在右上角 | —                 |

## DescriptionsItem API

### DescriptionsItem 属性

| 名称                 | 描述                                                                                                                                                                                  | 类型                                   | 默认值 |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- | ------- |
| label                | 标签文本                                                                                                                                                                                   | ^[string]                              | ''      |
| span                 | 列跨度                                                                                                                                                                            | ^[number]                              | 1       |
| rowspan ^(2.8.1)     | 单元格跨越的行数                                                                                                                                                        | ^[number]                              | 1       |
| width                | 列宽度，不同行中同一列的宽度由最大值设置（如果没有 `border`，宽度包含标签和内容）                                                      | ^[string] / ^[number]                  | ''      |
| min-width            | 列最小宽度，带有 `width` 的列具有固定宽度，而带有 `min-width` 的列具有按比例分配的宽度（如果没有`border`，宽度包含标签和内容） | ^[string] / ^[number]                  | ''      |
| label-width ^(2.8.8) | 列标签宽度，如果不设置，将与列的宽度相同。优先级高于 `Descriptions` 的 `label-width`                                                     | ^[string] / ^[number]                  | —       |
| align                | 列内容对齐方式（如果没有 `border`，对标签和内容都有效）                                                                                                              | ^[enum]`'left' \| 'center' \| 'right'` | left    |
| label-align          | 列标签对齐方式，如果省略，将应用上述 `align` 属性的值（如果没有 `border`，请使用 `align` 属性）                                                  | ^[enum]`'left' \| 'center' \| 'right'` | —       |
| class-name           | 列内容自定义类名                                                                                                                                                             | ^[string]                              | ''      |
| label-class-name     | 列标签自定义类名                                                                                                                                                               | ^[string]                              | ''      |

### DescriptionsItem 插槽

| 名称    | 描述               |
| ------- | ------------------------- |
| default | 自定义默认内容 |
| label   | custom label              |
