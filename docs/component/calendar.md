

# Calendar 日历

显示日期。

## 基础

设置 `value` 以指定当前显示的月份。如果未指定 `value`，则显示当前月份。`value` 支持双向绑定。

<preview path="../examples/calendar/basic.vue"></preview>

## 控制器类型 ^(2.13.1)

您可以设置日历头部的控制器类型。当设置为 `select` 时，您可以使用 `formatter` 来自定义 `label`。

<preview path="../examples/calendar/controller-type.vue"></preview>

## 自定义内容

通过设置名为 `date-cell` 的 `scoped-slot` 来自定义日历单元格中显示的内容。在 `scoped-slot` 中，您可以获取日期（当前单元格的日期）、数据（包括 type、isSelected、day 属性）。详情请参考下方的 API 文档。

<preview path="../examples/calendar/customize.vue"></preview>

## 范围

设置 `range` 属性来指定日历的显示范围。开始时间必须是星期一，结束时间必须是星期日，时间跨度不能超过两个月。

<preview path="../examples/calendar/range.vue"></preview>

## 自定义头部

<preview path="../examples/calendar/header.vue"></preview>

## 本地化

默认语言环境是英语，如果您需要使用其他语言，请查看 [国际化](/en-US/guide/i18n)

注意，日期时间语言环境（月份名称、一周的第一天等）也在本地化中配置。

## API

### Attributes

| Name                      | Description                                                                                                                                                    | Type                                                                      | Default |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ------- |
| model-value / v-model     | 绑定值                                                                                                                                                        | ^[Date]                                                                   | —       |
| range                     | 时间范围，包括开始时间和结束时间。开始时间必须是一周的开始日，结束时间必须是一周的结束日，时间跨度不能超过两个月。                                   | ^[array]`[Date, Date]`                                                    | —       |
| controller-type ^(2.13.1) | 日历头部的控制器类型                                                                                                                                           | ^[enum]`'button' \| 'select'`                                             | button  |
| formatter ^(2.13.1)       | 当 `controller-type` 为 'select' 时格式化标签                                                                                                                  | ^[Function]`(value: number, type: 'year' \| 'month') => string \| number` | —       |

### Slots

| Name      | Description                                                                                                                                                                                                                                               | Type                                                                                                                         |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| date-cell | `type` 表示日期属于哪个月份，可选值为 prev-month、current-month、next-month；`isSelected` 表示日期是否被选中；`day` 是格式化后的日期，格式为 `YYYY-MM-DD`；`date` 是单元格所代表的日期 | ^[object]`{ data: { type: 'prev-month' \| 'current-month' \| 'next-month', isSelected: boolean, day: string, date: Date } }` |
| header    | 日历头部的内容                                                                                                                                                                                                                            | ^[object]`{ date: string }`                                                                                                  |

### Exposes

| Name                        | Description                                                            | Type                                                                                          |
| --------------------------- | ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| selectedDay                 | 当前选中的日期                                                | ^[object]`ComputedRef<Dayjs \| undefined>`                                                    |
| pickDay                     | 选择特定日期                                                 | ^[Function]`(day: dayjs.Dayjs) => void`                                                       |
| selectDate                  | 选择日期                                                            | ^[Function]`(type: CalendarDateType) => void`                                                 |
| calculateValidatedDateRange | 根据开始和结束日期计算有效的日期范围 | ^[Function]`(startDayjs: dayjs.Dayjs, endDayjs: dayjs.Dayjs) => [dayjs.Dayjs, dayjs.Dayjs][]` |

## 类型声明

<details>
  <summary>显示声明</summary>

```ts
type CalendarDateType =
  | 'prev-month'
  | 'next-month'
  | 'prev-year'
  | 'next-year'
  | 'today'
```

</details>
