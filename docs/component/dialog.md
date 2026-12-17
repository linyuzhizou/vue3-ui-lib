

# Dialog 对话框

在保留当前页面状态的情况下，告知用户并承载相关操作。

## 基础用法

Dialog 弹出一个对话框，它具有高度可定制性。

设置 `model-value / v-model` 属性为 `Boolean` 类型，当值为 `true` 时显示 Dialog。Dialog 有两个部分：`body` 和 `footer`，后者需要一个名为 `footer` 的插槽。可选的 `title` 属性（默认为空）用于定义标题。最后，这个示例演示了如何使用 `before-close`。

<preview path="../examples/dialog/basic-usage.vue"></preview>

:::tip

`before-close` 仅在用户点击关闭图标或遮罩层时有效。如果你在 `footer` 命名插槽中有关闭 Dialog 的按钮，可以在按钮的点击事件处理程序中添加原本在 `before-close` 中执行的操作。

:::

## 自定义内容

Dialog 的内容可以是任何内容，甚至是一个表格或表单。此示例演示了如何将 Element Plus 的 Table 和 Form 与 Dialog 一起使用。

<preview path="../examples/dialog/customization-content.vue"></preview>

## 自定义头部

`header` 插槽可用于自定义标题显示的区域。为了保持可访问性，除了使用此插槽外，还应使用 `title` 属性，或者使用 `titleId` 插槽属性指定哪个元素应作为对话框标题被读出。

<preview path="../examples/dialog/customization-header.vue"></preview>

## 嵌套的 Dialog

如果一个 Dialog 嵌套在另一个 Dialog 中，则需要设置 `append-to-body`。

通常我们不推荐使用嵌套的 Dialog。如果你需要在页面上渲染多个 Dialog，可以将它们平铺为兄弟关系。如果你必须在另一个 Dialog 内嵌套一个 Dialog，请将嵌套 Dialog 的 `append-to-body` 设置为 true，这样它将附加到 body 而不是其父节点，以便两个 Dialog 都能正确渲染。

<preview path="../examples/dialog/nested-dialog.vue"></preview>

## 居中内容

Dialog 的内容可以居中显示。

将 `center` 设置为 `true` 将使 Dialog 的头部和底部水平居中。`center` 只影响 Dialog 的头部和底部。Dialog 的主体可以是任何内容，所以有时居中可能看起来不太美观。如果你希望主体也居中，需要编写一些 CSS。

<preview path="../examples/dialog/centered-content.vue"></preview>

:::tip

Dialog 的内容是懒渲染的，这意味着默认插槽在首次打开之前不会渲染到 DOM 中。因此，如果你需要执行 DOM 操作或使用 `ref` 访问组件，请在 `open` 事件回调中进行。

:::

## 居中对话框

从屏幕中心打开对话框。

将 `align-center` 设置为 `true` 将使对话框在水平和垂直方向都居中。属性 `top` 将同时失效，因为对话框在 flexbox 中垂直居中。

<preview path="../examples/dialog/align-center.vue"></preview>

## 关闭时销毁

启用此功能后，默认插槽下的内容将被 `v-if` 指令销毁。当您有性能方面的顾虑时，请启用此功能。

请注意，通过启用此功能，内容将在 `transition.beforeEnter` 分发之前不会渲染，只会渲染 `overlay` `header(如果有)` `footer(如果有)`。

<preview path="../examples/dialog/destroy-on-close.vue"></preview>

## 可拖拽对话框

尝试拖动 `header` 部分。

将 `draggable` 设置为 `true` 以启用拖动。将 `overflow` ^(2.5.4) 设置为 `true` 可以拖动超出视口。

<preview path="../examples/dialog/draggable-dialog.vue"></preview>

:::tip

当使用 `modal` = false 时，请确保将 `append-to-body` 设置为 **true**，因为 `Dialog` 是通过 `position: relative` 定位的，当 `modal` 被移除时，`Dialog` 将根据其在 DOM 中的当前位置进行定位，而不是相对于 `Document.Body`，因此样式会混乱。

