

# 统计数值

显示统计信息。

## 基本用法

为了突出显示数字或一组数字，例如统计值、金额和排名，您可以在数字和标题前后添加图标和单位等元素。并使用 [vueuse](https://vueuse.org/core/useTransition/) 为数值添加动画过渡效果。

<preview path="../examples/statistic/basic.vue"></preview>

## 倒计时

倒计时组件，支持添加其他组件控制倒计时。

<preview path="../examples/statistic/countdown.vue"></preview>
:::tip

建议格式化在天的范围内

:::

## 卡片用法

卡片用法展示，可以自由组合

<preview path="../examples/statistic/card.vue"></preview>

## 统计数值 API

### 统计数值属性

| 属性         | 描述                    | 类型                                                                | 默认值 |
| ----------- | ---------------------- | ------------------------------------------------------------------- | ------- |
| value       | 数值内容               | ^[number]                                                           | 0       |
| decimal-separator | 设置小数点      | ^[string]                                                           | .       |
| formatter   | 自定义数值显示格式      | ^[Function]`(value: number) => string \| number`                    | —       |
| group-separator | 设置千分位标识符 | ^[string]                                                           | ,       |
| precision   | 数值精度               | ^[number]                                                           | 0       |
| prefix      | 设置数字前缀           | ^[string]                                                           | —       |
| suffix      | 设置数字后缀           | ^[string]                                                           | —       |
| title       | 数值标题               | ^[string]                                                           | —       |
| value-style | 数值样式               | ^[string] / ^[object]`CSSProperties \| CSSProperties[] \| string[]` | —       |

### 统计数值插槽

| 名称   | 描述                 |
| ------ | ------------------- |
| prefix | 数值前缀            |
| suffix | 数值后缀            |
| title  | 数值标题            |

### 统计数值暴露方法

| 名称         | 描述           | 类型                             |
| ------------ | ------------- | -------------------------------- |
| displayValue | 当前显示值     | ^[object]`Ref<string \| number>` |

## 倒计时 API

### 倒计时属性

| 属性   | 描述                      | 类型                                                                | 默认值  |
| ----- | ------------------------ | ------------------------------------------------------------------- | -------- |
| value | 目标时间                  | ^[number] / ^[Dayjs]                                                | —        |
| format | 格式化倒计时显示         | ^[string]                                                           | HH:mm:ss |
| prefix | 设置倒计时前缀          | ^[string]                                                           | —        |
| suffix | 设置倒计时后缀          | ^[string]                                                           | —        |
| title | 倒计时标题               | ^[string]                                                           | —        |
| value-style | 倒计时数值样式      | ^[string] / ^[object]`CSSProperties \| CSSProperties[] \| string[]` | —        |

### 倒计时事件

| 名称   | 描述                  | 类型                                 |
| ------ | -------------------- | ------------------------------------ |
| change | 时间差变化事件        | ^[Function]`(value: number) => void` |
| finish | 倒计时结束事件        | ^[Function]`() => void`              |

### 倒计时插槽

| 名称   | 描述            |
| ------ | -------------- |
| prefix | 倒计时值前缀    |
| suffix | 倒计时值后缀    |
| title  | 倒计时标题      |

### 倒计时暴露方法

| 名称         | 描述           | 类型                   |
| ------------ | ------------- | ---------------------- |
| displayValue | 当前显示值     | ^[object]`Ref<string>` |