

# 单选框

在多个选项中进行单选。

:::warning

`label` 作为 `value` 的用法**已弃用**，`label` 仅用于显示文本，此行为**将在** ^(3.0.0) 中移除，请考虑切换到新的 API。

:::

:::tip

新的 API `value` 已在 ^(2.6.0) 版本中添加，文档中的示例都使用 `value`。
如果您使用的版本**低于** ^(2.6.0)，请参考：

:::

```vue
<template>
  <y-radio-group v-model="radio1">
    <!-- works when >=2.6.0, recommended ✔️ not work when <2.6.0 ❌ -->
    <y-radio value="Value 1">Option 1</y-radio>
    <!-- works when <2.6.0, deprecated act as value when >=3.0.0 -->
    <y-radio label="Label 2 & Value 2">Option 2</y-radio>
  </y-radio-group>
</template>
```

## 基本用法

单选框不应有太多选项。否则，请使用选择器组件代替。

创建单选框组件很简单，只需将变量绑定到 Radio 的 `v-model`。它等于所选单选框的 `value` 值。`value` 的类型为 `String`、`Number` 或 `Boolean`。

<preview path="../examples/radio/basic-usage.vue"></preview>

## 禁用状态

`disabled` 属性用于禁用单选框。

只需添加 `disabled` 属性。

<preview path="../examples/radio/disabled.vue"></preview>

## 单选框组

适用于从多个互斥选项中进行选择。

将 `y-radio-group` 与 `y-radio` 结合使用来显示单选框组。将变量绑定到 `y-radio-group` 元素的 `v-model` 并在 `y-radio` 中设置标签值。它还提供 `change` 事件，以当前值作为参数。

<preview path="../examples/radio/radio-group.vue"></preview>

## 带边框

`border` 属性为单选框添加边框。

<preview path="../examples/radio/with-borders.vue"></preview>

## 选项属性 ^(2.11.2)

基本 `y-radio-group` 用法的快捷方式。您可以通过 `props` 属性自定义 `options` 的别名。

<preview path="../examples/radio/options.vue"></preview>

## 单选框按钮

具有按钮组视觉效果的单选框。

只需将 `y-radio` 元素改为 `y-radio-button` 元素。您还可以使用 `fill` 和 `text-color` 设置按钮激活时的样式。

<preview path="../examples/radio/radio-button.vue"></preview>

## 单选框 API

### 单选框属性

| 名称                  | 描述                                                            | 类型                                     | 默认值 |
| --------------------- | ---------------------------------------------------------------------- | ---------------------------------------- | ------ |
| model-value / v-model | 绑定值                                                          | ^[string] / ^[number] / ^[boolean]       | —      |
| value ^(2.6.0)        | 单选框的值                                                     | ^[string] / ^[number] / ^[boolean]       | —      |
| label                 | 单选框的标签。如果没有 `value`，`label` 将作为 `value` | ^[string] / ^[number] / ^[boolean]       | —      |
| disabled              | 是否禁用单选框                                              | ^[boolean]                               | false  |
| border                | 是否为单选框添加边框                                   | ^[boolean]                               | false  |
| size                  | 单选框的尺寸                                                      | ^[enum]`'large' \| 'default' \| 'small'` | —      |
| name                  | 原生 `name` 属性                                                | ^[string]                                | —      |

### 单选框事件

| 名称   | 描述                           | 类型                                                      |
| ------ | ------------------------------------- | --------------------------------------------------------- |
| change | 当绑定值改变时触发 | ^[Function]`(value: string \| number \| boolean) => void` |

### 单选框插槽

| 名称    | 描述               |
| ------- | ------------------------- |
| default | 自定义默认内容 |

## 单选框组 API

### 单选框组属性

| 名称                        | 描述                                                                                    | 类型                                                             | 默认值                                                  |
| --------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------- |
| model-value / v-model       | 绑定值                                                                                  | ^[string] / ^[number] / ^[boolean]                               | —                                                       |
| size                        | 单选框按钮或带边框单选框的尺寸                                                   | ^[string]                                                        | default                                                 |
| disabled                    | 嵌套的单选框是否禁用                                                        | ^[boolean]                                                       | false                                                   |
| validate-event              | 是否触发表单验证                                                             | ^[boolean]                                                       | true                                                    |
| text-color                  | 按钮激活时的字体颜色                                                               | ^[string]                                                        | #ffffff                                                 |
| fill                        | 按钮激活时的边框和背景颜色                                              | ^[string]                                                        | #409eff                                                 |
| aria-label ^(a11y) ^(2.7.2) | 同 RadioGroup 中的 `aria-label`                                                             | ^[string]                                                        | —                                                       |
| name                        | 原生 `name` 属性                                                                        | ^[string]                                                        | —                                                       |
| id                          | 原生 `id` 属性                                                                          | ^[string]                                                        | —                                                       |
| label ^(a11y) ^(已弃用)     | 同 RadioGroup 中的 `aria-label`                                                             | ^[string]                                                        | —                                                       |
| options ^(2.11.2)           | 选项的数据，`value` 和 `label` 和 `disabled` 的键可以通过 `props` 自定义 | ^[array]`Array<{[key: string]: any}>`                            | —                                                       |
| props ^(2.11.2)             | 配置选项                                                                  | ^[object]`{ value?: string, label?: string, disabled?: boolean}` | `{value: 'value', label: 'label', disabled: 'disabled'}` |
| type ^(2.11.5)              | 渲染选项的组件类型（例如 `'button'`）                                             | ^[enum]`'radio' \| 'button'`                                     | 'radio'                                                 |

### 单选框组事件

| 名称   | 描述                           | 类型                                                      |
| ------ | ------------------------------------- | --------------------------------------------------------- |
| change | 当绑定值改变时触发 | ^[Function]`(value: string \| number \| boolean) => void` |

### 单选框组插槽

| 名称    | 描述               | 子标签             |
| ------- | ------------------------- | ------------------- |
| default | 自定义默认内容 | Radio / RadioButton |

## 单选框按钮 API

### 单选框按钮属性

| 名称           | 描述                                                            | 类型                               | 默认值 |
| -------------- | ---------------------------------------------------------------------- | ---------------------------------- | ------ |
| value ^(2.6.0) | 单选框的值                                                     | ^[string] / ^[number] / ^[boolean] | —      |
| label          | 单选框的标签。如果没有 `value`，`label` 将作为 `value` | ^[string] / ^[number] / ^[boolean] | —      |
| disabled       | 单选框是否禁用                                              | ^[boolean]                         | false  |
| name           | 原生 'name' 属性                                                | ^[string]                          | —      |

### 单选框按钮插槽

| 名称    | 描述               |
| ------- | ------------------------- |
| default | 自定义默认内容 |
