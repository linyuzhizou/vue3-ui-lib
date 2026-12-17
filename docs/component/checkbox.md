

# Checkbox 多选框

一组用于多选的选项。

:::warning

`label` 作为 `value` 的功能已被**弃用**，`label` 现在仅用作显示文本，此操作**将在** ^(3.0.0) 版本中移除，建议切换到新 API。

:::

:::tip

新 API `value` 已在 ^(2.6.0) 版本中添加，文档中的示例都使用 `value`。
如果您使用的版本**低于** ^(2.6.0) 并且正在使用 `checkbox-group`，请参考：

:::

```vue
<template>
  <y-checkbox-group v-model="checkList">
    <!-- works when >=2.6.0, recommended ✔️ value not work when <2.6.0 ❌ -->
    <y-checkbox label="Option 1" value="Value 1" />
    <!-- works when <2.6.0, deprecated act as value when >=3.0.0 -->
    <y-checkbox label="Option 2 & Value 2" />
  </y-checkbox-group>
</template>
```

## 基础用法

复选框可以单独使用，在两种状态之间切换。

在 `y-checkbox` 中定义 `v-model`（绑定变量）。单个 `checkbox` 的默认值是一个 `Boolean`，选中时变为 `true`。`y-checkbox` 标签内的内容将成为复选框按钮后面的描述。

<preview path="../examples/checkbox/basic.vue"></preview>

## 禁用状态

复选框的禁用状态。

设置 `disabled` 属性。

<preview path="../examples/checkbox/disabled.vue"></preview>

## 多选框组

它用于绑定在一组中的多个复选框，并通过检查是否选中来指示是否选择了一个选项。

`checkbox-group` 元素可以通过使用作为 `Array` 绑定的 `v-model` 来管理一组中的多个复选框。在 `y-checkbox` 元素内部，`value` 是复选框的值。如果该标签中没有嵌套内容，`label` 将被渲染为复选框按钮后面的描述。`value` 也与数组中的元素值相对应。如果指定的值存在于数组中，则被选中，反之亦然。

<preview path="../examples/checkbox/grouping.vue"></preview>

## 选项属性 ^(2.11.2)

基础 `y-checkbox-group` 用法的快捷方式。您可以通过 `props` 属性自定义 `options` 的别名。

<preview path="../examples/checkbox/options.vue"></preview>

## 半选状态

`indeterminate` 属性可以帮助您实现"全选"效果。

<preview path="../examples/checkbox/intermediate.vue"></preview>

## 最少/最多选中项

`min` 和 `max` 属性可以帮助您限制选中项的数量。

<preview path="../examples/checkbox/limitation.vue"></preview>

## 按钮样式

具有按钮样式的复选框。

您只需要将 `y-checkbox` 元素更改为 `y-checkbox-button` 元素。我们还提供 `size` 属性。

<preview path="../examples/checkbox/button-style.vue"></preview>

## 带边框

`border` 属性为复选框添加边框。

<preview path="../examples/checkbox/with-border.vue"></preview>

## Checkbox API

### Checkbox 属性

| 名称                           | 描述                                                                                                                                                    | 类型                                           | 默认值 |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- | ------- |
| model-value / v-model          | 绑定值                                                                                                                                                  | ^[string] / ^[number] / ^[boolean]             | —       |
| value ^(2.6.0)                 | 在 `checkbox-group` 中使用时的 Checkbox 值                                                                                                      | ^[string] / ^[number] / ^[boolean] / ^[object] | —       |
| label                          | 在 `checkbox-group` 中使用时的 Checkbox 标签。如果没有值，`label` 将作为 `value`                                                    | ^[string] / ^[number] / ^[boolean] / ^[object] | —       |
| true-value ^(2.6.0)            | Checkbox 选中时的值                                                                                                                          | ^[string] / ^[number]                          | —       |
| false-value ^(2.6.0)           | Checkbox 未选中时的值                                                                                                                      | ^[string] / ^[number]                          | —       |
| disabled                       | 是否禁用 Checkbox                                                                                                                               | ^[boolean]                                     | false   |
| border                         | 是否在 Checkbox 周围添加边框                                                                                                                        | ^[boolean]                                     | false   |
| size                           | Checkbox 的尺寸                                                                                                                                           | ^[enum]`'large' \| 'default' \| 'small'`       | —       |
| name                           | 原生 'name' 属性                                                                                                                                        | ^[string]                                      | —       |
| checked                        | Checkbox 是否被选中                                                                                                                                     | ^[boolean]                                     | false   |
| indeterminate                  | 设置半选状态，仅负责样式控制                                                                                                    | ^[boolean]                                     | false   |
| validate-event                 | 是否触发表单验证                                                                                                                             | ^[boolean]                                     | true    |
| tabindex                       | 输入框 tabindex                                                                                                                                                 | ^[string] / ^[number]                          | —       |
| id                             | 输入框 id                                                                                                                                                       | ^[string]                                      | —       |
| aria-controls ^(a11y) ^(2.7.2) | 与 [aria-controls](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-controls) 相同，当 `indeterminate` 为 `true` 时生效 | ^[string]                                      | —       |
| aria-label ^(a11y)             | 原生 `aria-label` 属性                                                                                                                                  | ^[string]                                      | —       |
| true-label ^(deprecated)       | Checkbox 选中时的值                                                                                                                          | ^[string] / ^[number]                          | —       |
| false-label ^(deprecated)      | Checkbox 未选中时的值                                                                                                                      | ^[string] / ^[number]                          | —       |
| controls ^(a11y) ^(deprecated) | 与 [aria-controls](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-controls) 相同，当 `indeterminate` 为 `true` 时生效 | ^[string]                                      | —       |

