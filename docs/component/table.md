

# 表格

以相似格式显示多个数据。您可以在表格中对数据进行排序、筛选和比较。

## 基本表格

基本表格仅用于数据显示。

在 `y-table` 设置 `data` 属性为一个对象数组后，您可以在 `y-table-column` 中使用 `prop`（对应 `data` 数组中对象的键）将数据插入表格列，并设置 `label` 属性定义列名。您还可以使用 `width` 属性定义列的宽度。

<preview path="../examples/table/basic.vue"></preview>

## 条纹表格

条纹表格更容易区分不同的行。

`stripe` 属性接受一个 `Boolean`。如果为 `true`，表格将显示条纹。

<preview path="../examples/table/striped.vue"></preview>

## 带边框的表格

默认情况下，表格没有垂直边框。如果需要，可以将 `border` 属性设置为 `true`。

<preview path="../examples/table/with-border.vue"></preview>

## 带状态的表格

您可以高亮表格内容以区分"成功、信息、警告、危险"等状态。

在 `y-table` 中使用 `row-class-name` 为特定行添加自定义类。然后可以使用自定义类进行样式设置。

<preview path="../examples/table/with-status.vue"></preview>

## 带溢出提示的表格

当内容过长时，会换行显示，您可以使用 `show-overflow-tooltip` 保持单行显示。

`show-overflow-tooltip` 属性接受一个 `Boolean` 值。当设置为 `true` 时，悬停在单元格上时会以工具提示显示额外内容。

<preview path="../examples/table/show-overflow-tooltip.vue"></preview>

## 固定表头的表格

当行数过多时，可以使用固定表头。

通过设置 `y-table` 的 `height` 属性，无需其他代码即可固定表头。

<preview path="../examples/table/fixed-header.vue"></preview>

## 固定列的表格

当列数过多时，可以固定其中一些列。

在 `y-table-column` 中使用 `fixed` 属性，它接受一个 `Boolean`。如果为 `true`，该列将固定在左侧。它还接受两个字符串字面量：'left' 和 'right'，分别表示该列将固定在相应方向。

<preview path="../examples/table/fixed-column.vue"></preview>

## 固定列和表头的表格

当需要将大量数据放入表格时，可以同时固定表头和列。

通过结合以上两个示例，同时固定列和表头。

<preview path="../examples/table/fixed-column-and-header.vue"></preview>

## 流体高度表格与固定表头（和列）

当数据动态变化时，您可能希望表格具有最大高度而不是固定高度，并在需要时显示滚动条。

通过设置 `y-table` 的 `max-height` 属性，可以固定表头。仅当行高超过最大高度值时，表格体才会滚动。

<preview path="../examples/table/fixed-header-with-fluid-header.vue"></preview>

## 分组表头

当数据结构复杂时，可以使用分组表头显示数据层次。

只需将 y-table-column 放在另一个 y-table-column 内，即可实现分组表头。

<preview path="../examples/table/grouping-header.vue"></preview>

## 固定分组表头的表格

支持固定分组表头。

分组表头的 `fixed` 属性由最外层的 `y-table-column` 决定。

<preview path="../examples/table/fixed-column-and-group-header.vue"></preview>

## 单选

支持单行选择。

表格支持单行选择。通过添加 `highlight-current-row` 属性激活。当行选择改变时，会触发名为 `current-change` 的事件，其参数是改变前后的行：`currentRow` 和 `oldCurrentRow`。如果需要显示行索引，可以添加一个新的 `y-table-column`，将其 `type` 属性设置为 `index`，您将看到从 1 开始的索引。

<preview path="../examples/table/single-select.vue"></preview>

## 多选

您也可以选择多行。

在 ^(2.8.3) 之后，`toggleRowSelection` 支持第三个参数 `ignoreSelectable` 来确定是否忽略 selectable 属性。

激活多选很简单：只需添加一个 `type` 设置为 `selection` 的 `y-table-column`。

<preview path="../examples/table/multi-select.vue"></preview>

## 排序

对数据进行排序以快速查找或比较数据。

在某一列设置 `sortable` 属性，基于该列排序数据。它接受 `Boolean`，默认值为 `false`。设置表格属性 `default-sort` 来确定默认排序列和顺序。要应用自己的排序规则，请使用 `sort-method` 或 `sort-by`。如果需要从后端进行远程排序，请将 `sortable` 设置为 `custom`，并监听表格的 `sort-change` 事件。在事件处理程序中，您可以访问排序列和排序顺序，以便从 API 获取排序后的表格数据。在此示例中，我们使用另一个名为 `formatter` 的属性来格式化某些列的值。它接受一个函数，该函数有两个参数：`row` 和 `column`。您可以根据自己的需求处理它。

