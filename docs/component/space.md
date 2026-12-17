

# 间距布局

尽管我们有[分割线](./divider.md)组件，但有时我们需要多个[分割线](./divider.md)来分隔元素，如果简单堆叠每个元素和分割线，不仅会使代码变得丑陋，而且难以维护。**间距布局**组件正是为此而生，它既提供了生产力又保持了优雅。

## 基本用法

基本使用场景是使用此组件在组件之间提供统一的间距。

使用间距布局组件提供间距

<preview path="../examples/space/basic.vue"></preview>

## 垂直布局

使用 `direction` 属性控制布局方向，我们使用 `flex-direction` 来实现此功能。

我们也提供垂直布局。

<preview path="../examples/space/vertical-layout.vue"></preview>

## 控制间距大小

通过 `size` API 控制间距大小。

您可以设置内置尺寸 `small`、`default`、`large`，这些尺寸分别对应 `8px`、`12px`、`16px`。默认尺寸为 `small`，即 `8px`。

您也可以使用自定义尺寸来覆盖它。请参考下一部分。

<preview path="../examples/space/control-size.vue"></preview>

## 自定义尺寸

有时内置尺寸无法满足业务需求，我们可以使用自定义尺寸（数字类型）来控制项目之间的间距。

<preview path="../examples/space/customized-size.vue"></preview>

:::tip

不要将 `ElSpace` 与依赖祖先宽度（高度）的组件一起使用，例如 `ElSlider`，在这种情况下，当您拖动触发按钮时，滑块条会增长，导致光标和触发按钮之间出现错位。

:::

## 自动换行

在**水平**模式下，使用 `wrap`（布尔类型）控制自动换行行为。

使用 `wrap` 控制换行

<preview path="../examples/space/auto-wrapping.vue"></preview>

## 分隔符

有时我们需要的不仅仅是空白间距，因此我们提供了分隔符来帮助我们。

## 文字类型分隔符

<preview path="../examples/space/literal-type-spacer.vue"></preview>

## 分隔符也可以是 VNode

<preview path="../examples/space/vnode-type-spacer.vue"></preview>

## 对齐方式

设置此属性可以调整子节点的对齐方式，可接受的值请参考 [align-items](https://developer.mozilla.org/en-US/docs/Web/CSS/align-items)。

使用 `alignment`

<preview path="../examples/space/alignment.vue"></preview>

## 填充容器

通过 `fill`（布尔类型）参数，您可以控制子节点是否自动填充容器。

在以下示例中，当设置为 `fill` 时，子节点的宽度将自动适应容器的宽度。

使用 fill 让子节点自动填充容器

<preview path="../examples/space/fill.vue"></preview>

您还可以使用 `fillRatio` 参数自定义填充比例。默认值为 `100`，表示基于父容器宽度的 `100%` 进行填充。

需要注意的是，水平布局和垂直布局的表达略有不同，具体效果可以查看以下示例。

使用 fillRatio 自定义填充比例

<preview path="../examples/space/fill-ratio.vue"></preview>

## API

### 属性

| 名称        | 描述                     | 类型                                                                                                                          | 默认值     |
| ----------- | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------- | ---------- |
| alignment   | 控制项目的对齐方式       | ^[enum]`'center' \| 'normal' \| 'stretch' \| ...` [align-items](https://developer.mozilla.org/en-US/docs/Web/CSS/align-items) | center     |
| class       | 类名                     | ^[string] / ^[object] / ^[array]                                                                                              | —          |
| direction   | 排列方向                 | ^[enum]`'vertical' \| 'horizontal'`                                                                                           | horizontal |
| prefix-cls  | 间距项目的类名前缀       | ^[string]                                                                                                                     | —          |
| style       | 额外的样式规则           | ^[string] / ^[object]`CSSProperties \| CSSProperties[] \| string[]`                                                           | —          |
| spacer      | 分隔符                   | ^[string] / ^[number] / ^[VNode]                                                                                              | —          |
| size        | 间距大小                 | ^[enum]`'default' \| 'small' \| 'large'` / ^[number] / ^[array]`[number, number]`                                             | small      |
| wrap        | 自动换行                 | ^[boolean]                                                                                                                    | false      |
| fill        | 是否填充容器             | ^[boolean]                                                                                                                    | false      |
| fill-ratio  | 填充比例                 | ^[number]                                                                                                                     | 100        |

### 插槽

| 名称    | 描述           |
| ------- | -------------- |
| default | 需要间距的项目 |