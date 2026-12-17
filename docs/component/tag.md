

# 标签

用于标记和选择。

## 基本用法

使用 `type` 属性定义标签的类型。此外，可以使用 `color` 属性设置标签的背景颜色。

<preview path="../examples/tag/basic.vue"></preview>

## 可移除标签

`closable` 属性可用于定义可移除标签。它接受一个 `Boolean`。默认情况下，标签的移除有淡出动画。如果不想使用，可以将 `disable-transitions` 属性（接受一个 `Boolean`）设置为 `true`。当标签被移除时触发 `close` 事件。

<preview path="../examples/tag/removable.vue"></preview>

## 动态编辑

您可以使用 `close` 事件动态添加和移除标签。

<preview path="../examples/tag/editable.vue"></preview>

## 尺寸

除了默认尺寸外，标签组件还提供三种额外尺寸供您在不同场景中选择。

使用属性 `size` 设置额外尺寸：`large`、`default` 或 `small`。

<preview path="../examples/tag/sizes.vue"></preview>

## 主题

标签提供三种不同的主题：`dark`、`light` 和 `plain`

使用 `effect` 更改，默认为 `light`

<preview path="../examples/tag/theme.vue"></preview>

## 圆角

标签也可以像按钮一样圆角。

<preview path="../examples/tag/rounded.vue"></preview>

## 可选标签

有时由于业务需求，我们可能需要类似复选框的标签，但**按钮式复选框**无法满足我们的需求，这时就有了 `check-tag`。您可以在 ^(2.5.4) 中使用 `type` 属性。

基本 check-tag 用法，API 相当简单。

<preview path="../examples/tag/checkable.vue"></preview>

## 标签 API

### 标签属性

| 名称                | 描述                          | 类型                                                               | 默认值 |
| ------------------- | ------------------------------------ | ------------------------------------------------------------------ | ------- |
| type                | 标签的类型                          | ^[enum]`'primary' \| 'success' \| 'info' \| 'warning' \| 'danger'` | primary |
| closable            | 标签是否可移除           | ^[boolean]                                                         | false   |
| disable-transitions | 是否禁用动画        | ^[boolean]                                                         | false   |
| hit                 | 标签是否有高亮边框 | ^[boolean]                                                         | false   |
| color               | 标签的背景颜色          | ^[string]                                                          | —       |
| size                | 标签的尺寸                          | ^[enum]`'large' \| 'default' \| 'small'`                           | —       |
| effect              | 标签的主题                         | ^[enum]`'dark' \| 'light' \| 'plain'`                              | light   |
| round               | 标签是否圆角               | ^[boolean]                                                         | false   |

### 标签事件

| 名称  | 描述                  | 类型                                   |
| ----- | ---------------------------- | -------------------------------------- |
| click | 点击标签时触发 | ^[Function]`(evt: MouseEvent) => void` |
| close | 移除标签时触发 | ^[Function]`(evt: MouseEvent) => void` |

### 标签插槽

| 名称    | 描述               |
| ------- | ------------------------- |
| default | 自定义默认内容 |

## 可选标签 API

### 可选标签属性

| 名称                      | 描述                       | 类型                                                               | 默认值 |
| ------------------------- | --------------------------------- | ------------------------------------------------------------------ | ------- |
| checked / v-model:checked | 是否选中                        | ^[boolean]                                                         | false   |
| disabled ^(2.8.2)         | 可选标签是否禁用 | ^[boolean]                                                         | false   |
| type ^(2.5.4)             | 可选标签的类型                  | ^[enum]`'primary' \| 'success' \| 'info' \| 'warning' \| 'danger'` | primary |

### 可选标签事件

| 名称   | 描述                        | 类型                                  |
| ------ | ---------------------------------- | ------------------------------------- |
| change | 点击可选标签时触发 | ^[Function]`(value: boolean) => void` |

### 可选标签插槽

| 名称    | 描述               |
| ------- | ------------------------- |
| default | 自定义默认内容 |