<preview path="../examples/table/sort.vue"></preview>

## 筛选

筛选表格以找到所需数据。

在 `y-table-column` 中设置 `filters` 和 `filter-method` 属性使该列可筛选。`filters` 是一个数组，`filter-method` 是一个决定显示哪些行的函数。它有三个参数：`value`、`row` 和 `column`。

<preview path="../examples/table/filter.vue"></preview>

## 自定义列模板

自定义表格列以便与其他组件集成。

通过 [slot](https://v3.vuejs.org/guide/component-slots.html) 可以访问以下数据：row、column、$index 和 store（表格的状态管理）。

<preview path="../examples/table/custom-column.vue"></preview>

## 自定义表头的表格

自定义表头以便更加定制化。

通过 header [slots](https://v3.vuejs.org/guide/component-slots.html) 可以自定义表头外观。

<preview path="../examples/table/custom-header.vue"></preview>

## 可展开行

当行内容过长且不想显示水平滚动条时，可以使用可展开行功能。

在 ^(2.9.7) 之后，添加了 `preserve-expanded-content` 来控制折叠时是否在 DOM 中保留展开的行内容。

通过添加 type="expand" 和 slot 激活可展开行。y-table-column 的模板将渲染为展开行的内容，您可以访问与在自定义列模板中使用 `slot` 时相同的属性。

<preview path="../examples/table/expandable-row.vue"></preview>

## 树形数据和懒加载模式

您可以显示树形结构数据。当行包含 `children` 字段时，它被视为嵌套数据。对于渲染嵌套数据，需要 `row-key` 属性。此外，子行数据可以异步加载。将 Table 的 `lazy` 属性设置为 true 并设置 `load` 函数。在行中指定 `hasChildren` 属性以确定哪些行包含子节点。`children` 和 `hasChildren` 都可以通过 `tree-props` 配置。

<preview path="../examples/table/tree-and-lazy.vue"></preview>

## 可选树 ^(2.8.0)

当 `treeProps.checkStrictly` 为 true 时，父节点和子节点的选择状态不再关联，即当父节点被选中时，其子节点不会被选中；当 `treeProps.checkStrictly` 为 false 时，父节点和子节点的选择状态将与子节点的选择状态关联，即当父节点被选中时，其所有子节点都会被选中。

<preview path="../examples/table/check-strictly.vue"></preview>

## 汇总行

对于数字表格，您可以在表格页脚添加一个额外行显示每列的总和。

通过将 `show-summary` 设置为 `true` 添加汇总行。默认情况下，对于汇总行，第一列不求和，但始终显示"Sum"（可以使用 `sum-text` 配置显示文本），而其他列对该列中的每个数字求和并显示。您当然可以定义自己的求和行为。为此，将一个方法传递给 `summary-method`，该方法返回一个数组，返回数组的每个元素将显示在汇总行的列中，它可以是 VNode 或字符串。此示例的第二个表格是一个详细演示。

<preview path="../examples/table/summary.vue"></preview>

## 行跨度和列跨度

配置行跨度和列跨度允许您合并单元格。

使用 `span-method` 属性配置行跨度和列跨度。它接受一个方法，并向该方法传递一个对象，包括当前行 `row`、当前列 `column`、当前行索引 `rowIndex` 和当前列索引 `columnIndex`。该方法应返回一个包含两个数字的数组，第一个数字是 `rowspan`，第二个是 `colspan`。它也可以返回一个带有 `rowspan` 和 `colspan` 属性的对象。

<preview path="../examples/table/rowspan-and-colspan.vue"></preview>

## 自定义索引

您可以在 `type=index` 列中自定义行索引。

要自定义行索引，请在 `type=index` 的 `y-table-column` 上使用 `index` 属性。如果将其分配给一个数字，所有索引都将具有该数字的偏移量。它还接受一个以每个索引（从 `0` 开始）作为参数的方法，返回值将显示为索引。

<preview path="../examples/table/custom-index.vue"></preview>

## 表格布局

[table-layout](https://developer.mozilla.org/en-US/docs/Web/CSS/table-layout) 属性设置用于布局表格单元格、行和列的算法。

<preview path="../examples/table/table-layout.vue"></preview>

## 工具提示格式化器 ^(2.9.4)

您可以使用 `tooltip-formatter` 自定义工具提示内容。

<preview path="../examples/table/tooltip-formatter.vue"></preview>

## 表格 API

### 表格属性

| 名称                               | 描述                                                                                                                                                                                                                                                                | 类型                                                                                                                                                                 | 默认值                                                                                                                 |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| data                               | 表格数据                                                                                                                                                                                                                                                                 | ^[array]`any[]`                                                                                                                                                      | []                                                                                                                      |
| height                             | 表格的高度。默认情况下具有 `auto` 高度。如果其值是数字，则高度以像素为单位测量；如果其值是字符串，则该值将分配给元素的 style.height，高度受外部样式影响                                  | ^[string] / ^[number]                                                                                                                                                | —                                                                                                                       |
| max-height                         | 表格的最大高度。合法值是数字或 px 为单位的高度                                                                                                                                                                                                        | ^[string] / ^[number]                                                                                                                                                | —                                                                                                                       |
| stripe                             | 表格是否显示条纹                                                                                                                                                                                                                                                   | ^[boolean]                                                                                                                                                           | false                                                                                                                   |
| border                             | 表格是否有垂直边框                                                                                                                                                                                                                                          | ^[boolean]                                                                                                                                                           | false                                                                                                                   |
| size                               | 表格的尺寸                                                                                                                                                                                                                                                              | ^[enum]`'' \| 'large' \| 'default' \| 'small'`                                                                                                                       | —                                                                                                                       |
| fit                                | 列宽是否自动适应其容器                                                                                                                                                                                                                   | ^[boolean]                                                                                                                                                           | true                                                                                                                    |
| show-header                        | 表格表头是否可见                                                                                                                                                                                                                                            | ^[boolean]                                                                                                                                                           | true                                                                                                                    |
| highlight-current-row              | 是否高亮当前行                                                                                                                                                                                                                                         | ^[boolean]                                                                                                                                                           | false                                                                                                                   |
| current-row-key                    | 当前行的键，仅可设置的属性                                                                                                                                                                                                                                        | ^[string] / ^[number]                                                                                                                                                | —                                                                                                                       |
| row-class-name                     | 为行返回自定义类名的函数，或为每行分配类名的字符串                                                                                                                                                                        | ^[Function]`(data: { row: any, rowIndex: number }) => string` / ^[string]                                                                                            | —                                                                                                                       |
| row-style                          | 为行返回自定义样式的函数，或为每行分配自定义样式的对象                                                                                                                                                                            | ^[Function]`(data: { row: any, rowIndex: number }) => CSSProperties` / ^[object]`CSSProperties`                                                                      | —                                                                                                                       |
| cell-class-name                    | 为单元格返回自定义类名的函数，或为每个单元格分配类名的字符串                                                                                                                                                                      | ^[Function]`(data: { row: any, column: TableColumnCtx<T>, rowIndex: number, columnIndex: number }) => string` / ^[string]                                            | —                                                                                                                       |
| cell-style                         | 为单元格返回自定义样式的函数，或为每个单元格分配自定义样式的对象                                                                                                                                                                          | ^[Function]`(data: { row: any, column: TableColumnCtx<T>, rowIndex: number, columnIndex: number }) => CSSProperties` / ^[object]`CSSProperties`                      | —                                                                                                                       |
| header-row-class-name              | 为表头行返回自定义类名的函数，或为表头每行分配类名的字符串                                                                                                                                                                        | ^[Function]`(data: { row: any, rowIndex: number }) => string` / ^[string]                                                                                            | —                                                                                                                       |
| header-row-style                   | 为表头行返回自定义样式的函数，或为表头每行分配自定义样式的对象                                                                                                                                                                            | ^[Function]`(data: { row: any, rowIndex: number }) => CSSProperties` / ^[object]`CSSProperties`                                                                      | —                                                                                                                       |
| header-cell-class-name             | 为表头单元格返回自定义类名的函数，或为表头每个单元格分配类名的字符串                                                                                                                                                                      | ^[Function]`(data: { row: any, column: TableColumnCtx<T>, rowIndex: number, columnIndex: number }) => string` / ^[string]                                            | —                                                                                                                       |
| header-cell-style                  | 为表头单元格返回自定义样式的函数，或为表头每个单元格分配自定义样式的对象                                                                                                                                          | ^[Function]`(data: { row: any, column: TableColumnCtx<T>, rowIndex: number, columnIndex: number }) => CSSProperties` / ^[object]`CSSProperties`                      | —                                                                                                                       |
| row-key                            | 行数据的键，用于优化渲染。如果 `reserve-selection` 开启或显示树形数据，则需要。当类型为 String 时，支持多级访问，例如 `user.info.id`，但不支持 `user.info[0].id`，在这种情况下应使用 `Function` | ^[function]`(row: any) => string` / ^[string]                                                                                                                        | —                                                                                                                       |
| empty-text                         | 数据为空时显示的文本。您可以使用 `#empty` 自定义此区域                                                                                                                                                                                               | ^[string]                                                                                                                                                            | 无数据                                                                                                                 |
| default-expand-all                 | 是否默认展开所有行，当表格有 type="expand" 的列或包含树形结构数据时有效                                                                                                                                                        | ^[boolean]                                                                                                                                                           | false                                                                                                                   |
| expand-row-keys                    | 通过此属性设置展开的行，属性的值是展开行的键，使用此属性前应设置 row-key。                                                                                                                                                    | ^[array]`Array<string>`                                                                                                                                              | —                                                                                                                       |
| default-sort                       | 设置默认排序列和顺序。属性 `prop` 用于设置默认排序列，属性 `order` 用于设置默认排序顺序                                                                                                                              | ^[object]`Sort`                                                                                                                                                      | 如果设置了 `prop` 但未设置 `order`，则 `order` 默认为升序                                          |
| tooltip-effect                     | 溢出工具提示的 `effect`                                                                                                                                                                                                                                       | ^[enum]`'dark' \| 'light'`                                                                                                                                           | dark                                                                                                                    |
| tooltip-options ^(2.2.28)          | 溢出工具提示的选项，[参见以下 tooltip 组件](tooltip.html#attributes)                                                                                                                                                                       | ^[object]`Pick<ElTooltipProps, 'effect' \| 'enterable' \| 'hideAfter' \| 'offset' \| 'placement' \| 'popperClass' \| 'popperOptions' \| 'showAfter' \| 'showArrow'>` | ^[object]`{ enterable: true, placement: 'top', showArrow: true, hideAfter: 200, popperOptions: { strategy: 'fixed' } }` |
| append-filter-panel-to ^(2.8.4)    | 筛选面板附加到的元素                                                                                                                                                                                                                                 | ^[string]                                                                                                                                                            | —                                                                                                                       |
| show-summary                       | 是否显示汇总行                                                                                                                                                                                                                                           | ^[boolean]                                                                                                                                                           | false                                                                                                                   |
| sum-text                           | 汇总行第一列显示的文本                                                                                                                                                                                                                         | ^[string]                                                                                                                                                            | 汇总                                                                                                                     |
| summary-method                     | 自定义汇总方法                                                                                                                                                                                                                                                      | ^[Function]`(data: { columns: any[], data: any[] }) => (VNode \| string)[]`                                                                                          | —                                                                                                                       |
| span-method                        | 返回行跨度和列跨度的方法                                                                                                                                                                                                                                    | ^[Function]`(data: { row: any, column: TableColumnCtx<T>, rowIndex: number, columnIndex: number }) => number[] \| { rowspan: number, colspan: number } \| void`      | —                                                                                                                       |
| select-on-indeterminate            | 在多选表格中，当只有部分行被选中（但不是全部）时，控制主复选框的行为。如果为 true，所有行将被选中，否则取消选中                                                                                                        | ^[boolean]                                                                                                                                                           | true                                                                                                                    |
| indent                             | 树形数据的水平缩进                                                                                                                                                                                                                                        | ^[number]                                                                                                                                                            | 16                                                                                                                      |
| lazy                               | 是否懒加载数据                                                                                                                                                                                                                                               | ^[boolean]                                                                                                                                                           | false                                                                                                                   |
| load                               | 加载子行数据的方法，仅在 `lazy` 为 true 时有效                                                                                                                                                                                                          | ^[Function]`(row: any, treeNode: TreeNode, resolve: (data: any[]) => void) => void`                                                                                  | —                                                                                                                       |
| tree-props                         | 渲染嵌套数据的配置                                                                                                                                                                                                                                    | ^[object]`{ hasChildren?: string, children?: string, checkStrictly?: boolean }`                                                                                      | ^[object]`{ hasChildren: 'hasChildren', children: 'children', checkStrictly: false }`                                   |
| table-layout                       | 设置用于布局表格单元格、行和列的算法                                                                                                                                                                                                          | ^[enum]`'fixed' \| 'auto'`                                                                                                                                           | fixed                                                                                                                   |
| scrollbar-always-on                | 始终显示滚动条                                                                                                                                                                                                                                                      | ^[boolean]                                                                                                                                                           | false                                                                                                                   |
| show-overflow-tooltip              | 是否在悬停单元格时隐藏额外内容并在工具提示中显示。这将影响所有表格列，参考表格 [tooltip-options](#table-attributes)                                                                                               | ^[boolean] / [`object`](#table-attributes) ^(2.3.7)                                                                                                                  | —                                                                                                                       |
| flexible ^(2.2.1)                  | 确保主轴最小尺寸不跟随内容                                                                                                                                                                                                                   | ^[boolean]                                                                                                                                                           | false                                                                                                                   |
| scrollbar-tabindex ^(2.8.3)        | 主体滚动条的包裹容器 tabindex                                                                                                                                                                                                                                   | ^[string] / ^[number]                                                                                                                                                | —                                                                                                                       |
| allow-drag-last-column ^(2.9.2)    | 是否允许拖动最后一列                                                                                                                                                                                                                                      | ^[boolean]                                                                                                                                                           | true                                                                                                                    |
| tooltip-formatter ^(2.9.4)         | 使用 `show-overflow-tooltip` 时自定义工具提示内容                                                                                                                                                                                                               | ^[Function]`(data: { row: any, column: TableColumnCtx<T>, cellValue: any }) => VNode \| string`                                                                      | —                                                                                                                       |
| preserve-expanded-content ^(2.9.7) | 折叠时是否在 DOM 中保留展开的行内容                                                                                                                                                                                                             | ^[boolean]                                                                                                                                                           | false                                                                                                                   |
| native-scrollbar ^(2.10.5)         | 是否使用原生滚动条                                                                                                                                                                                                                                           | ^[boolean]                                                                                                                                                           | false                                                                                                                   |
| row-expandable ^(2.14.0)           | 启用可展开行，当表格有 type="expand" 的列时有效                                                                                                                                                                                                    | ^[Function]`(row: any, index: number) => boolean`                                                                                                                    | —                                                                                                                       |

### 表格事件

| 名称               | 描述                                                                                                                                  | 类型                                                                                                    |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| select             | 当用户点击行中的复选框时触发                                                                                              | ^[Function]`<T = any>(selection: T[], row: T) => void`                                                  |
| select-all         | 当用户点击表头中的复选框时触发                                                                                       | ^[Function]`(selection: any[]) => void`                                                                 |
| selection-change   | 当选择改变时触发                                                                                                              | ^[Function]`(newSelection: any[]) => void`                                                              |
| cell-mouse-enter   | 当悬停进入单元格时触发                                                                                                           | ^[Function]`(row: any, column: TableColumnCtx<T>, cell: HTMLTableCellElement, event: Event) => void`    |
| cell-mouse-leave   | 当悬停离开单元格时触发                                                                                                         | ^[Function]`(row: any, column: TableColumnCtx<T>, cell: HTMLTableCellElement, event: Event) => void`    |
| cell-click         | 当点击单元格时触发                                                                                                                | ^[Function]`(row: any, column: TableColumnCtx<T>, cell: HTMLTableCellElement, event: Event) => void`    |
| cell-dblclick      | 当双击单元格时触发                                                                                                         | ^[Function]`(row: any, column: TableColumnCtx<T>, cell: HTMLTableCellElement, event: Event) => void`    |
| cell-contextmenu   | 当用户在单元格上右键点击时触发                                                                                                    | ^[Function]`(row: any, column: TableColumnCtx<T>, cell: HTMLTableCellElement, event: Event) => void`    |
| row-click          | 当点击行时触发                                                                                                                 | ^[Function]`(row: any, column: TableColumnCtx<T>, event: Event) => void`                                |
| row-contextmenu    | 当用户在行上右键点击时触发                                                                                                     | ^[Function]`(row: any, column: TableColumnCtx<T>, event: Event) => void`                                |
| row-dblclick       | 当双击行时触发                                                                                                          | ^[Function]`(row: any, column: TableColumnCtx<T>, event: Event) => void`                                |
| header-click       | 当点击列表头时触发                                                                                                       | ^[Function]`(column: TableColumnCtx<T>, event: Event) => void`                                          |
| header-contextmenu | 当用户在列表头上右键点击时触发                                                                                           | ^[Function]`(column: TableColumnCtx<T>, event: Event) => void`                                          |
| sort-change        | 当表格的排序改变时触发                                                                                                        | ^[Function]`(data: {column: TableColumnCtx<T>, prop: string, order: any }) => void`                     |
| filter-change      | 当表格的筛选改变时触发                                                                                                     | ^[Function]`(newFilters: any) => void`                                                                  |
| current-change     | 当当前行改变时触发                                                                                                            | ^[Function]`(currentRow: any, oldCurrentRow: any) => void`                                              |
| header-dragend     | 在通过拖动列表头的边框改变列宽后触发                                                              | ^[Function]`(newWidth: number, oldWidth: number, column: TableColumnCtx<T>, event: MouseEvent) => void` |
| expand-change      | 当用户展开或折叠行时触发（对于可展开表格，第二个参数是 expandedRows；对于树形表格，第二个参数是 expanded） | ^[Function]`(row: any, expandedRows: any[]) => void & (row: any, expanded: boolean) => void`            |
| scroll ^(2.9.0)    | 滚动后调用                                                                                                                       | ^[Function]`({ scrollLeft: number, scrollTop: number }) => void`                                        |

### 表格插槽

| 名称    | 描述                                                                                                                                                                                   | 子标签      |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| default | 自定义默认内容                                                                                                                                                                     | Table-column |
| append  | 在最后一行之后插入的内容。如果希望为表格实现无限滚动，可能需要此插槽。如果有汇总行，此插槽将显示在汇总行上方。 | —            |
| empty   | 数据为空时可以自定义内容。                                                                                                                                                 | —            |

### 表格暴露方法

| 方法                     | 描述                                                                                                                                                       | 类型                                                                         |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| clearSelection             | 用于多选表格，清除用户选择                                                                                                            | ^[Function]`() => void`                                                      |
| getSelectionRows           | 返回当前选中的行                                                                                                                               | ^[Function]`() => any[]`                                                     |
| toggleRowSelection         | 用于多选表格，切换某一行的选中状态。使用第二个参数，可以直接设置此行是否选中                    | ^[Function]`(row: any, selected?: boolean, ignoreSelectable = true) => void` |
| toggleAllSelection         | 用于多选表格，切换全选和取消全选                                                                                              | ^[Function]`() => void`                                                      |
| toggleRowExpansion         | 用于可展开表格或树形表格，切换某一行的展开状态。使用第二个参数，可以直接设置此行是展开还是折叠 | ^[Function]`(row: any, expanded?: boolean) => void`                          |
| setCurrentRow              | 用于单选表格，设置某一行选中。如果调用时不带任何参数，则清除选择                                              | ^[Function]`(row: any) => void`                                              |
| clearSort                  | 清除排序，将数据恢复为原始顺序                                                                                                                 | ^[Function]`() => void`                                                      |
| clearFilter                | 清除传入 `columnKey` 的列的筛选器。如果没有参数，清除所有筛选器                                                                     | ^[Function]`(columnKeys?: string[]) => void`                                 |
| doLayout                   | 刷新表格的布局。当表格的可见性发生变化时，可能需要调用此方法以获得正确的布局                                       | ^[Function]`() => void`                                                      |
| sort                       | 手动排序表格。属性 `prop` 用于设置排序列，属性 `order` 用于设置排序顺序                                                       | ^[Function]`(prop: string, order: string) => void`                           |
| scrollTo                   | 滚动到特定的坐标集                                                                                                                        | ^[Function]`(options: number \| ScrollToOptions, yCoord?: number) => void`   |
| setScrollTop               | 设置垂直滚动位置                                                                                                                                      | ^[Function]`(top?: number) => void`                                          |
| setScrollLeft              | 设置水平滚动位置                                                                                                                                    | ^[Function]`(left?: number) => void`                                         |
| columns ^(2.7.6)           | 获取表格列上下文。                                                                                                                                        | ^[array]`TableColumnCtx<T>[]`                                                |
| updateKeyChildren ^(2.8.4) | 用于懒加载表格，必须设置 `rowKey`，更新键的子节点                                                                                                        | ^[Function]`(key: string, data: T[]) => void`                                |

## 表格列 API

### 表格列属性

| 名称                       | 描述                                                                                                                                                                                                        | 类型                                                                                                                                                                        | 默认值                           |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| type                       | 列的类型。如果设置为 `selection`，该列将显示复选框。如果设置为 `index`，该列将显示行的索引（从 1 开始）。如果设置为 `expand`，该列将显示展开图标 | ^[enum]`'default' \| 'selection' \| 'index' \| 'expand'`                                                                                                                    | default                           |
| index                      | 为每行自定义索引，适用于 `type=index` 的列                                                                                                                                                 | ^[number] / ^[Function]`(index: number) => number`                                                                                                                          | —                                 |
| label                      | 列标签                                                                                                                                                                                                       | ^[string]                                                                                                                                                                   | —                                 |
| column-key                 | 列的键。如果需要使用 filter-change 事件，则需要此属性来标识正在筛选的列                                                                                       | ^[string]                                                                                                                                                                   | —                                 |
| prop                       | 字段名。您也可以使用其别名：`property`                                                                                                                                                                 | ^[string]                                                                                                                                                                   | —                                 |
| width                      | 列宽                                                                                                                                                                                                       | ^[string] / ^[number]                                                                                                                                                       | ''                                |
| min-width                  | 列最小宽度。具有 `width` 的列具有固定宽度，而具有 `min-width` 的列具有按比例分布的宽度                                                                         | ^[string] / ^[number]                                                                                                                                                       | ''                                |
| fixed                      | 列是否固定在左侧/右侧。如果为 `true`，将固定在左侧                                                                                                                                           | ^[enum]`'left' \| 'right'` / ^[boolean]                                                                                                                                     | false                             |
| render-header              | 此列表头的渲染函数                                                                                                                                                                    | ^[Function]`(data: { column: TableColumnCtx<T>, $index: number }) => void`                                                                                                  | —                                 |
| sortable                   | 列是否可排序。通过将此属性设置为 'custom' 并监听 Table 的 `sort-change` 事件，可以进行远程排序                                                                   | ^[boolean] / ^[string]                                                                                                                                                      | false                             |
| sort-method                | 排序方法，当 `sortable` 为 `true` 时有效。应返回一个数字，就像 Array.sort                                                                                                                      | ^[Function]`<T = any>(a: T, b: T) => number`                                                                                                                                | —                                 |
| sort-by                    | 指定按哪个属性排序，当 `sortable` 为 `true` 且 `sort-method` 为 `undefined` 时有效。如果设置为数组，则如果前一个属性相等，该列将按下一个属性顺序排序       | ^[Function]`(row: any, index: number) => string` / ^[string] / ^[array]`string[]`                                                                                           | —                                 |
| sort-orders                | 排序数据时使用的排序策略顺序，当 `sortable` 为 `true` 时有效。接受一个数组，当用户点击表头时，该列按数组中的元素顺序排序    | ^[object]`('ascending' \| 'descending' \| null)[]`                                                                                                                          | ['ascending', 'descending', null] |
| resizable                  | 列宽是否可调整，当 `y-table` 的 `border` 为 `true` 时有效                                                                                                                                   | ^[boolean]                                                                                                                                                                  | true                              |
| formatter                  | 格式化单元格内容的函数                                                                                                                                                                                 | ^[function]`(row: any, column: TableColumnCtx<T>, cellValue: any, index: number) => VNode \| string`                                                                        | —                                 |
| show-overflow-tooltip      | 是否在悬停单元格时隐藏额外内容并在工具提示中显示                                                                                                                                 | ^[boolean] / [`object`](#table-attributes) ^(2.2.28)                                                                                                                        | undefined                         |
| align                      | 对齐方式                                                                                                                                                                                                          | ^[enum]`'left' \| 'center' \| 'right'`                                                                                                                                      | left                              |
| header-align               | 表头的对齐方式。如果省略，将应用上述 `align` 属性的值                                                                                                                | ^[enum]`'left' \| 'center' \| 'right'`                                                                                                                                      | left                              |
| class-name                 | 列中单元格的类名                                                                                                                                                                                  | ^[string]                                                                                                                                                                   | —                                 |
| label-class-name           | 此列标签的类名                                                                                                                                                                             | ^[string]                                                                                                                                                                   | —                                 |
| selectable                 | 确定某一行是否可选的功能，当 `type` 为 'selection' 时有效                                                                                                                        | ^[Function]`(row: any, index: number) => boolean`                                                                                                                           | —                                 |
| reserve-selection          | 数据刷新后是否保留选择，当 `type` 为 'selection' 时有效。注意，这需要 `row-key` 才能工作                                                                             | ^[boolean]                                                                                                                                                                  | false                             |
| filters                    | 数据筛选选项的数组。此数组中的每个元素都需要 `text` 和 `value`                                                                                                                | ^[array]`Array<{text: string, value: string}>`                                                                                                                              | —                                 |
| filter-placement           | 筛选下拉框的位置                                                                                                                                                                                  | ^[enum]`'top' \| 'top-start' \| 'top-end' \| 'bottom' \| 'bottom-start' \| 'bottom-end' \| 'left' \| 'left-start' \| 'left-end' \| 'right' \| 'right-start' \| 'right-end'` | —                                 |
| filter-class-name ^(2.5.0) | 筛选下拉框的 className                                                                                                                                                                                  | ^[string]                                                                                                                                                                   | —                                 |
| filter-multiple            | 数据筛选是否支持多个选项                                                                                                                                                                   | ^[boolean]                                                                                                                                                                  | true                              |
| filter-method              | 数据筛选方法。如果 `filter-multiple` 开启，此方法将为每行调用多次，并且如果其中一次调用返回 `true`，则该行将显示                                               | ^[function]`(value: any, row: any, column: TableColumnCtx<T>) => void`                                                                                                      | —                                 |
| filtered-value             | 选定数据的筛选值，当表头使用 `render-header` 渲染时可能有用                                                                                                                 | ^[array]`string[]`                                                                                                                                                          | —                                 |
| tooltip-formatter ^(2.9.4) | 使用 `show-overflow-tooltip` 时自定义工具提示内容                                                                                                                                                       | ^[Function]`(data: { row: any, column: TableColumnCtx<T>, cellValue: any }) => VNode \| string`                                                                             | —                                 |

### 表格列插槽

| 名称                 | 描述                                                                                      | 类型                                                               |
| -------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| default              | 表格列的自定义内容                                                                 | ^[object]`{ row: any, column: TableColumnCtx<T>, $index: number }` |
| header               | 表头的自定义内容                                                                  | ^[object]`{ column: TableColumnCtx<T>, $index: number }`           |
| filter-icon ^(2.7.8) | 筛选图标的自定义内容                                                                   | ^[object]`{ filterOpened: boolean }`                               |
| expand ^(2.10.0)     | 展开列的自定义内容。从 v2.14.0 开始支持 `expandable` 属性。 | ^[object]`{ expanded: boolean, expandable: boolean }`              |

## 类型声明

<details>
  <summary>显示声明</summary>

```ts
interface Sort {
  prop: string
  order: 'ascending' | 'descending'
  init?: any
  silent?: any
}

interface TreeNode {
  expanded?: boolean
  loading?: boolean
  noLazyChildren?: boolean
  indent?: number
  level?: number
  display?: boolean
}

type DefaultRow = Record<PropertyKey, any>

type TableColumnCtx<T extends DefaultRow = DefaultRow> = {
  id: string
  realWidth: number | null
  type: string
  label: string
  className: string
  labelClassName: string
  property: string
  prop: string
  width?: string | number
  minWidth: string | number
  renderHeader: (data: CI<T>) => VNode
  sortable: boolean | string
  sortMethod: (a: T, b: T) => number
  sortBy: string | ((row: T, index: number, array?: T[]) => string) | string[]
  resizable: boolean
  columnKey: string
  rawColumnKey: string
  align: string
  headerAlign: string
  showOverflowTooltip?: boolean | TableOverflowTooltipOptions
  tooltipFormatter?: TableOverflowTooltipFormatter<T>
  fixed: boolean | string
  formatter: (
    row: T,
    column: TableColumnCtx<T>,
    cellValue: any,
    index: number
  ) => VNode | string
  selectable: (row: T, index: number) => boolean
  reserveSelection: boolean
  filterMethod: FilterMethods<T>
  filteredValue: string[]
  filters: Filters
  filterPlacement: string
  filterMultiple: boolean
  filterClassName: string
  index: number | ((index: number) => number)
  sortOrders: (TableSortOrder | null)[]
  renderCell: (data: any) => VNode | VNode[]
  colSpan: number
  rowSpan: number
  children?: TableColumnCtx<T>[]
  level: number
  filterable: boolean | FilterMethods<T> | Filters
  order: TableSortOrder | null
  isColumnGroup: boolean
  isSubColumn: boolean
  columns: TableColumnCtx<T>[]
  getColumnIndex: () => number
  no: number
  filterOpened?: boolean
  renderFilterIcon?: (scope: any) => VNode
  renderExpand?: (scope: any) => VNode
}
```

</details>

## 常见问题

#### 如何在表格中使用图片预览？

```vue{4}
<template>
  <y-table-column width="180">
    <template #default="scope">
      <y-image preview-teleported :preview-src-list="srcList" />
    </template>
  </y-table-column>
</template>
```

#### 使用 DOM 模板时为什么列不渲染？

典型问题： [#5046](https://github.com/element-plus/element-plus/issues/5046) [#5862](https://github.com/element-plus/element-plus/issues/5862) [#6919](https://github.com/element-plus/element-plus/issues/6919)

这是因为 HTML 规范只允许少数特定元素省略结束标签，最常见的是 `<input>` 和 `<img>`。对于所有其他元素，如果省略结束标签，原生 HTML 解析器会认为您从未终止开始标签。

更多详细信息请参考 [vue 文档](https://vuejs.org/guide/essentials/component-basics.html#self-closing-tags)
