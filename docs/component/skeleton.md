

# 骨架屏

在加载数据时，如果您需要为最终用户提供丰富的视觉和交互体验，可以选择使用骨架屏。

## 基本用法

基础的骨架屏效果。

<preview path="../examples/skeleton/basic-usage.vue"></preview>

## 可配置行数

您可以自行配置行数，以获得更精确的渲染效果。实际渲染的行数将始终比给定的数字多1行，这是因为我们会渲染一个宽度为其他行33%的标题行。

<preview path="../examples/skeleton/configurable-rows.vue"></preview>

## 动画效果

我们提供了一个开关标志来控制是否显示加载动画，当 `animated` 为 true 时，`y-skeleton` 的所有子元素都会显示动画效果。

<preview path="../examples/skeleton/animation.vue"></preview>

## 自定义模板

Element Plus 仅提供了最常用的模板，有时这可能无法满足需求，因此您可以使用名为 `template` 的插槽来自定义骨架屏。

同时，我们提供了不同类型的骨架单元供您选择。有关更详细的信息，请滚动到页面底部查看 API 描述。此外，在构建自定义骨架结构时，应尽可能使其接近真实 DOM 结构，以避免因高度差异导致的 DOM 跳动。

<preview path="../examples/skeleton/customized-template.vue"></preview>

## 加载状态

当加载结束时，我们总是需要向最终用户展示包含数据的真实 UI。通过 `loading` 属性，我们可以控制是否显示骨架屏。您也可以使用 `default` 插槽来构建真实的 DOM 元素。

<preview path="../examples/skeleton/loading-state.vue"></preview>

## 渲染数据列表

大多数情况下，骨架屏用作尚未从服务器获取的数据列表的指示器。这时我们需要凭空创建骨架屏列表，使其看起来正在加载。通过 `count` 属性，您可以控制需要渲染到浏览器的模板数量。

:::tip

我们不建议向浏览器渲染大量虚假 UI，这仍然会导致性能问题，并且销毁骨架屏也需要更长时间。保持 `count` 尽可能小，以提供更好的用户体验。

:::

<preview path="../examples/skeleton/rendering-with-data.vue"></preview>

## 避免渲染跳动

有时 API 响应非常快，当这种情况发生时，骨架屏刚刚渲染到 DOM 就需要切换回真实 DOM，这会导致突然的闪烁。为了避免这种情况，您可以使用 `throttle` 属性。

:::tip

自 ^(2.8.8) 版本起，`throttle` 属性支持两种值：`number` 和 `object`。当传递 `number` 时，相当于 `{leading: xxx}`，控制骨架屏显示的节流。当然，您也可以通过传递 `{trailing: xxx}` 来控制骨架屏消失的节流。

:::

<preview path="../examples/skeleton/avoiding-rendering-bouncing.vue"></preview>

## 初始渲染加载 ^(2.8.8)

当 loading 的初始值为 true 时，您可以设置 `throttle: {initVal: true, leading: xxx}` 来控制初始骨架屏的立即显示，而无需节流。

<preview path="../examples/skeleton/initial-rendering-loading.vue"></preview>

## 切换显示/隐藏而不产生渲染跳动 ^(2.8.8)

:::tip

您可以设置 `throttle: {initVal: true, leading: xxx, trailing: xxx}` 来控制骨架屏效果的初始显示，并在切换加载状态时使骨架屏的过渡更加平滑。

:::

有时您希望在加载切换显示或隐藏时更平滑地渲染业务组件。您可以使用设置 `throttle: {leading: xxx, trailing:xxx}` 来控制渲染跳动。

<preview path="../examples/skeleton/leading-trailing-without-bouncing.vue"></preview>

## 骨架屏 API

### 骨架屏属性

| 名称      | 描述                                                                                                                                                                                               | 类型                                                                                             | 默认值 |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- | ------ |
| animated  | 是否显示动画                                                                                                                                                                                     | ^[boolean]                                                                                     | false  |
| count     | 要渲染到 DOM 的虚拟项数量                                                                                                                                                                        | ^[number]                                                                                      | 1      |
| loading   | 是否显示真实 DOM                                                                                                                                                                                 | ^[boolean]                                                                                     | false  |
| rows      | 行数，仅在未提供模板插槽时有效                                                                                                                                                                   | ^[number]                                                                                      | 3      |
| throttle  | 渲染延迟（毫秒）。数字表示延迟显示，也可以设置为延迟隐藏，例如 `{ leading: 500, trailing: 500 }`。当需要控制 loading 的初始值时，可以设置 `{ initVal: true }` | ^[number] / ^[object]`{ leading?: number, trailing?: number, initVal?: boolean }`             | 0      |

### 骨架屏插槽

| 名称     | 描述             | 类型                      |
| -------- | ---------------- | ------------------------- |
| default  | 真实渲染的 DOM   | ^[object]`$attrs`         |
| template | 作为骨架屏模板的内容 | ^[object]`{ key: number }` |

## 骨架屏项 API

### 骨架屏项属性

| 名称    | 描述                 | 类型                                                                                             | 默认值 |
| ------- | -------------------- | ---------------------------------------------------------------------------------------------- | ------ |
| variant | 当前渲染的骨架屏类型 | ^[enum]`'p' \| 'text' \| 'h1' \| 'h3' \| 'caption' \| 'button' \| 'image' \| 'circle' \| 'rect'` | text   |