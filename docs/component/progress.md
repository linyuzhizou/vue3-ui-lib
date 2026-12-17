

# Progress 进度条

Progress 组件用于显示当前操作的进度，并告知用户当前状态。

## 线性进度条

使用 `percentage` 属性设置百分比。这是**必需**属性，且必须在 `0-100` 之间。您可以通过设置 `format` 来自定义文本格式。

<preview path="../examples/progress/linear-progress-bar.vue"></preview>

## 内部百分比

在这种情况下，百分比不占用额外空间。

`stroke-width` 属性决定进度条的`宽度`，使用 `text-inside` 属性将描述文字放在进度条内部。

<preview path="../examples/progress/internal-percentage.vue"></preview>

## 自定义颜色

您可以使用 `color` 属性设置进度条的颜色。它接受颜色字符串、函数或数组。

<preview path="../examples/progress/custom-color.vue"></preview>

## 环形进度条

您可以将 `type` 属性指定为 `circle` 来使用环形进度条，并使用 `width` 属性更改圆环的大小。

<preview path="../examples/progress/circular-progress-bar.vue"></preview>

## 仪表盘进度条

您也可以将 `type` 属性指定为 `dashboard` 来使用仪表盘进度条。

<preview path="../examples/progress/dashboard-progress-bar.vue"></preview>

## 自定义内容

使用默认插槽添加自定义内容。

<preview path="../examples/progress/customized-content.vue"></preview>

## 不确定进度

使用 `indeterminate` 属性设置不确定进度，使用 `duration` 控制动画持续时间。

<preview path="../examples/progress/indeterminate-progress.vue"></preview>

## 条纹进度条

使用 `striped` 属性设置条纹进度条。您可以使用 `striped-flow` 让条纹流动，使用 `duration` 控制动画持续时间。

<preview path="../examples/progress/striped-progress.vue"></preview>

## API

### 属性

| 名称                   | 描述                                                                           | 类型                                                                                                        | 默认值 |
| ---------------------- | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- | ------ |
| percentage ^(必需)     | 百分比                                                                         | ^[number]`(0-100)`                                                                                          | 0      |
| type                   | 进度条类型                                                                     | ^[enum]`'line' \| 'circle' \| 'dashboard'`                                                                  | line   |
| stroke-width           | 进度条的宽度                                                                   | ^[number]                                                                                                   | 6      |
| text-inside            | 是否将百分比置于进度条内部，仅在 `type` 为 'line' 时有效                         | ^[boolean]                                                                                                  | false  |
| status                 | 进度条的当前状态                                                               | ^[enum]`'success' \| 'exception' \| 'warning'`                                                              | —      |
| indeterminate          | 设置不确定进度                                                                 | ^[boolean]                                                                                                  | false  |
| duration               | 控制不确定进度或条纹流动进度的动画持续时间                                       | ^[number]                                                                                                   | 3      |
| color                  | 进度条背景色。覆盖 `status` 属性                                               | ^[string] / ^[function]`(percentage: number) => string` / ^[Array]`{ color: string; percentage: number }[]` | ''     |
| width                  | 环形进度条画布宽度                                                             | ^[number]                                                                                                   | 126    |
| show-text              | 是否显示百分比                                                                 | ^[boolean]                                                                                                  | true   |
| stroke-linecap         | 环形/仪表盘进度条末端路径的形状                                                | ^[enum]`'butt' \| 'round' \| 'square'`                                                                      | round  |
| format                 | 自定义文本格式                                                                 | ^[Function]`(percentage: number) => string`                                                                 | —      |
| striped ^(2.3.4)       | 在进度条颜色上显示条纹                                                         | ^[boolean]                                                                                                  | false  |
| striped-flow ^(2.3.4)  | 让条纹流动                                                                     | ^[boolean]                                                                                                  | false  |

### 插槽

| 名称    | 描述         | 类型                              |
| ------- | ------------ | --------------------------------- |
| default | 自定义内容   | ^[object]`{ percentage: number }` |