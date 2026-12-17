

# 消息提示

用于在操作后显示反馈信息。与通知的区别在于，后者通常用于显示系统级的被动通知。

## 基本用法

默认显示在顶部，3秒后消失。您可以使用 `placement` 属性控制位置。

消息提示的设置与通知非常相似，因此部分选项在此不再详细解释。您可以结合通知文档查看下方的选项表来理解。Element Plus 已注册了一个 `$message` 方法用于调用。消息提示可以接受字符串或 VNode 作为参数，并将其显示为主体内容。

<preview path="../examples/message/basic.vue"></preview>

## 类型

用于显示成功、警告、信息和错误操作的反馈。

当需要更多自定义时，消息提示组件也可以接受对象作为参数。例如，设置 `type` 的值可以定义不同的类型，默认为 `info`。在这种情况下，主体内容作为 `message` 的值传递。此外，我们还为不同的类型注册了方法，因此您可以直接调用它而无需传递类型，如 `open4`。`primary` 类型已在 ^(2.9.11) 版本中添加。

<preview path="../examples/message/different-types.vue"></preview>

## 朴素样式 ^(2.6.3)

设置 `plain` 以拥有朴素背景。

<preview path="../examples/message/plain.vue"></preview>

## 可关闭

可以添加关闭按钮。

默认情况下，消息提示无法手动关闭。如果您需要可关闭的消息提示，可以设置 `showClose` 字段。此外，与通知类似，消息提示具有可控制的 `duration`。默认持续时间为3000毫秒，设置为 `0` 时不会自动消失。

<preview path="../examples/message/closable.vue"></preview>

## 使用 HTML 字符串

`message` 支持 HTML 字符串。

将 `dangerouslyUseHTMLString` 设置为 true，`message` 将被视为 HTML 字符串。

<preview path="../examples/message/raw-html.vue"></preview>

:::warning

尽管 `message` 属性支持 HTML 字符串，但在网站上动态渲染任意 HTML 非常危险，因为它容易导致 [XSS 攻击](https://en.wikipedia.org/wiki/Cross-site_scripting)。因此，当 `dangerouslyUseHTMLString` 开启时，请确保 `message` 的内容是可信的，并且**永远不要**将用户提供的 `message` 分配给它。

:::

## 分组

合并具有相同内容的消息。

将 `grouping` 设置为 true，相同内容的 `message` 将被合并。

<preview path="../examples/message/grouping.vue"></preview>

## 位置 ^(2.11.0)

控制消息显示的位置。消息可以显示在顶部（默认）或视口的其他位置。

<preview path="../examples/message/placement.vue"></preview>

## 全局方法

Element Plus 为 `app.config.globalProperties` 添加了一个全局方法 `$message`。因此，在 Vue 实例中，您可以像本页面中那样调用 `Message`。

## 局部导入

```ts
import { ElMessage } from 'element-plus'
```

在这种情况下，您应该调用 `ElMessage(options)`。我们还为不同的类型注册了方法，例如 `ElMessage.success(options)`。您可以调用 `ElMessage.closeAll()` 来手动关闭所有实例。

## 应用上下文继承 ^(2.0.3)

现在消息提示接受一个 `context` 作为消息构造函数的第二个参数，这允许您将当前应用的上下文注入到消息提示中，从而继承应用的所有属性。

您可以这样使用：

:::tip

如果您全局注册了 ElMessage 组件，它将自动继承您的应用上下文。

:::

```ts
import { getCurrentInstance } from 'vue'
import { ElMessage } from 'element-plus'

// in your setup method
const { appContext } = getCurrentInstance()!
ElMessage({}, appContext)
```

## API

### 选项

| 名称                      | 描述                                                                                            | 类型                                                                                       | 默认值 |
| ------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ------ |
| message                   | 消息文本                                                                                       | ^[string] / ^[VNode] / ^[Function]`() => VNode`                                            | ''     |
| type                      | 消息类型                                                                                       | ^[enum]`'primary' (2.9.11) \| 'success' \| 'warning' \| 'info' \| 'error'`                 | info   |
| plain ^(2.6.3)            | 消息是否为朴素样式                                                                             | ^[boolean]                                                                                 | false  |
| icon                      | 自定义图标组件，覆盖 `type`                                                                    | ^[string] / ^[Component]                                                                   | —      |
| dangerouslyUseHTMLString  | 是否将 `message` 视为 HTML 字符串                                                             | ^[boolean]                                                                                 | false  |
| customClass               | 消息提示的自定义类名                                                                           | ^[string]                                                                                  | ''     |
| duration                  | 显示持续时间，单位毫秒。如果设置为0，则不会自动关闭                                             | ^[number]                                                                                  | 3000   |
| showClose                 | 是否显示关闭按钮                                                                               | ^[boolean]                                                                                 | false  |
| onClose                   | 关闭时的回调函数，以消息实例作为参数                                                           | ^[Function]`() => void`                                                                    | —      |
| offset                    | 设置到视口边缘的距离（当 `placement` 为 'top' 时为顶部距离，为 'bottom' 时为底部距离）         | ^[number]                                                                                  | 16     |
| placement ^(2.11.0)       | 消息提示的位置                                                                                 | ^[enum]`'top' \| 'top-left' \| 'top-right' \| 'bottom' \| 'bottom-left' \| 'bottom-right'` | top    |
| appendTo                  | 设置消息提示的根元素，默认为 `document.body`                                                   | ^[CSSSelector] / ^[HTMLElement]                                                            | —      |
| grouping                  | 合并具有相同内容的消息，不支持 VNode 类型的消息                                               | ^[boolean]                                                                                 | false  |
| repeatNum                 | 重复次数，类似于徽标，与 `grouping` 一起使用时作为初始数字                                     | ^[number]                                                                                  | 1      |

### 方法

`Message` 和 `this.$message` 返回当前消息提示实例。要手动关闭实例，可以在其上调用 `close` 方法。

| 名称  | 描述           | 类型                    |
| ----- | -------------- | ----------------------- |
| close | 关闭消息提示 | ^[Function]`() => void` |