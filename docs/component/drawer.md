

# Drawer 抽屉

有时，`Dialog` 并不总能满足我们的需求，比如你有一个巨大的表单，或者需要空间来显示诸如"条款和条件"之类的内容，`Drawer` 与 `Dialog` 的 API 几乎相同，但它提供了不同的用户体验。

:::tip

由于所有组件都原生支持 v-model，`visible.sync` 已被弃用，请使用 `v-model="visibilityBinding"` 来控制当前抽屉的可见性。

:::

## 基础用法

呼出临时的侧边栏，支持多个方向

你必须像 `Dialog` 一样为 `Drawer` 设置 `model-value` 来控制 `Drawer` 本身的可见性，它是 `boolean` 类型。`Drawer` 有三个部分：`title`、`body` 和 `footer`，`title` 是一个命名插槽，你也可以通过名为 `title` 的属性来设置标题，默认为空字符串，`body` 部分是 `Drawer` 的主要区域，包含用户定义的内容。打开时，`Drawer` 从**右上角向左**展开，默认大小为浏览器窗口的 **30%**。你可以通过设置 `direction` 和 `size` 属性来更改这种默认行为。此示例还演示了如何使用 `before-close` API，详情请参阅属性部分

<preview path="../examples/drawer/basic-usage.vue"></preview>

## 无标题

当你不再需要标题时，可以从抽屉中移除它。

将 `withHeader` 属性设置为 **false**，你可以从抽屉中移除标题，这样你的抽屉可以在屏幕上有更多空间。如果你希望保持可访问性，请确保设置 `title` 属性。

<preview path="../examples/drawer/no-title.vue"></preview>

## 自定义内容

像 `Dialog` 一样，`Drawer` 可以用于显示多种多样的交互。

<preview path="../examples/drawer/customization-content.vue"></preview>

## 自定义头部

`header` 插槽可用于自定义标题显示的区域。为了保持可访问性，除了使用此插槽外，还应使用 `title` 属性，或者使用 `titleId` 插槽属性指定哪个元素应作为抽屉标题被读出。

<preview path="../examples/drawer/customization-header.vue"></preview>

## 可调整大小的抽屉 ^(2.11.0)

尝试拖动边缘部分。

将 `resizable` 设置为 `true` 以调整大小。

<preview path="../examples/drawer/resizable.vue"></preview>

## 嵌套抽屉

你也可以像 `Dialog` 一样拥有多层 `Drawer`。

如果你需要不同层级的多个抽屉，必须将 `append-to-body` 属性设置为 **true**

<preview path="../examples/drawer/nested-drawer.vue"></preview>

## 遮罩层

将 `modal` 设置为 `false` 将隐藏抽屉的遮罩层。

从 ^(2.11.7) 版本开始，添加了 `modal-penetrable` 属性，可以使遮罩层可穿透。

<preview path="../examples/drawer/modal.vue"></preview>

:::tip

抽屉内的内容应该是懒渲染的，这意味着抽屉内的内容不会影响初始渲染性能，因此任何 DOM 操作都应该通过 `ref` 或在 `open` 事件触发后执行。

:::

:::tip

抽屉提供了一个名为 `destroy-on-close` 的 API，它是一个标志变量，表示抽屉关闭后是否应该销毁其中的子内容。当你需要每次打开抽屉时都调用 `mounted` 生命周期时，可以使用此 API。

:::

## API

### 属性

