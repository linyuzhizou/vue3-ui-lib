

# Button 按钮

常用按钮。

## 基础用法

使用 `type`、`plain`、`round` 和 `circle` 来定义按钮的样式。

<preview path="../examples/button/basic.vue"></preview>

## 禁用按钮

`disabled` 属性确定按钮是否被禁用。

使用 `disabled` 属性来确定按钮是否被禁用。它接受一个 `Boolean` 值。

<preview path="../examples/button/disabled.vue"></preview>

## 链接按钮

:::warning

`type="text"` 已被 **弃用**，并 **将在** ^(3.0.0) 版本中移除，请考虑切换到新 API。

新 API `link` 已在 ^(2.2.1) 版本中添加，您可以使用 `type` API 来设置链接按钮的主题

:::

<preview path="../examples/button/link.vue"></preview>

## 文本按钮

:::tip

文本按钮自 <y-tag round effect="plain" size="small">2.2.0</y-tag> 版本起采用了新设计，如果您想使用
类似按钮的旧版本，您可能需要查看 [Link](./link.md#basic)。

API 也已更新，因为 `type` 属性也代表按钮的样式。所以我们必须为文本按钮创建一个新的 API
`text: boolean`。

:::

没有边框和背景的按钮。

<preview path="../examples/button/text.vue"></preview>

## 图标按钮

使用图标为按钮添加更多含义。您可以单独使用图标以节省空间，或者与文本一起使用。

使用 `icon` 属性添加图标。您可以在 Element Plus 图标组件中找到图标列表。使用 `<i>` 标签可以在文本右侧添加图标。也可以使用自定义图标。

<preview path="../examples/button/icon.vue"></preview>

## 按钮组

显示为按钮组，可用于将一系列相似操作分组。

在 ^(2.11.9) 版本中，您可以使用 `direction` 属性。

使用标签 `<y-button-group>` 来对您的按钮进行分组。

<preview path="../examples/button/group.vue"></preview>

## 加载按钮

点击按钮加载数据，然后按钮显示加载状态。

将 `loading` 属性设置为 `true` 以显示加载状态。

:::tip

您可以使用 `loading` 插槽或 `loadingIcon` 来自定义您的加载组件

注意：`loading` 插槽的优先级高于 loadingIcon

:::

<preview path="../examples/button/loading.vue"></preview>

## 尺寸

除了默认尺寸外，按钮组件还提供了三种额外的尺寸供您在不同场景中选择。

使用属性 `size` 来设置 `large`、`small` 等额外尺寸。

<preview path="../examples/button/size.vue"></preview>

## 标签 ^(2.3.4)

您可以自定义元素标签，例如 button、div、a、router-link、nuxt-link。

<preview path="../examples/button/tag.vue"></preview>

## 自定义颜色 ^(beta)

您可以自定义按钮颜色。

我们将自动计算悬停颜色和活动颜色。

<preview path="../examples/button/custom.vue"></preview>

## Button API

### Button Attributes

| Name              | Description                                                                                                                                          | Type                                                                                                         | Default |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ------- |
| size              | 按钮尺寸                                                                                                                                          | ^[enum]`'large' \| 'default' \| 'small'`                                                                     | —       |
| type              | 按钮类型，当设置 `color` 时，后者优先                                                                                               | ^[enum]`'default' \| 'primary' \| 'success' \| 'warning' \| 'danger' \| 'info' \| '' \| 'text' (deprecated)` | —       |
| plain             | 确定是否为朴素按钮                                                                                                                | ^[boolean]                                                                                                   | false   |
| text ^(2.2.0)     | 确定是否为文本按钮                                                                                                                 | ^[boolean]                                                                                                   | false   |
| bg ^(2.2.0)       | 确定文本按钮背景色是否始终开启                                                                                      | ^[boolean]                                                                                                   | false   |
| link ^(2.2.1)     | 确定是否为链接按钮                                                                                                                 | ^[boolean]                                                                                                   | false   |
| round             | 确定是否为圆角按钮                                                                                                                | ^[boolean]                                                                                                   | false   |
| circle            | 确定是否为圆形按钮                                                                                                               | ^[boolean]                                                                                                   | false   |
| loading           | 确定是否处于加载状态                                                                                                                       | ^[boolean]                                                                                                   | false   |
| loading-icon      | 自定义加载图标组件                                                                                                                     | ^[string] / ^[Component]                                                                                     | Loading |
| disabled          | 禁用按钮                                                                                                                                   | ^[boolean]                                                                                                   | false   |
| icon              | 图标组件                                                                                                                                       | ^[string] / ^[Component]                                                                                     | —       |
| autofocus         | 与原生按钮的 `autofocus` 属性相同                                                                                                                  | ^[boolean]                                                                                                   | false   |
| native-type       | 与原生按钮的 `type` 属性相同                                                                                                                       | ^[enum]`'button' \| 'submit' \| 'reset'`                                                                     | button  |
| auto-insert-space | 自动在两个中文字符之间插入空格（仅在文本长度为2且所有字符都是中文时生效。） | ^[boolean]                                                                                                   | false   |
| color             | 自定义按钮颜色，自动计算 `hover` 和 `active` 颜色                                                                              | ^[string]                                                                                                    | —       |
| dark              | 暗色模式，自动将 `color` 转换为暗色模式颜色                                                                                  | ^[boolean]                                                                                                   | false   |
| tag ^(2.3.4)      | 自定义元素标签                                                                                                                                   | ^[string] / ^[Component]                                                                                     | button  |

### Button Slots

| Name    | Description                 |
| ------- | --------------------------- |
| default | 自定义默认内容             |
| loading | 自定义加载组件             |
| icon    | 自定义图标组件             |

### Button Exposes

| Name           | Description          | Type                                                                                                           |
| -------------- | -------------------- | -------------------------------------------------------------------------------------------------------------- |
| ref            | 按钮 html 元素       | ^[object]`Ref<HTMLButtonElement>`                                                                              |
| size           | 按钮尺寸             | ^[object]`ComputedRef<'' \| 'small' \| 'default' \| 'large'>`                                                  |
| type           | 按钮类型             | ^[object]`ComputedRef<'' \| 'default' \| 'primary' \| 'success' \| 'warning' \| 'info' \| 'danger' \| 'text'>` |
| disabled       | 按钮禁用状态         | ^[object]`ComputedRef<boolean>`                                                                                |
| shouldAddSpace | 是否添加空格         | ^[object]`ComputedRef<boolean>`                                                                                |

## ButtonGroup API

### ButtonGroup Attributes

| Name                | Description                                      | Type                                                               | Default    |
| ------------------- | ------------------------------------------------ | ------------------------------------------------------------------ | ---------- |
| size                | 控制按钮组中按钮的尺寸                             | ^[enum]`'large' \| 'default' \| 'small'`                           | —          |
| type                | 控制按钮组中按钮的类型                             | ^[enum]`'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | —          |
| direction ^(2.11.9) | 显示方向                                        | ^[enum]`'horizontal' \| 'vertical'`                                | horizontal |

### ButtonGroup Slots

| Name    | Description                    | Subtags |
| ------- | ------------------------------ | ------- |
| default | 自定义按钮组内容               | Button  |
