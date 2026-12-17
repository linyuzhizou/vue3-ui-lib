

# 文本

用于显示文本内容。

## 基本用法

使用 `type` 属性定义文本的类型。

<preview path="../examples/text/basic.vue"></preview>

## 尺寸

使用 `size` 属性设置额外尺寸：`large`、`default` 或 `small`。

<preview path="../examples/text/sizes.vue"></preview>

## 文本省略

传递 `truncated` 属性在文本超出视口宽度或设置的最大宽度时渲染省略号。使用 `line-clamp` 属性渲染多行省略。

<preview path="../examples/text/truncated.vue"></preview>

## 覆盖元素

使用 `tag` 属性覆盖元素。

<preview path="../examples/text/override.vue"></preview>

## 混合使用

文本混合组件。

<preview path="../examples/text/mixed.vue"></preview>

## API

### 属性

| 名称                | 描述           | 类型                                                               | 默认值  |
| ------------------- | -------------- | ------------------------------------------------------------------ | ------- |
| type                | 文本类型       | ^[enum]`'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | —       |
| size                | 文本尺寸       | ^[enum]`'large' \| 'default' \| 'small'`                           | default |
| truncated           | 渲染省略号     | ^[boolean]                                                         | false   |
| line-clamp ^(2.4.0) | 最大行数       | ^[string] / ^[number]                                              | —       |
| tag                 | 自定义元素标签 | ^[string]                                                          | span    |

### 插槽

| 名称    | 描述         |
| ------- | ------------ |
| default | 自定义默认内容 |