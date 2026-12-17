

# Autocomplete 自动完成

根据当前输入获取一些推荐提示。

## 基础用法

自动完成组件提供输入建议。

`fetch-suggestions` 属性是一个返回建议输入的方法。在本示例中，`querySearch(queryString, cb)` 在建议准备好时通过 `cb(data)` 将建议返回给自动完成组件。

<preview path="../examples/autocomplete/autocomplete.vue"></preview>

## 自定义模板

自定义建议的显示方式。

使用 `scoped slot` 自定义建议项。在作用域中，您可以通过 `item` 键访问建议对象。

<preview path="../examples/autocomplete/autocomplete-template.vue"></preview>

## 远程搜索

从服务器端搜索数据。

<preview path="../examples/autocomplete/remote-search.vue"></preview>

## 自定义加载内容 ^(2.5.0)

覆盖加载内容。

<preview path="../examples/autocomplete/custom-loading.vue"></preview>

## 自定义头部和底部 ^(2.10.6)

您可以使用插槽自定义下拉菜单的头部和底部

使用插槽自定义内容。

<preview path="../examples/autocomplete/custom-header-footer.vue"></preview>

## API

### Attributes

| Name                                 | Description                                                                                                                | Type                                                                                      | Default      |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ------------ |
| model-value / v-model                | 绑定值                                                                                                                    | ^[string]                                                                                 | —            |
| placeholder                          | 自动完成的占位符                                                                                                            | ^[string]                                                                                 | —            |
| clearable                            | 是否显示清除按钮                                                                                                           | ^[boolean]                                                                                | false        |
| disabled                             | 是否禁用自动完成                                                                                                           | ^[boolean]                                                                                | false        |
| value-key                            | 输入建议对象中用于显示的键名                                                                                               | ^[string]                                                                                 | value        |
| debounce                             | 输入时的防抖延迟，单位为毫秒                                                                                               | ^[number]                                                                                 | 300          |
| placement                            | 弹出菜单的位置                                                                                                            | ^[enum]`'top' \| 'top- start' \| 'top-end' \| 'bottom' \| 'bottom-start' \| 'bottom-end'` | bottom-start |
| fetch-suggestions                    | 获取输入建议的方法。当建议准备好时，调用 `callback(data:[])` 将它们返回给自动完成                                           | ^[Array] / ^[Function]`(queryString: string, callback: callbackfn) => void`               | —            |
| trigger-on-focus                     | 输入框获得焦点时是否显示建议                                                                                               | ^[boolean]                                                                                | true         |
| select-when-unmatched                | 在没有自动完成匹配时按下回车是否触发 `select` 事件                                                                         | ^[boolean]                                                                                | false        |
| name                                 | 原生 input 的 `name` 属性                                                                                                  | ^[string]                                                                                 | —            |
| aria-label ^(a11y) ^(2.7.2)          | 原生 `aria-label` 属性                                                                                                     | ^[string]                                                                                 | —            |
| hide-loading                         | 是否在远程搜索中隐藏加载图标                                                                                               | ^[boolean]                                                                                | false        |
| popper-class                         | 自动完成下拉菜单的自定义类名                                                                                               | ^[string] / ^[object]                                                                     | ''           |
| popper-style ^(2.11.4)               | 自动完成下拉菜单的自定义样式                                                                                               | ^[string] / ^[object]                                                                     | —            |
| teleported                           | 选择下拉菜单是否传送到 body                                                                                                | ^[boolean]                                                                                | true         |
| append-to ^(2.9.9)                   | 选择下拉菜单附加到哪个元素                                                                                                 | ^[CSSSelector] / ^[HTMLElement]                                                           | —            |
| highlight-first-item                 | 是否默认高亮远程搜索建议中的第一项                                                                                         | ^[boolean]                                                                                | false        |
| fit-input-width                      | 下拉菜单的宽度是否与输入框相同                                                                                             | ^[boolean]                                                                                | false        |
| popper-append-to-body ^(deprecated)  | 是否将下拉菜单附加到 body。如果下拉菜单的位置不正确，您可以尝试将此属性设置为 false                                           | ^[boolean]                                                                                | false        |
| loop-navigation ^(2.11.4)            | 键盘导航是否从末尾循环到开头                                                                                               | ^[boolean]                                                                                | true         |
| [input props](./input.md#attributes) | —                                                                                                                          | —                                                                                         | —            |

### Events

| Name   | Description                                                     | Type                                             |
| ------ | --------------------------------------------------------------- | ------------------------------------------------ |
| blur   | 当 Input 失去焦点时触发                                         | ^[Function]`(event: FocusEvent) => void`         |
| focus  | 当 Input 获得焦点时触发                                         | ^[Function]`(event: FocusEvent) => void`         |
| input  | 当 Input 值改变时触发                                           | ^[Function]`(value: string \| number) => void`   |
| clear  | 当 Input 通过点击清除按钮被清除时触发                           | ^[Function]`() => void`                          |
| select | 当点击建议时触发                                                | ^[Function]`(item: Record<string, any>) => void` |
| change | 当 Input 内的图标值改变时触发                                   | ^[Function]`(value: string \| number) => void`   |

### Slots

| Name             | Description                           | Type                                     |
| ---------------- | ------------------------------------- | ---------------------------------------- |
| default          | 输入建议的自定义内容                  | ^[object]`{ item: Record<string, any> }` |
| header ^(2.10.6) | 下拉菜单顶部的内容                    | -                                        |
| footer ^(2.10.6) | 下拉菜单底部的内容                    | -                                        |
| prefix           | 作为 Input 前缀的内容                 | -                                        |
| suffix           | 作为 Input 后缀的内容                 | -                                        |
| prepend          | 在 Input 之前插入的内容               | -                                        |
| append           | 在 Input 之后插入的内容               | -                                        |
| loading ^(2.5.0) | 覆盖加载内容                          | -                                        |

### Exposes

| Name             | Description                                 | Type                                                |
| ---------------- | ------------------------------------------- | --------------------------------------------------- |
| activated        | 自动完成是否已激活                          | ^[object]`Ref<boolean>`                             |
| blur             | 使输入元素失去焦点                          | ^[Function]`() => void`                             |
| close            | 折叠建议列表                                | ^[Function]`() => void`                             |
| focus            | 使输入元素获得焦点                          | ^[Function]`() => void`                             |
| handleSelect     | 当点击建议时触发                            | ^[Function]`(item: any) => promise<void>`           |
| handleKeyEnter   | 处理键盘回车事件                            | ^[Function]`() => promise<void>`                    |
| highlightedIndex | 当前高亮项的索引                            | ^[object]`Ref<number>`                              |
| highlight        | 高亮建议中的某一项                          | ^[Function]`(itemIndex: number) => void`            |
| inputRef         | y-input 组件实例                           | ^[object]`Ref<ElInputInstance>`                     |
| loading          | 远程搜索加载指示器                          | ^[object]`Ref<boolean>`                             |
| popperRef        | y-tooltip 组件实例                         | ^[object]`Ref<ElTooltipInstance>`                   |
| suggestions      | 获取建议结果                                | ^[object]`Ref<record<string, any>[]>`               |
| getData ^(2.8.4) | 加载建议列表                                | ^[Function]`(queryString: string) => promise<void>` |
