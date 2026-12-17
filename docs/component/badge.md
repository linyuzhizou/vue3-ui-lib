

# Badge 标记

按钮和图标上的数字或状态标记。

## 基础用法

显示新消息的数量。

数量由 value 定义，它接受数字或字符串。

<preview path="../examples/badge/basic.vue"></preview>

## 最大值

您可以自定义最大值。

最大值由属性 max 定义，它是一个数字。请注意，它仅在 value 也是数字时才有效。

<preview path="../examples/badge/max.vue"></preview>

## 自定义

显示除数字以外的文本内容。或者您可以使用 `content` 插槽来自定义内容。

当 value 是字符串时，它可以显示自定义文本。或者使用 `content` 插槽。

<preview path="../examples/badge/customize.vue"></preview>

## 红点

使用红点标记需要注意的内容。

使用属性 `is-dot`。它是一个布尔值。

<preview path="../examples/badge/dot.vue"></preview>

## 偏移量 ^(2.7.0)

设置标记点的偏移量，格式为 [left, top]，表示状态点从默认位置的左侧和顶部的偏移量。

<preview path="../examples/badge/offset.vue"></preview>

## API

### Attributes

| Name                 | Description                                                                   | Type                                                               | Default |
| -------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------ | ------- |
| value                | 显示值。                                                                      | ^[string] / ^[number]                                              | ''      |
| max                  | 最大值，超过时显示 `{max}+`。仅当 value 是数字时有效。                          | ^[number]                                                          | 99      |
| is-dot               | 是否显示小圆点。                                                               | ^[boolean]                                                         | false   |
| hidden               | 隐藏标记。                                                                     | ^[boolean]                                                         | false   |
| type                 | 标记类型。                                                                     | ^[enum]`'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | danger  |
| show-zero ^(2.6.0)   | 当值为零时是否显示标记。                                                       | ^[boolean]                                                         | true    |
| color ^(2.6.3)       | 圆点的背景色。                                                                 | ^[string]                                                          |         |
| offset ^(2.7.0)      | 标记的偏移量。                                                                 | ^[array]`[number, number]`                                         | [0, 0]  |
| badge-style ^(2.7.1) | 标记的自定义样式。                                                             | ^[object]`CSSProperties`                                           | —       |
| badge-class ^(2.7.1) | 标记的自定义类名。                                                             | ^[string]                                                          | —       |

### Slots

| Name             | Description               | Type                         |
| ---------------- | ------------------------- | ---------------------------- |
| default          | 自定义默认内容。           | -                            |
| content ^(2.9.1) | 自定义标记内容。           | ^[object]`{ value: string }` |
