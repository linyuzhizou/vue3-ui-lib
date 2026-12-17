

# 工具提示

为鼠标悬停显示提示信息。

## 基本用法

工具提示有 9 种位置。

使用 `content` 属性设置悬停时显示的内容。`placement` 属性决定工具提示的位置。其值为 `[方向]-[对齐方式]`，包含四个方向：`top`、`left`、`right`、`bottom` 和三种对齐方式：`start`、`end`、`null`，默认对齐方式为 null。以 `placement="left-end"` 为例，工具提示将显示在您悬停元素的左侧，并且工具提示的底部与元素的底部对齐。

<preview path="../examples/tooltip/basic.vue"></preview>

## 主题

工具提示有两个内置主题：`dark` 和 `light`。

:::tip

要使用自定义主题，您需要知道工具提示渲染到何处。如果工具提示渲染到根元素，您需要全局设置 CSS 规则。

当同时使用自定义主题和显示箭头时，不建议使用线性渐变背景色，因为弹出箭头和内容是两个不同的元素，弹出箭头的样式需要单独设置，当涉及渐变背景色时，可能会显得有点奇怪。

:::

设置 `effect` 修改主题，默认值为 `dark`。

<preview path="../examples/tooltip/theme.vue"></preview>

## 更多内容

显示多行文本并设置其格式。

通过添加名为 `content` 的插槽覆盖 `y-tooltip` 的 `content` 属性。

<preview path="../examples/tooltip/rich-content.vue"></preview>

## 高级用法

除了基本用法外，还有一些属性允许您自定义：

`transition` 属性允许您自定义工具提示显示或隐藏的动画，默认值为 y-fade-in-linear。

`disabled` 属性允许您禁用 `tooltip`。只需将其设置为 `true`。

