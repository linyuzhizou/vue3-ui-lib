

# 消息框

一套模拟系统消息框的模态框，主要用于提示信息、确认操作和提示消息。

:::tip

按设计，消息框提供了系统 `alert`、`confirm` 和 `prompt` 的模拟，因此其内容应简单。对于更复杂的内容，请使用对话框。

:::

## 警告框

警告框会中断用户操作，直到用户确认。

通过调用 `ElMessageBox.alert` 方法打开警告框。它模拟系统的 `alert`，无法通过按 ESC 或点击框外关闭。在此示例中，接收两个参数 `message` 和 `title`。值得一提的是，当框关闭时，它会返回一个 `Promise` 对象以供进一步处理。如果您不确定目标浏览器是否支持 `Promise`，应导入第三方 polyfill 或使用回调函数，如本示例所示。

<preview path="../examples/message-box/alert.vue"></preview>

## 确认框

确认框用于询问用户确认。

调用 `ElMessageBox.confirm` 方法打开确认框，它模拟系统的 `confirm`。我们还可以通过传递第三个属性 `options`（这是一个字面量对象）来高度自定义消息框。属性 `type` 表示消息类型，其值可以是 `primary`、`success`、`error`、`info` 和 `warning`。请注意，第二个属性 `title` 必须是 `string`，如果是 `object`，则将被视为属性 `options`。这里我们使用 `Promise` 处理进一步处理。`primary` 已在 ^(2.9.11) 版本中添加。

<preview path="../examples/message-box/confirm.vue"></preview>

## 提示框

提示框在需要用户输入时使用。

调用 `ElMessageBox.prompt` 方法打开提示框，它模拟系统的 `prompt`。您可以使用 `inputPattern` 参数指定自己的 RegExp 模式。使用 `inputValidator` 指定验证方法，它应返回 `Boolean` 或 `String`。返回 `false` 或 `String` 表示验证失败，返回的字符串将用作 `inputErrorMessage`。此外，您可以使用 `inputPlaceholder` 参数自定义输入框的占位符。

<preview path="../examples/message-box/prompt.vue"></preview>

## 使用 VNode

`message` 可以是 VNode。

<preview path="../examples/message-box/use-vnode.vue"></preview>

## 自定义

可以自定义以显示各种内容。

上述三种方法是 `ElMessageBox` 方法的重新封装。本示例使用 `showCancelButton` 属性直接调用 `ElMessageBox` 方法，该属性用于指示是否显示取消按钮。此外，我们可以使用 `cancelButtonClass` 添加自定义样式，使用 `cancelButtonText` 自定义按钮文本（确认按钮也有这些字段，完整字段列表可在本文档末尾找到）。本示例还使用了 `beforeClose` 属性。它是一个方法，将在消息框实例即将关闭时触发，其执行将阻止实例关闭。它有三个参数：`action`、`instance` 和 `done`。使用它可以在关闭前操作实例，例如为确认按钮激活 `loading`；您可以调用 `done` 方法关闭消息框实例（如果 `beforeClose` 内部未调用 `done`，则实例不会关闭）。

<preview path="../examples/message-box/customization.vue"></preview>

## 使用 HTML 字符串

`message` 支持 HTML 字符串。

设置 `dangerouslyUseHTMLString` 为 true，`message` 将被视为 HTML 字符串。

<preview path="../examples/message-box/use-html.vue"></preview>

:::warning

