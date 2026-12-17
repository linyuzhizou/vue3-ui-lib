

# 弹出框

## 位置设置

弹出框有 9 种位置。

使用 `content` 属性设置悬停时显示的内容。`placement` 属性决定弹出框的位置。其值为 `[方向]-[对齐方式]`，包含四个方向：`top`、`left`、`right`、`bottom` 和三种对齐方式：`start`、`end`、`null`，默认对齐方式为 null。以 `placement="left-end"` 为例，弹出框将显示在您悬停元素的左侧，并且弹出框的底部与元素的底部对齐。

<preview path="../examples/popover/placement.vue"></preview>

## 基本用法

弹出框基于 `ElTooltip` 构建。因此对于某些重复的属性，请参考 Tooltip 的文档。

`trigger` 属性用于定义弹出框的触发方式：`hover`、`click`、`focus` 或 `contextmenu`。如果需要手动控制，可以设置 `:visible`。

<preview path="../examples/popover/basic-usage.vue"></preview>

## 虚拟触发

与 Tooltip 类似，弹出框可以通过虚拟元素触发。如果您的用例需要将触发元素和内容元素分离，您应该使用此机制。通常我们使用 `#reference` 来放置触发元素，通过 `triggering-element` API 您可以将触发元素设置在任何位置，但请注意触发元素应该是可以接收 `mouse` 和 `keyboard` 事件的元素。

:::warning

`v-popover` 即将被弃用，请使用 `virtual-ref` 作为替代。

:::

<preview path="../examples/popover/virtual-triggering.vue"></preview>

## 富文本内容

可以在弹出框中嵌套其他组件/元素。以下是一个嵌套表格的示例。

使用默认 `slot` 替换 `content` 属性。

<preview path="../examples/popover/nested-information.vue"></preview>

## 嵌套操作

当然，您可以嵌套其他操作。这比使用对话框更轻量。

<preview path="../examples/popover/nested-operation.vue"></preview>

## 指令方式

您仍然可以使用指令方式使用弹出框，但**不再推荐**，因为这会使您的应用程序复杂化，您可以参考虚拟触发获取更多信息。

<preview path="../examples/popover/directive-usage.vue"></preview>

## API

### 属性

