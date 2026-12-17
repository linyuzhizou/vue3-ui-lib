

# DatePicker 日期选择器

用于日期选择。

## 日期输入

基本日期选择器，以"天"为单位。

度量单位由 `type` 属性决定。您可以通过 `shortcuts` 属性启用快速选项。禁用日期由 `disabledDate` 设置，它是一个函数。

<preview path="../examples/date-picker/enter-date.vue"></preview>

## 其他度量单位

您可以通过扩展标准日期选择器组件来选择周、月、年或多个日期。

<preview path="../examples/date-picker/other-measurements.vue"></preview>

## 日期范围

支持选择日期范围。

在范围模式下，左右面板默认是联动的。如果您希望两个面板独立切换当前月份，可以使用 `unlink-panels` 属性。

<preview path="../examples/date-picker/date-range.vue"></preview>

## 月份范围

支持选择月份范围。

在范围模式下，左右面板默认是联动的。如果您希望两个面板独立切换当前年份，可以使用 `unlink-panels` 属性。

<preview path="../examples/date-picker/month-range.vue"></preview>

## 年份范围 ^(2.8.0)

支持选择年份范围。

在范围模式下，左右面板默认是联动的。如果您希望两个面板独立切换年份，可以使用 `unlink-panels` 属性。

<preview path="../examples/date-picker/year-range.vue"></preview>

## 默认值

如果用户没有选择日期，默认显示今天的日历。您可以使用 `default-value` 设置另一个日期。它的值应该能被 `new Date()` 解析。

如果类型是 `daterange`，`default-value` 设置左侧日历。

<preview path="../examples/date-picker/default-value.vue"></preview>

## 日期格式

使用 `format` 控制输入框中显示文本的格式。使用 `value-format` 控制绑定值的格式。

默认情况下，组件接受和发出一个 `Date` 对象。

