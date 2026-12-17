

# 提及

用于在输入框中提及某人或某事。

## 基本用法

最基本的用法。

<preview path="../examples/mention/basic.vue"></preview>

## 选项属性 ^(2.11.3)

您可以通过 `props` 属性自定义 `options` 的别名。

<preview path="../examples/mention/props.vue"></preview>

## 文本区域

输入类型可以设置为 `textarea`。

<preview path="../examples/mention/textarea.vue"></preview>

## 自定义标签

通过 `label` 插槽自定义标签。

<preview path="../examples/mention/label.vue"></preview>

## 加载远程选项

异步加载选项。

<preview path="../examples/mention/loading.vue"></preview>

## 自定义触发标记

通过 `prefix` 属性自定义触发标记。默认为 `@`，也支持 `Array<string>`。

<preview path="../examples/mention/prefix.vue"></preview>

## 整体删除

将 `whole` 属性设置为 `true`，当您按退格键时，提及将作为一个整体被删除。
设置 `check-is-whole` 属性来自定义检查逻辑。

<preview path="../examples/mention/whole.vue"></preview>

## 与表单配合使用

与 `y-form` 一起使用。

<preview path="../examples/mention/form.vue"></preview>

::: tip
由于此组件是基于 [`y-input`](./input.md#attributes) 组件开发的，原始属性没有改变，因此这里不再重复，
请前往原始组件查看文档。
:::

## API

### 属性

| 名称                                 | 描述                                                                            | 类型                                                                         | 默认值                                                  |
| ------------------------------------ | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | -------------------------------------------------------- |
| options                              | 提及选项列表                                                                   | ^[array]`MentionOption[]`                                                    | `[]`                                                     |
| props ^(2.11.3)                      | 配置选项                                                                  | ^[object]`MentionOptionProps`                                                | `{value: 'value', label: 'label', disabled: 'disabled'}` |
| prefix                               | 触发提及的前缀字符。字符串长度必须恰好为 1              | ^[string] \| ^[array]`string[]`                                              | `'@'`                                                    |
| split                                | 分隔提及的字符。字符串长度必须恰好为 1                       | ^[string]                                                                    | `' '`                                                    |
| filter-option                        | 自定义筛选选项逻辑                                                          | ^[false] \| ^[Function]`(pattern: string, option: MentionOption) => boolean` | —                                                        |
| placement                            | 设置弹出框位置                                                                    | ^[string]`'bottom' \| 'top'`                                                 | `'bottom'`                                               |
| show-arrow                           | 下拉面板是否有箭头                                                | ^[boolean]                                                                   | `false`                                                  |
| offset                               | 下拉面板的偏移量                                                           | ^[number]                                                                    | `0`                                                      |
| whole                                | 当按退格键删除时，是否将提及内容作为一个整体删除 | ^[boolean]                                                                   | `false`                                                  |
| check-is-whole                       | 当按退格键删除时，检查提及是否是一个整体                   | ^[Function]`(pattern: string, prefix: string) => boolean`                    | —                                                        |
| loading                              | 提及的下拉面板是否处于加载状态                           | ^[boolean]                                                                   | `false`                                                  |
| model-value / v-model                | 输入值                                                                            | ^[string]                                                                    | —                                                        |
| popper-class                         | 下拉面板的自定义类名                                                   | ^[string] / ^[object]                                                        | ''                                                       |
| popper-style ^(2.11.5)               | 下拉面板的自定义样式                                                        | ^[string] / ^[object]                                                        | —                                                        |
| popper-options                       | [popper.js](https://popper.js.org/docs/v2/) 参数                                 | ^[object] 参考 [popper.js 文档](https://popper.js.org/docs/v2/)           | —                                                        |
| [input props](./input.md#attributes) | —                                                                                      | —                                                                            | —                                                        |

### 事件

| 名称                              | 描述                                                                                 | 类型                                                         |
| --------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| search                            | 触发前缀匹配时触发                                                                     | ^[Function]`(pattern: string, prefix: string) => void`       |
| select                            | 用户选择选项时触发                                                         | ^[Function]`(option: MentionOption, prefix: string) => void` |
| whole-remove ^(2.10.4)            | 当整体提及被移除且 `whole` 为 `true` 或 `check-is-whole` 为 `true` 时触发 | ^[Function]`(pattern: string, prefix: string) => void`       |
| [input events](./input.md#events) | —                                                                                           | —                                                            |

### 插槽

| 名称                            | 描述                           | 类型                                              |
| ------------------------------- | ------------------------------------- | ------------------------------------------------- |
| label                           | 作为选项标签的内容               | ^[object]`{ item: MentionOption, index: number }` |
| loading                         | 作为选项加载的内容             | —                                                 |
| header                          | 下拉框顶部的内容    | —                                                 |
| footer                          | 下拉框底部的内容 | —                                                 |
| [input slots](./input.md#slots) | —                                     | —                                                 |

### 暴露方法

| 名称                     | 描述                   | 类型                                    |
| ------------------------ | ----------------------------- | --------------------------------------- |
| input                    | y-input 组件实例   | ^[object]`Ref<InputInstance \| null>`   |
| tooltip                  | y-tooltip 组件实例 | ^[object]`Ref<TooltipInstance \| null>` |
| dropdownVisible ^(2.8.5) | tooltip 显示状态        | ^[object]`ComputedRef<boolean>`         |

## 类型声明

<details>
  <summary>显示声明</summary>

```ts
type MentionOption = {
  value?: string
  label?: string
  disabled?: boolean
  [key: string]: any
}

type MentionOptionProps = {
  value?: string
  label?: string
  disabled?: string
  [key: string]: string | undefined
}
```

</details>
