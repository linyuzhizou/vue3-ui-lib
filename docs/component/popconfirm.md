

# 气泡确认框

用于对元素点击动作进行简单确认的对话框。

## 位置设置

气泡确认框有 9 种位置。

使用 `title` 属性设置点击参考元素时显示的内容。`placement` 属性决定气泡确认框的位置。其值为 `[方向]-[对齐方式]`，包含四个方向：`top`、`left`、`right`、`bottom` 和三种对齐方式：`start`、`end`、`null`，默认对齐方式为 null。以 `placement="left-end"` 为例，气泡确认框将显示在您悬停元素的左侧，并且气泡确认框的底部与元素的底部对齐。

<preview path="../examples/popconfirm/placement.vue"></preview>

## 基本用法

气泡确认框与弹出框类似。因此对于某些重复的属性，请参考弹出框的文档。

气泡确认框中只有 `title` 属性可用，`content` 将被忽略。

<preview path="../examples/popconfirm/basic-usage.vue"></preview>

## 自定义内容

您可以自定义气泡确认框：

<preview path="../examples/popconfirm/customize.vue"></preview>

## 触发事件

点击按钮触发事件

<preview path="../examples/popconfirm/trigger-event.vue"></preview>

## API

### 属性

| 名称                               | 描述                                                                                         | 类型                                                                         | 默认值        |
| ---------------------------------- | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | -------------- |
| title                              | 标题                                                                                        | ^[string]                                                                    | —              |
| effect ^(2.11.2)                   | 提示框主题，内置主题：`dark` / `light`                                                       | ^[enum]`'dark' \| 'light'` / ^[string]                                       | light          |
| confirm-button-text                | 确认按钮文本                                                                                 | ^[string]                                                                    | —              |
| cancel-button-text                 | 取消按钮文本                                                                                 | ^[string]                                                                    | —              |
| confirm-button-type                | 确认按钮类型                                                                                 | ^[enum]`'primary' \| 'success' \| 'warning' \| 'danger' \| 'info' \| 'text'` | primary        |
| cancel-button-type                 | 取消按钮类型                                                                                 | ^[enum]`'primary' \| 'success' \| 'warning' \| 'danger' \| 'info' \| 'text'` | text           |
| icon                               | 图标组件                                                                                     | ^[string] / ^[Component]                                                     | QuestionFilled |
| icon-color                         | 图标颜色                                                                                     | ^[string]                                                                    | #f90           |
| hide-icon                          | 是否隐藏图标                                                                                 | ^[boolean]                                                                   | false          |
| hide-after                         | 消失延迟时间，单位毫秒                                                                       | ^[number]                                                                    | 200            |
| teleported                         | 是否将气泡确认框插入到 body 元素                                                            | ^[boolean]                                                                   | true           |
| persistent                         | 当气泡确认框非活动状态且 `persistent` 为 `false` 时，气泡确认框将被销毁                      | ^[boolean]                                                                   | false          |
| width                              | 气泡确认框宽度，最小宽度 150px                                                               | ^[string] / ^[number]                                                        | 150            |
| [tooltip](./tooltip.md#attributes) | 继承 Tooltip 的所有属性，除了：`popper-class`、`popper-style`、`fallback-placements`        | —                                                                            | —              |

### 事件

| 名称    | 描述                         | 类型                                 |
| ------- | ---------------------------- | ------------------------------------ |
| confirm | 点击确认按钮时触发           | ^[Function]`(e: MouseEvent) => void` |
| cancel  | 点击取消按钮时触发           | ^[Function]`(e: MouseEvent) => void` |

### 插槽

| 名称             | 描述                           | 类型                                                                             |
| ---------------- | ----------------------------- | -------------------------------------------------------------------------------- |
| reference        | 触发气泡确认框的 HTML 元素    | —                                                                                |
| actions ^(2.8.1) | 气泡确认框底部的内容          | ^[object]`{ confirm: (e: MouseEvent) => void, cancel: (e: MouseEvent) => void }` |

### 暴露方法

| 名称                | 描述                  | 类型                                        |
| ------------------- | --------------------- | ------------------------------------------- |
| popperRef ^(2.10.7) | y-popper 组件实例    | ^[object]`Ref<PopperInstance \| undefined>` |
| hide ^(2.10.7)      | 隐藏气泡确认框        | ^[Function]`() => void`                     |