

# Cascader 级联选择器

如果选项具有清晰的层级结构，可以使用级联选择器来查看和选择它们。

## 基础用法

展开子选项有两种方式。

将 `options` 属性赋值为选项数组即可渲染级联选择器。`props.expandTrigger` 属性定义了如何展开子选项。

<preview path="../examples/cascader/basic.vue"></preview>

## 禁用选项

通过在选项对象中设置 `disabled` 字段来禁用选项。

在此示例中，`options` 数组的第一项有一个 `disabled: true` 字段，因此它被禁用。默认情况下，级联选择器会检查每个选项对象中的 `disabled` 字段；如果您使用其他字段名来指示选项是否被禁用，可以在 `props.disabled` 属性中指定（详情请参阅下方的 API 表）。当然，字段名 `value`、`label` 和 `children` 也可以以相同方式自定义。

<preview path="../examples/cascader/option-disabling.vue"></preview>

## 可清除

为 `y-cascader` 设置 `clearable` 属性，当选中并悬停时会出现清除图标

<preview path="../examples/cascader/clearable.vue"></preview>

## 自定义清除图标 ^(2.11.0)

您可以通过设置 `clear-icon` 属性来自定义清除图标

<preview path="../examples/cascader/clear-icon.vue"></preview>

## 仅显示最后一级

输入框可以只显示最后一级，而不是所有级别。

`show-all-levels` 属性定义是否显示所有级别。如果为 `false`，则只显示最后一级。

<preview path="../examples/cascader/last-level.vue"></preview>

## 多选

在标签中添加 `:props="props"` 并设置数据 `props = { multiple: true }` 以使用多选。

Do:

```vue
<template>
  <y-cascader :props="props" />
</template>

<script lang="ts" setup>
const props = { multiple: true }
</script>
```

Don't do:

```vue
<template>
  <!--  Object literal binging here is invalid syntax for cascader  -->
  <y-cascader :props="{ multiple: true }" />
</template>
```

When using multiple selection, all selected tags will display by default. You can set `collapse-tags = true` to fold selected tags. You can set `max-collapse-tags` to show max tags number, default 1. You can check them when mouse hover collapse text by using `collapse-tags-tooltip` attribute.

<preview path="../examples/cascader/multiple-selection.vue"></preview>

## 选择任意级别的选项

在单选模式下，只能选中叶子节点；在多选模式下，选中父节点会导致叶子节点最终被选中。启用此功能后，可以使父节点和子节点解除关联，您可以选择任何级别的选项。

设置 `props.checkStrictly = true` 使节点的选中状态不影响其父节点和子节点，然后您可以选择任何级别的选项。

<preview path="../examples/cascader/any-level.vue"></preview>

## 动态加载

当选中节点时动态加载其子节点。

设置 `lazy = true` 以使用动态加载，并且必须通过 `lazyload` 指定如何加载数据源。`lazyload` 有两个参数，第一个参数 `node` 是当前点击的节点，第二个参数 `resolve` 是一个回调，表示加载完成，必须调用。为了更准确地显示节点状态，可以添加 `leaf` 字段（可以通过 `props.leaf` 修改）来指示它是否是叶子节点。否则，它将通过是否有任何子节点来推断。

<preview path="../examples/cascader/dynamic-loading.vue"></preview>

## 可过滤

使用关键词搜索并选择选项。

向 `y-cascader` 添加 `filterable` 可以启用筛选。级联选择器将匹配标签或父级标签（根据 `show-all-levels`）包含输入关键词的节点。当然，您可以通过 `filter-method` 自定义搜索逻辑，它接受一个函数，第一个参数是 `node`，第二个是 `keyword`，需要返回一个布尔值表示是否匹配。

<preview path="../examples/cascader/filterable.vue"></preview>

## 自定义选项内容

您可以自定义级联选择器节点的内容。

您可以通过 `scoped slot` 自定义级联选择器节点的内容。在作用域中，您可以访问 `node` 和 `data`，分别代表当前节点的节点对象和节点数据。

<preview path="../examples/cascader/custom-content.vue"></preview>

## 自定义建议项 ^(2.9.5)

您可以通过 `suggestion-item` 插槽自定义筛选建议项。在作用域中，您可以访问 `item`，代表建议项。

<preview path="../examples/cascader/custom-suggestion-item.vue"></preview>

## 级联选择器面板

