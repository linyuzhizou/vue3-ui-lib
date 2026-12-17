

# 时间选择

用于时间输入的时间选择器。

可用时间范围为 00:00 到 23:59

## 固定时间选择器

提供固定的时间列表供用户选择。

使用 `y-time-select` 标签，然后使用 `start`、`end` 和 `step` 分配开始时间、结束时间和时间步长。

<preview path="../examples/time-select/basic.vue"></preview>

## 时间格式

使用 `format` 控制时间（小时和分钟）的格式。

请查看 [Day.js 格式列表](https://day.js.org/docs/en/display/format#list-of-all-available-formats) 了解所有可用格式。

:::warning

请注意大小写

:::

<preview path="../examples/time-select/time-formats.vue"></preview>

## 固定时间范围

如果首先选择了开始（结束）时间，则结束（开始）时间选项的状态将相应更改。

<preview path="../examples/time-select/time-range.vue"></preview>

## API

### 属性

| 名称                      | 描述                                                                                        | Type                                                                                             | 默认值     |
| ------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ----------- |
| model-value / v-model     | 绑定值                                                                                      | ^[string]                                                                                        | —           |
| disabled                  | 时间选择是否禁用                                                                     | ^[boolean]                                                                                       | false       |
| editable                  | 输入框是否可编辑                                                                      | ^[boolean]                                                                                       | true        |
| clearable                 | 是否显示清除按钮                                                                       | ^[boolean]                                                                                       | true        |
| include-end-time ^(2.9.3) | 是否在选项中包含 `end` 时间                                                               | ^[boolean]                                                                                       | false       |
| size                      | 输入框尺寸                                                                                      | ^[enum]`'large' \| 'default' \| 'small'`                                                         | default     |
| placeholder               | 非范围模式下的占位符                                                                      | ^[string]                                                                                        | —           |
| name                      | 同原生输入的 `name` 属性                                                                     | ^[string]                                                                                        | —           |
| effect                    | 工具提示主题，内置主题：`dark` / `light`                                                    | ^[string] / ^[enum]`'dark' \| 'light'`                                                           | light       |
| prefix-icon               | 自定义前缀图标组件                                                                       | ^[string] / ^[Component]                                                                         | Clock       |
| clear-icon                | 自定义清除图标组件                                                                        | ^[string] / ^[Component]                                                                         | CircleClose |
| start                     | 开始时间                                                                                         | ^[string]                                                                                        | 09:00       |
| end                       | 结束时间                                                                                           | ^[string]                                                                                        | 18:00       |
| step                      | 时间步长                                                                                          | ^[string]                                                                                        | 00:30       |
| min-time                  | 最小时间，此时间之前的任何时间将被禁用                                           | ^[string]                                                                                        | —           |
| max-time                  | 最大时间，此时间之后的任何时间将被禁用                                            | ^[string]                                                                                        | —           |
| format                    | 设置时间格式                                                                                 | ^[string] 参见 [格式](https://day.js.org/docs/en/display/format#list-of-all-available-formats) | HH:mm       |
| empty-values ^(2.7.0)     | 组件的空值，[参见 config-provider](./config-provider.md#empty-values-configurations) | ^[array]                                                                                         | —           |
| value-on-clear ^(2.7.0)   | 清除返回值，[参见 config-provider](./config-provider.md#empty-values-configurations)        | ^[string] / ^[number] / ^[boolean] / ^[Function]                                                 | —           |
| popper-class ^(2.11.4)    | 时间选择下拉框的自定义类名                                                        | ^[string]                                                                                        | ''          |
| popper-style ^(2.11.4)    | 时间选择下拉框的自定义样式                                                             | ^[string] / ^[object]                                                                            | —           |

### 事件

| 名称           | 描述                                                       | 类型                                     |
| -------------- | ----------------------------------------------------------------- | ---------------------------------------- |
| change         | 用户确认值时触发                             | ^[Function]`(value: string) => void`     |
| blur           | 输入框失去焦点时触发                                         | ^[Function]`(event: FocusEvent) => void` |
| focus          | 输入框获得焦点时触发                                       | ^[Function]`(event: FocusEvent) => void` |
| clear ^(2.7.7) | 在可清除的时间选择中点击清除图标时触发 | ^[Function]`() => void`                  |

### 暴露方法

| 方法 | 描述               | 类型                    |
| ------ | ------------------------- | ----------------------- |
| focus  | 聚焦输入框组件 | ^[Function]`() => void` |
| blur   | 失焦输入框组件  | ^[Function]`() => void` |