查看 Day.js 所有可用格式的列表 [这里](https://day.js.org/docs/en/display/format#list-of-all-available-formats)。

:::warning

注意大小写

:::

<preview path="../examples/date-picker/date-formats.vue"></preview>

## 开始日期和结束日期的默认时间

当选择日期范围时，您可以为开始日期和结束日期分配时间部分。

默认情况下，开始日期和结束日期的时间部分都是 `00:00:00`。设置 `default-time` 可以分别更改它们的时间。它接受最多两个 Date 对象的数组。第一个字符串设置开始日期的时间，第二个设置结束日期的时间。

<preview path="../examples/date-picker/default-time.vue"></preview>

## 设置前缀自定义内容

前缀的内容可以自定义。

将 `prefix-icon` 设置为您从其他 .vue 导入的组件或由渲染函数生成的组件。

<preview path="../examples/date-picker/custom-prefix-icon.vue"></preview>

## 自定义内容

单元格的内容可以自定义，在作用域插槽中您可以获取单元格数据。请注意，自定义内容结构应与默认结构一致，否则可能会出现样式错位。

<preview path="../examples/date-picker/custom-content.vue"></preview>

## 自定义图标 ^(2.8.0)

可以通过插槽使用自定义图标。

<preview path="../examples/date-picker/custom-icon.vue"></preview>

有关数据详情，请参考：

```ts
interface DateCell {
  column: number
  customClass: string | undefined
  disabled: boolean
  end: boolean
  inRange: boolean
  row: number
  selected: Dayjs | undefined
  isCurrent: boolean | undefined
  isSelected: boolean
  renderText: string | undefined
  start: boolean
  text: number
  timestamp: number
  date: Date
  dayjs: Dayjs
  type: 'normal' | 'today' | 'week' | 'next-month' | 'prev-month'
}
```

## 本地化

默认语言为英语，如果您需要使用其他语言，请查看 [国际化](/zh-CN/guide/i18n)

注意，日期时间本地化（月份名称、一周的第一天等）也在国际化中配置。

## API

### 属性

| Name                         | Description                                                                                                                           | Type                                                                                                                                                           | Default                            |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| model-value / v-model        | 绑定值，如果是范围选择器，数组的长度应为2                                                        | ^[number] / ^[string] / ^[Date] / ^[array]`number[] \| string[] \| Date[]`                                                                                     | ''                                 |
| readonly                     | 是否只读                                                                                                       | ^[boolean]                                                                                                                                                     | false                              |
| disabled                     | 是否禁用                                                                                                        | ^[boolean]                                                                                                                                                     | false                              |
| size                         | 输入框尺寸                                                                                                                         | ^[enum]`'' \| 'large' \| 'default' \| 'small'`                                                                                                                 | —                                  |
| editable                     | 是否可编辑输入框                                                                                                         | ^[boolean]                                                                                                                                                     | true                               |
| clearable                    | 是否显示清除按钮                                                                                                          | ^[boolean]                                                                                                                                                     | true                               |
| placeholder                  | 非范围模式下的占位符                                                                                                         | ^[string]                                                                                                                                                      | ''                                 |
| start-placeholder            | 范围模式下开始日期的占位符                                                                                          | ^[string]                                                                                                                                                      | —                                  |
| end-placeholder              | 范围模式下结束日期的占位符                                                                                            | ^[string]                                                                                                                                                      | —                                  |
| type                         | 选择器的类型                                                                                                                    | ^[enum]`'year' \| 'years' \|'month' \| 'months' \| 'date' \| 'dates' \| 'datetime' \| 'week' \| 'datetimerange' \| 'daterange' \| 'monthrange' \| 'yearrange'` | date                               |
| format                       | 输入框中显示的值的格式                                                                                        | ^[string] see [date formats](#date-formats)                                                                                                                    | YYYY-MM-DD                         |
| popper-class                 | DatePicker 下拉框的自定义类名                                                                                           | ^[string]                                                                                                                                                      | —                                  |
| popper-style                 | DatePicker 下拉框的自定义样式                                                                                                | ^[string] / ^[object]                                                                                                                                          | —                                  |
| popper-options               | 自定义 popper 选项，详见 [popper.js](https://popper.js.org/docs/v2/)                                                      | ^[object]`Partial<PopperOptions>`                                                                                                                              | {}                                 |
| range-separator              | 范围选择器的分隔符                                                                                                                       | ^[string]                                                                                                                                                      | '-'                                |
| default-value                | 可选，日历的默认日期                                                                                                | ^[object]`Date \| [Date, Date]`                                                                                                                                | —                                  |
| default-time                 | 可选，选择日期范围时使用的时间值                                                                             | ^[object]`Date \| [Date, Date]`                                                                                                                                | —                                  |
| value-format                 | 可选，绑定值的格式。如果未指定，绑定值将是一个 Date 对象                                          | ^[string] see [date formats](#date-formats)                                                                                                                    | —                                  |
| id                           | 与原生 input 的 `id` 属性相同                                                                                                          | ^[string] / ^[array]`[string, string]`                                                                                                                         | —                                  |
| name                         | 与原生 input 的 `name` 属性相同                                                                                                        | ^[string] / ^[array]`[string, string]`                                                                                                                         | ''                                 |
| unlink-panels                | 取消范围选择器中两个日期面板的联动                                                                                                | ^[boolean]                                                                                                                                                     | false                              |
| prefix-icon                  | 自定义前缀图标组件。默认情况下，如果 `type` 的值是 `TimeLikeType`，值为 `Clock`，否则为 `Calendar`          | ^[string] / ^[object]`Component`                                                                                                                               | ''                                 |
| clear-icon                   | 自定义清除图标组件                                                                                                           | ^[string] / ^[object]`Component`                                                                                                                               | `CircleClose`                      |
| validate-event               | 是否触发表单验证                                                                                                    | ^[boolean]                                                                                                                                                     | true                               |
| disabled-date                | 判断日期是否禁用的函数，参数为该日期。应返回一个布尔值                                 | ^[Function]`(data: Date) => boolean`                                                                                                                           | —                                  |
| shortcuts                    | 设置快捷选项的对象数组                                                                                               | ^[array]`Array<{ text: string, value: Date \| Function }>`                                                                                                     | []                                 |
| cell-class-name              | 设置自定义类名                                                                                                                  | ^[Function]`(data: Date) => string`                                                                                                                            | —                                  |
| teleported                   | 是否将日期选择器下拉框传送到 body                                                                                | ^[boolean]                                                                                                                                                     | true                               |
| empty-values ^(2.7.0)        | 组件的空值，[参见 config-provider](./config-provider.md#empty-values-configurations)                                    | ^[array]                                                                                                                                                       | —                                  |
| value-on-clear ^(2.7.0)      | 清除时的返回值，[参见 config-provider](./config-provider.md#empty-values-configurations)                                           | ^[string] / ^[number] / ^[boolean] / ^[Function]                                                                                                               | —                                  |
| fallback-placements ^(2.8.4) | Tooltip 可能的位置列表 [popper.js](https://popper.js.org/docs/v2/modifiers/flip/#fallbackplacements)                  | ^[array]`Placement[]`                                                                                                                                          | ['bottom', 'top', 'right', 'left'] |
| placement ^(2.8.4)           | 下拉框的位置                                                                                                                  | `Placement`                                                                                                                                                    | bottom                             |
| show-footer ^(2.10.5)        | 是否显示底部栏                                                                                                                | ^[boolean]                                                                                                                                                     | true                               |
| show-confirm ^(2.11.0)       | 是否显示确认按钮                                                                                                    | ^[boolean]                                                                                                                                                     | true                               |
| show-week-number ^(2.10.3)   | 是否显示周数                                                                                                 | ^[boolean]                                                                                                                                                     | false                              |
| automatic-dropdown ^(2.11.4) | 该属性决定当输入框获得焦点时是否弹出日期选择器面板。（默认值将在 3.0 版本中设置为 false） | ^[boolean]                                                                                                                                                     | true                               |

### 事件

| Name            | Description                                                           | Type                                                                                      |
| --------------- | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| change          | 当用户确认值或点击外部时触发                | ^[Function]`(val: typeof v-model) => void`                                                |
| blur            | 当 Input 失去焦点时触发                                             | ^[Function]`(e: FocusEvent) => void`                                                      |
| focus           | 当 Input 获得焦点时触发                                           | ^[Function]`(e: FocusEvent) => void`                                                      |
| clear ^(2.7.7)  | 当点击清除按钮时触发                               | ^[Function]`() => void`                                                                   |
| calendar-change | 当日历选定日期更改时触发。仅适用于 `range` | ^[Function]`(val: [Date, null \| Date]) => void`                                          |
| panel-change    | 当点击导航按钮时触发。                            | ^[Function]`(date: Date \| [Date, Date], mode: 'month' \| 'year', view?: string) => void` |
| visible-change  | 当 DatePicker 的下拉菜单出现/消失时触发            | ^[Function]`(visibility: boolean) => void`                                                |

### 插槽

| Name                | Description                    |
| ------------------- | ------------------------------ |
| default             | 自定义单元格内容            |
| range-separator     | 自定义范围分隔符内容 |
| prev-month ^(2.8.0) | 上个月图标                |
| next-month ^(2.8.0) | 下个月图标                |
| prev-year ^(2.8.0)  | 上一年图标                 |
| next-year ^(2.8.0)  | 下一年图标                 |

### 暴露方法

| Name                  | Description                    | Type                    |
| --------------------- | ------------------------------ | ----------------------- |
| focus                 | 使 DatePicker 组件获得焦点 | ^[Function]`() => void` |
| blur ^(2.8.7)         | 使 DatePicker 组件失去焦点  | ^[Function]`() => void` |
| handleOpen ^(2.2.16)  | 打开 DatePicker 弹出层     | ^[Function]`() => void` |
| handleClose ^(2.2.16) | 关闭 DatePicker 弹出层    | ^[Function]`() => void` |

## 类型声明

<details>
  <summary>显示声明</summary>

```ts
import type { Options as PopperOptions } from '@popperjs/core'

type TimeLikeType = 'datetime' | 'datetimerange'

type Placement =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'left-start'
  | 'left-end'
  | 'right'
  | 'right-start'
  | 'right-end'
```

</details>
