

# 开关

开关用于在两个对立状态之间进行切换。

## 基本用法

将 `v-model` 绑定到一个 `Boolean` 类型的变量。CSS 变量 `--y-switch-on-color` 和 `--y-switch-off-color` 决定两种状态下的背景颜色。

<preview path="../examples/switch/basic.vue"></preview>

## 尺寸

<preview path="../examples/switch/sizes.vue"></preview>

## 文字描述

您可以添加 `active-text` 和 `inactive-text` 属性来显示文字。使用 `inline-prompt` 属性控制文字是否显示在圆点内。

您可以添加 `active-text` 和 `inactive-text` 属性来显示文字。

<preview path="../examples/switch/text-description.vue"></preview>

## 显示自定义图标

:::tip

使用 `active-icon` 和 `inactive-icon` 属性添加图标。您可以传递预先注册的组件名称字符串或 SVG Vue 组件本身。Element Plus 提供了一套图标，您可以在 [图标](./icon.md) 中找到。

:::

您可以添加 `active-icon` 和 `inactive-icon` 属性来显示图标。使用 `inline-prompt` 属性控制图标是否显示在圆点内。

<preview path="../examples/switch/custom-icons.vue"></preview>

## 扩展值类型

您可以设置 `active-value` 和 `inactive-value` 属性。它们都接受 `Boolean`、`String` 或 `Number` 类型的值。

<preview path="../examples/switch/extended-value-types.vue"></preview>

## 禁用

添加 `disabled` 属性会禁用开关。

<preview path="../examples/switch/disabled.vue"></preview>

## 加载中

将 `loading` 属性设置为 `true` 表示开关处于加载状态。

<preview path="../examples/switch/loading.vue"></preview>

## 阻止切换

设置 `before-change` 属性，如果返回 `false` 或返回 `Promise` 并被拒绝，将停止切换。

<preview path="../examples/switch/prevent-switching.vue"></preview>

## 自定义操作图标 ^(2.3.9)

您可以添加 `active-action-icon` 和 `inactive-active-icon` 属性来显示图标。

<preview path="../examples/switch/custom-action-icon.vue"></preview>

## 自定义操作插槽 ^(2.4.4)

您可以使用 `active-action` 和 `inactive-action` 插槽来自定义操作。

<preview path="../examples/switch/custom-action-slot.vue"></preview>

## API

### 属性

| 名称                          | 描述                                                                                                                                     | 类型                                           | 默认值 |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- | ------- |
| model-value / v-model         | 绑定值，它应等同于 `active-value` 或 `inactive-value`，默认情况下是 `boolean` 类型                             | ^[boolean] / ^[string] / ^[number]             | false   |
| disabled                      | 开关是否禁用                                                                                                                      | ^[boolean]                                     | false   |
| loading                       | 开关是否处于加载状态                                                                                                              | ^[boolean]                                     | false   |
| size                          | 开关的尺寸                                                                                                                                  | ^[enum]`'' \| 'large' \| 'default' \| 'small'` | ''      |
| width                         | 开关的宽度                                                                                                                                 | ^[number] / ^[string]                          | ''      |
| inline-prompt                 | 图标或文字是否显示在圆点内，文字仅渲染第一个字符                                                | ^[boolean]                                     | false   |
| active-icon                   | 处于 `on` 状态时显示的图标组件，覆盖 `active-text`                                                                     | ^[string] / ^[Component]                       | —       |
| inactive-icon                 | 处于 `off` 状态时显示的图标组件，覆盖 `inactive-text`                                                                  | ^[string] / ^[Component]                       | —       |
| active-action-icon ^(2.3.9)   | 处于 `on` 状态时操作中显示的图标组件                                                                                    | ^[string] / ^[Component]                       | —       |
| inactive-action-icon ^(2.3.9) | 处于 `off` 状态时操作中显示的图标组件                                                                                   | ^[string] / ^[Component]                       | —       |
| active-text                   | 处于 `on` 状态时显示的文本                                                                                                               | ^[string]                                      | ''      |
| inactive-text                 | 处于 `off` 状态时显示的文本                                                                                                              | ^[string]                                      | ''      |
| active-value                  | 开关处于 `on` 状态时的值                                                                                                                 | ^[boolean] / ^[string] / ^[number]             | true    |
| inactive-value                | 开关处于 `off` 状态时的值                                                                                                                | ^[boolean] / ^[string] / ^[number]             | false   |
| name                          | 开关的输入名称                                                                                                                            | ^[string]                                      | ''      |
| validate-event                | 是否触发表单验证                                                                                                              | ^[boolean]                                     | true    |
| before-change                 | 开关状态改变前的钩子函数。如果返回 `false` 或返回 `Promise` 并被拒绝，将停止切换 | ^[Function]`() => Promise<boolean> \| boolean` | —       |
| id                            | 输入的 id                                                                                                                                    | ^[string]                                      | —       |
| tabindex                      | 输入的 tabindex                                                                                                                              | ^[string] / ^[number]                          | —       |
| aria-label ^(a11y) ^(2.7.2)   | 同原生输入中的 `aria-label`                                                                                                            | ^[string]                                      | —       |
| active-color ^(已弃用)    | 处于 `on` 状态时的背景颜色（改用 CSS 变量 `--y-switch-on-color`）                                                              | ^[string]                                      | ''      |
| inactive-color ^(已弃用)  | 处于 `off` 状态时的背景颜色（改用 CSS 变量 `--y-switch-off-color`）                                                            | ^[string]                                      | ''      |
| border-color ^(已弃用)    | 开关的边框颜色（改用 CSS 变量 `--y-switch-border-color`）                                                                   | ^[string]                                      | ''      |
| label ^(a11y) ^(已弃用)   | 同原生输入中的 `aria-label`                                                                                                            | ^[string]                                      | —       |

### 事件

| 名称   | 描述                 | 类型                                                    |
| ------ | --------------------------- | ------------------------------------------------------- |
| change | 当值改变时触发 | ^[Function]`(val: boolean \| string \| number) => void` |

### 开关插槽

| 名称                     | 描述                |
| ------------------------ | -------------------------- |
| active-action ^(2.4.4)   | 自定义激活状态操作    |
| inactive-action ^(2.4.4) | 自定义非激活状态操作  |
| active ^(2.13.0)         | 自定义激活状态内容   |
| inactive ^(2.13.0)       | 自定义非激活状态内容 |

### 暴露方法

| 方法 | 描述                          | 类型                    |
| ------ | ------------------------------------ | ----------------------- |
| focus  | 手动聚焦到开关组件 | ^[Function]`() => void` |