### Checkbox 事件

| 名称   | 描述                             | 类型                                                      |
| ------ | --------------------------------------- | --------------------------------------------------------- |
| change | 当绑定值改变时触发 | ^[Function]`(value: string \| number \| boolean) => void` |

### Checkbox Slots

| Name    | Description               |
| ------- | ------------------------- |
| default | customize default content |

## CheckboxGroup API

### CheckboxGroup Attributes

| Name                        | Description                                                                                    | Type                                                             | Default                                                  |
| --------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | -------------------------------------------------------- |
| model-value / v-model       | binding value                                                                                  | ^[array]`string[] \| number[]`                                   | []                                                       |
| size                        | size of checkbox                                                                               | ^[enum]`'large' \| 'default' \| 'small'`                         | —                                                        |
| disabled                    | whether the nesting checkboxes are disabled                                                    | ^[boolean]                                                       | false                                                    |
| min                         | minimum number of checkbox checked                                                             | ^[number]                                                        | —                                                        |
| max                         | maximum number of checkbox checked                                                             | ^[number]                                                        | —                                                        |
| aria-label ^(a11y) ^(2.7.2) | native `aria-label` attribute                                                                  | ^[string]                                                        | —                                                        |
| text-color                  | font color when button is active                                                               | ^[string]                                                        | #ffffff                                                  |
| fill                        | border and background color when button is active                                              | ^[string]                                                        | #409eff                                                  |
| tag                         | element tag of the checkbox group                                                              | ^[string]                                                        | div                                                      |
| validate-event              | whether to trigger form validation                                                             | ^[boolean]                                                       | true                                                     |
| label ^(a11y) ^(deprecated) | native `aria-label` attribute                                                                  | ^[string]                                                        | —                                                        |
| options ^(2.11.2)           | options 的数据，value 和 label 以及 disabled 的键可以通过 props 自定义 | ^[array]`Array<{[key: string]: any}>`                            | —                                                        |
| props ^(2.11.2)             | 配置选项                                                                          | ^[object]`{ value?: string, label?: string, disabled?: boolean}` | `{value: 'value', label: 'label', disabled: 'disabled'}` |
| type ^(2.11.5)              | 用于渲染选项的组件类型（例如 `'button'`)                                             | ^[enum]`'checkbox' \| 'button'`                                  | 'checkbox'                                               |

### CheckboxGroup 事件

| 名称   | 描述                             | 类型                                               |
| ------ | --------------------------------------- | -------------------------------------------------- |
| change | 当绑定值改变时触发 | ^[Function]`(value: string[] \| number[]) => void` |

### CheckboxGroup 插槽

| Name    | Description               | Subtags                    |
| ------- | ------------------------- | -------------------------- |
| default | 自定义默认内容 | Checkbox / Checkbox-button |

## CheckboxButton API

### CheckboxButton 属性

| Name                      | Description                                                                                                 | Type                                           | Default |
| ------------------------- | ----------------------------------------------------------------------------------------------------------- | ---------------------------------------------- | ------- |
| value ^(2.6.0)            | value of the checkbox when used inside a `checkbox-group`                                                   | ^[string] / ^[number] / ^[boolean] / ^[object] | —       |
| label                     | label of the checkbox when used inside a `checkbox-group`. If there's no value, `label` will act as `value` | ^[string] / ^[number] / ^[boolean] / ^[object] | —       |
| true-value ^(2.6.0)       | value of the checkbox if it's checked                                                                       | ^[string] / ^[number]                          | —       |
| false-value ^(2.6.0)      | value of the checkbox if it's not checked                                                                   | ^[string] / ^[number]                          | —       |
| disabled                  | checkbox 是否被禁用                                                                            | ^[boolean]                                     | false   |
| name                      | 原生 'name' 属性                                                                                     | ^[string]                                      | —       |
| checked                   | checkbox 是否被选中                                                                                  | ^[boolean]                                     | false   |
| true-label ^(deprecated)  | checkbox 选中时的值                                                                       | ^[string] / ^[number]                          | —       |
| false-label ^(deprecated) | checkbox 未选中时的值                                                                   | ^[string] / ^[number]                          | —       |

### CheckboxButton 插槽

| 名称    | 描述               |
| ------- | ------------------------- |
| default | 自定义默认内容 |
