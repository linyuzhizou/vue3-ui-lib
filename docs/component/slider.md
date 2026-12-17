

# 滑块

在固定范围内拖动滑块进行选择。

## 基本用法

拖动滑块时显示当前值。

通过设置绑定值来自定义滑块的初始值。

<preview path="../examples/slider/basic-usage.vue"></preview>

## 离散值

选项可以是离散的。

使用 `step` 属性设置步长。您可以通过设置 `show-stops` 属性来显示断点。

<preview path="../examples/slider/discrete-values.vue"></preview>

## 带输入框的滑块

通过输入框设置值。

设置 `show-input` 属性在右侧显示输入框。

<preview path="../examples/slider/slider-with-input-box.vue"></preview>

## 尺寸

<preview path="../examples/slider/sizes.vue"></preview>

## 提示框位置

您可以自定义提示框的位置。

<preview path="../examples/slider/placement.vue"></preview>

## 范围选择

支持选择一定范围的值。

设置 `range` 属性可激活范围模式，此时绑定值是由两个边界值组成的数组。

<preview path="../examples/slider/range-selection.vue"></preview>

## 垂直模式

将 `vertical` 属性设置为 `true` 可启用垂直模式。在垂直模式下，必须设置 `height` 属性。

<preview path="../examples/slider/vertical-mode.vue"></preview>

## 显示标记

设置 `marks` 属性可以在滑块上显示标记。

<preview path="../examples/slider/show-marks.vue"></preview>

## API

### 属性

| 名称                        | 描述                                                                                                                                          | 类型                                                                                                                                                                        | 默认值 |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| model-value / v-model       | 绑定值                                                                                                                                        | ^[number] / ^[array]`number[]`                                                                                                                                              | 0       |
| min                         | 最小值                                                                                                                                        | ^[number]                                                                                                                                                                   | 0       |
| max                         | 最大值                                                                                                                                        | ^[number]                                                                                                                                                                   | 100     |
| disabled                    | 是否禁用滑块                                                                                                                                  | ^[boolean]                                                                                                                                                                  | false   |
| step                        | 步长                                                                                                                                          | ^[number]                                                                                                                                                                   | 1       |
| show-input                  | 是否显示输入框，仅在 `range` 为 false 时有效                                                                                                   | ^[boolean]                                                                                                                                                                  | false   |
| show-input-controls         | 当 `show-input` 为 true 时，是否显示控制按钮                                                                                                   | ^[boolean]                                                                                                                                                                  | true    |
| size                        | 滑块包装器的尺寸，在垂直模式下无效                                                                                                             | ^[enum]`'' \| 'large' \| 'default' \| 'small'`                                                                                                                              | default |
| input-size                  | 输入框的尺寸，当设置 `size` 时，默认值为 `size` 的值                                                                                           | ^[enum]`'' \| 'large' \| 'default' \| 'small'`                                                                                                                              | default |
| show-stops                  | 是否显示断点                                                                                                                                  | ^[boolean]                                                                                                                                                                  | false   |
| show-tooltip                | 是否显示提示框值                                                                                                                              | ^[boolean]                                                                                                                                                                  | true    |
| format-tooltip              | 格式化提示框显示值                                                                                                                            | ^[Function]`(value: number) => number \| string`                                                                                                                            | —       |
| range                       | 是否选择范围                                                                                                                                  | ^[boolean]                                                                                                                                                                  | false   |
| vertical                    | 垂直模式                                                                                                                                      | ^[boolean]                                                                                                                                                                  | false   |
| height                      | 滑块高度，垂直模式下必需                                                                                                                      | ^[string]                                                                                                                                                                   | —       |
| aria-label ^(a11y) ^(2.7.2) | 原生 `aria-label` 属性                                                                                                                        | ^[string]                                                                                                                                                                   | —       |
| range-start-label           | 当 `range` 为 true 时，范围起点的屏幕阅读器标签                                                                                               | ^[string]                                                                                                                                                                   | —       |
| range-end-label             | 当 `range` 为 true 时，范围终点的屏幕阅读器标签                                                                                               | ^[string]                                                                                                                                                                   | —       |
| format-value-text           | 格式化屏幕阅读器的 `aria-valuenow` 属性显示值                                                                                                 | ^[Function]`(value: number) => string`                                                                                                                                      | —       |
| tooltip-class               | 提示框的自定义类名                                                                                                                            | ^[string]                                                                                                                                                                   | —       |
| placement                   | 提示框的位置                                                                                                                                  | ^[enum]`'top' \| 'top-start' \| 'top-end' \| 'bottom' \| 'bottom-start' \| 'bottom-end' \| 'left' \| 'left-start' \| 'left-end' \| 'right' \| 'right-start' \| 'right-end'` | top     |
| marks                       | 标记，键的类型必须为 `number` 且必须在闭区间 `[min, max]` 内，每个标记可以自定义样式                                                           | ^[object]`SliderMarks`                                                                                                                                                      | —       |
| validate-event              | 是否触发表单验证                                                                                                                              | ^[boolean]                                                                                                                                                                  | true    |
| persistent ^(2.9.5)         | 当滑块提示框处于非活动状态且 `persistent` 为 `false` 时，提示框将被销毁。当 `show-tooltip` 为 `false` 时，`persistent` 始终为 `false`         | ^[boolean]                                                                                                                                                                  | true    |
| label ^(a11y) ^(已弃用)     | 原生 `aria-label` 属性                                                                                                                        | ^[string]                                                                                                                                                                   | —       |

### 事件

| 名称   | 描述                                                                                                       | 类型                                               |
| ------ | ----------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| change | 值改变时触发（如果鼠标正在拖动，则只在鼠标释放时触发）                                                       | ^[Function]`(value: Arrayable<number>) => boolean` |
| input  | 数据改变时触发（滑动过程中实时触发）                                                                           | ^[Function]`(value: Arrayable<number>) => boolean` |

## 类型声明

<details>
  <summary>显示声明</summary>

```ts
type SliderMarks = Record<number, string | { style: CSSProperties; label: any }>
type Arrayable<T> = T | T[]
```

</details>
