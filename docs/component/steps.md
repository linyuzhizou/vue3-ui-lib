

# 步骤条

按照流程引导用户完成任务。其步骤可以根据实际应用场景设置，步骤数不能少于 2。

## 基本用法

简单的步骤条。

使用 `Number` 类型的 `active` 属性设置步骤索引，从 0 开始。当需要固定步骤宽度时，可以设置 `space` 属性，它接受 `Number` 类型。`space` 属性的单位是 `px`。如果不设置，则是响应式的。设置 `finish-status` 属性可以改变已完成步骤的状态。

<preview path="../examples/steps/basic.vue"></preview>

## 包含状态的步骤条

显示每个步骤的状态。

使用 `title` 属性设置步骤的名称，或使用名为 `slot` 覆盖该属性。我们在本页末尾列出了所有插槽名称。

<preview path="../examples/steps/with-status.vue"></preview>

## 居中

标题和描述可以居中。

<preview path="../examples/steps/centered.vue"></preview>

## 带描述的步骤条

每个步骤都有描述。

<preview path="../examples/steps/with-description.vue"></preview>

## 带图标的步骤条

步骤条中可以使用多种自定义图标。

通过 `icon` 属性设置图标。图标类型可以在 Icon 组件的文档中找到。此外，您可以通过名为 `slot` 自定义图标。

<preview path="../examples/steps/with-icon.vue"></preview>

## 垂直步骤条

垂直步骤条。

只需在 `y-steps` 元素中将 `direction` 属性设置为 `vertical`。

<preview path="../examples/steps/vertical.vue"></preview>

## 简洁步骤条

简洁步骤条，其中 `align-center`、`description`、`direction` 和 `space` 将被忽略。

<preview path="../examples/steps/simple.vue"></preview>

## 步骤条 API

### 步骤条属性

| 名称           | 描述                                                                   | 类型                                                             | 默认值    |
| -------------- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------- | ---------- |
| space          | 每个步骤的间距，如果省略则为响应式。支持百分比。 | ^[number] / ^[string]                                            | ''         |
| direction      | 显示方向                                                             | ^[enum]`'vertical' \| 'horizontal'`                              | horizontal |
| active         | 当前激活步骤                                                       | ^[number]                                                        | 0          |
| process-status | 当前步骤的状态                                                        | ^[enum]`'wait' \| 'process' \| 'finish' \| 'error' \| 'success'` | process    |
| finish-status  | 结束步骤的状态                                                            | ^[enum]`'wait' \| 'process' \| 'finish' \| 'error' \| 'success'` | finish     |
| align-center   | 居中对齐标题和描述                                                  | ^[boolean]                                                       | —          |
| simple         | 是否应用简洁主题                                                 | ^[boolean]                                                       | —          |

### 步骤条插槽

| 名称    | 描述               | 子标签 |
| ------- | ------------------------- | ------- |
| default | 自定义默认内容 | Step    |

## 步骤 API

### 步骤属性

| 名称        | 描述                                                              | 类型                                                                   | 默认值 |
| ----------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------- | ------- |
| title       | 步骤标题                                                               | ^[string]                                                              | ''      |
| description | 步骤描述                                                         | ^[string]                                                              | ''      |
| icon        | 步骤自定义图标。图标也可以通过命名插槽传递             | ^[string] / ^[Component]                                               | —       |
| status      | 当前状态。如果未配置，将由 Steps 自动设置。 | ^[enum]`'' \| 'wait' \| 'process' \| 'finish' \| 'error' \| 'success'` | ''      |

### 步骤插槽

| 名称        | 描述      |
| ----------- | ---------------- |
| icon        | 自定义图标      |
| title       | 步骤标题       |
| description | 步骤描述 |