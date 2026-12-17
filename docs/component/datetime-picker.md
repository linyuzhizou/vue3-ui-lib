

# DateTimePicker 日期时间选择器

在一个选择器中同时选择日期和时间。

:::tip

DateTimePicker 派生自 DatePicker 和 TimePicker。有关属性的更详细说明，您可以参考 DatePicker 和 TimePicker。

:::

## 日期和时间

您可以通过将 `type` 设置为 `datetime` 在一个选择器中同时选择日期和时间。使用快捷方式的方法与日期选择器相同。

<preview path="../examples/datetime-picker/date-and-time.vue"></preview>

## 日期时间格式

使用 `format` 控制输入框中显示文本的格式。使用 `value-format` 控制绑定值的格式。

默认情况下，组件接受和发出一个 `Date` 对象。

查看 Day.js 所有可用格式的列表 [这里](https://day.js.org/docs/en/display/format#list-of-all-available-formats)。

:::warning

注意大小写

:::

<preview path="../examples/datetime-picker/date-and-time-formats.vue"></preview>

## 下拉面板中的日期和时间格式

使用 `date-format` 和 `time-format` 控制下拉面板输入框中显示文本的格式。

<preview path="../examples/datetime-picker/date-and-time-formats-panel.vue"></preview>

## 日期和时间范围

您可以通过将 `type` 设置为 `datetimerange` 选择日期和时间范围。

<preview path="../examples/datetime-picker/date-and-time-range.vue"></preview>

## 开始日期和结束日期的默认时间值

当在类型为 `datetimerange` 的日期面板上选择日期范围时，`00:00:00` 将用作开始和结束日期的默认时间值。我们可以使用 `default-time` 属性控制它。`default-time` 接受最多两个 Date 对象的数组。第一项控制开始日期的时间值，第二项控制结束日期的时间值。

<preview path="../examples/datetime-picker/default-time.vue"></preview>

## 自定义图标 ^(2.8.0)

可以通过插槽使用自定义图标。

<preview path="../examples/datetime-picker/custom-icon.vue"></preview>

## API

### 属性

| Name                         | Description                                                                                                          | Type                                                                                           | Default                            |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------- |
| model-value / v-model        | 绑定值，如果是范围选择器，数组的长度应为2                                       | ^[number] / ^[string] / ^[Date] / ^[array]`number[] \| string[] \| Date[]`                     | ''                                 |
| readonly                     | DatePicker 是否为只读                                                                                      | ^[boolean]                                                                                     | false                              |
| disabled                     | 是否禁用 DatePicker                                                                                       | ^[boolean]                                                                                     | false                              |
| editable                     | 输入框是否可编辑                                                                                        | ^[boolean]                                                                                     | true                               |
| clearable                    | 是否显示清除按钮                                                                                         | ^[boolean]                                                                                     | true                               |
| size                         | 输入框大小                                                                                                        | ^[enum]`'large' \| 'default' \| 'small'`                                                       | default                            |
| placeholder                  | 非范围模式下的占位符                                                                                        | ^[string]                                                                                      | —                                  |
| start-placeholder            | 范围模式下开始日期的占位符                                                                         | ^[string]                                                                                      | —                                  |
| end-placeholder              | 范围模式下结束日期的占位符                                                                           | ^[string]                                                                                      | —                                  |
| arrow-control                | 是否使用箭头按钮选择时间                                                                             | ^[boolean]                                                                                     | false                              |
| type                         | 选择器的类型                                                                                                   | ^[enum]`'year' \| 'month' \| 'date' \| 'datetime' \| 'week' \| 'datetimerange' \| 'daterange'` | date                               |
| format                       | 输入框中显示值的格式                                                                       | ^[string] see [date formats](./date-picker.md#date-formats)                                    | YYYY-MM-DD HH:mm:ss                |
| popper-class                 | DateTimePicker 下拉菜单的自定义类名                                                                      | ^[string]                                                                                      | —                                  |
| popper-style                 | DateTimePicker 下拉菜单的自定义样式                                                                           | ^[string] / ^[object]                                                                          | —                                  |
| popper-options               | 自定义 popper 选项，详见 [popper.js](https://popper.js.org/docs/v2/)                                     | ^[object]`Partial<PopperOptions>`                                                              | {}                                 |
| fallback-placements ^(2.8.4) | Tooltip 可能位置的列表 [popper.js](https://popper.js.org/docs/v2/modifiers/flip/#fallbackplacements) | ^[array]`Placement[]`                                                                          | ['bottom', 'top', 'right', 'left'] |
| placement ^(2.8.4)           | 下拉菜单位置                                                                                                 | `Placement`                                                                                    | bottom                             |
| range-separator              | 范围分隔符                                                                                                      | ^[string]                                                                                      | '-'                                |
| default-value                | 可选，日历的默认日期                                                                               | ^[object]`Date \| [Date, Date]`                                                                | —                                  |
| default-time                 | 选择日期后的默认时间值。如果未指定，将使用时间 `00:00:00`                           | ^[object]`Date \| [Date, Date]`                                                                | —                                  |
| value-format                 | 可选，绑定值的格式。如果未指定，绑定值将是一个 Date 对象                         | ^[string] see [date formats](https://day.js.org/docs/en/display/format)                        | —                                  |
| date-format ^(2.4.0)         | 可选，输入框内部面板中显示的日期格式                                                        | ^[string] see [date formats](https://day.js.org/docs/en/display/format)                        | YYYY-MM-DD                         |
| time-format ^(2.4.0)         | 可选，输入框内部面板中显示的时间格式                                                        | ^[string] see [date formats](https://day.js.org/docs/en/display/format)                        | HH:mm:ss                           |
| id                           | 与原生输入框中的 `id` 相同                                                                                         | ^[string] / ^[array]`[string, string]`                                                         | —                                  |
| name                         | 与原生输入框中的 `name` 相同                                                                                       | ^[string]                                                                                      | —                                  |
| unlink-panels                | 取消范围选择器中两个日期面板的联动                                                                               | ^[boolean]                                                                                     | false                              |
| prefix-icon                  | 自定义前缀图标组件                                                                                         | ^[string] / `Component`                                                                        | Date                               |
| clear-icon                   | 自定义清除图标组件                                                                                          | ^[string] / `Component`                                                                        | CircleClose                        |
| shortcuts                    | 用于设置快捷选项的对象数组                                                                              | ^[array]`Array<{ text: string, value: Date \| Function }>`                                     | —                                  |
| disabled-date                | 一个确定日期是否被禁用的函数，该日期作为其参数。应返回布尔值                | ^[Function]`(data: Date) => boolean`                                                           | —                                  |
| disabled-hours               | 指定不能选择的小时数组                                                                | ^[Function]`(role: string, comparingDate?: Dayjs) => number[]`                                 | —                                  |
| disabled-minutes             | 指定不能选择的分钟数组                                                              | ^[Function]`(hour: number, role: string, comparingDate?: Dayjs) => number[]`                   | —                                  |
| disabled-seconds             | 指定不能选择的秒数组                                                              | ^[Function]`(hour: number, minute: number, role: string, comparingDate?: Dayjs) => number[]`   | —                                  |
| cell-class-name              | 设置自定义类名                                                                                                 | ^[Function]`(data: Date) => string`                                                            | —                                  |
| teleported                   | datetime-picker 下拉菜单是否传送到 body                                                           | ^[boolean]                                                                                     | true                               |
| empty-values ^(2.7.0)        | 组件的空值，[参见 config-provider](./config-provider.md#empty-values-configurations)                   | ^[array]                                                                                       | —                                  |
| value-on-clear ^(2.7.0)      | 清除返回值，[参见 config-provider](./config-provider.md#empty-values-configurations)                          | ^[string] / ^[number] / ^[boolean] / ^[Function]                                               | —                                  |
| show-now ^(2.8.7)            | 是否显示"此刻"按钮                                                                                       | ^[boolean]                                                                                     | true                               |
| show-footer ^(2.10.5)        | 当日期选择器为 ^[enum]`'datetime' \| 'datetimerange'` 时是否显示页脚                           | ^[boolean]                                                                                     | true                               |
| show-confirm ^(2.11.0)       | 是否显示确认按钮                                                                                   | ^[boolean]                                                                                     | true                               |
| show-week-number ^(2.10.3)   | 在周旁边显示周数                                                                                | `boolean`                                                                                      | false                              |

### 事件

| Name            | Description                                                           | Parameters                                                                                |
| --------------- | --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| change          | 当用户确认值或点击外部时触发                | ^[Function]`(val: typeof v-model) => void`                                                |
| blur            | 当 Input 失去焦点时触发                                             | ^[Function]`(e: FocusEvent) => void`                                                      |
| focus           | 当 Input 获得焦点时触发                                           | ^[Function]`(e: FocusEvent) => void`                                                      |
| clear ^(2.7.7)  | 当点击清除按钮时触发                               | ^[Function]`() => void`                                                                   |
| calendar-change | 当日历选定日期更改时触发。仅适用于 `range` | ^[Function]`(val: [Date, null \| Date]) => void`                                          |
| panel-change    | 当点击导航按钮时触发。                            | ^[Function]`(date: Date \| [Date, Date], mode: 'month' \| 'year', view?: string) => void` |
| visible-change  | 当 DateTimePicker 的下拉菜单出现/消失时触发        | ^[Function]`(visibility: boolean) => void`                                                |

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

| Method        | Description                    | Type                    |
| ------------- | ------------------------------ | ----------------------- |
| focus         | 使 DatePicker 组件获得焦点 | ^[Function]`() => void` |
| blur ^(2.8.7) | 使 DatePicker 组件失去焦点  | ^[Function]`() => void` |

## 类型声明

<details>
  <summary>显示声明</summary>

```ts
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
