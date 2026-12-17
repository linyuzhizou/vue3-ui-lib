

# Input Number 数字输入框

输入具有可自定义范围的数值。

## 基础用法

在 `<y-input-number>` 元素中将变量绑定到 `v-model` 并进行设置。

<preview path="../examples/input-number/basic.vue"></preview>

:::tip

当向输入框输入无效字符串时，输入值将向上一层发出 `NaN` 作为错误结果

:::

## 禁用

`disabled` 属性接受一个 `boolean`，如果值为 `true`，则组件被禁用。如果您只需要控制值在范围内，可以添加 `min` 属性来设置最小值，添加 `max` 来设置最大值。默认情况下，最小值为 `0`。

<preview path="../examples/input-number/disabled.vue"></preview>

## 步长

允许您定义增量步长。

添加 `step` 属性来设置步长。

<preview path="../examples/input-number/steps.vue"></preview>

## 严格步长

`step-strictly` 属性接受一个 `boolean`。如果此属性为 `true`，则输入值只能是步长的倍数。

<preview path="../examples/input-number/step-strictly.vue"></preview>

## 精度

添加 `precision` 属性来设置输入值的精度。

<preview path="../examples/input-number/precision.vue"></preview>

:::tip

`precision` 的值必须是一个非负整数，并且不应小于 `step` 的小数位数。

:::

## 尺寸

使用 `size` 属性设置额外尺寸，如 `large` 或 `small`。

<preview path="../examples/input-number/size.vue"></preview>

## 控制按钮位置

设置 `controls-position` 来决定控制按钮的位置。

<preview path="../examples/input-number/controlled.vue"></preview>

## 自定义图标 ^(2.6.3)

使用 `decrease-icon` 和 `increase-icon` 来设置自定义图标。

<preview path="../examples/input-number/custom.vue"></preview>

## 带有前缀和后缀 ^(2.8.4)

使用前缀和后缀命名插槽。

<preview path="../examples/input-number/with-prefix-suffix.vue"></preview>

:::tip

For precision purposes, the input number is limited from [Number.MIN_SAFE_INTEGER](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MIN_SAFE_INTEGER) to [Number.MAX_SAFE_INTEGER](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER).

:::

## API

### 属性

| 属性名                          | 说明                                      | 类型                                          | 默认值                 |
| ----------------------------- | ------------------------------------------------ | --------------------------------------------- | ----------------------- |
| model-value / v-model         | 绑定值                                    | ^[number] / ^[null]                           | —                       |
| min                           | 最小允许值                        | ^[number]                                     | Number.MIN_SAFE_INTEGER |
| max                           | 最大允许值                        | ^[number]                                     | Number.MAX_SAFE_INTEGER |
| step                          | 增量步长                                 | ^[number]                                     | 1                       |
| step-strictly                 | 输入值是否只能是步长的倍数 | ^[boolean]                                    | false                   |
| precision                     | 输入值的精度                         | ^[number]                                     | —                       |
| size                          | 组件尺寸                            | ^[enum]`'large' \| 'default' \| 'small'`      | default                 |
| readonly ^(2.2.16)            | 与原生 input 中的 `readonly` 相同               | ^[boolean]                                    | false                   |
| disabled                      | 组件是否被禁用                | ^[boolean]                                    | false                   |
| controls                      | 是否启用控制按钮            | ^[boolean]                                    | true                    |
| controls-position             | 控制按钮的位置                  | ^[enum]`'' \| 'right'`                        | —                       |
| name                          | 与原生 input 中的 `name` 相同                   | ^[string]                                     | —                       |
| aria-label ^(a11y) ^(2.7.2)   | 与原生 input 中的 `aria-label` 相同             | ^[string]                                     | —                       |
| placeholder                   | 与原生 input 中的 `placeholder` 相同            | ^[string]                                     | —                       |
| id                            | 与原生 input 中的 `id` 相同                     | ^[string]                                     | —                       |
| value-on-clear ^(2.2.0)       | 清除输入框时应设置的值    | ^[number] / ^[null] / ^[enum]`'min' \| 'max'` | —                       |
| validate-event                | 是否触发表单验证               | ^[boolean]                                    | true                    |
| label ^(a11y) ^(deprecated)   | 与原生 input 中的 `aria-label` 相同（已弃用）             | ^[string]                                     | —                       |
| inputmode ^(2.10.3)           | 与原生 input 中的 `inputmode` 相同              | ^[string]                                     | —                       |
| align ^(2.10.5)               | 内部输入文本的对齐方式               | ^[enum]`'left' \| 'center' \| 'right'`        | 'center'                |
| disabled-scientific ^(2.10.5) | 禁用科学计数法输入（例如 'e'） | ^[boolean]                                    | false                   |

### 插槽

| 插槽名                   | 说明                           |
| ---------------------- | ------------------------------------- |
| decrease-icon ^(2.6.3) | 自定义输入框按钮减少图标 |
| increase-icon ^(2.6.3) | 自定义输入框按钮增加图标 |
| prefix ^(2.8.4)        | 作为输入框前缀的内容               |
| suffix ^(2.8.4)        | 作为输入框后缀的内容               |

### 事件

| 事件名   | 说明                     | 类型                                                                                    |
| ------ | ------------------------------- | --------------------------------------------------------------------------------------- |
| change | 值改变时触发 | ^[Function]`(currentValue: number \| undefined, oldValue: number \| undefined) => void` |
| blur   | 输入框失去焦点时触发       | ^[Function]`(event: FocusEvent) => void`                                                |
| focus  | 输入框获得焦点时触发     | ^[Function]`(event: FocusEvent) => void`                                                |

### 暴露方法

| 方法名  | 说明                      | 类型                    |
| ----- | -------------------------------- | ----------------------- |
| focus | 使输入组件获得焦点    | ^[Function]`() => void` |
| blur  | 使输入组件失去焦点 | ^[Function]`() => void` |
