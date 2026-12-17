

# 时间选择器

用于时间输入的时间选择器。

## 任意时间选择

可以选择任意时间。

默认情况下，您可以通过鼠标滚轮选择时间，或者当设置了 `arrow-control` 属性时使用控制箭头。

<preview path="../examples/time-picker/basic.vue"></preview>

## 限制时间范围

您也可以限制时间范围。

通过指定 `disabledHours`、`disabledMinutes` 和 `disabledSeconds` 来限制时间范围。

<preview path="../examples/time-picker/basic-range.vue"></preview>

## 任意时间范围

可以选择任意时间范围。

我们可以通过添加 `is-range` 属性来选择时间范围。同时，范围模式也支持 `arrow-control`。

<preview path="../examples/time-picker/range.vue"></preview>

## API

### 属性

| 名称                         | 描述                                                                                                          | 类型                                                                                            | 默认值                            |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ---------------------------------- |
| model-value / v-model        | 绑定值，如果是数组，长度应为 2                                                             | ^[number] / ^[string] / ^[object]`Date \| [Date, Date] \| [number, number] \| [string, string]` | ''                                 |
| readonly                     | 时间选择器是否只读                                                                                      | ^[boolean]                                                                                      | false                              |
| disabled                     | 时间选择器是否禁用                                                                                       | ^[boolean]                                                                                      | false                              |
| editable                     | 输入框是否可编辑                                                                                        | ^[boolean]                                                                                      | true                               |
| clearable                    | 是否显示清除按钮                                                                                         | ^[boolean]                                                                                      | true                               |
| size                         | 输入框尺寸                                                                                                        | ^[enum]`'large' \| 'default' \| 'small'`                                                        | —                                  |
| placeholder                  | 非范围模式下的占位符                                                                                        | ^[string]                                                                                       | ''                                 |
| start-placeholder            | 范围模式下开始时间的占位符                                                                         | ^[string]                                                                                       | —                                  |
| end-placeholder              | 范围模式下结束时间的占位符                                                                           | ^[string]                                                                                       | —                                  |
| is-range                     | 是否选择时间范围                                                                                         | ^[boolean]                                                                                      | false                              |
| arrow-control                | 是否使用箭头按钮选择时间                                                                             | ^[boolean]                                                                                      | false                              |
| popper-class                 | 时间选择器下拉框的自定义类名                                                                          | ^[string]                                                                                       | ''                                 |
| popper-style                 | 时间选择器下拉框的自定义样式                                                                               | ^[string] / ^[object]                                                                           | —                                  |
| popper-options               | 自定义 popper 选项，详见 [popper.js](https://popper.js.org/docs/v2/)                                     | ^[object]`Partial<PopperOptions>`                                                               | {}                                 |
| fallback-placements ^(2.8.4) | 工具提示的可能位置列表 [popper.js](https://popper.js.org/docs/v2/modifiers/flip/#fallbackplacements) | ^[array]`Placement[]`                                                                           | ['bottom', 'top', 'right', 'left'] |
| placement ^(2.8.4)           | 下拉框位置                                                                                                 | `Placement`                                                                                     | bottom                             |
| range-separator              | 范围分隔符                                                                                                      | ^[string]                                                                                       | '-'                                |
| format                       | 输入框中显示值的格式                                                                       | ^[string] 参见 [日期格式](./date-picker.md#date-formats)                                     | —                                  |
| default-value                | 可选的日历默认日期                                                                               | ^[Date] / ^[array]`[Date, Date]`                                                                | —                                  |
| value-format                 | 可选的绑定值格式。如果未指定，绑定值将是 Date 对象                         | ^[string] 参见 [日期格式](./date-picker.md#date-formats)                                     | —                                  |
| id                           | 同原生输入的 `id`                                                                                         | ^[string] / ^[array]`[string, string]`                                                          | —                                  |
| name                         | 同原生输入的 `name`                                                                                       | ^[string]                                                                                       | ''                                 |
| aria-label ^(a11y) ^(2.7.2)  | 同原生输入的 `aria-label`                                                                                 | ^[string]                                                                                       | —                                  |
| prefix-icon                  | 自定义前缀图标组件                                                                                         | ^[string] / ^[Component]                                                                        | Clock                              |
| clear-icon                   | 自定义清除图标组件                                                                                          | ^[string] / ^[Component]                                                                        | CircleClose                        |
| disabled-hours               | 指定不可选的小时数组                                                                | ^[Function]`(role: string, comparingDate?: Dayjs) => number[]`                                  | —                                  |
| disabled-minutes             | 指定不可选的分钟数组                                                              | ^[Function]`(hour: number, role: string, comparingDate?: Dayjs) => number[]`                    | —                                  |
| disabled-seconds             | 指定不可选的秒数数组                                                              | ^[Function]`(hour: number, minute: number, role: string, comparingDate?: Dayjs) => number[]`    | —                                  |
| teleported                   | 时间选择器下拉框是否传送到 body                                                               | ^[boolean]                                                                                      | true                               |
| tabindex                     | 输入框的 tabindex                                                                                                       | ^[string] / ^[number]                                                                           | 0                                  |
| empty-values ^(2.7.0)        | 组件的空值，[参见 config-provider](./config-provider.md#empty-values-configurations)                   | ^[array]                                                                                        | —                                  |
| value-on-clear ^(2.7.0)      | 清除返回值，[参见 config-provider](./config-provider.md#empty-values-configurations)                          | ^[string] / ^[number] / ^[boolean] / ^[Function]                                                | —                                  |
| label ^(a11y) ^(已弃用)  | 同原生输入的 `aria-label`                                                                                 | ^[string]                                                                                       | —                                  |

### 事件

| 名称           | 描述                                                       | 类型                                                                                                         |
| -------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| change         | 用户确认值时触发                             | ^[Function]`(val: number \| string \| Date \| [number, number] \| [string, string] \| [Date, Date]) => void` |
| blur           | 输入框失去焦点时触发                                         | ^[Function]`(e: FocusEvent) => void`                                                                         |
| focus          | 输入框获得焦点时触发                                       | ^[Function]`(e: FocusEvent) => void`                                                                         |
| clear ^(2.7.7) | 在可清除的时间选择器中点击清除图标时触发 | ^[Function]`() => void`                                                                                      |
| visible-change | 时间选择器下拉框出现/消失时触发        | ^[Function]`(visibility: boolean) => void`                                                                   |

### 暴露方法

| 名称                  | 描述                    | 类型                    |
| --------------------- | ------------------------------ | ----------------------- |
| focus                 | 聚焦时间选择器组件 | ^[Function]`() => void` |
| blur                  | 失焦时间选择器组件  | ^[Function]`() => void` |
| handleOpen ^(2.2.16)  | 打开时间选择器弹出框     | ^[Function]`() => void` |
| handleClose ^(2.2.16) | 关闭时间选择器弹出框    | ^[Function]`() => void` |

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
