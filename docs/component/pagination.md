

# 分页

如果数据量太大无法在一页内显示，请使用分页组件。

## 基本用法

使用逗号分隔不同的分页元素来设置 `layout`。分页元素包括：`prev`（导航到上一页的按钮）、`next`（导航到下一页的按钮）、`pager`（页码列表）、`jumper`（跳转输入框）、`total`（总项目数）、`sizes`（选择页面大小的下拉框）和 `->`（此符号后的所有元素将被拉到右侧）。

<preview path="../examples/pagination/basic-usage.vue"></preview>

## 页码按钮数量

默认情况下，当分页超过7页时，会折叠额外的页码按钮。可以通过 `pager-count` 属性进行配置。

<preview path="../examples/pagination/number-of-pagers.vue"></preview>

## 带背景色的按钮

设置 `background` 属性，按钮将具有背景色。

<preview path="../examples/pagination/background-color.vue"></preview>

## 小型分页

在空间有限的情况下使用小型分页。

设置 `size` 来改变尺寸。这里是 `small` 的演示。

<preview path="../examples/pagination/small-pagination.vue"></preview>

## 只有一页时隐藏分页

当只有一页时，通过设置 `hide-on-single-page` 属性隐藏分页。

<preview path="../examples/pagination/auto-hide-pagination.vue"></preview>

## 更多元素

根据您的场景添加更多模块。

这个示例是一个完整的使用案例。它使用 `size-change` 和 `current-change` 事件来处理页面大小变化和当前页面变化。`page-sizes` 接受一个整数数组，每个整数代表 `sizes` 选择选项中的不同页面大小，例如 `[100, 200, 300, 400]` 表示选择框将有四个选项：每页100、200、300或400个项目。

<preview path="../examples/pagination/more-elements.vue"></preview>

## API

### 属性

| 名称                                | 描述                                                                                                                     | 类型                                                                              | 默认值                              |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ---------------------------------- |
| size ^(2.7.6)                       | 分页尺寸                                                                                                                 | ^[enum]`'large' \| 'default' \| 'small'`                                          | 'default'                          |
| background                          | 按钮是否具有背景色                                                                                                       | ^[boolean]                                                                        | false                              |
| page-size / v-model:page-size       | 每页的项目数                                                                                                             | ^[number]                                                                         | —                                  |
| default-page-size                   | 页面大小的默认初始值，不设置等同于设置10                                                                                 | ^[number]                                                                         | —                                  |
| total                               | 总项目数                                                                                                                 | ^[number]                                                                         | —                                  |
| page-count                          | 总页数。设置 `total` 或 `page-count` 都将显示页码；如果需要 `page-sizes`，则必须设置 `total`                             | ^[number]                                                                         | —                                  |
| pager-count                         | 页码按钮数量。当总页数超过此值时，分页将折叠                                                                             | ^[number]`5 \| 7 \| 9 \| 11 \| 13 \| 15 \| 17 \| 19 \| 21`                        | 7                                  |
| current-page / v-model:current-page | 当前页码                                                                                                                 | ^[number]                                                                         | —                                  |
| default-current-page                | 当前页码的默认初始值，不设置等同于设置1                                                                                  | ^[number]                                                                         | —                                  |
| layout                              | 分页的布局，元素用逗号分隔                                                                                               | ^[string]`string (由 sizes, prev, pager, next, jumper, ->, total, slot 组成)` | prev, pager, next, jumper, ->, total |
| page-sizes                          | 每页项目数的选项                                                                                                         | ^[array]`number[]`                                                                | [10, 20, 30, 40, 50, 100]          |
| append-size-to ^(2.8.4)             | 页面大小下拉框附加到的元素                                                                                               | ^[string]                                                                         | —                                  |
| popper-class                        | 页面大小选择下拉框的自定义类名                                                                                           | ^[string]                                                                         | ''                                 |
| popper-style ^(2.11.5)              | 页面大小选择下拉框的自定义样式                                                                                           | ^[string] / ^[object]                                                             | —                                  |
| prev-text                           | 上一页按钮的文本                                                                                                         | ^[string]                                                                         | ''                                 |
| prev-icon                           | 上一页按钮的图标，优先级低于 `prev-text`                                                                                | ^[string] / ^[Component]                                                          | ArrowLeft                          |
| next-text                           | 下一页按钮的文本                                                                                                         | ^[string]                                                                         | ''                                 |
| next-icon                           | 下一页按钮的图标，优先级低于 `next-text`                                                                                | ^[string] / ^[Component]                                                          | ArrowRight                         |
| disabled                            | 分页是否禁用                                                                                                             | ^[boolean]                                                                        | false                              |
| teleported ^(2.3.13)                | 分页选择下拉框是否传送到 body                                                                                            | ^[boolean]                                                                        | true                               |
| hide-on-single-page                 | 是否在只有一页时隐藏                                                                                                     | ^[boolean]                                                                        | false                              |
| small ^(已弃用)                 | 是否使用小型分页                                                                                                         | ^[boolean]                                                                        | false                              |

:::warning

我们会检测一些已弃用的用法，如果您的分页没有按预期显示或工作，请检查以下规则：

- 您必须定义 `total` 和 `page-count` 中的一个，否则我们无法确定总页数。当两者都定义时，`page-count` 优先。
- 如果定义了 `current-page`，您必须监听 `current-page` 的变化，同时定义 `@update:current-page`，否则分页将无法工作。
- 如果定义了 `page-size` 同时显示了页面大小选择器（`layout` 中包含 `sizes`），您还必须监听 `page-size` 的变化，定义 `@update:page-size`，否则页面大小的更改将无法工作。

:::

### 事件

| 名称            | 描述                                                       | 类型                                                         |
| --------------- | --------------------------------------------------------- | ------------------------------------------------------------ |
| size-change     | 当 `page-size` 改变时触发                                 | ^[Function]`(value: number) => void`                         |
| current-change  | 当 `current-page` 改变时触发                              | ^[Function]`(value: number) => void`                         |
| change ^(2.4.4) | 当 `current-page` 或 `page-size` 改变时触发               | ^[Function]`(currentPage: number, pageSize: number) => void` |
| prev-click      | 当点击上一页按钮且当前页面改变时触发                     | ^[Function]`(value: number) => void`                         |
| next-click      | 当点击下一页按钮且当前页面改变时触发                     | ^[Function]`(value: number) => void`                         |

:::warning

以上事件不推荐使用（但为了兼容性仍然支持），更好的选择是使用 `v-model` 进行双向数据绑定。

:::

### 插槽

| 名称    | 描述                                                         |
| ------- | ----------------------------------------------------------- |
| default | 自定义内容。要使用此插槽，需要在 `layout` 中声明 `slot`     |