`CascaderPanel` 是 `Cascader` 的核心组件，具有单选、多选、动态加载等各种功能。

就像 `y-cascader` 一样，您可以通过 `options` 设置备选选项，并通过 `props` 启用其他功能，详情请参阅下方的 API 表。

<preview path="../examples/cascader/panel.vue"></preview>

## 自定义标签 ^(2.10.3)

您可以自定义标签。

将自定义标签插入到 `y-cascader` 的插槽中。`collapse-tags`、`collapse-tags-tooltip`、`max-collapse-tags` 将不起作用。

<preview path="../examples/cascader/custom-tag.vue"></preview>

## 显示选中策略 ^(2.10.5)

控制多选模式下如何显示选中的值。

在多选模式下，您可以使用 `show-checked-strategy` 来控制如何显示选中的值。默认策略是 `child`，它显示所有选中的子节点。`parent` 策略仅在所有子节点都被选中时显示父节点。

<preview path="../examples/cascader/show-checked-strategy.vue"></preview>

## 点击选中节点 ^(2.10.5)

仅在使用 `multiple` 或 `checkStrictly` 属性时。

您可以添加 `checkOnClickNode` 以便除了前缀图标外还可以点击节点。\
使用 `showPrefix` 切换前缀的可见性。
:::tip 添加 `checkOnClickLeaf` 以仅选中叶子节点（最后一个子节点），默认启用。
:::

<preview path="../examples/cascader/check-on-click-node.vue"></preview>

## 自定义头部和页脚 ^(2.10.5)

您可以使用插槽自定义下拉菜单的头部和页脚。

使用插槽自定义内容。

<preview path="../examples/cascader/custom-header-footer.vue"></preview>

## Cascader API

### Cascader Attributes