| 名称                               | 描述                                                                                                                                                                           | 类型                                                                                                                                                                        | 默认值                                                                     |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| trigger                            | 弹出框的触发方式，在受控模式下无效                                                                                                                                                   | ^[enum]`'click' \| 'focus' \| 'hover' \| 'contextmenu'` / ^[array]`Array<'click' \| 'focus' \| 'hover' \| 'contextmenu'>`                                                   | hover                                                                      |
| trigger-keys ^(2.9.8)              | 当您点击鼠标聚焦到触发元素时，可以通过键盘定义一组键码来控制弹出框的显示，在受控模式下无效                                                                                             | ^[Array]                                                                                                                                                                    | ['Enter','Space']                                                          |
| title                              | 弹出框标题                                                                                                                                                                             | ^[string]                                                                                                                                                                   | —                                                                          |
| effect                             | 弹出框主题，内置主题：`dark` / `light`                                                                                                                                                 | ^[enum]`'dark' \| 'light'` / ^[string]                                                                                                                                      | light                                                                      |
| content                            | 弹出框内容，可以用默认 `slot` 替换                                                                                                                                                    | ^[string]                                                                                                                                                                   | ''                                                                         |
| width                              | 弹出框宽度                                                                                                                                                                             | ^[string] / ^[number]                                                                                                                                                       | 150                                                                        |
| placement                          | 弹出框位置                                                                                                                                                                             | ^[enum]`'top' \| 'top-start' \| 'top-end' \| 'bottom' \| 'bottom-start' \| 'bottom-end' \| 'left' \| 'left-start' \| 'left-end' \| 'right' \| 'right-start' \| 'right-end'` | bottom                                                                     |
| disabled                           | 是否禁用弹出框                                                                                                                                                                         | ^[boolean]                                                                                                                                                                  | false                                                                      |
| visible / v-model:visible          | 是否显示弹出框                                                                                                                                                                         | ^[boolean] / ^[null]                                                                                                                                                        | null                                                                       |
| offset                             | 弹出框偏移量，`Popover` 基于 `Tooltip` 构建，`Popover` 的偏移量为 `undefined`，但 `Tooltip` 的偏移量为 12                                                                              | ^[number]                                                                                                                                                                   | undefined                                                                  |
| transition                         | 弹出框过渡动画，默认为 y-fade-in-linear                                                                                                                                               | ^[string]                                                                                                                                                                   | —                                                                          |
| show-arrow                         | 是否显示弹出框箭头。更多信息请参考 [ElPopper](https://github.com/element-plus/element-plus/tree/dev/packages/components/popper)                                                       | ^[boolean]                                                                                                                                                                  | true                                                                       |
| popper-options                     | [popper.js](https://popper.js.org/docs/v2/) 的参数                                                                                                                                     | ^[object]                                                                                                                                                                   | `{modifiers: [{name: 'computeStyles',options: {gpuAcceleration: false}}]}` |
| popper-class                       | 弹出框的自定义类名                                                                                                                                                                     | ^[string]                                                                                                                                                                   | —                                                                          |
| popper-style                       | 弹出框的自定义样式                                                                                                                                                                     | ^[string] / ^[object]                                                                                                                                                       | —                                                                          |
| show-after                         | 出现延迟，单位毫秒，在受控模式下无效                                                                                                                                                   | ^[number]                                                                                                                                                                   | 0                                                                          |
| hide-after                         | 消失延迟，单位毫秒，在受控模式下无效                                                                                                                                                   | ^[number]                                                                                                                                                                   | 200                                                                        |
| auto-close                         | 隐藏弹出框的超时时间，单位毫秒，在受控模式下无效                                                                                                                                       | ^[number]                                                                                                                                                                   | 0                                                                          |
| tabindex                           | 弹出框的 [tabindex](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/tabindex)                                                                                       | ^[number] / ^[string]                                                                                                                                                       | 0                                                                          |
| teleported                         | 是否将弹出框下拉菜单传送到 body                                                                                                                                                        | ^[boolean]                                                                                                                                                                  | true                                                                       |
| append-to ^(2.9.10)                | 弹出框内容附加到的元素                                                                                                                                                                 | ^[CSSSelector] / ^[HTMLElement]                                                                                                                                             | body                                                                       |
| persistent                         | 当弹出框非活动状态且 `persistent` 为 `false` 时，弹出框将被销毁                                                                                                                         | ^[boolean]                                                                                                                                                                  | true                                                                       |
| virtual-triggering                 | 指示是否启用虚拟触发                                                                                                                                                                   | ^[boolean]                                                                                                                                                                  | —                                                                          |
| virtual-ref                        | 指示弹出框附加到的参考元素                                                                                                                                                             | ^[HTMLElement]                                                                                                                                                              | —                                                                          |
| [tooltip](./tooltip.md#attributes) | 继承 Tooltip 的所有属性                                                                                                                                                               | —                                                                                                                                                                           | —                                                                          |

### 插槽

| 名称      | 描述                                                                 |
| --------- | -------------------------------------------------------------------- |
| default   | 弹出框的文本内容                                                     |
| reference | 触发弹出框的 HTML 元素，只接受单个根元素                             |

### 事件

| 名称         | 描述                                       | 类型                    |
| ------------ | ------------------------------------------ | ----------------------- |
| show         | 弹出框显示时触发                           | ^[Function]`() => void` |
| before-enter | 进入过渡开始前触发                         | ^[Function]`() => void` |
| after-enter  | 进入过渡结束时触发                         | ^[Function]`() => void` |
| hide         | 弹出框隐藏时触发                           | ^[Function]`() => void` |
| before-leave | 离开过渡开始前触发                         | ^[Function]`() => void` |
| after-leave  | 离开过渡结束时触发                         | ^[Function]`() => void` |

### 暴露方法

| 名称 | 描述         | 类型                    |
| ---- | ------------ | ----------------------- |
| hide | 隐藏弹出框   | ^[Function]`() => void` |