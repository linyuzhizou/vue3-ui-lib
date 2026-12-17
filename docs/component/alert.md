

# Alert 警告

显示重要的警告信息。

## 基础用法

警告组件是页面中的非覆盖元素，不会自动消失。

警告组件提供了 5 种由 `type` 属性定义的主题，默认值为 `info`。`primary` 主题在 ^(2.9.11) 版本中添加。

<preview path="../examples/alert/basic.vue"></preview>

## 主题

警告组件提供两种不同的主题：`light` 和 `dark`。

设置 `effect` 属性来改变主题，默认为 `light`。

<preview path="../examples/alert/theme.vue"></preview>

## 自定义关闭按钮

自定义关闭按钮为文本或其他符号。

警告组件允许您配置是否可关闭。关闭按钮文本和关闭回调也是可自定义的。`closable` 属性决定组件是否可以关闭，接受 `boolean` 值，默认为 `true`。您可以设置 `close-text` 属性来替换默认的叉号符号作为关闭按钮。请注意，`close-text` 必须是字符串。当组件关闭时触发 `close` 事件。

<preview path="../examples/alert/close-button.vue"></preview>

## 带有图标

显示图标可以提高可读性。

设置 `show-icon` 属性会显示与当前警告类型对应的图标。或者使用 `icon` 插槽来自定义图标。

<preview path="../examples/alert/icon.vue"></preview>

## 居中文字

使用 `center` 属性使文字居中。

<preview path="../examples/alert/center.vue"></preview>

## 带有描述

描述包含带有更详细信息的消息。

除了必需的 `title` 属性外，您可以添加 `description` 属性来帮助您更详细地描述警告。描述只能存储文本字符串，并且会自动换行。

<preview path="../examples/alert/description.vue"></preview>

## 带有图标和描述

最后，这是一个同时包含图标和描述的示例。

<preview path="../examples/alert/icon-description.vue"></preview>

## Alert API

### Attributes

| 名称        | 描述                              | 类型                                                                       | 默认值 |
| ----------- | ---------------------------------------- | -------------------------------------------------------------------------- | ------- |
| title       | 警告标题                                 | ^[string]                                                                  | —       |
| type        | 警告类型                                 | ^[enum]`'primary' (2.9.11) \| 'success' \| 'warning' \| 'info' \| 'error'` | info    |
| description | 描述文本                                 | ^[string]                                                                  | —       |
| closable    | 是否可关闭警告                           | ^[boolean]                                                                 | true    |
| center      | 内容是否居中                             | ^[boolean]                                                                 | false   |
| close-text  | 自定义关闭按钮文本                       | ^[string]                                                                  | —       |
| show-icon   | 是否显示类型图标                         | ^[boolean]                                                                 | false   |
| effect      | 主题样式                                 | ^[enum]`'light' \| 'dark'`                                                 | light   |

### Events

| 名称  | 描述                   | 类型                                     |
| ----- | ----------------------------- | ---------------------------------------- |
| close | 当警告关闭时触发             | ^[Function]`(event: MouseEvent) => void` |

### Slots

| 名称          | 描述                       |
| ------------- | --------------------------------- |
| default       | 警告描述的内容                    |
| title         | 警告标题的内容                    |
| icon ^(2.9.7) | 警告图标的内容                    |
