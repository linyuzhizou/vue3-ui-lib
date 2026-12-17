

# Empty 空状态

空状态时的占位提示。

## 基础用法

<preview path="../examples/empty/basic-usage.vue"></preview>

## 自定义图片

使用 `image` 属性设置图片 URL。

<preview path="../examples/empty/custom-image.vue"></preview>

## 图片尺寸

使用 `image-size` 属性控制图片尺寸。

<preview path="../examples/empty/image-size.vue"></preview>

## 底部内容

使用默认插槽在底部插入内容。

<preview path="../examples/empty/bottom-content.vue"></preview>

## 自定义样式

现在你可以为空状态组件设置自定义样式。
使用 `css/scss` 语言来更改全局或局部颜色。我们设置了一些全局颜色变量：`--y-empty-fill-color-0`，`--y-empty-fill-color-1`，`--y-empty-fill-color-2`，......，`--y-empty-fill-color-9`。你可以像这样使用：`:root { --y-empty-fill-color-0: red; --y-empty-fill-color-1: blue; }`。
但通常情况下，如果你想更改样式，需要更改所有颜色，因为这些颜色是一个组合。

### 默认变量

| 变量                | 颜色                 |
| ----------------------- | --------------------- |
| --y-empty-fill-color-0 | var(--y-color-white) |
| --y-empty-fill-color-1 | #fcfcfd               |
| --y-empty-fill-color-2 | #f8f9fb               |
| --y-empty-fill-color-3 | #f7f8fc               |
| --y-empty-fill-color-4 | #eeeff3               |
| --y-empty-fill-color-5 | #edeef2               |
| --y-empty-fill-color-6 | #e9ebef               |
| --y-empty-fill-color-7 | #e5e7e9               |
| --y-empty-fill-color-8 | #e0e3e9               |
| --y-empty-fill-color-9 | #d5d7de               |

## API

### 属性

| 属性名        | 说明                 | 类型      | 默认值 |
| ----------- | --------------------------- | --------- | ------- |
| image       | 空状态的图片 URL          | ^[string] | ''      |
| image-size  | 空状态的图片尺寸（宽度） | ^[number] | —       |
| description | 空状态的描述        | ^[string] | ''      |

### 插槽

| 插槽名        | 说明               |
| ----------- | ------------------------- |
| default     | 底部内容 |
| image       | 图片内容          |
| description | 描述内容    |
