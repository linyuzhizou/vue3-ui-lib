

# DatePickerPanel 日期选择面板 ^(beta)

`DatePickerPanel` 是 `DatePicker` 的核心组件。

## 日期输入

基本日期选择器，以"天"为单位。

<preview path="../examples/date-picker-panel/basic.vue"></preview>

## 边框

默认情况下，日期选择面板带有边框，但在某些情况下您可能不需要它。
例如，`DatePicker` 不会继承 `border` 属性。

<preview path="../examples/date-picker-panel/border.vue"></preview>

## 禁用状态

`disabled` 属性决定日期选择器是否完全禁用。

<preview path="../examples/date-picker-panel/disabled.vue"></preview>

## 类型

度量单位由 `type` 属性决定。

<preview path="../examples/date-picker-panel/all-types.vue"></preview>

## 本地化

默认语言为英语，如果您需要使用其他语言，请查看 [国际化](/zh-CN/guide/i18n)

注意，日期时间本地化（月份名称、一周的第一天等）也在国际化中配置。

## API

### 属性

| Name                  | Description                                                                                                                  | Type                                                                                                                                                           | Default    |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| model-value / v-model | 绑定值，如果是范围选择器，数组的长度应为2                                               | ^[number] / ^[string] / ^[Date] / ^[array]`number[] \| string[] \| Date[]`                                                                                     | ''         |
| border                | 是否带有边框                                                                                          | ^[boolean]                                                                                                                                                     | true       |
| disabled              | 是否禁用 DatePicker                                                                                               | ^[boolean]                                                                                                                                                     | false      |
| clearable             | 是否显示清除按钮                                                                                                 | ^[boolean]                                                                                                                                                     | true       |
| editable ^(2.13.0)    | 是否可编辑输入框                                                                                                | ^[boolean]                                                                                                                                                     | true       |
| type                  | 选择器的类型                                                                                                           | ^[enum]`'year' \| 'years' \|'month' \| 'months' \| 'date' \| 'dates' \| 'datetime' \| 'week' \| 'datetimerange' \| 'daterange' \| 'monthrange' \| 'yearrange'` | date       |
| default-value         | 可选，日历的默认日期                                                                                       | ^[object]`Date \| [Date, Date]`                                                                                                                                | —          |
| default-time          | 可选，选择日期范围时使用的时间值                                                                    | ^[object]`Date \| [Date, Date]`                                                                                                                                | —          |
| value-format          | 可选，绑定值的格式。如果未指定，绑定值将是一个 Date 对象                                 | ^[string]                                                                                                                                                      | —          |
| date-format           | 可选，输入框内部面板中显示的日期格式                                                                | ^[string] see [date formats](https://day.js.org/docs/en/display/format)                                                                                        | YYYY-MM-DD |
| time-format           | 可选，输入框内部面板中显示的时间格式                                                                | ^[string] see [date formats](https://day.js.org/docs/en/display/format)                                                                                        | HH:mm:ss   |
| unlink-panels         | 取消范围选择器中两个日期面板的联动                                                                                       | ^[boolean]                                                                                                                                                     | false      |
| disabled-date         | 一个函数，用于确定某个日期是否被禁用，该日期作为参数传入。应返回一个布尔值                        | ^[Function]`(data: Date) => boolean`                                                                                                                           | —          |
| shortcuts             | 设置快捷选项的对象数组                                                                                      | ^[array]`Array<{ text: string, value: Date \| Function }>`                                                                                                     | []         |
| cell-class-name       | 设置自定义 className                                                                                                         | ^[Function]`(data: Date) => string`                                                                                                                            | —          |
| show-footer           | 是否在日期选择器为 ^[enum]`'dates' \| 'months' \| 'years' \| 'datetime' \| 'datetimerange'` 时显示底部 | ^[boolean]                                                                                                                                                     | false      |
| show-confirm          | 是否显示确认按钮                                                                                           | ^[boolean]                                                                                                                                                     | false      |
| show-week-number      | 显示周数                                                                                        | ^[boolean]                                                                                                                                                     | false      |

### 事件

| Name            | Description                                                           | Type                                                                                      |
| --------------- | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| calendar-change | 当日历选中的日期改变时触发。仅适用于范围选择器 | ^[Function]`(val: [Date, null \| Date]) => void`                                          |
| panel-change    | 当导航按钮点击时触发。                            | ^[Function]`(date: Date \| [Date, Date], mode: 'month' \| 'year', view?: string) => void` |
| clear ^(2.13.1) | 当点击清除按钮时触发                               | ^[Function]`() => void`                                                                   |

### 插槽

| Name       | Description         |
| ---------- | ------------------- |
| default    | 自定义单元格内容 |
| prev-month | 上个月图标     |
| next-month | 下个月图标     |
| prev-year  | 上一年图标      |
| next-year  | 下一年图标      |
