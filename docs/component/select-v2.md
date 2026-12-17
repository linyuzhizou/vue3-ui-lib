

# 虚拟化选择器

:::tip

此组件仍处于测试阶段，如果您发现任何错误或问题，请在 [GitHub](https://github.com/element-plus/element-plus/issues) 上报告以便我们修复。

:::

## 背景

在某些使用场景中，单个选择器可能最终会加载数万行数据。将如此大量的数据渲染到 DOM 中可能会给浏览器带来负担，从而导致性能问题。为了提供更好的用户体验和开发者体验，我们决定添加此组件。

## 基本用法

最简单的选择器

<preview path="../examples/select-v2/basic-usage.vue"></preview>

## 多选

带有标签的基本多选选择器

<preview path="../examples/select-v2/multiple.vue"></preview>

## 尺寸

添加 `size` 属性来改变 Select-V2 的尺寸。除了默认尺寸外，还有两个其他选项：`large`、`small`。

<preview path="../examples/select-v2/size.vue"></preview>

## 当选中项过多时隐藏额外标签

您可以使用 `collapse-tags` 属性将标签折叠为文本。您可以使用 `collapse-tags-tooltip` 属性在鼠标悬停折叠文本时查看它们。

<preview path="../examples/select-v2/hide-extra-tags.vue"></preview>

## 可筛选的多选

当选项过多时，您可以使用 `filterable` 选项启用筛选功能以找到所需的选项

<preview path="../examples/select-v2/filterable.vue"></preview>

## 禁用选择器和选项

您可以选择禁用选择器本身或选项。

<preview path="../examples/select-v2/disabled.vue"></preview>

## 选项分组

只要数据满足模式，我们就可以按需对选项进行分组。

<preview path="../examples/select-v2/grouping.vue"></preview>

## 可清空的选择器

我们可以一次性清除所有选中的选项，也适用于单选。

<preview path="../examples/select-v2/clearable.vue"></preview>

## 自定义选项渲染器

我们可以定义自己的模板来渲染弹出窗口中的选项。

<preview path="../examples/select-v2/customized-option.vue"></preview>

## 下拉框头部 ^(2.5.2)

您可以自定义下拉框的头部。

使用插槽自定义内容。

<preview path="../examples/select-v2/custom-header.vue"></preview>

## 下拉框底部 ^(2.5.2)

您可以自定义下拉框的底部。

使用插槽自定义内容。

<preview path="../examples/select-v2/custom-footer.vue"></preview>

## 创建选项

创建并选择未包含在选择选项中的新项目

通过使用 `allow-create` 属性，用户可以通过在输入框中键入来创建新项目。请注意，要使 `allow-create` 生效，`filterable` 必须为 `true`。此示例还演示了 `default-first-option`。当此属性设置为 `true` 时，您可以通过按回车键选择当前选项列表中的第一个选项，而无需使用鼠标或箭头键导航。

:::tip

使用 `allow-create` 时，最好设置 `:reserve-keyword="false"`

:::

<preview path="../examples/select-v2/allow-create.vue"></preview>

## 远程搜索

输入关键字并从服务器搜索数据。

将 `filterable` 和 `remote` 的值设置为 `true` 以启用远程搜索，并且您应该传递 `remote-method`。`remote-method` 是一个 `Function`，在输入值更改时调用，其参数是当前输入值。

<preview path="../examples/select-v2/remote-search.vue"></preview>

## 使用 value-key 属性

当 `options.value` 是对象时，您应该为值设置一个唯一的标识键名

::: tip

在 ^(2.4.0) 之前，`value-key` 既用作所选对象的唯一值，也用作 `options` 中值的别名。现在 `value-key` 仅用作所选对象的唯一值，options 中值的别名是 `props.value`。

:::

<preview path="../examples/select-v2/use-valueKey.vue"></preview>

## 自定义选项的别名 ^(2.4.2)

当您的 `options` 格式与默认格式不同时，您可以通过 `props` 属性自定义 `options` 的别名

<preview path="../examples/select-v2/props.vue"></preview>

## 自定义标签 ^(2.5.0)

您可以自定义标签。

将自定义标签插入到 `y-select` 的插槽中。`collapse-tags`、`collapse-tags-tooltip`、`max-collapse-tags` 将不起作用。

<preview path="../examples/select-v2/custom-tag.vue"></preview>

## 自定义加载状态 ^(2.5.2)

覆盖加载内容。

<preview path="../examples/select-v2/custom-loading.vue"></preview>

## 空值处理 ^(2.7.0)

如果您想支持空字符串，请将 `empty-values` 设置为 `[null, undefined]`。

如果您想将清除值更改为 `null`，请将 `value-on-clear` 设置为 `null`。

<preview path="../examples/select-v2/empty-values.vue"></preview>

## 自定义标签显示 ^(2.7.4)

您可以自定义标签显示。

<preview path="../examples/select-v2/custom-label.vue"></preview>

## 自定义宽度 ^(2.9.2)

下拉框的宽度默认基于 `label` 的值计算。如果您通过 `default slot` 自定义下拉框选项，很可能选项中显示的文本不等于 `label` 的值，导致计算错误。在这种情况下，您可以将 `fit-input-width` 属性设置为数字以固定其宽度。

<preview path="../examples/select-v2/custom-width.vue"></preview>

## API

### 属性

| 名称                                | 描述                                                                                                                                  | 类型                                                                                                                                                                        | 默认值                                        |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| model-value / v-model               | 绑定值                                                                                                                                | ^[string] / ^[number] / ^[boolean] / ^[object] / ^[array]                                                                                                                   | —                                              |
| options                             | 选项的数据，`value` 和 `label` 的键可以通过 `props` 自定义                                                                             | ^[array]                                                                                                                                                                    | —                                              |
| [props](#props) ^(2.4.2)            | 配置选项，详见下表                                                                                                                    | ^[object]                                                                                                                                                                   | —                                              |
| multiple                            | 是否多选                                                                                                                              | ^[boolean]                                                                                                                                                                  | false                                          |
| disabled                            | 是否禁用                                                                                                                              | ^[boolean]                                                                                                                                                                  | false                                          |
| value-key                           | 值的唯一标识键名，当值为对象时必需                                                                                                    | ^[string]                                                                                                                                                                   | value                                          |
| size                                | 组件尺寸                                                                                                                              | ^[enum]`'' \| 'large' \| 'default' \| 'small'`                                                                                                                              | ''                                             |
| clearable                           | 是否可清空                                                                                                                            | ^[boolean]                                                                                                                                                                  | false                                          |
| clear-icon                          | 自定义清空图标                                                                                                                        | ^[string] / ^[object]`Component`                                                                                                                                            | CircleClose                                    |
| collapse-tags                       | 多选时是否将标签折叠为文本                                                                                                            | ^[boolean]                                                                                                                                                                  | false                                          |
| multiple-limit                      | 多选时用户可选择的最大选项数。设置为 0 时不限制                                                                                        | ^[number]                                                                                                                                                                   | 0                                              |
| id                                  | 原生输入 id                                                                                                                           | ^[string]                                                                                                                                                                   | —                                              |
| name                                | 选择器输入的名称属性                                                                                                                  | ^[string]                                                                                                                                                                   | —                                              |
| effect                              | 工具提示主题，内置主题：`dark` / `light`                                                                                              | ^[enum]`'dark' \| 'light'` / ^[string]                                                                                                                                      | light                                          |
| autocomplete                        | 选择器输入的自动完成属性                                                                                                              | ^[string]                                                                                                                                                                   | off                                            |
| placeholder                         | 占位符                                                                                                                                | ^[string]                                                                                                                                                                   | 请选择                                        |
| filterable                          | 是否可筛选                                                                                                                            | ^[boolean]                                                                                                                                                                  | false                                          |
| allow-create                        | 是否允许创建新项目。要使用此功能，`filterable` 必须为 true                                                                            | ^[boolean]                                                                                                                                                                  | false                                          |
| filter-method                       | 自定义筛选方法，第一个参数是当前输入值。要使用此功能，`filterable` 必须为 true                                                         | ^[Function]`(query: string) => void`                                                                                                                                        | —                                              |
| loading                             | 是否正在从服务器加载数据                                                                                                              | ^[boolean]                                                                                                                                                                  | false                                          |
| loading-text                        | 从服务器加载数据时显示的文本，默认为"加载中"                                                                                          | ^[string]                                                                                                                                                                   | —                                              |
| reserve-keyword                     | 选择筛选后的选项后是否保留关键字                                                                                                      | ^[boolean]                                                                                                                                                                  | true                                           |
| default-first-option                | 按回车键时选择第一个匹配的选项。与 `filterable` 或 `remote` 一起使用                                                                   | ^[boolean]                                                                                                                                                                  | false                                          |
| no-match-text                       | 没有数据匹配筛选查询时显示的文本，您也可以使用 `empty` 插槽，默认为"无匹配数据"                                                       | ^[string]                                                                                                                                                                   | —                                              |
| no-data-text                        | 没有选项时显示的文本，您也可以使用 empty 插槽                                                                                         | ^[string]                                                                                                                                                                   | 无数据                                        |
| popper-class                        | 选择器下拉框和标签工具提示的自定义类名                                                                                                | ^[string] / ^[object]                                                                                                                                                       | ''                                             |
| popper-style ^(2.11.0)              | 选择器下拉框和标签工具提示的自定义样式                                                                                                | ^[string] / ^[object]                                                                                                                                                       | —                                              |
| teleported                          | 选择器下拉框是否被传送，如果为 `true`，它将被传送到 `append-to` 设置的位置                                                            | ^[boolean]                                                                                                                                                                  | true                                           |
| append-to ^(2.8.8)                  | 选择器下拉框附加到的元素                                                                                                              | ^[CSSSelector] / ^[HTMLElement]                                                                                                                                             | —                                              |
| persistent                          | 当选择器下拉框处于非活动状态且 `persistent` 为 `false` 时，选择器下拉框将被销毁                                                       | ^[boolean]                                                                                                                                                                  | true                                           |
| popper-options                      | [popper.js](https://popper.js.org/docs/v2/) 参数                                                                                       | ^[object]参考 [popper.js](https://popper.js.org/docs/v2/) 文档                                                                                                              | {}                                             |
| automatic-dropdown                  | 对于不可筛选的选择器，此属性决定当输入框获得焦点时选项菜单是否弹出                                                                    | ^[boolean]                                                                                                                                                                  | false                                          |
| fit-input-width ^(2.9.2)            | 下拉框的宽度是否与输入框相同，如果值为 `number`，则宽度固定                                                                           | ^[boolean] / ^[number]                                                                                                                                                      | true                                           |
| suffix-icon ^(2.9.8)                | 自定义后缀图标组件                                                                                                                    | ^[string] / ^[object]`Component`                                                                                                                                            | ArrowDown                                      |
| height                              | 下拉面板的高度，每个项目 34px                                                                                                         | ^[number]                                                                                                                                                                   | 274                                            |
| item-height                         | 下拉项的高度                                                                                                                          | ^[number]                                                                                                                                                                   | 34                                             |
| scrollbar-always-on                 | 控制滚动条是否始终显示                                                                                                                | ^[boolean]                                                                                                                                                                  | false                                          |
| remote                              | 是否从服务器搜索数据                                                                                                                  | ^[boolean]                                                                                                                                                                  | false                                          |
| debounce ^(2.11.7)                  | 远程搜索期间的防抖延迟，单位毫秒                                                                                                      | ^[number]                                                                                                                                                                   | 300                                            |
| remote-method                       | 输入值更改时调用的函数。其参数是当前输入值。要使用此功能，`filterable` 必须为 true                                                   | ^[Function]`(query: string) => void`                                                                                                                                        | —                                              |
| remote-show-suffix ^(2.11.9)        | 远程搜索方法中显示后缀图标                                                                                                            | ^[boolean]                                                                                                                                                                  | false                                          |
| validate-event                      | 是否触发表单验证                                                                                                                      | ^[boolean]                                                                                                                                                                  | true                                           |
| offset ^(2.8.8)                     | 下拉框的偏移量                                                                                                                        | ^[number]                                                                                                                                                                   | 12                                             |
| show-arrow ^(2.8.8)                 | 下拉框是否有箭头                                                                                                                      | ^[boolean]                                                                                                                                                                  | true                                           |
| placement                           | 下拉框的位置                                                                                                                          | ^[enum]`'top' \| 'top-start' \| 'top-end' \| 'bottom' \| 'bottom-start' \| 'bottom-end' \| 'left' \| 'left-start' \| 'left-end' \| 'right' \| 'right-start' \| 'right-end'` | bottom-start                                   |
| fallback-placements ^(2.5.6)        | 下拉框的可能位置列表 [popper.js](https://popper.js.org/docs/v2/modifiers/flip/#fallbackplacements)                                   | ^[array]`Placement[]`                                                                                                                                                       | ['bottom-start', 'top-start', 'right', 'left'] |
| collapse-tags-tooltip ^(2.3.0)      | 鼠标悬停折叠标签文本时是否显示所有选中的标签。要使用此功能，`collapse-tags` 必须为 true                                            | ^[boolean]                                                                                                                                                                  | false                                          |
| max-collapse-tags ^(2.3.0)          | 要显示的最大标签数。要使用此功能，`collapse-tags` 必须为 true                                                                         | ^[number]                                                                                                                                                                   | 1                                              |
| tag-type ^(2.5.0)                   | 标签类型                                                                                                                              | ^[enum]`'' \| 'success' \| 'info' \| 'warning' \| 'danger'`                                                                                                                 | info                                           |
| tag-effect ^(2.7.7)                 | 标签效果                                                                                                                              | ^[enum]`'' \| 'light' \| 'dark' \| 'plain'`                                                                                                                                 | light                                          |
| aria-label ^(a11y) ^(2.5.0)         | 与原生输入中的 `aria-label` 相同                                                                                                      | ^[string]                                                                                                                                                                   | —                                              |
| empty-values ^(2.7.0)               | 组件的空值，[参见 config-provider](./config-provider.md#empty-values-configurations)                                                 | ^[array]                                                                                                                                                                    | —                                              |
| value-on-clear ^(2.7.0)             | 清除返回值，[参见 config-provider](./config-provider.md#empty-values-configurations)                                                 | ^[string] / ^[number] / ^[boolean] / ^[Function]                                                                                                                            | —                                              |
| popper-append-to-body ^(已弃用)     | 是否将弹出菜单附加到 body。如果弹出菜单定位错误，您可以尝试将此属性设置为 false                                                     | ^[boolean]                                                                                                                                                                  | false                                          |
| tabindex ^(2.9.0)                   | 输入的 tabindex                                                                                                                       | ^[string] / ^[number]                                                                                                                                                       | —                                              |

### props

| 属性     | 描述                                     | 类型      | 默认值  |
| -------- | ---------------------------------------- | --------- | ------- |
| value    | 指定节点对象中哪个键作为节点的值         | ^[string] | value   |
| label    | 指定节点对象中哪个键作为节点的标签       | ^[string] | label   |
| options  | 指定节点对象中哪个键作为节点的子选项     | ^[string] | options |
| disabled | 指定节点对象中哪个键作为节点的禁用状态   | ^[string] | disabled |

### 事件

| 名称           | 描述                                                                     | 类型                                     |
| -------------- | ------------------------------------------------------------------------ | ---------------------------------------- |
| change         | 当选中的值改变时触发，参数是当前选中的值                                 | ^[Function]`(val: any) => void`          |
| visible-change | 当下拉框出现/消失时触发，当出现时参数为 true，消失时为 false              | ^[Function]`(visible: boolean) => void`  |
| remove-tag     | 在多选模式下移除标签时触发，参数是移除的标签值                           | ^[Function]`(tagValue: any) => void`     |
| clear          | 在可清空的选择器中点击清空图标时触发                                     | ^[Function]`() => void`                  |
| blur           | 输入框失去焦点时触发                                                     | ^[Function]`(event: FocusEvent) => void` |
| focus          | 输入框获得焦点时触发                                                     | ^[Function]`(event: FocusEvent) => void` |

### 插槽

| 名称             | 描述                                                                                      | 类型                                                                                                           |
| ---------------- | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| default          | 选项渲染器                                                                                | —                                                                                                              |
| header ^(2.5.2)  | 下拉框顶部的内容                                                                          | —                                                                                                              |
| footer ^(2.5.2)  | 下拉框底部的内容                                                                          | —                                                                                                              |
| empty            | 选项为空时的内容                                                                          | —                                                                                                              |
| prefix           | 输入框前缀内容                                                                            | —                                                                                                              |
| tag ^(2.5.0)     | 作为选择器标签的内容，`data`、`selectDisabled` 和 `deleteTag` 在 ^(2.10.3) 中引入        | ^[object]`{ data: Option[], selectDisabled: boolean, deleteTag: (event: MouseEvent, option: Option) => void }` |
| loading ^(2.5.2) | 作为选择器加载状态的内容                                                                  | —                                                                                                              |
| label ^(2.7.4)   | 作为选择器标签显示的内容。`index` 在 ^(2.11.2) 中引入                                   | ^[object]`{ index: number, label: string \| any, value: string \| any }`                                       |

### 暴露方法

| 名称                   | 描述                                     | 类型                                       |
| ---------------------- | ---------------------------------------- | ------------------------------------------ |
| focus                  | 聚焦输入框组件                           | ^[Function]`() => void`                    |
| blur                   | 失焦输入框组件，并隐藏下拉框             | ^[Function]`() => void`                    |
| selectedLabel ^(2.8.5) | 获取当前选中的标签                       | ^[object]`ComputedRef<string \| string[]>` |