实际上，Tooltip 是基于 [ElPopper](https://github.com/element-plus/element-plus/tree/dev/packages/components/popper) 的扩展，您可以使用 ElPopper 中允许的任何属性。

<preview path="../examples/tooltip/advanced-usage.vue"></preview>

:::tip

工具提示中不支持 `router-link` 组件，请使用 `vm.$router.push`。

不支持禁用的表单元素，更多信息请参阅 [MDN](https://developer.mozilla.org/en-US/docs/Web/Events/mouseenter)。您需要将禁用的表单元素用容器元素包装，以便工具提示工作。

:::

## HTML 内容

`content` 属性可以设置为 HTML 字符串。

:::warning

尽管 `content` 属性支持 HTML 字符串，但在网站上动态渲染任意 HTML 非常危险，因为它容易导致 [XSS 攻击](https://en.wikipedia.org/wiki/Cross-site_scripting)。因此，当 `raw-content` 开启时，请确保 `content` 是可信的，并且**永远不要**将用户提供的 `content` 赋值给它。

:::

<preview path="../examples/tooltip/html-content.vue"></preview>

## 虚拟触发

有时我们希望在其他触发元素上渲染工具提示，我们可以将触发器和内容分离。

:::tip

虚拟触发工具提示是受控组件，因此您必须自己控制工具提示的可见性。当发生这种情况时，您**将无法**通过单击其他地方来关闭工具提示。

:::

<preview path="../examples/tooltip/virtual-trigger.vue"></preview>

## 单例模式

工具提示也可以是单例的，这意味着您可以有多个触发器但只有一个工具提示实例，此功能基于 `虚拟触发` 实现。

:::tip

已知问题：使用单例模式时，弹出窗口会从意外位置弹出。

:::

<preview path="../examples/tooltip/singleton.vue"></preview>

## 受控模式

工具提示可以由父组件控制，通过使用 `:visible` 可以实现双向绑定。

<preview path="../examples/tooltip/controlled.vue"></preview>

## 动画

工具提示可以自定义动画，您可以使用 `transition` 设置所需的动画。

:::tip

过渡类，更多信息请参阅 [Vue Transition](https://vuejs.org/guide/built-ins/transition.html#css-based-transitions)。

:::

<preview path="../examples/tooltip/animations.vue"></preview>

## 使用 `append-to`

您必须等待 DOM 挂载后才能使用 `targetElement`。

<preview path="../examples/tooltip/append-to.vue"></preview>

## API

### 属性

| 名称                      | 描述                                                                                                                                                                           | 类型                                                                                                                                                                        | 默认值           |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| append-to                 | 工具提示内容附加到的元素                                                                                                                                          | ^[CSSSelector] / ^[HTMLElement]                                                                                                                                             | —                 |
| effect                    | 工具提示主题，内置主题：`dark` / `light`                                                                                          | ^[enum]`'dark' \| 'light'`                                                                                                                                                  | dark              |
| content                   | 显示内容，可以被 `slot#content` 覆盖                                                                                                                               | ^[string]                                                                                                                                                                   | ''                |
| raw-content               | `content` 是否被视为 HTML 字符串                                                                                                                           | ^[boolean]                                                                                                                                                                  | false             |
| placement                 | 工具提示的位置                                                                                                                                                                   | ^[enum]`'top' \| 'top-start' \| 'top-end' \| 'bottom' \| 'bottom-start' \| 'bottom-end' \| 'left' \| 'left-start' \| 'left-end' \| 'right' \| 'right-start' \| 'right-end'` | bottom            |
| fallback-placements       | 工具提示的可能位置列表 [popper.js](https://popper.js.org/docs/v2/modifiers/flip/#fallbackplacements)                                                                  | ^[array]`Placement[]`                                                                                                                                                       | —                 |
| visible / v-model:visible | 工具提示的可见性                                                                                                                                                                 | ^[boolean]                                                                                                                                                                  | —                 |
| disabled                  | 工具提示是否禁用                                                                                                                                                           | ^[boolean]                                                                                                                                                                  | —                 |
| offset                    | 工具提示的偏移量                                                                                                                                                                 | ^[number]                                                                                                                                                                   | 12                |
| transition                | 动画名称                                                                                                                                                                        | ^[string]                                                                                                                                                                   | —                 |
| popper-options            | [popper.js](https://popper.js.org/docs/v2/) 参数                                                                                                                                | ^[object]参考 [popper.js](https://popper.js.org/docs/v2/) 文档                                                                                                           | {}                |
| arrow-offset ^(2.9.10)    | 控制工具提示箭头相对于弹出器的偏移量（内边距）。                                                                                                          | ^[number]                                                                                                                                                                   | 5                 |
| show-after                | 出现延迟，单位毫秒，在受控模式下无效                                                                                                                     | ^[number]                                                                                                                                                                   | 0                 |
| show-arrow                | 工具提示内容是否有箭头                                                                                                                                              | ^[boolean]                                                                                                                                                                  | true              |
| hide-after                | 消失延迟，单位毫秒，在受控模式下无效                                                                                                                      | ^[number]                                                                                                                                                                   | 200               |
| auto-close                | 隐藏工具提示的超时时间，单位毫秒，在受控模式下无效                                                                                                                 | ^[number]                                                                                                                                                                   | 0                 |
| popper-class              | 工具提示弹出器的自定义类名                                                                                                                                                | ^[string]                                                                                                                                                                   | —                 |
| popper-style              | 工具提示弹出器的自定义样式                                                                                                                                                     | ^[string] / ^[object]                                                                                                                                                       | —                 |
| enterable                 | 鼠标是否可以进入工具提示                                                                                                                                               | ^[boolean]                                                                                                                                                                  | true              |
| teleported                | 工具提示内容是否被传送，如果为 `true`，它将被传送到 `append-to` 设置的位置                                                                                      | ^[boolean]                                                                                                                                                                  | true              |
| trigger                   | 工具提示应如何触发（显示），在受控模式下无效                                                                                                           | ^[enum]`'hover' \| 'click' \| 'focus' \| 'contextmenu'` / ^[array]`Array<'click' \| 'focus' \| 'hover' \| 'contextmenu'>`                                                   | hover             |
| virtual-triggering        | 指示是否启用虚拟触发                                                                                                                                       | ^[boolean]                                                                                                                                                                  | —                 |
| virtual-ref               | 指示工具提示附加到的参考元素                                                                                                                      | ^[HTMLElement]                                                                                                                                                              | —                 |
| trigger-keys              | 当您点击鼠标聚焦到触发元素时，可以通过键盘定义一组键码来控制工具提示的显示，在受控模式下无效 | ^[Array]                                                                                                                                                                    | ['Enter','Space'] |
| persistent                | 当工具提示处于非活动状态且 `persistent` 为 `false` 时，工具提示将被销毁                                                                                                         | ^[boolean]                                                                                                                                                                  | —                 |
| aria-label ^(a11y)        | 同原生输入中的 `aria-label`                                                                                                     | ^[string]                                                                                                                                                                   | —                 |
| focus-on-target ^(2.11.2) | 通过悬停触发工具提示时，是否聚焦触发元素，这提高了可访问性                                                                             | ^[boolean]                                                                                                                                                                  | false             |

### 事件

| 名称        | 描述                                                           | 类型                                 |
| ----------- | --------------------------------------------------------------------- | ------------------------------------ |
| before-show | 工具提示显示前触发。传递触发原因作为参数。  | ^[Function]`(event?: Event) => void` |
| show        | 工具提示显示时触发。传递触发原因作为参数。    | ^[Function]`(event?: Event) => void` |
| before-hide | 工具提示隐藏前触发。传递触发原因作为参数。 | ^[Function]`(event?: Event) => void` |
| hide        | 工具提示隐藏时触发。传递触发原因作为参数。   | ^[Function]`(event?: Event) => void` |

### 插槽

| 名称    | 描述                                                                    |
| ------- | ------------------------------------------------------------------------------ |
| default | 工具提示触发器和参考元素，只接受单个根元素 |
| content | 自定义内容                                                              |

### 暴露方法

| 名称                 | 描述                                                       | 类型                                                |
| -------------------- | ----------------------------------------------------------------- | --------------------------------------------------- |
| popperRef            | y-popper 组件实例                                      | ^[object]`Ref<PopperInstance \| undefined>`         |
| contentRef           | y-tooltip-content 组件实例                             | ^[object]`Ref<TooltipContentInstance \| undefined>` |
| isFocusInsideContent | 验证当前焦点事件是否在 y-tooltip-content 内触发 | ^[Function]`() => boolean \| undefined`             |
| updatePopper         | 更新 y-popper 组件实例                               | ^[Function]`() => void`                             |
| onOpen               | 暴露 onOpen 函数以管理 y-tooltip 的打开状态             | ^[Function]`(event?: Event \| undefined) => void`   |
| onClose              | 暴露 onClose 函数以管理 y-tooltip 的打开状态            | ^[Function]`(event?: Event \| undefined) => void`   |
| hide                 | 暴露 hide 函数                                              | ^[Function]`(event?: Event \| undefined) => void`   |

## 常见问题

#### 当工具提示嵌套时，如何允许输入框中的空格？

典型问题： [#20907](https://github.com/element-plus/element-plus/issues/20907)

```vue
<template>
  <y-tooltip content="tooltip content" placement="top" :trigger-keys="[]">
    <y-input v-model="value" placeholder="" />
  </y-tooltip>
</template>
```
