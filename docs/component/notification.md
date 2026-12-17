

# 通知

在页面的角落全局显示通知消息。

## 基本用法

Element Plus 已经注册了 `$notify` 方法，它接收一个对象作为参数。在最简单的情况下，您可以设置 `title` 字段和 `message` 字段分别作为通知的标题和正文。默认情况下，通知会在 4500 毫秒后自动关闭，但通过设置 `duration` 您可以控制其显示时长。特别地，如果设置为 `0`，则不会自动关闭。注意，`duration` 接收一个以毫秒为单位的数字。

<preview path="../examples/notification/basic.vue"></preview>

## 不同类型

我们提供了四种类型：成功、警告、信息和错误。

Element Plus 提供了四种通知类型：`primary`、`success`、`warning`、`info` 和 `error`。它们通过 `type` 字段设置，其他值将被忽略。我们还为这些类型注册了方法，可以直接调用，如 `open3` 和 `open4`，而无需传递 `type` 字段。`primary` 类型在 ^(2.9.11) 版本中添加。

<preview path="../examples/notification/different-types.vue"></preview>

## 自定义位置

通知可以从任何您喜欢的角落出现。

`position` 属性定义了通知滑入的角落。它可以是 `top-right`、`top-left`、`bottom-right` 或 `bottom-left`。默认为 `top-right`。

<preview path="../examples/notification/positioning.vue"></preview>

## 设置偏移量

自定义通知与屏幕边缘的偏移距离。

设置 `offset` 属性来自定义通知与屏幕边缘的偏移距离。注意，同一时刻的每个通知实例都应具有相同的偏移量。

<preview path="../examples/notification/offsetting.vue"></preview>

## 使用 HTML 字符串

`message` 支持 HTML 字符串。

将 `dangerouslyUseHTMLString` 设置为 true，`message` 将被视为 HTML 字符串。

<preview path="../examples/notification/raw-html.vue"></preview>

:::warning

尽管 `message` 属性支持 HTML 字符串，但在网站上动态渲染任意 HTML 非常危险，因为它容易导致 [XSS 攻击](https://en.wikipedia.org/wiki/Cross-site_scripting)。因此，当 `dangerouslyUseHTMLString` 开启时，请确保 `message` 的内容是可信的，并且**永远不要**将 `message` 设置为用户提供的内容。

:::

## 使用函数的消息 ^(2.9.0)

`message` 可以是 VNode。

在 ^(2.9.0) 之后，`message` 支持一个返回 VNode 的函数。

<preview path="../examples/notification/use-vnode.vue"></preview>

## 隐藏关闭按钮

可以隐藏关闭按钮。

将 `showClose` 属性设置为 `false`，这样用户就无法关闭通知。

<preview path="../examples/notification/no-close.vue"></preview>

## 全局方法

Element Plus 为 `app.config.globalProperties` 添加了一个全局方法 `$notify`。因此，在 Vue 实例中，您可以像本页面中那样调用 `Notification`。

## 局部导入

```javascript
import { ElNotification } from 'element-plus'
import { CloseBold } from '@element-plus/icons-vue'

ElNotification({
  title: 'Title',
  message: 'This is a message',
  closeIcon: CloseBold,
})
```

在这种情况下，您应该调用 `ElNotification(options)`。我们还为不同类型注册了方法，例如 `ElNotification.success(options)`。您可以调用 `ElNotification.closeAll()` 来手动关闭所有实例。在 ^(2.10.5) 版本中，您可以通过调用 `ElNotification.updateOffsets(position)` 手动更新特定方向上所有实例的偏移量。

## 应用上下文继承 <y-tag>> 2.0.4</y-tag>

现在通知接受一个 `context` 作为消息构造函数的第二个参数，这允许您将当前应用的上下文注入到通知中，从而继承应用的所有属性。

您可以这样使用：

:::tip

如果您全局注册了 ElNotification 组件，它将自动继承您的应用上下文。

:::

```ts
import { getCurrentInstance } from 'vue'
import { ElNotification } from 'element-plus'

// in your setup method
const { appContext } = getCurrentInstance()!
ElNotification({}, appContext)
```

## API

### 选项

| 名称                     | 描述                                                                                                         | 类型                                                                             | 默认值    |
| ------------------------ | ------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- | --------- |
| title                    | 标题                                                                                                         | ^[string]                                                                        | ''        |
| message                  | 描述文本                                                                                                     | ^[string] / ^[VNode] / ^[Function]`() => VNode`                                  | ''        |
| dangerouslyUseHTMLString | 是否将 `message` 视为 HTML 字符串                                                                            | ^[boolean]                                                                       | false     |
| type                     | 通知类型                                                                                                     | ^[enum]`'primary' (2.9.11) \| 'success' \| 'warning' \| 'info' \| 'error' \| ''` | ''        |
| icon                     | 自定义图标组件。它会被 `type` 覆盖                                                                          | ^[string] / ^[Component]                                                         | —         |
| customClass              | 通知的自定义类名                                                                                             | ^[string]                                                                        | ''        |
| duration                 | 关闭前的延迟时间。如果设置为 0，则不会自动关闭                                                               | ^[number]                                                                        | 4500      |
| position                 | 自定义位置                                                                                                   | ^[enum]`'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left'`            | top-right |
| showClose                | 是否显示关闭按钮                                                                                             | ^[boolean]                                                                       | true      |
| onClose                  | 关闭时的回调函数                                                                                             | ^[Function]`() => void`                                                          | —         |
| onClick                  | 点击通知时的回调函数                                                                                         | ^[Function]`() => void`                                                          | —         |
| offset                   | 距离屏幕顶部的偏移量。同一时刻的每个通知实例都应具有相同的偏移量                                             | ^[number]                                                                        | 0         |
| appendTo                 | 设置通知的根元素，默认为 `document.body`                                                                     | ^[CSSSelector] / ^[HTMLElement]                                                  | —         |
| zIndex                   | 初始 zIndex                                                                                                  | ^[number]                                                                        | 0         |
| closeIcon ^(2.9.8)       | 自定义关闭图标                                                                                               | ^[string] / ^[Component]                                                         | Close     |

### 方法

`Notification` 和 `this.$notify` 返回当前通知实例。要手动关闭实例，您可以在其上调用 `close` 方法。

| 名称  | 描述             | 类型                    |
| ----- | ---------------- | ----------------------- |
| close | 关闭通知         | ^[Function]`() => void` |
