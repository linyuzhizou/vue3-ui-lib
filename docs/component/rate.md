

# 评分

用于评分

## 基本用法

评分将评分分数分为几个等级，可以使用不同的背景颜色来区分这些等级。默认情况下背景颜色相同，但您可以使用 `colors` 属性分配一个包含三个元素的数组来反映三个等级，它们的两个阈值可以通过 `low-threshold` 和 `high-threshold` 定义，或者您可以使用一个对象来分配，该对象的键是两个等级之间的阈值，值是对应的颜色。

<preview path="../examples/rate/basic-usage.vue"></preview>

## 尺寸

<preview path="../examples/rate/sizes.vue"></preview>

## 允许半选

添加属性 `allow-half` 允许半星。

<preview path="../examples/rate/allow-half.vue"></preview>

## 带文本

使用文本指示评分分数

添加属性 `show-text` 在评分的右侧显示文本。您可以使用 `texts` 为不同的分数分配文本。`texts` 是一个数组，其长度应等于最大分数 `max`。

<preview path="../examples/rate/text.vue"></preview>

## 可清空

当您再次单击相同的值时，可以将值重置为 `0`。

<preview path="../examples/rate/clearable.vue"></preview>

## 更多图标

您可以使用不同的图标来区分不同的评分组件。

您可以通过传递一个包含三个元素的数组或一个对象（其键是两个等级之间的阈值，值是对应的图标）来自定义图标。在此示例中，我们还使用 `void-icon` 来设置未选中时的图标。

<preview path="../examples/rate/more-icons.vue"></preview>

## 只读

只读评分用于显示评分分数。支持半星。

使用属性 `disabled` 使组件只读。添加 `show-score` 在右侧显示评分分数。此外，您可以使用属性 `score-template` 提供分数模板。它必须包含 `{value}`，`{value}` 将被评分分数替换。

<preview path="../examples/rate/readonly.vue"></preview>

## 自定义样式

现在您可以为评分组件设置自定义样式。
使用 `css/scss` 语言更改全局或局部颜色。我们设置了一些全局颜色变量：`--y-rate-void-color`、`--y-rate-fill-color`、`--y-rate-disabled-void-color`、`--y-rate-text-color`。您可以像这样使用：`:root { --y-rate-void-color: red; --y-rate-fill-color: blue; }`。

### 默认变量

| 变量名                      | 默认颜色                     |
| --------------------------- | --------------------------- |
| --y-rate-void-color        | var(--y-border-color-darker) |
| --y-rate-fill-color        | #f7ba2a                     |
| --y-rate-disabled-void-color | var(--y-fill-color)        |
| --y-rate-text-color        | var(--y-text-color-primary) |

## API

### 属性

| 名称                        | 描述                                                                                                                                                                                                                    | 类型                                                                               | 默认值                                                            |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| model-value / v-model       | 绑定值                                                                                                                                                                                                                  | ^[number]                                                                          | 0                                                                  |
| max                         | 最大评分分数                                                                                                                                                                                                           | ^[number]                                                                          | 5                                                                  |
| size                        | 评分尺寸                                                                                                                                                                                                               | ^[enum]`'large' \| 'default' \| 'small'`                                           | —                                                                  |
| disabled                    | 评分是否只读                                                                                                                                                                                                           | ^[boolean]                                                                         | false                                                              |
| allow-half                  | 是否允许选择半星                                                                                                                                                                                                       | ^[boolean]                                                                         | false                                                              |
| low-threshold               | 低等级和中等级之间的阈值。值本身将包含在低等级中                                                                                                                                                                       | ^[number]                                                                          | 2                                                                  |
| high-threshold              | 中等级和高等级之间的阈值。值本身将包含在高等级中                                                                                                                                                                       | ^[number]                                                                          | 4                                                                  |
| colors                      | 图标的颜色。如果是数组，应有 3 个元素，每个元素对应一个分数等级；如果是对象，键应为两个等级之间的阈值，值应为对应的颜色                                                                                                 | ^[array]`string[]` / ^[object]`Record<number, string>`                             | ['#f7ba2a', '#f7ba2a', '#f7ba2a']                                  |
| void-color                  | 未选中图标的颜色                                                                                                                                                                                                       | ^[string]                                                                          | #c6d1de                                                            |
| disabled-void-color         | 未选中只读图标的颜色                                                                                                                                                                                                   | ^[string]                                                                          | #eff2f7                                                            |
| icons                       | 图标组件。如果是数组，应有 3 个元素，每个元素对应一个分数等级；如果是对象，键应为两个等级之间的阈值，值应为对应的图标组件                                                                                               | ^[array]`string[] \| Component[]` / ^[object]`Record<number, string \| Component>` | [StarFilled, StarFilled, StarFilled]                               |
| void-icon                   | 未选中图标的组件                                                                                                                                                                                                       | ^[string] / ^[Component]                                                           | Star                                                               |
| disabled-void-icon          | 未选中只读图标的组件                                                                                                                                                                                                   | ^[string] / ^[Component]                                                           | StarFilled                                                         |
| show-text                   | 是否显示文本                                                                                                                                                                                                           | ^[boolean]                                                                         | false                                                              |
| show-score                  | 是否显示当前分数。show-score 和 show-text 不能同时为 true                                                                                                                                                               | ^[boolean]                                                                         | false                                                              |
| text-color                  | 文本颜色                                                                                                                                                                                                               | ^[string]                                                                          | ''                                                                 |
| texts                       | 文本数组                                                                                                                                                                                                               | ^[array]`string[]`                                                                 | ['极差', '失望', '一般', '满意', '惊喜']                           |
| score-template              | 分数模板                                                                                                                                                                                                               | ^[string]                                                                          | {value}                                                            |
| clearable ^(2.2.18)         | 是否可以将值重置为 `0`                                                                                                                                                                                                 | ^[boolean]                                                                         | false                                                              |
| id                          | 原生 `id` 属性                                                                                                                                                                                                          | ^[string]                                                                          | —                                                                  |
| aria-label ^(a11y) ^(2.7.2) | 同 Rate 中的 `aria-label`                                                                                                                                                                                              | ^[string]                                                                          | —                                                                  |
| label ^(a11y) ^(已弃用)     | 同 Rate 中的 `aria-label`                                                                                                                                                                                              | ^[string]                                                                          | —                                                                  |

### 事件

| 名称   | 描述                         | 类型                                 |
| ------ | --------------------------- | ------------------------------------ |
| change | 当评分值改变时触发           | ^[Function]`(value: number) => void` |

### 暴露方法

| 名称              | 描述         | 类型                                 |
| ----------------- | ----------- | ------------------------------------ |
| setCurrentValue   | 设置当前值   | ^[Function]`(value: number) => void` |
| resetCurrentValue | 重置当前值   | ^[Function]`() => void`              |