尽管 `message` 属性支持 HTML 字符串，但在网站上动态渲染任意 HTML 非常危险，因为它容易导致 [XSS 攻击](https://en.wikipedia.org/wiki/Cross-site_scripting)。因此，当 `dangerouslyUseHTMLString` 开启时，请确保 `message` 的内容是可信的，并且**永远不要**将用户提供的 `message` 分配给它。

:::

## 区分取消和关闭

在某些情况下，点击取消按钮和关闭按钮可能具有不同的含义。

默认情况下，当用户取消（点击取消按钮）和关闭（点击关闭按钮或遮罩层，按 ESC 键）消息框时，Promise 的 reject 回调和 `callback` 的参数都是 'cancel'。如果 `distinguishCancelAndClose` 设置为 true，则上述两个操作的参数分别为 'cancel' 和 'close'。

<preview path="../examples/message-box/distinguishable-close-cancel.vue"></preview>

## 居中内容

消息框的内容可以居中。

将 `center` 设置为 `true` 将使内容居中。

<preview path="../examples/message-box/centered-content.vue"></preview>

## 自定义图标

图标可以自定义为任何 Vue 组件或 [渲染函数 (JSX)](https://vuejs.org/guide/extras/render-function.html)。

<preview path="../examples/message-box/customized-icon.vue"></preview>

## 可拖拽

消息框可以拖拽。

将 `draggable` 设置为 `true` 允许用户拖拽消息框。设置 `overflow` ^(2.5.4) 为 `true` 可以拖拽超出视口。

<preview path="../examples/message-box/draggable.vue"></preview>

## 全局方法

如果完整导入 Element Plus，它将为 `app.config.globalProperties` 添加以下全局方法：`$msgbox`、`$alert`、`$confirm` 和 `$prompt`。因此，在 Vue 实例中，您可以像本页面中那样调用 `MessageBox`。参数如下：

- `$msgbox(options)`
- `$alert(message, title, options)` 或 `$alert(message, options)`
- `$confirm(message, title, options)` 或 `$confirm(message, options)`
- `$prompt(message, title, options)` 或 `$prompt(message, options)`

## 应用上下文继承 <y-tag>> 2.0.4</y-tag>

现在消息框接受一个 `context` 作为消息构造函数的第二个（如果您使用消息框变体，则是第四个）参数，这允许您将当前应用的上下文注入到消息框中，从而继承应用的所有属性。

```ts
import { getCurrentInstance } from 'vue'
import { ElMessageBox } from 'element-plus'

// in your setup method
const { appContext } = getCurrentInstance()!
// You can pass it like:
ElMessageBox({}, appContext)
// or if you are using variants
ElMessageBox.alert('Hello world!', 'Title', {}, appContext)
```

## 局部导入

如果您偏好按需导入 `MessageBox`：

```ts
import { ElMessageBox } from 'element-plus'
```

对应的方法有：`ElMessageBox`、`ElMessageBox.alert`、`ElMessageBox.confirm` 和 `ElMessageBox.prompt`。参数与上述相同。

## API

### 选项

| 名称                              | 描述                                                                                                                              | 类型                                                                                                | 默认值                                          |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| autofocus                         | 打开消息框时自动聚焦                                                                                                             | ^[boolean]                                                                                          | true                                           |
| title                             | 消息框的标题                                                                                                                     | ^[string]                                                                                           | ''                                             |
| message                           | 消息框的内容                                                                                                                     | ^[string] / ^[VNode] / ^[Function]`() => VNode` ^(2.2.17)                                           | —                                              |
| dangerouslyUseHTMLString          | 是否将 `message` 视为 HTML 字符串                                                                                                | ^[boolean]                                                                                          | false                                          |
| type                              | 消息类型，用于图标显示                                                                                                           | ^[enum]`'primary' (2.9.11) \| 'success' \| 'info' \| 'warning' \| 'error'`                          | ''                                             |
| icon                              | 自定义图标组件，覆盖 `type`                                                                                                      | ^[string] / ^[Component]                                                                            | ''                                             |
| closeIcon ^(2.9.5)                | 自定义关闭图标组件，默认为 Close                                                                                                 | ^[string] / ^[Component]                                                                            | ''                                             |
| customClass                       | 消息框的自定义类名                                                                                                               | ^[string]                                                                                           | ''                                             |
| customStyle                       | 消息框的自定义内联样式                                                                                                           | ^[CSSProperties]                                                                                    | {}                                             |
| modal                             | 是否显示遮罩                                                                                                                     | ^[boolean]                                                                                          | true                                           |
| modalClass                        | 遮罩的自定义类名                                                                                                                 | string                                                                                              | —                                              |
| callback                          | 消息框关闭的回调函数，如果您不偏好 Promise                                                                                       | ^[Function]`(value: string, action: Action) => any \| (action: Action) => any`                      | null                                           |
| showClose                         | 是否显示消息框的关闭图标                                                                                                         | ^[boolean]                                                                                          | true                                           |
| beforeClose                       | 消息框关闭前的回调函数，它将阻止消息框关闭                                                                                       | ^[Function]`(action: Action, instance: MessageBoxState, done: () => void) => void`                  | null                                           |
| distinguishCancelAndClose         | 是否区分取消和关闭消息框                                                                                                         | ^[boolean]                                                                                          | false                                          |
| lockScroll                        | 消息框提示时是否锁定 body 滚动                                                                                                   | ^[boolean]                                                                                          | true                                           |
| showCancelButton                  | 是否显示取消按钮                                                                                                                 | ^[boolean]                                                                                          | false（当使用 confirm 和 prompt 调用时为 true） |
| showConfirmButton                 | 是否显示确认按钮                                                                                                                 | ^[boolean]                                                                                          | true                                           |
| cancelButtonText                  | 取消按钮的文本内容                                                                                                               | ^[string]                                                                                           | Cancel                                         |
| confirmButtonText                 | 确认按钮的文本内容                                                                                                               | ^[string]                                                                                           | OK                                             |
| cancelButtonType ^(2.13.1)        | 取消按钮的类型                                                                                                                   | ^[enum]`'primary' \| 'success' \| 'warning' \| 'danger' \| 'info' \| 'text' (已弃用)`           | —                                              |
| confirmButtonType ^(2.13.1)       | 确认按钮的类型                                                                                                                   | ^[enum]`'primary' \| 'success' \| 'warning' \| 'danger' \| 'info' \| 'text' (已弃用)`           | primary                                        |
| cancelButtonLoadingIcon ^(2.7.7)  | 取消按钮的加载图标内容                                                                                                           | ^[string] / ^[Component]                                                                            | Loading                                        |
| confirmButtonLoadingIcon ^(2.7.7) | 确认按钮的加载图标内容                                                                                                           | ^[string] / ^[Component]                                                                            | Loading                                        |
| cancelButtonClass                 | 取消按钮的自定义类名                                                                                                             | ^[string]                                                                                           | ''                                             |
| confirmButtonClass                | 确认按钮的自定义类名                                                                                                             | ^[string]                                                                                           | ''                                             |
| closeOnClickModal                 | 是否可以通过点击遮罩关闭消息框                                                                                                   | ^[boolean]                                                                                          | true（当使用 alert 调用时为 false）             |
| closeOnPressEscape                | 是否可以通过按 ESC 关闭消息框                                                                                                    | ^[boolean]                                                                                          | true（当使用 alert 调用时为 false）             |
| closeOnHashChange                  | 哈希更改时是否关闭消息框                                                                                                         | ^[boolean]                                                                                          | true                                           |
| showInput                         | 是否显示输入框                                                                                                                   | ^[boolean]                                                                                          | false（当使用 prompt 调用时为 true）            |
| inputPlaceholder                  | 输入框的占位符                                                                                                                   | ^[string]                                                                                           | ''                                             |
| inputType                         | 输入框的类型，详见 [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#Form_%3Cinput%3E_types)                 | ^[string]`'text' \| 'textarea' \| 'number' \| 'password' \| 'email' \| 'search' \| 'tel' \|  'url'` | text                                           |
| inputValue                        | 输入框的初始值                                                                                                                   | ^[string]                                                                                           | ''                                             |
| inputPattern                      | 输入框的正则表达式                                                                                                               | ^[regexp]                                                                                           | null                                           |
| inputValidator                    | 输入框的验证函数。应返回布尔值或字符串。如果返回字符串，它将分配给 `inputErrorMessage` | ^[Function]`(value: string) => boolean \| string`/ `undefined`                                      | undefined                                      |
| inputErrorMessage                 | 验证失败时的错误消息                                                                                                             | ^[string]                                                                                           | 非法输入                                       |
| center                            | 是否将内容居中对齐                                                                                                               | ^[boolean]                                                                                          | false                                          |
| draggable                         | 消息框是否可拖拽                                                                                                                 | ^[boolean]                                                                                          | false                                          |
| overflow ^(2.5.4)                 | 可拖拽的消息框是否可以超出视口                                                                                                   | ^[boolean]                                                                                          | false                                          |
| roundButton                       | 是否使用圆角按钮                                                                                                                 | ^[boolean]                                                                                          | false                                          |
| buttonSize                        | 确认和取消按钮的自定义尺寸                                                                                                       | ^[string]`'small' \| 'default' \| 'large'`                                                          | default                                        |
| appendTo ^(2.2.19)                | 设置消息框的根元素                                                                                                               | ^[CSSSelector] / ^[HTMLElement]                                                                     | —                                              |