| Name                                       | Description                                                                                                                                                                      | Type                                                                                                                                                                        | Default      |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| model-value / v-model                      | 绑定值                                                                                                                                                                    | ^[string] / ^[number] /^[array]`string[] \| number[] \| any`                                                                                                                | —            |
| options                                    | 选项数据，`value` 和 `label` 的键可以通过 `CascaderProps` 自定义。                                                                                         | ^[array]`CascaderOption[]`                                                                                                                                                  | —            |
| [props](#cascaderprops)                    | 配置选项，请参阅下方的 `CascaderProps` 表。                                                                                                                  | ^[object]`CascaderProps`                                                                                                                                                    | —            |
| size                                       | 输入框尺寸                                                                                                                                                                    | ^[enum]`'large' \| 'default' \| 'small'`                                                                                                                                    | —            |
| placeholder                                | 输入框占位符                                                                                                                                                             | ^[string]                                                                                                                                                                   | —            |
| disabled                                   | 是否禁用级联选择器                                                                                                                                                     | ^[boolean]                                                                                                                                                                  | —            |
| clearable                                  | 是否可以清除选中的值                                                                                                                                            | ^[boolean]                                                                                                                                                                  | —            |
| clear-icon ^(2.11.0)                       | 自定义清除图标组件                                                                                                                                                      | ^[string] / ^[object]`Component`                                                                                                                                            | CircleClose  |
| show-all-levels                            | 是否在输入框中显示选中值的所有级别                                                                                                                 | ^[boolean]                                                                                                                                                                  | true         |
| collapse-tags                              | 是否在多选模式下折叠标签                                                                                                                              | ^[boolean]                                                                                                                                                                  | —            |
| collapse-tags-tooltip                      | 当鼠标悬停在折叠标签文本上时是否显示所有选中的标签。要使用此功能，`collapse-tags` 必须为 true                                                                 | ^[boolean]                                                                                                                                                                  | false        |
| max-collapse-tags-tooltip-height ^(2.10.2) | 折叠标签工具提示的最大高度。                                                                                                                                             | ^[string] / ^[number]                                                                                                                                                       | —            |
| separator                                  | 选项标签分隔符                                                                                                                                                           | ^[string]                                                                                                                                                                   | ' / '        |
| filterable                                 | 是否可以搜索选项                                                                                                                                              | ^[boolean]                                                                                                                                                                  | —            |
| filter-method                              | 自定义搜索逻辑，第一个参数是 `node`，第二个是 `keyword`，需要返回一个布尔值表示是否匹配。                                      | ^[Function]`(node: CascaderNode, keyword: string) => boolean`                                                                                                               | —            |
| debounce                                   | 输入筛选关键词时的防抖延迟，单位为毫秒                                                                                                                       | ^[number]                                                                                                                                                                   | 300          |
| before-filter                              | 筛选前的钩子函数，参数为要筛选的值。如果返回 `false` 或返回一个 `Promise` 然后被拒绝，筛选将被中止 | ^[Function]`(value: string) => boolean`                                                                                                                                     | —            |
| popper-class                               | 级联选择器下拉菜单和标签工具提示的自定义类名                                                                                                                      | ^[string]                                                                                                                                                                   | ''           |
| popper-style                               | 级联选择器下拉菜单和标签工具提示的自定义样式                                                                                                                           | ^[string] / ^[object]                                                                                                                                                       | —            |
| teleported                                 | 级联选择器弹出层是否被传送                                                                                                                                             | ^[boolean]                                                                                                                                                                  | true         |
| effect ^(2.10.5)                           | 工具提示主题，内置主题：`dark` / `light`                                                                                                                                  | ^[enum]`'dark' \| 'light'` / ^[string]                                                                                                                                      | light        |
| tag-type                                   | 标签类型                                                                                                                                                                         | ^[enum]`'success' \| 'info' \| 'warning' \| 'danger'`                                                                                                                       | info         |
| tag-effect ^(2.7.8)                        | 标签效果                                                                                                                                                                       | ^[enum]`'light' \| 'dark' \| 'plain'`                                                                                                                                       | light        |
| validate-event                             | 是否触发表单验证                                                                                                                                               | ^[boolean]                                                                                                                                                                  | true         |
| max-collapse-tags ^(2.3.10)                | 要显示的最大标签数量。要使用此功能，`collapse-tags` 必须为 true                                                                                                       | ^[number]                                                                                                                                                                   | 1            |
| empty-values ^(2.7.0)                      | 组件的空值，[请参阅 config-provider](./config-provider.md#empty-values-configurations)                                                                               | ^[array]                                                                                                                                                                    | —            |
| value-on-clear ^(2.7.0)                    | 清除时的返回值，[请参阅 config-provider](./config-provider.md#empty-values-configurations)                                                                                      | ^[string] / ^[number] / ^[boolean] / ^[Function]                                                                                                                            | —            |
| persistent ^(2.7.8)                        | 当下拉菜单不活动且 `persistent` 为 `false` 时，下拉菜单将被销毁                                                                                                | ^[boolean]                                                                                                                                                                  | true         |
| fallback-placements ^(2.8.1)               | 工具提示的可能位置列表 [popper.js](https://popper.js.org/docs/v2/modifiers/flip/#fallbackplacements)                                                             | ^[array]`Placement[]`                                                                                                                                                       | —            |
| placement ^(2.8.1)                         | 下拉菜单的位置                                                                                                                                                             | ^[enum]`'top' \| 'top-start' \| 'top-end' \| 'bottom' \| 'bottom-start' \| 'bottom-end' \| 'left' \| 'left-start' \| 'left-end' \| 'right' \| 'right-start' \| 'right-end'` | bottom-start |
| popper-append-to-body ^(deprecated)        | 是否将弹出菜单附加到 body。如果弹出菜单位置不正确，您可以尝试将此属性设置为 false                                                      | ^[boolean]                                                                                                                                                                  | true         |
| show-checked-strategy ^(2.10.5)            | 多选模式下显示选中节点的策略。当您希望整洁时使用 `parent`。当每个项目都很重要时使用 `child`                             | ^[enum]`'parent' \| 'child'`                                                                                                                                                | child        |

### Cascader Events

| 名称           | 描述                                                   | 类型                                                        |
| -------------- | ------------------------------------------------------------- | ----------------------------------------------------------- |
| change         | 当绑定值改变时触发                       | ^[Function]`(value: CascaderValue) => void`                 |
| expand-change  | 当展开选项改变时触发                           | ^[Function]`(value: CascaderValue) => void`                 |
| blur           | 当级联选择器失去焦点时触发                                  | ^[Function]`(event: FocusEvent) => void`                    |
| focus          | 当级联选择器获得焦点时触发                                | ^[Function]`(event: FocusEvent) => void`                    |
| clear ^(2.7.7) | 在可清除的选择器中点击清除图标时触发 | ^[Function]`() => void`                                     |
| visible-change | 当下拉菜单出现/消失时触发                 | ^[Function]`(value: boolean) => void`                       |
| remove-tag     | 在多选模式下移除标签时触发           | ^[Function]`(value: CascaderNode['valueByOption']) => void` |

### Cascader Slots

| 名称                     | 描述                                                                                    | 类型                                                      |
| ------------------------ | ---------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| default                  | 级联选择器节点的自定义内容，分别是当前节点对象和节点数据。 | ^[object]`{ node: any, data: any }`                       |
| empty                    | 没有匹配选项时的内容。                                                      | —                                                         |
| prefix ^(2.9.4)          | 作为输入框前缀的内容                                                                        | —                                                         |
| suggestion-item ^(2.9.5) | 搜索时建议项的自定义内容                                              | ^[object]`{ item: CascaderNode }`                         |
| tag ^(2.10.3)            | 自定义标签样式                                                                              | ^[object]`{ data: Tag[], deleteTag: (tag: Tag) => void }` |
| header ^(2.10.5)         | 下拉菜单顶部的内容                                                             | —                                                         |
| footer ^(2.10.5)         | 下拉菜单底部的内容                                                          | —                                                         |

### Cascader Exposes

| 名称                          | 描述                                                                                                       | 类型                                                            |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| getCheckedNodes               | 获取当前选中节点的数组，(leafOnly) 是否仅返回叶子选中节点，默认为 `false` | ^[Function]`(leafOnly: boolean) => CascaderNode[] \| undefined` |
| cascaderPanelRef              | 级联选择器面板引用                                                                                                | ^[object]`ComputedRef<any>`                                     |
| togglePopperVisible ^(2.2.31) | 切换弹出层的可见状态                                                                                 | ^[Function]`(visible?: boolean) => void`                        |
| contentRef                    | 级联选择器内容引用                                                                                              | ^[object]`ComputedRef<any>`                                     |
| presentText ^(2.8.4)          | 选中的内容文本                                                                                             | ^[object]`ComputedRef<string>`                                  |
| focus ^(2.11.8)               | 使输入元素获得焦点                                                                                           | ^[Function]`() => void`                                         |
| blur ^(2.11.8)                | 使输入元素失去焦点                                                                                            | ^[Function]`() => void`                                         |

## CascaderPanel API

### CascaderPanel Attributes

| 名称                    | 描述                                                                              | 类型                                                      | 默认值 |
| ----------------------- | ---------------------------------------------------------------------------------------- | --------------------------------------------------------- | ------- |
| model-value / v-model   | 绑定值                                                                            | ^[string]/^[number]/^[array]`string[] \| number[] \| any` | —       |
| options                 | 选项数据，`value` 和 `label` 的键可以通过 `CascaderProps` 自定义。 | ^[array]`CascaderOption[]`                                | —       |
| [props](#cascaderprops) | 配置选项，请参阅下方的 `CascaderProps` 表。                          | ^[object]`CascaderProps`                                  | —       |

### CascaderPanel Events

| 名称              | 描述                                                             | 类型                                                     |
| ----------------- | ----------------------------------------------------------------------- | -------------------------------------------------------- |
| change            | 当绑定值改变时触发                                 | ^[Function]`(value: CascaderValue \| undefined) => void` |
| update:modelValue | 当绑定值改变时触发                                 | ^[Function]`(value: CascaderValue \| undefined) => void` |
| expand-change     | 当展开选项改变时触发                                     | ^[Function]`(value: CascaderNodePathValue) => void`      |
| close             | 关闭面板事件，提供给级联选择器以移除面板判断。 | ^[Function]`() => void`                                  |

### CascaderPanel Slots

| 名称           | 描述                                                                                    | 类型                                |
| -------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------- |
| default        | 级联选择器节点的自定义内容，分别是当前节点对象和节点数据。 | ^[object]`{ node: any, data: any }` |
| empty ^(2.8.3) | 没有数据时面板的内容。                                                | —                                   |

### CascaderPanel Exposes

| 名称              | 描述                                                                                                       | 类型                                                            |
| ----------------- | ----------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| getCheckedNodes   | 获取当前选中节点的数组，(leafOnly) 是否仅返回叶子选中节点，默认为 `false` | ^[Function]`(leafOnly: boolean) => CascaderNode[] \| undefined` |
| clearCheckedNodes | 清除选中的节点                                                                                               | ^[Function]`() => void`                                         |

## CascaderProps

| 属性                  | 描述                                                                                                                     | 类型                                                                    | 默认值  |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | -------- |
| expandTrigger              | 展开选项的触发模式                                                                                               | ^[enum]`'click' \| 'hover'`                                             | click    |
| multiple                   | 是否启用多选                                                                                           | ^[boolean]                                                              | false    |
| checkStrictly              | 节点的选中状态是否不影响其父节点和子节点                                                          | ^[boolean]                                                              | false    |
| emitPath                   | 当选中节点改变时，是否发出节点路径数组，如果为 false，则仅发出节点的值。                      | ^[boolean]                                                              | true     |
| lazy                       | 是否动态加载子节点，与 `lazyload` 属性一起使用                                                              | ^[boolean]                                                              | false    |
| lazyLoad                   | 加载子节点数据的方法，仅在 `lazy` 为 true 时有效。reject 参数在 ^(2.11.5) 版本后支持。 | ^[Function]`(node: Node, resolve: Resolve, reject: () => void) => void` | —        |
| value                      | 指定节点对象的哪个键用作节点的值                                                                    | ^[string]                                                               | value    |
| label                      | 指定节点对象的哪个键用作节点的标签                                                                    | ^[string]                                                               | label    |
| children                   | 指定节点对象的哪个键用作节点的子节点                                                                 | ^[string]                                                               | children |
| disabled                   | 指定节点对象的哪个键用作节点的禁用状态                                                                 | ^[string]                                                               | disabled |
| leaf                       | 指定节点对象的哪个键用作节点的叶子字段                                                               | ^[string]                                                               | leaf     |
| hoverThreshold             | 展开选项的悬停阈值                                                                                            | ^[number]                                                               | 500      |
| checkOnClickNode ^(2.10.5) | 点击节点时是否选中或取消选中节点                                                                      | ^[boolean]                                                              | false    |
| checkOnClickLeaf ^(2.10.5) | 点击叶子节点（最后一个子节点）时是否选中或取消选中节点。                                                    | ^[boolean]                                                              | true     |
| showPrefix ^(2.10.5)       | 是否显示单选框或复选框前缀                                                                                    | ^[boolean]                                                              | true     |

## Type Declarations

<details>
  <summary>Show declarations</summary>

```ts
type CascaderNodeValue = string | number
type CascaderNodePathValue = CascaderNodeValue[]
type CascaderValue =
  | CascaderNodeValue
  | CascaderNodePathValue
  | (CascaderNodeValue | CascaderNodePathValue)[]

type Resolve = (data: any) => void

type ExpandTrigger = 'click' | 'hover'

type LazyLoad = (node: Node, resolve: Resolve, reject: () => void) => void

type isDisabled = (data: CascaderOption, node: Node) => boolean

type isLeaf = (data: CascaderOption, node: Node) => boolean

interface CascaderOption extends Record<string, unknown> {
  label?: string
  value?: CascaderNodeValue
  children?: CascaderOption[]
  disabled?: boolean
  leaf?: boolean
}

interface CascaderProps {
  expandTrigger?: ExpandTrigger
  multiple?: boolean
  checkStrictly?: boolean
  emitPath?: boolean
  lazy?: boolean
  lazyLoad?: LazyLoad
  value?: string
  label?: string
  children?: string
  disabled?: string | isDisabled
  leaf?: string | isLeaf
  hoverThreshold?: number
}

class Node {
  readonly uid: number
  readonly level: number
  readonly value: CascaderNodeValue
  readonly label: string
  readonly pathNodes: Node[]
  readonly pathValues: CascaderNodePathValue
  readonly pathLabels: string[]

  childrenData: ChildrenData
  children: Node[]
  text: string
  loaded: boolean
  /**
   * Is it checked
   *
   * @default false
   */
  checked: boolean
  /**
   * Used to indicate the intermediate state of unchecked and fully checked child nodes
   *
   * @default false
   */
  indeterminate: boolean
  /**
   * Loading Status
   *
   * @default false
   */
  loading: boolean

  // getter
  isDisabled: boolean
  isLeaf: boolean
  valueByOption: CascaderNodeValue | CascaderNodePathValue

  // method
  appendChild(childData: CascaderOption): Node
  calcText(allLevels: boolean, separator: string): string
  broadcast(): void
  emit(): void
  onParentCheck(checked: boolean): void
  onChildCheck(): void
  setCheckState(checked: boolean): void
  doCheck(checked: boolean): void
}

Node as CascaderNode
```

</details>
