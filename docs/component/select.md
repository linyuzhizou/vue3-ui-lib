

# 选择器

当有大量选项时，使用下拉菜单显示并选择所需的选项。

:::tip

在 ^(2.5.0) 版本之后，`y-select` 的默认宽度改为 `100%`。当在内联表单中使用时，宽度会塌陷。为了正确显示宽度，您需要给 `y-select` 一个特定的宽度（例如：[示例](https://github.com/element-plus/element-plus/issues/15834#issuecomment-1936919229)）。

:::

## 基本用法

`v-model` 是当前选中的 `y-option` 的值。

<preview path="../examples/select/basic-usage.vue"></preview>

## 选项属性 ^(2.10.5)

基本 `y-option` 用法的快捷方式。您可以通过 `props` 属性自定义 `options` 的别名。

<preview path="../examples/select/options.vue"></preview>

## 禁用选项

将 `y-option` 中的 `disabled` 值设置为 `true` 可禁用此选项。

<preview path="../examples/select/disabled-option.vue"></preview>

## 禁用选择器

禁用整个组件。

设置 `y-select` 的 `disabled` 属性使其禁用。

<preview path="../examples/select/disabled.vue"></preview>

## 可清空

您可以使用清除图标清除选择器。

为 `y-select` 设置 `clearable` 属性，将出现清除图标。

<preview path="../examples/select/clearable.vue"></preview>

## 尺寸

添加 `size` 属性来改变选择器的尺寸。除了默认尺寸外，还有两个其他选项：`large`、`small`。

<preview path="../examples/select/size.vue"></preview>

## 基本多选

多选使用标签显示选中的选项。

为 `y-select` 设置 `multiple` 属性以启用多选模式。在这种情况下，`v-model` 的值将是选中选项的数组。默认情况下，选中的选项将显示为标签。您可以使用 `collapse-tags` 属性将它们折叠为文本。您可以使用 `collapse-tags-tooltip` 属性在鼠标悬停折叠文本时查看它们。

<preview path="../examples/select/multiple.vue"></preview>

## 自定义模板

您可以自定义选项的 HTML 模板。

将自定义的 HTML 模板插入到 `y-option` 的插槽中。

<preview path="../examples/select/custom-template.vue"></preview>

## 下拉框头部 ^(2.4.3)

您可以自定义下拉框的头部。

使用插槽自定义内容。

<preview path="../examples/select/custom-header.vue"></preview>

## 下拉框底部 ^(2.4.3)

您可以自定义下拉框的底部。

使用插槽自定义内容。

<preview path="../examples/select/custom-footer.vue"></preview>

## 分组

分组显示选项。

使用 `y-option-group` 对选项进行分组，其 `label` 属性代表组的名称。

<preview path="../examples/select/grouping.vue"></preview>

## 选项筛选

您可以筛选所需的选项。

为 `y-select` 添加 `filterable` 可启用筛选。默认情况下，选择器将查找所有 `label` 属性包含输入值的选项。如果您偏好其他筛选策略，可以传递 `filter-method`。`filter-method` 是一个 `Function`，在输入值更改时调用，其参数是当前输入值。

<preview path="../examples/select/filterable.vue"></preview>

## 远程搜索

输入关键字并从服务器搜索数据。

将 `filterable` 和 `remote` 的值设置为 `true` 以启用远程搜索，并且您应该传递 `remote-method`。`remote-method` 是一个 `Function`，在输入值更改时调用，其参数是当前输入值。请注意，如果 `y-option` 是使用 `v-for` 指令渲染的，您应该为 `y-option` 添加 `key` 属性。其值需要唯一，例如下面示例中的 `item.value`。

<preview path="../examples/select/remote-search.vue"></preview>

## 创建新项目

创建并选择未包含在选择选项中的新项目

通过使用 `allow-create` 属性，用户可以通过在输入框中键入来创建新项目。请注意，要使 `allow-create` 生效，`filterable` 必须为 `true`。此示例还演示了 `default-first-option`。当此属性设置为 `true` 时，您可以通过按回车键选择当前选项列表中的第一个选项，而无需使用鼠标或箭头键导航。

<preview path="../examples/select/allow-create.vue"></preview>

## 使用 value-key 属性

如果选择器的绑定值是一个对象，请确保将 `value-key` 分配为其唯一标识键名。

通过使用 `value-key` 属性，可以正确处理具有重复标签的数据。`label` 属性的值是重复的，但可以通过 `id` 识别选项。

<preview path="../examples/select/value-key.vue"></preview>

## 自定义标签 ^(2.5.0)

您可以自定义标签。

将自定义标签插入到 `y-select` 的插槽中。`collapse-tags`、`collapse-tags-tooltip`、`max-collapse-tags` 将不起作用。

<preview path="../examples/select/custom-tag.vue"></preview>

## 自定义加载状态 ^(2.5.2)

覆盖加载内容。

<preview path="../examples/select/custom-loading.vue"></preview>

## 空值处理 ^(2.7.0)

如果您想支持空字符串，请将 `empty-values` 设置为 `[null, undefined]`。

如果您想将清除值更改为 `null`，请将 `value-on-clear` 设置为 `null`。

<preview path="../examples/select/empty-values.vue"></preview>

## 自定义标签显示 ^(2.7.4)

您可以自定义标签显示。

<preview path="../examples/select/custom-label.vue"></preview>

## 选择器 API

### 选择器属性

| 名称                            | 描述                                                                                                                              | 类型                                                                                                                                                                        | 默认值                                        |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| model-value / v-model           | 绑定值                                                                                                                            | ^[string] / ^[number] / ^[boolean] / ^[object] / ^[array]                                                                                                                   | —                                              |
| multiple                        | 是否启用多选                                                                                                     | ^[boolean]                                                                                                                                                                  | false                                          |
| options ^(2.10.5)               | 选项的数据，`value` 和 `label` 和 `disabled` 的键可以通过 `props` 自定义                                           | ^[array]`Array<{[key: string]: any}>`                                                                                                                                       | —                                              |
| [props](#props) ^(2.10.5)       | 配置选项                                                                                                                    | ^[object]                                                                                                                                                                   | —                                              |
| disabled                        | 选择器是否禁用                                                                                                               | ^[boolean]                                                                                                                                                                  | false                                          |
| value-key                       | 值的唯一标识键名，当值为对象时必需                                                                     | ^[string]                                                                                                                                                                   | value                                          |
| size                            | 输入框尺寸                                                                                                                            | ^[enum]`'' \| 'large' \| 'default' \| 'small'`                                                                                                                              | —                                              |
| clearable                       | 选择器是否可清空                                                                                                            | ^[boolean]                                                                                                                                                                  | false                                          |
| collapse-tags                   | 多选时是否将标签折叠为文本                                                                               | ^[boolean]                                                                                                                                                                  | false                                          |
| collapse-tags-tooltip ^(2.3.0)  | 鼠标悬停折叠标签文本时是否显示所有选中的标签。要使用此功能，`collapse-tags` 必须为 true                         | ^[boolean]                                                                                                                                                                  | false                                          |
| multiple-limit                  | 当 `multiple` 为 `true` 时，用户可选择的最大选项数。设置为 0 时不限制                                              | ^[number]                                                                                                                                                                   | 0                                              |
| id                              | 原生输入 id                                                                                                                    | ^[string]                                                                                                                                                                   | —                                              |
| name                            | 选择器输入的 name 属性                                                                                                       | ^[string]                                                                                                                                                                   | —                                              |
| effect                          | 工具提示主题，内置主题：`dark` / `light`                                                                                          | ^[enum]`'dark' \| 'light'` / ^[string]                                                                                                                                      | light                                          |
| autocomplete                    | 选择器输入的 autocomplete 属性                                                                                               | ^[string]                                                                                                                                                                   | off                                            |
| placeholder                     | 占位符，默认为'请选择'                                                                                                         | ^[string]                                                                                                                                                                   | —                                              |
| filterable                      | 选择器是否可筛选                                                                                                             | ^[boolean]                                                                                                                                                                  | false                                          |
| allow-create                    | 是否允许创建新项目。要使用此功能，`filterable` 必须为 true                                                            | ^[boolean]                                                                                                                                                                  | false                                          |
| filter-method                   | 自定义筛选方法，第一个参数是当前输入值。要使用此功能，`filterable` 必须为 true                             | ^[Function]`(query: string) => void`                                                                                                                                        | —                                              |
| remote                          | 是否从服务器加载选项                                                                                                   | ^[boolean]                                                                                                                                                                  | false                                          |
| debounce ^(2.11.7)              | 远程搜索期间的防抖延迟，单位毫秒                                                                                     | ^[number]                                                                                                                                                                   | 300                                            |
| remote-method                   | 输入值更改时调用的函数。其参数是当前输入值。要使用此功能，`filterable` 必须为 true | ^[Function]`(query: string) => void`                                                                                                                                        | —                                              |
| remote-show-suffix              | 远程搜索方法中显示后缀图标                                                                                                 | ^[boolean]                                                                                                                                                                  | false                                          |
| loading                         | 选择器是否正在从服务器加载数据                                                                                               | ^[boolean]                                                                                                                                                                  | false                                          |
| loading-text                    | 从服务器加载数据时显示的文本，默认为'加载中'                                                                      | ^[string]                                                                                                                                                                   | —                                              |
| no-match-text                   | 没有数据匹配筛选查询时显示的文本，您也可以使用 `empty` 插槽，默认为'无匹配数据'                    | ^[string]                                                                                                                                                                   | —                                              |
| no-data-text                    | 没有选项时显示的文本，您也可以使用 `empty` 插槽，默认为'无数据'                                             | ^[string]                                                                                                                                                                   | —                                              |
| popper-class                    | 选择器下拉框和标签工具提示的自定义类名                                                                                | ^[string]                                                                                                                                                                   | ''                                             |
| popper-style ^(2.11.0)          | 选择器下拉框和标签工具提示的自定义样式                                                                                     | ^[string] / ^[object]                                                                                                                                                       | —                                              |
| reserve-keyword                 | 当 `multiple` 和 `filterable` 为 true 时，选择选项后是否保留当前关键字                                   | ^[boolean]                                                                                                                                                                  | true                                           |
| default-first-option            | 按回车键时选择第一个匹配的选项。与 `filterable` 或 `remote` 一起使用                                                             | ^[boolean]                                                                                                                                                                  | false                                          |
| teleported                      | 选择器下拉框是否被传送，如果为 `true`，它将被传送到 `append-to` 设置的位置                                         | ^[boolean]                                                                                                                                                                  | true                                           |
| append-to ^(2.8.4)              | 选择器下拉框附加到的元素                                                                                             | ^[CSSSelector] / ^[HTMLElement]                                                                                                                                             | —                                              |
| persistent                      | 当选择器下拉框处于非活动状态且 `persistent` 为 `false` 时，选择器下拉框将被销毁                                          | ^[boolean]                                                                                                                                                                  | true                                           |
| automatic-dropdown              | 对于不可筛选的选择器，此属性决定当输入框获得焦点时选项菜单是否弹出                                        | ^[boolean]                                                                                                                                                                  | false                                          |
| clear-icon                      | 自定义清除图标组件                                                                                                              | ^[string] / ^[object]`Component`                                                                                                                                            | CircleClose                                    |
| fit-input-width                 | 下拉框的宽度是否与输入框相同                                                                               | ^[boolean]                                                                                                                                                                  | false                                          |
| suffix-icon                     | 自定义后缀图标组件                                                                                                             | ^[string] / ^[object]`Component`                                                                                                                                            | ArrowDown                                      |
| tag-type                        | 标签类型                                                                                                                                 | ^[enum]`'' \| 'success' \| 'info' \| 'warning' \| 'danger'`                                                                                                                 | info                                           |
| tag-effect ^(2.7.7)             | 标签效果                                                                                                                               | ^[enum]`'' \| 'light' \| 'dark' \| 'plain'`                                                                                                                                 | light                                          |
| validate-event                  | 是否触发表单验证                                                                                                       | ^[boolean]                                                                                                                                                                  | true                                           |
| offset ^(2.8.8)                 | 下拉框的偏移量                                                                                                                   | ^[number]                                                                                                                                                                   | 12                                             |
| show-arrow ^(2.8.8)             | 下拉框是否有箭头                                                                                                        | ^[boolean]                                                                                                                                                                  | true                                           |
| placement ^(2.2.17)             | 下拉框的位置                                                                                                                     | ^[enum]`'top' \| 'top-start' \| 'top-end' \| 'bottom' \| 'bottom-start' \| 'bottom-end' \| 'left' \| 'left-start' \| 'left-end' \| 'right' \| 'right-start' \| 'right-end'` | bottom-start                                   |
| fallback-placements ^(2.5.6)    | 下拉框的可能位置列表 [popper.js](https://popper.js.org/docs/v2/modifiers/flip/#fallbackplacements)                    | ^[array]`Placement[]`                                                                                                                                                       | ['bottom-start', 'top-start', 'right', 'left'] |
| max-collapse-tags ^(2.3.0)      | 要显示的最大标签数。要使用此功能，`collapse-tags` 必须为 true                                                               | ^[number]                                                                                                                                                                   | 1                                              |
| popper-options                  | [popper.js](https://popper.js.org/docs/v2/) 参数                                                                                   | ^[object]参考 [popper.js](https://popper.js.org/docs/v2/) 文档                                                                                                           | {}                                             |
| aria-label ^(a11y)              | 同原生输入中的 `aria-label`                                                                                                     | ^[string]                                                                                                                                                                   | —                                              |
| empty-values ^(2.7.0)           | 组件的空值，[参见 config-provider](./config-provider.md#empty-values-configurations)                                       | ^[array]                                                                                                                                                                    | —                                              |
| value-on-clear ^(2.7.0)         | 清除返回值，[参见 config-provider](./config-provider.md#empty-values-configurations)                                              | ^[string] / ^[number] / ^[boolean] / ^[Function]                                                                                                                            | —                                              |
| suffix-transition ^(已弃用) | 下拉框出现/消失时图标的动画                                                                                          | ^[boolean]                                                                                                                                                                  | true                                           |
| tabindex ^(2.9.0)               | 输入的 tabindex                                                                                                                       | ^[string] / ^[number]                                                                                                                                                       | —                                              |

:::warning

`suffix-transition` 已**弃用**，并**将在** ^(2.4.0) 中移除，请使用覆盖样式方案。

:::

### props

| 属性         | 描述                                                     | 类型      | 默认值  |
| ----------------- | --------------------------------------------------------------- | --------- | -------- |
| value             | 指定节点对象中哪个键作为节点的值    | ^[string] | value    |
| label             | 指定节点对象中哪个键作为节点的标签    | ^[string] | label    |
| options ^(2.11.0) | 指定节点对象中哪个键作为节点的子选项 | ^[string] | options  |
| disabled          | 指定节点对象中哪个键作为节点的禁用 | ^[string] | disabled |

### 选择器事件

| 名称                  | 描述                                                   | 类型                                                                |
| --------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------- |
| change                | 当选中的值改变时触发                      | ^[Function]`(value: any) => void`                                   |
| visible-change        | 当下拉框出现/消失时触发                 | ^[Function]`(visible: boolean) => void`                             |
| remove-tag            | 在多选模式下移除标签时触发               | ^[Function]`(tagValue: any) => void`                                |
| clear                 | 在可清空的选择器中点击清除图标时触发 | ^[Function]`() => void`                                             |
| blur                  | 输入框失去焦点时触发                                     | ^[Function]`(event: FocusEvent) => void`                            |
| focus                 | 输入框获得焦点时触发                                   | ^[Function]`(event: FocusEvent) => void`                            |
| popup-scroll ^(2.9.4) | 当下拉框滚动时触发                                | ^[Function]`(data:{scrollTop: number, scrollLeft: number}) => void` |

### 选择器插槽

| 名称             | 描述                                                                                     | 子标签                                                                                                               |
| ---------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| default          | 选项组件列表                                                                           | Option Group / Option                                                                                                 |
| header ^(2.4.3)  | 下拉框顶部的内容                                                              | —                                                                                                                     |
| footer ^(2.4.3)  | 下拉框底部的内容                                                           | —                                                                                                                     |
| prefix           | 作为选择器前缀的内容                                                                        | —                                                                                                                     |
| empty            | 没有选项时的内容                                                                | —                                                                                                                     |
| tag ^(2.5.0)     | 作为选择器标签的内容，子标签 `data`、`selectDisabled` 和 `deleteTag` 在 ^(2.10.3) 中引入 | ^[object]`{ data: OptionBasic[], selectDisabled: boolean, deleteTag: (event: MouseEvent, tag: OptionBasic) => void }` |
| loading ^(2.5.2) | 作为选择器加载状态的内容                                                                       | —                                                                                                                     |
| label ^(2.7.4)   | 作为选择器标签显示的内容。`index` 在 ^(2.11.2) 中引入                                        | ^[object]`{ index: number, label: string \| any, value: string \| any }`                                              |

### 选择器暴露方法

| 名称                   | 描述                                     | 类型                                       |
| ---------------------- | ----------------------------------------------- | ------------------------------------------ |
| focus                  | 聚焦输入框组件                       | ^[Function]`() => void`                    |
| blur                   | 失焦输入框组件，并隐藏下拉框 | ^[Function]`() => void`                    |
| selectedLabel ^(2.8.5) | 获取当前选中的标签                | ^[object]`ComputedRef<string \| string[]>` |

## 选项组 API

### 选项组属性

| 名称     | 描述                                  | 类型       | 默认值 |
| -------- | -------------------------------------------- | ---------- | ------- |
| label    | 组的名称                            | ^[string]  | —       |
| disabled | 是否禁用此组中的所有选项 | ^[boolean] | false   |

### 选项组插槽

| 名称    | 描述               | 子标签 |
| ------- | ------------------------- | ------- |
| default | 自定义默认内容 | Option  |

## 选项 API

### 选项属性

| 名称     | 描述                                 | 类型                                           | 默认值 |
| -------- | ------------------------------------------- | ---------------------------------------------- | ------- |
| value    | 选项的值                             | ^[string] / ^[number] / ^[boolean] / ^[object] | —       |
| label    | 选项的标签，如果省略则与 `value` 相同 | ^[string] / ^[number]                          | —       |
| disabled | 选项是否禁用                  | ^[boolean]                                     | false   |

### 选项插槽

| 名称    | 描述               |
| ------- | ------------------------- |
| default | 自定义默认内容 |