| 名称                       | 描述                                                                                                                                                                                                                                                                                                  | 类型                                                                                                                                                                                           | 默认值 |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| model-value / v-model      | 是否显示 Drawer                                                                                                                                                                                                                                                                                   | ^[boolean]                                                                                                                                                                                     | false   |
| append-to-body             | 控制 Drawer 是否插入到 DocumentBody 元素中，嵌套的 Drawer 必须将此参数设置为 **true**                                                                                                                                                                                                 | ^[boolean]                                                                                                                                                                                     | false   |
| append-to ^(2.8.0)         | Drawer 挂载到的元素。将覆盖 `append-to-body`                                                                                                                                                                                                                                          | ^[CSSSelector] / ^[HTMLElement]                                                                                                                                                                | body    |
| lock-scroll                | Drawer 显示时是否禁用 body 的滚动                                                                                                                                                                                                                                                 | ^[boolean]                                                                                                                                                                                     | true    |
| before-close               | 如果设置，关闭过程将被暂停                                                                                                                                                                                                                                                                     | ^[Function]`(done: (cancel?: boolean) => void) => void(done 是函数类型，接受一个布尔值作为参数，调用 done 并传入 true 或不传参数将中止关闭过程)` | —       |
| close-on-click-modal       | 是否可以通过点击遮罩层关闭 Drawer                                                                                                                                                                                                                                                        | ^[boolean]                                                                                                                                                                                     | true    |
| close-on-press-escape      | 是否可以通过按 ESC 键关闭 Drawer                                                                                                                                                                                                                                                       | ^[boolean]                                                                                                                                                                                     | true    |
| open-delay                 | 打开前的延迟时间（毫秒）                                                                                                                                                                                                                                                                               | ^[number]                                                                                                                                                                                      | 0       |
| close-delay                | 关闭前的延迟时间（毫秒）                                                                                                                                                                                                                                                                              | ^[number]                                                                                                                                                                                      | 0       |
| destroy-on-close           | Drawer 关闭后是否应销毁子元素                                                                                                                                                                                                                                           | ^[boolean]                                                                                                                                                                                     | false   |
| modal                      | 是否显示遮罩层                                                                                                                                                                                                                                                                                  | ^[boolean]                                                                                                                                                                                     | true    |
| modal-penetrable ^(2.11.7) | 遮罩层是否可穿透。modal 属性必须为 `false`。                                                                                                                                                                                                                                         | ^[boolean]                                                                                                                                                                                     | false   |
| direction                  | Drawer 的打开方向                                                                                                                                                                                                                                                                                   | ^[enum]`'rtl' \| 'ltr' \| 'ttb' \| 'btt'`                                                                                                                                                      | rtl     |
| resizable ^(2.11.0)        | 为 Drawer 启用可调整大小功能                                                                                                                                                                                                                                                                          | ^[boolean]                                                                                                                                                                                     | false   |
| show-close                 | 是否在 Drawer 右上角显示关闭按钮                                                                                                                                                                                                                                                          | ^[boolean]                                                                                                                                                                                     | true    |
| size                       | Drawer 的大小，如果 Drawer 是水平模式，它影响宽度属性，否则它影响高度属性，当 size 是 `number` 类型时，它以像素为单位描述大小；当 size 是 `string` 类型时，应使用 `x%` 表示法，否则将被解释为像素单位 | ^[number] / ^[string]                                                                                                                                                                          | 30%     |
| title                      | Drawer 的标题，也可以通过命名插槽设置，详细描述可以在插槽表单中找到                                                                                                                                                                                                           | ^[string]                                                                                                                                                                                      | —       |
| with-header                | 控制头部部分是否存在的标志，默认为 true，当 withHeader 设置为 false 时，`title 属性` 和 `title 插槽` 都不起作用                                                                                                                                                         | ^[boolean]                                                                                                                                                                                     | true    |
| modal-class                | 遮罩层的额外类名                                                                                                                                                                                                                                                                        | ^[string]                                                                                                                                                                                      | —       |
| header-class ^(2.9.3)      | 头部容器的自定义类名                                                                                                                                                                                                                                                                        | ^[string]                                                                                                                                                                                      | —       |
| body-class ^(2.9.3)        | 主体容器的自定义类名                                                                                                                                                                                                                                                                          | ^[string]                                                                                                                                                                                      | —       |
| footer-class ^(2.9.3)      | 底部容器的自定义类名                                                                                                                                                                                                                                                                        | ^[string]                                                                                                                                                                                      | —       |
| z-index                    | 设置 z-index                                                                                                                                                                                                                                                                                                  | ^[number]                                                                                                                                                                                      | —       |
| header-aria-level ^(a11y)  | header 的 `aria-level` 属性                                                                                                                                                                                                                                                                              | ^[string]                                                                                                                                                                                      | 2       |
| custom-class ^(deprecated) | Drawer 的额外类名                                                                                                                                                                                                                                                                                 | ^[string]                                                                                                                                                                                      | —       |

:::warning

`custom-class` 已被 **弃用**，并 **将在** ^(2.3.0) 版本中移除，请使用 `class`。

:::

### 事件

| 名称                   | 描述                                                  | 类型                                                 |
| ---------------------- | ------------------------------------------------------------ | ---------------------------------------------------- |
| open                   | Drawer 打开动画开始前触发             | ^[Function]`() => void`                              |
| opened                 | Drawer 打开动画结束后触发               | ^[Function]`() => void`                              |
| close                  | Drawer 关闭动画开始前触发             | ^[Function]`() => void`                              |
| closed                 | Drawer 关闭动画结束后触发               | ^[Function]`() => void`                              |
| open-auto-focus        | Drawer 打开且内容聚焦后触发              | ^[Function]`() => void`                              |
| close-auto-focus       | Drawer 关闭且内容聚焦后触发             | ^[Function]`() => void`                              |
| resize-start ^(2.11.8) | 开始调整大小时触发（当 `resizable` 启用时） | ^[Function]`(evt: MouseEvent, size: number) => void` |
| resize ^(2.11.8)       | 调整大小时触发（当 `resizable` 启用时）       | ^[Function]`(evt: MouseEvent, size: number) => void` |
| resize-end ^(2.11.8)   | 结束调整大小时触发（当 `resizable` 启用时）   | ^[Function]`(evt: MouseEvent, size: number) => void` |

### 插槽

| 名称                | 描述                                                                                    |
| ------------------- | ---------------------------------------------------------------------------------------------- |
| default             | Drawer 的内容                                                                               |
| header              | Drawer 头部部分；替换此项将移除标题，但不会移除关闭按钮。 |
| footer              | Drawer 底部部分                                                                          |
| title ^(deprecated) | 与 header 插槽作用相同。请使用 header 替代。                                           |

:::warning

`title` 已被 **弃用**，并 **将在** ^(3.0.0) 版本中移除，请使用 `header`。

:::

### 暴露

| 名称        | 描述                                                     |
| ----------- | --------------------------------------------------------------- |
| handleClose | 为了关闭 Drawer，此方法将调用 `before-close`。 |
