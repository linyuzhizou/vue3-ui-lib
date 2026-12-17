

# 虚拟化表格 ^(beta)

随着 Web 开发的演进，表格组件一直是我们 Web 应用中最受欢迎的组件，尤其是在仪表盘和数据分析中。对于 [表格 V1](./table.md)，即使只有 1000 条数据记录，使用起来也会非常烦人，因为性能较差。

使用虚拟化表格，您可以瞬间渲染大量数据。

:::tip

该组件**仍处于测试阶段**，使用风险自负。如果您发现任何错误或问题，请在 [GitHub](https://github.com/element-plus/element-plus/issues) 上报告以便我们修复。此外，本文档中未提及一些 API，其中一些尚未完全开发，这就是为什么这里没有提到它们。

**即使**虚拟化表格效率很高，但当数据负载过大时，您的**网络**和**内存大小**可能成为应用的瓶颈。因此请记住，虚拟化表格绝不是万能的终极解决方案，考虑对数据进行分页、添加筛选器等。

:::

## 基本用法

让我们通过渲染一个包含 10 列和 1000 行的基本示例来演示虚拟化表格的性能。

<preview path="../examples/table-v2/basic.vue"></preview>

## 自动调整器

当您不想手动将 `width` 和 `height` 属性传递给表格时，可以将表格组件包装在 AutoResizer 中。
这将自动为您更新宽度和高度。

调整浏览器大小以查看其工作原理。

:::tip

确保 `AutoResizer` 的父节点**具有固定高度**，因为其默认高度值设置为 100%。
或者，您可以通过将 `style` 属性传递给 `AutoResizer` 来定义它。

:::

<preview path="../examples/table-v2/auto-resizer.vue"></preview>

## 自定义单元格渲染器{#customize-cell-renderer}

当然，您可以根据需要渲染表格单元格。这里有一个如何自定义单元格的简单示例。

<preview path="../examples/table-v2/cell-templating.vue"></preview>

## 带选择的表格

使用自定义单元格渲染器为表格启用选择功能。

<preview path="../examples/table-v2/selection.vue"></preview>

## 内联编辑

正如我们在上面选择示例中演示的那样，您可以使用相同的方法启用内联编辑。

<preview path="../examples/table-v2/inline-editing.vue"></preview>

## 带状态的表格

您可以高亮表格内容以区分"成功、信息、警告、危险"和其他状态。

要自定义行的外观，请使用 `row-class-name` 属性。例如，每第 10 行使用 `bg-blue-200` 类高亮，每第 5 行使用 `bg-red-100` 类。

<preview path="../examples/table-v2/row-class.vue"></preview>

## 带固定行的表格

您可以使某些行固定在表格顶部，这可以通过使用 `fixed-data` 属性轻松实现。

您可以根据滚动事件动态设置固定行，如本示例所示。

<preview path="../examples/table-v2/sticky-rows.vue"></preview>

## 带固定列的表格

如果出于某种原因需要将列固定在左侧或右侧，可以通过向表格添加特殊属性来实现。

您可以将列的 `fixed` 属性设置为 `true`（代表 `FixedDir.LEFT`）或 `FixedDir.LEFT` 或 `FixedDir.RIGHT`

<preview path="../examples/table-v2/fixed-columns.vue"></preview>

## 分组表头

通过自定义表头渲染器，您可以对表头进行分组，如本示例所示。

:::tip

在这种情况下，我们使用了 `JSX` 功能，但 playground 不支持。您可以在本地环境或在线 IDE（如 `codesandbox`）中尝试。

建议您使用 JSX 编写表格组件，因为它包含 VNode 操作。

:::

<preview path="../examples/table-v2/grouping-header.vue"></preview>

## 筛选

虚拟化表格提供自定义表头渲染器用于创建自定义表头。我们可以利用这些来渲染筛选器。

<preview path="../examples/table-v2/filter.vue"></preview>

## 可排序

您可以使用排序状态对表格进行排序。

<preview path="../examples/table-v2/sort.vue"></preview>

## 受控排序

您可以根据需要定义多个可排序列。请记住，如果定义多个可排序列，UI
可能会让用户感到困惑，因为不清楚当前正在对哪一列进行排序。

<preview path="../examples/table-v2/controlled-sort.vue"></preview>

## 交叉悬停

在处理大型列表时，很容易丢失当前访问的行和列。在这种情况下，使用此功能会非常有帮助。

<preview path="../examples/table-v2/cross-hovering.vue"></preview>

## 列跨度

虚拟化表格不使用内置的 `table` 元素，因此 `colspan` 和 `rowspan` 的行为与 [表格 V1](./table.md) 略有不同。但是，通过自定义行渲染器，仍然可以实现这些功能。在本节中，我们将演示如何实现这一点。

<preview path="../examples/table-v2/colspan.vue"></preview>

## 行跨度

既然我们已经介绍了[列跨度](#colspan)，值得注意的是我们也有行跨度。它与列跨度略有不同，但基本思路相同。

<preview path="../examples/table-v2/rowspan.vue"></preview>

## 行跨度和列跨度结合

我们可以将行跨度和列跨度结合起来以满足您的业务目标！

<preview path="../examples/table-v2/spans.vue"></preview>

## 树形数据

虚拟表格也可以渲染树形结构的数据。通过点击箭头图标，您可以展开或折叠树节点。

<preview path="../examples/table-v2/tree-data.vue"></preview>

## 动态高度行

虚拟表格能够渲染具有动态高度的行。如果您处理数据且不确定内容大小，此功能非常适合渲染适应内容高度的行。要启用此功能，请传递 `estimated-row-height` 属性。估计高度与实际内容越匹配，渲染体验越流畅。

:::tip

每行的高度在渲染行期间动态测量。因此，如果您尝试显示大量数据，UI**可能会**跳动。

:::

<preview path="../examples/table-v2/dynamic-height.vue"></preview>

## 详细视图

使用动态高度渲染，您还可以在表格内显示详细视图。

<preview path="../examples/table-v2/detailed-view.vue"></preview>

## 自定义页脚

当您想要显示总结性消息或信息时，渲染自定义页脚。

<preview path="../examples/table-v2/footer.vue"></preview>

## 自定义空渲染器

渲染自定义空元素。

<preview path="../examples/table-v2/empty.vue"></preview>

## 覆盖层

当您想要显示加载指示器或其他内容时，在表格顶部渲染覆盖层。

<preview path="../examples/table-v2/overlay.vue"></preview>

## 手动滚动

使用表格 V2 提供的方法以所需偏移量/行手动/编程滚动。

:::tip

`scrollToRow` 的第二个参数是滚动策略，默认为 `auto`，它会自行计算要滚动的位置。如果您希望滚动到特定位置，可以自己定义策略。可用选项为 `"auto" | "center" | "end" | "start" | "smart"`

`smart` 和 `auto` 之间的区别在于 `auto` 是 `smart` 滚动策略的子集。

:::

<preview path="../examples/table-v2/manual-scroll.vue"></preview>

## 表格V2 API

### 表格V2 属性

| 名称                      | 描述                                                                                                                | 类型                                                   | 默认值   |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | --------- |
| cache                     | 预先渲染的行数以提高性能                                                                | `number`                                               | 2         |
| estimated-row-height      | 用于渲染动态高度行的估计行高                                                                 | `number`                                               | —         |
| header-class              | 传递给表头包装器的自定义类名                                                                             | `string` / Function<[HeaderClassGetter](#typings)>     | —         |
| header-props              | 传递给表头组件的自定义属性名                                                                           | `object` / Function<[HeaderPropsGetter](#typings)>     | —         |
| header-cell-props         | 传递给表头单元格组件的自定义属性名                                                                      | `object` / Function<[HeaderCellPropsGetter](#typings)> | —         |
| header-height             | 表头的高度由 `height` 设置。如果给定数组，则渲染与其长度相等的表头行                 | `number`/ `number[]`                                   | 50        |
| footer-height             | 页脚元素的高度，当提供时，将成为表格高度计算的一部分                    | `number`                                               | 0         |
| row-class                 | 传递给行包装器的自定义类名                                                                                | `string` / Function<[RowClassGetter](#typings)>        | —         |
| row-key                   | 每行的键，如果未提供，将是行的索引                                                         | `string` / `Symbol` / `number`                         | id        |
| row-props                 | 传递给行组件的自定义属性名                                                                              | `object` / Function<[RowPropsGetter](#typings)>        | —         |
| row-height                | 每行的高度，用于计算表格的总高度                                                 | `number`                                               | 50        |
| row-event-handlers        | 附加到每行的处理程序集合                                                                              | `object`\<[RowEventHandlers](#typings)\>               | —         |
| cell-props                | 传递给每个单元格的额外属性（表头单元格除外）                                                                      | `object` / Function<[CellPropsGetter](#typings)>       | —         |
| columns                   | 列定义的数组。                                                                                            | [Column[]](#column-attribute)                          | —         |
| data                      | 要在表格中渲染的数据数组。                                                                              | [Data[]](#typings)                                     | []        |
| data-getter               | 从数据源自定义获取数据的方法。                                                                     | Function<[DataGetter\<T\>](#typings)>                  | —         |
| fixed-data                | 用于在主内容上方和表头下方渲染行的数据                                                        | `object`\<[Data](#typings)\>                           | —         |
| expand-column-key         | 指示哪一行可展开的列键                                                                           | `string`                                               | —         |
| expanded-row-keys         | 展开行的键数组，可与 `v-model` 一起使用                                                             | [KeyType[]](#typings)                                  | —         |
| default-expanded-row-keys | 默认展开行的键数组，**非响应式**                                                               | [KeyType[]](#typings)                                  | —         |
| class                     | 虚拟表格的类名，将应用于所有三个表格（左、右、主）                                  | `string` / `array` / `object`                          | —         |
| fixed                     | 指示表格列宽度是固定还是灵活的标志。                                                           | `boolean`                                              | false     |
| width ^(必需)         | 表格的宽度                                                                                                         | `number`                                               | —         |
| height ^(必需)        | 表格的高度                                                                                                        | `number`                                               | —         |
| max-height                | 表格的最大高度                                                                                                | `number`                                               | —         |
| indent-size               | 树形表格的水平缩进量                                                                                       | `number`                                               | 12        |
| h-scrollbar-size          | 指示表格水平滚动条的大小，用于防止水平和垂直滚动条折叠 | `number`                                               | 6         |
| v-scrollbar-size          | 指示表格垂直滚动条的大小，用于防止水平和垂直滚动条折叠   | `number`                                               | 6         |
| scrollbar-always-on       | 如果为 true，滚动条将始终显示，而不是仅在鼠标悬停在表格上时显示                                | `boolean`                                              | false     |
| sort-by                   | 排序指示器                                                                                                             | `object`\<[SortBy](#typings)\>                         | {}        |
| sort-state                | 多排序指示器                                                                                                    | `object`\<[SortState](#typings)\>                      | undefined |

### 表格V2 插槽

| 名称        | 类型                                        |
| ----------- | ------------------------------------------- |
| cell        | `object`\<[CellSlotProps](#typings)\>       |
| header      | `object`\<[HeaderSlotProps](#typings)\>     |
| header-cell | `object`\<[HeaderCellSlotProps](#typings)\> |
| row         | `object`\<[RowSlotProps](#typings)\>        |
| footer      | —                                           |
| empty       | —                                           |
| overlay     | —                                           |

### 表格V2 事件

| 名称                 | 描述                                                                                                                     | 参数                                    |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| column-sort          | 当列排序时触发                                                                                                      | `object`\<[ColumnSortParam](#typings)\>       |
| expanded-rows-change | 当展开行改变时触发                                                                                              | [KeyType[]](#typings)                         |
| end-reached          | 当到达表格末尾时触发。回调包含剩余距离，通常是滚动条的高度。 | ^[Function]`(remainDistance: number) => void` |
| scroll               | 滚动后触发                                                                                                         | `object`\<[ScrollParams](#typings)\>          |
| rows-rendered        | 当行渲染时触发                                                                                                  | `object`\<[RowsRenderedParams](#typings)\>    |
| row-expand           | 当通过点击箭头图标展开/折叠树节点时触发                                                           | `object`\<[RowExpandParams](#typings)\>       |

### 表格V2 暴露方法

| 方法       | 描述                                          | 参数                                                                             |
| ------------ | ---------------------------------------------------- | -------------------------------------------------------------------------------------- |
| scrollTo     | 滚动到给定位置                           | ^[Function]`(param: {scrollLeft?: number, scrollTop?: number}) => void`                |
| scrollToLeft | 滚动到给定水平位置                | ^[Function]`(scrollLeft: number) => void`                                              |
| scrollToTop  | 滚动到给定垂直位置                  | ^[Function]`(scrollTop: number) => void`                                               |
| scrollToRow  | 使用指定的滚动策略滚动到给定行 | ^[Function]`(row: number, strategy?: 'center' \| 'end' \| 'start' \| 'smart') => void` |

:::tip

请注意这些是 `JavaScript` 对象，因此您**不能使用** kebab-case 作为这些属性

:::

### 列属性

| 名称               | 描述                                                           | 类型                                                                                                                                                                 | 默认值 |
| ------------------ | --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| align              | 表格单元格内容的对齐方式                                   | [Alignment](https://github.com/element-plus/element-plus/blob/b92b22932758f0ddea98810ae248f6ca62f77e25/packages/components/table-v2/src/constants.ts#L6)             | left    |
| class              | 列的自定义类名                                             | `string`                                                                                                                                                             | —       |
| key                | 唯一标识                                                 | [KeyType](#typings)                                                                                                                                                  | —       |
| dataKey            | 数据的唯一标识                                         | [KeyType](#typings)                                                                                                                                                  | —       |
| fixed              | 列的固定方向                                         | `boolean` / [FixedDir](https://github.com/element-plus/element-plus/blob/b92b22932758f0ddea98810ae248f6ca62f77e25/packages/components/table-v2/src/constants.ts#L11) | false   |
| flexGrow           | CSSProperties flex grow，仅在非固定表格时有用   | `number`                                                                                                                                                             | 0       |
| flexShrink         | CSSProperties flex shrink，仅在非固定表格时有用 | `number`                                                                                                                                                             | 1       |
| headerClass        | 用于自定义表头列类                              | `string`                                                                                                                                                             | —       |
| hidden             | 列是否不可见                                       | `boolean`                                                                                                                                                            | —       |
| style              | 列单元格的自定义样式，将与网格单元格合并       | ^[object]`CSSProperties`                                                                                                                                             | —       |
| sortable           | 指示列是否可排序                              | `boolean`                                                                                                                                                            | —       |
| title              | 表头单元格中渲染的默认文本                              | `string`                                                                                                                                                             | —       |
| maxWidth           | 列的最大宽度                                          | `number`                                                                                                                                                             | —       |
| minWidth           | 列的最小宽度                                          | `number`                                                                                                                                                             | —       |
| width ^(必需)  | 列的宽度                                                  | `number`                                                                                                                                                             | —       |
| cellRenderer       | 自定义单元格渲染器                                              | `VueComponent` / (props: [CellRenderProps](#typings)) => VNode                                                                                                       | —       |
| headerCellRenderer | 自定义表头渲染器                                            | `VueComponent` / (props: [HeaderRenderProps](#typings)) => VNode                                                                                                     | —       |

## 类型声明{#typings}

<details>
<summary>显示类型声明</summary>

```ts
type HeaderClassGetter = (param: {
  columns: Column<any>[]
  headerIndex: number
}) => string

type HeaderPropsGetter = (param: {
  columns: Column<any>[]
  headerIndex: number
}) => Record<string, any>

type HeaderCellPropsGetter = (param: {
  columns: Column<any>[]
  column: Column<any>
  columnIndex: number
  headerIndex: number
  style: CSSProperties
}) => Record<string, any>

type RowClassGetter = (param: {
  columns: Column<any>[]
  rowData: any
  rowIndex: number
}) => string

type RowPropsGetter = (param: {
  columns: Column<any>[]
  rowData: any
  rowIndex: number
}) => Record<string, any>

type CellPropsGetter = (param: {
  column: Column<any>
  columns: Column<any>[]
  columnIndex: number
  cellData: any
  rowData: any
  rowIndex: number
}) => void

type DataGetterParams<T> = {
  columns: Column<T>[]
  column: Column<T>
  columnIndex: number
} & RowCommonParams

type DataGetter<T> = (params: DataGetterParams<T>) => T

type CellRenderProps<T> = {
  cellData: T
  column: Column<T>
  columns: Column<T>[]
  columnIndex: number
  rowData: any
  rowIndex: number
}

type HeaderRenderProps<T> = {
  column: Column<T>
  columns: Column<T>[]
  columnIndex: number
  headerIndex: number
}

type ScrollParams = {
  xAxisScrollDir: 'forward' | 'backward'
  scrollLeft: number
  yAxisScrollDir: 'forward' | 'backward'
  scrollTop: number
}

type CellSlotProps<T> = {
  column: Column<T>
  columns: Column<T>[]
  columnIndex: number
  depth: number
  style: CSSProperties
  rowData: any
  rowIndex: number
  isScrolling: boolean
  expandIconProps?:
    | {
        rowData: any
        rowIndex: number
        onExpand: (expand: boolean) => void
      }
    | undefined
}

type HeaderSlotProps = {
  cells: VNode[]
  columns: Column<any>[]
  headerIndex: number
}

type HeaderCellSlotProps = {
  class: string
  columns: Column<any>[]
  column: Column<any>
  columnIndex: number
  headerIndex: number
  style: CSSProperties
  headerCellProps?: any
  sortBy: SortBy
  sortState?: SortState | undefined
  onColumnSorted: (e: MouseEvent) => void
}

type RowCommonParams = {
  rowData: any
  rowIndex: number
}

type RowEventHandlerParams = {
  rowKey: KeyType
  event: Event
} & RowCommonParams

type RowEventHandler = (params: RowEventHandlerParams) => void
type RowEventHandlers = {
  onClick?: RowEventHandler
  onContextmenu?: RowEventHandler
  onDblclick?: RowEventHandler
  onMouseenter?: RowEventHandler
  onMouseleave?: RowEventHandler
}

type RowsRenderedParams = {
  rowCacheStart: number
  rowCacheEnd: number
  rowVisibleStart: number
  rowVisibleEnd: number
}

type RowSlotProps = {
  columns: Column<any>[]
  rowData: any
  columnIndex: number
  rowIndex: number
  data: any
  key: number | string
  isScrolling?: boolean
  style: CSSProperties
}

type RowExpandParams = {
  expanded: boolean
  rowKey: KeyType
} & RowCommonParams

type Data = {
  [key: KeyType]: any
  children?: Array<any>
}

type FixedData = Data

type KeyType = string | number | symbol

type ColumnSortParam<T> = { column: Column<T>; key: KeyType; order: SortOrder }

enum SortOrder {
  ASC = 'asc',
  DESC = 'desc',
}

enum Alignment {
  LEFT = 'left',
  CENTER = 'center',
  RIGHT = 'right',
}

type SortBy = { key: KeyType; Order: SortOrder }
type SortState = Record<KeyType, SortOrder>
```

</details>

## 常见问题

#### 如何在第一列渲染带复选框的列表？

由于允许定义自己的单元格渲染器，您可以按照[自定义单元格渲染器](#customize-cell-renderer)示例中的做法自己渲染 `checkbox`，并自己维护状态。

#### 为什么虚拟化表格提供的功能比 [表格V1](./table.md) 少？

对于虚拟化表格，我们打算提供较少的功能，让用户根据需要实现自己的功能。集成太多功能会使代码难以维护，对于大多数用户来说，基本功能就足够了。一些关键功能尚未开发。我们很乐意听取您的意见。加入 [Discord](https://discord.com/invite/gXK9XNzW3X) 以保持关注。