:::

## 全屏

设置 `fullscreen` 属性以打开全屏对话框。

<preview path="../examples/dialog/fullscreen.vue"></preview>

:::tip

如果 `fullscreen` 为 true，则 `width` `top` `draggable` 属性不起作用。

:::

## 遮罩层

将 `modal` 设置为 `false` 将隐藏对话框的遮罩层。

从 ^(2.10.5) 版本开始，添加了 `modal-penetrable` 属性，可以使遮罩层可穿透。

<preview path="../examples/dialog/modal.vue"></preview>

## 自定义动画 ^(2.10.5)

通过 `transition` 属性自定义对话框动画，该属性接受：

- ​过渡名称​​（字符串）

- ​​Vue 过渡配置​​（对象）

示例包括缩放、滑动、淡入淡出、弹跳动画以及带有自定义事件处理程序的对象配置。

<preview path="../examples/dialog/custom-animation.vue"></preview>

:::tip

动画类是根据过渡名称动态生成的。要对动画行为进行精细控制，可以显式定义这些类。有关详细信息，请参阅 [custom-transition-classes](https://vuejs.org/guide/built-ins/transition.html#custom-transition-classes)。

:::

## 事件

打开开发者控制台（ctrl + shift + J），查看事件的触发顺序。

<preview path="../examples/dialog/events.vue"></preview>

## API

### 属性

| 名称                       | 描述                                                                                                                    | 类型                                   | 默认值     |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------- | ----------- |
| model-value / v-model      | 是否显示 Dialog                                                                                                           | ^[boolean]                             | false       |
| title                      | Dialog 的标题，也可以通过具名 slot（见下表）传入                                                                               | ^[string]                              | ''          |
| width                      | Dialog 的宽度，默认 50%                                                                                                        | ^[string] / ^[number]                  | ''          |
| fullscreen                 | 是否为全屏 Dialog                                                                                                              | ^[boolean]                             | false       |
| top                        | Dialog CSS 中的 margin-top 值，默认 15vh                                                                                        | ^[string]                              | ''          |
| modal                      | 是否需要遮罩层                                                                                                                  | ^[boolean]                             | true        |
| modal-penetrable ^(2.10.5) | 遮罩层是否可穿透。modal 属性必须为 `false`                                                                                      | ^[boolean]                             | false       |
| modal-class                | 遮罩层的自定义类名                                                                                                              | ^[string]                              | —           |
| header-class ^(2.9.3)      | Dialog header 的自定义类名                                                                                                      | ^[string]                              | —           |
| body-class ^(2.9.3)        | Dialog body 的自定义类名                                                                                                        | ^[string]                              | —           |
| footer-class ^(2.9.3)      | Dialog footer 的自定义类名                                                                                                      | ^[string]                              | —           |
| append-to-body             | Dialog 自身是否插入至 body 元素上。嵌套的 Dialog 必须指定该属性并赋值为 true                                                       | ^[boolean]                             | false       |
| append-to ^(2.4.3)         | Dialog 挂载到的元素。会覆盖 `append-to-body`                                                                                     | ^[CSSSelector] / ^[HTMLElement]        | body        |
| lock-scroll                | 是否在 Dialog 出现时将 body 滚动锁定                                                                                           | ^[boolean]                             | true        |
| open-delay                 | Dialog 打开的延时时间，单位毫秒                                                                                                 | ^[number]                              | 0           |
| close-delay                | Dialog 关闭的延时时间，单位毫秒                                                                                                 | ^[number]                              | 0           |
| close-on-click-modal       | 是否可以通过点击 modal 关闭 Dialog                                                                                              | ^[boolean]                             | true        |
| close-on-press-escape      | 是否可以通过按下 ESC 关闭 Dialog                                                                                                | ^[boolean]                             | true        |
| show-close                 | 是否显示关闭按钮                                                                                                                | ^[boolean]                             | true        |
| before-close               | 关闭前的回调，会暂停 Dialog 的关闭。使用 done 关闭对话框                                                                         | ^[Function]`(done: DoneFn) => void`    | —           |
| draggable                  | 为 Dialog 启用可拖拽功能                                                                                                        | ^[boolean]                             | false       |
| overflow ^(2.5.4)          | 可拖拽的 Dialog 是否可以超出视口                                                                                                | ^[boolean]                             | false       |
| center                     | 是否对头部和底部居中                                                                                                            | ^[boolean]                             | false       |
| align-center ^(2.2.16)     | 是否水平垂直居中对齐                                                                                                            | ^[boolean]                             | false       |
| destroy-on-close           | 关闭时销毁 Dialog 中的元素                                                                                                     | ^[boolean]                             | false       |
| close-icon                 | 自定义关闭图标，默认为 Close                                                                                                    | ^[string] / ^[Component]               | —           |
| z-index                    | 设置 Dialog 的 z-index                                                                                                         | ^[number]                              | —           |
| header-aria-level ^(a11y)  | header 的 `aria-level` 属性                                                                                                    | ^[string]                              | 2           |
| transition ^(2.10.5)       | 自定义 Dialog 动画的过渡配置。可以是字符串（过渡名称）或包含 Vue 过渡属性的对象                                                   | ^[string] / ^[object]`TransitionProps` | dialog-fade |
| custom-class ^(deprecated) | Dialog 的自定义类名                                                                                                            | ^[string]                              | ''          |

:::warning

`custom-class` 已被 **弃用**，并 **将在** ^(2.4.0) 版本中移除，请使用 `class`。

:::

### 插槽

| 名称                | 描述                                                                                           |
| ------------------- | ----------------------------------------------------------------------------------------------------- |
| default             | Dialog 的内容                                                                                   |
| header              | Dialog 标题的内容；替换此内容会移除标题，但不会移除关闭按钮。 |
| footer              | Dialog 底部的内容                                                                          |
| title ^(deprecated) | 与 header 插槽作用相同，请使用 header 替代。                                                  |

:::warning

`title` 已被 **弃用**，并 **将在** ^(3.0.0) 版本中移除，请使用 `header`。

:::

### 事件

| 名称             | 描述                                      | 类型                    |
| ---------------- | ------------------------------------------------ | ----------------------- |
| open             | Dialog 打开的回调                   | ^[Function]`() => void` |
| opened           | Dialog 打开动画结束时的回调  | ^[Function]`() => void` |
| close            | Dialog 关闭的回调                  | ^[Function]`() => void` |
| closed           | Dialog 关闭动画结束时的回调  | ^[Function]`() => void` |
| open-auto-focus  | Dialog 打开且内容聚焦后的回调  | ^[Function]`() => void` |
| close-auto-focus | Dialog 关闭且内容聚焦后的回调 | ^[Function]`() => void` |

### 暴露

| 名称                   | 描述    | 类型                    |
| ---------------------- | -------------- | ----------------------- |
| resetPosition ^(2.8.1) | 重置位置 | ^[Function]`() => void` |
| handleClose ^(2.9.8)   | 关闭对话框   | ^[Function]`() => void` |

## 常见问题

#### 在 SFC 中使用 dialog，作用域样式不生效

典型问题：[#10515](https://github.com/element-plus/element-plus/issues/10515)

PS：由于 dialog 是使用 `Teleport` 渲染的，建议根节点的样式写成全局样式。

#### 当对话框显示和隐藏时，出现页面元素来回偏移的情况

典型问题：[#10481](https://github.com/element-plus/element-plus/issues/10481)

PS：建议将滚动区域放在 vue 挂载节点内，例如 `<div id="app" />`，并对 body 使用 `overflow: hidden` 样式。
