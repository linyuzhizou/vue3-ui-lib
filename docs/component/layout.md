

# 布局

使用基础的 24 分栏快速创建布局。

:::tip

组件默认使用 flex 布局，无需手动设置 `type="flex"`。

请注意父容器应避免使用 `inline` 相关样式，否则会导致组件无法填满宽度。

列的基本单位为 1，最大为 24，最小为 0。

:::

## 基础布局

使用列创建基础的网格布局。

使用 `row` 和 `col`，我们可以轻松地使用 `span` 属性来操作布局。

<preview path="../examples/layout/basic-layout.vue"></preview>

## 列间距

支持列间距。

行提供 `gutter` 属性来指定列之间的间距，默认值为 0。

<preview path="../examples/layout/column-spacing.vue"></preview>

## 混合布局

通过组合基础的 1/24 列形成更复杂的混合布局。

<preview path="../examples/layout/hybrid-layout.vue"></preview>

## 列偏移

您可以指定列偏移。

通过设置 Col 的 `offset` 属性值来指定偏移的列数。

<preview path="../examples/layout/column-offset.vue"></preview>

## 对齐方式

默认使用 flex 布局实现列的灵活对齐。

通过设置 `justify` 属性为 start、center、end、space-between、space-around 或 space-evenly 来定义子元素的布局。

<preview path="../examples/layout/alignment.vue"></preview>

## 响应式布局

参考 Bootstrap 的响应式设计，预设了五个断点：xs、sm、md、lg 和 xl。

<preview path="../examples/layout/responsive-layout.vue"></preview>

## 隐藏元素的实用类

此外，Element Plus 提供了一系列类，用于在某些条件下隐藏元素。这些类可以添加到任何 DOM 元素或自定义组件。您需要导入以下 CSS 文件来使用这些类：

```js
import 'element-plus/theme-chalk/display.css'
```

这些类包括：

- `hidden-xs-only` - 仅在超小视口上隐藏
- `hidden-sm-only` - 仅在小视口上隐藏
- `hidden-sm-and-down` - 在小视口及以下隐藏
- `hidden-sm-and-up` - 在小视口及以上隐藏
- `hidden-md-only` - 在中等视口上隐藏
- `hidden-md-and-down` - 在中等视口及以下隐藏
- `hidden-md-and-up` - 在中等视口及以上隐藏
- `hidden-lg-only` - 在大视口上隐藏
- `hidden-lg-and-down` - 在大视口及以下隐藏
- `hidden-lg-and-up` - 在大视口及以上隐藏
- `hidden-xl-only` - 在超大视口上隐藏

## 行 API

### 行属性

| 名称     | 描述             | 类型                                                                                         | 默认值 |
| -------- | ---------------- | -------------------------------------------------------------------------------------------- | ------ |
| gutter  | 网格间距         | ^[number]                                                                                    | 0      |
| justify | flex 布局的水平对齐方式 | ^[enum]`'start' \| 'end' \| 'center' \| 'space-around' \| 'space-between' \| 'space-evenly'` | start  |
| align   | flex 布局的垂直对齐方式 | ^[enum]`'top' \| 'middle' \| 'bottom'`                                                       | —      |
| tag     | 自定义元素标签   | ^[string]                                                                                    | div    |

### 行插槽

| 名称    | 描述               | 子标签 |
| ------- | ------------------ | ------ |
| default | 自定义默认内容     | Col    |

## 列 API

### 列属性

| 名称   | 描述                                         | 类型                                                                                  | 默认值 |
| ------ | -------------------------------------------- | ------------------------------------------------------------------------------------- | ------ |
| span   | 列跨越的栅格数                               | ^[number]                                                                             | 24     |
| offset | 栅格左侧的间隔格数                           | ^[number]                                                                             | 0      |
| push   | 栅格向右移动格数                             | ^[number]                                                                             | 0      |
| pull   | 栅格向左移动格数                             | ^[number]                                                                             | 0      |
| xs     | `<768px` 响应式栅格数或栅格属性对象          | ^[number] / ^[object]`{span?: number, offset?: number, pull?: number, push?: number}` | —      |
| sm     | `≥768px` 响应式栅格数或栅格属性对象          | ^[number] / ^[object]`{span?: number, offset?: number, pull?: number, push?: number}` | —      |
| md     | `≥992px` 响应式栅格数或栅格属性对象          | ^[number] / ^[object]`{span?: number, offset?: number, pull?: number, push?: number}` | —      |
| lg     | `≥1200px` 响应式栅格数或栅格属性对象         | ^[number] / ^[object]`{span?: number, offset?: number, pull?: number, push?: number}` | —      |
| xl     | `≥1920px` 响应式栅格数或栅格属性对象         | ^[number] / ^[object]`{span?: number, offset?: number, pull?: number, push?: number}` | —      |
| tag    | 自定义元素标签                               | ^[string]                                                                             | div    |

### 列插槽

| 名称    | 描述               |
| ------- | ------------------ |
| default | 自定义默认内容     |

<style lang="scss">
@use '../examples/layout/index.scss';
</style>
