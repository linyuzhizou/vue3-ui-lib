

# <ElBadge value="beta">Tree V2 虚拟化树</ElBadge>

具有极快滚动性能的树视图，适用于任意数据量。

## 基本用法

基本树结构。

<preview path="../examples/tree-v2/basic.vue"></preview>

## 可选

用于节点选择。

<preview path="../examples/tree-v2/selectable.vue"></preview>

:::warning

当使用 show-checkbox 时，由于 `check-on-click-leaf` 默认为 true，最后一个树子节点可以通过点击其节点来选中。

:::

## 禁用复选框

节点的复选框可以设置为禁用。

在示例中，`disabled` 属性在 defaultProps 中声明，并且一些节点被设置为 `disabled: true`。相应的复选框被禁用且无法点击。

<preview path="../examples/tree-v2/disabled.vue"></preview>

## 默认展开和默认选中

树节点可以初始展开或选中。

使用 `default-expanded-keys` 和 `default-checked-keys` 分别设置初始展开和初始选中的节点。

<preview path="../examples/tree-v2/default-state.vue"></preview>

## 自定义节点内容

树节点的内容可以自定义，因此您可以按需添加图标或按钮。

<preview path="../examples/tree-v2/custom-node.vue"></preview>

## 自定义节点类 ^(2.9.0)

树节点的类可以自定义。

<preview path="../examples/tree-v2/custom-node-class.vue"></preview>

## 自定义节点图标 ^(2.10.3)

您可以为不同的节点状态自定义图标。树节点暴露 `expanded` 属性和 `isLeaf` 属性，允许您根据节点的状态动态渲染不同的图标：叶节点、展开节点或折叠节点。

<preview path="../examples/tree-v2/custom-icon.vue"></preview>

## 树节点筛选 ^(2.9.1)

`filter-method` 方法在 `2.9.1` 版本之后才接受第三个参数。
树节点可以被筛选。

调用 Tree 实例的 `filter` 方法来筛选树节点。其参数是筛选关键字。注意，要使它工作，`filter-method` 是必需的，其值是筛选方法。

<preview path="../examples/tree-v2/filter.vue"></preview>

## TreeV2 API

### TreeV2 属性

| 名称                          | 描述                                                                                                                                  | 类型                                                                        | 默认值 |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------- | ------ |
| data                          | 树数据                                                                                                                                    | ^[array]`Array<{[key: string]: any}>`                                       | —      |
| empty-text                    | 数据为空时显示的文本                                                                                                             | ^[string]                                                                   | —      |
| [props](#props)               | 配置选项，详见下表                                                                                               | ^[object]                                                                   | —      |
| highlight-current             | 是否高亮当前节点                                                                                                          | ^[boolean]                                                                  | false  |
| expand-on-click-node          | 点击节点时是否展开或折叠节点，如果为 false，则仅当点击箭头图标时展开或折叠节点。   | ^[boolean]                                                                  | true   |
| check-on-click-node           | 点击节点时是否选中或取消选中节点，如果为 false，则节点只能通过点击复选框来选中或取消选中。 | ^[boolean]                                                                  | false  |
| check-on-click-leaf ^(2.9.6)  | 点击叶节点（最后一个子节点）时是否选中或取消选中节点。                                                                 | ^[boolean]                                                                  | true   |
| default-expanded-keys         | 初始展开节点的键数组                                                                                                    | ^[array]`Array<string \| number>`                                           | —      |
| show-checkbox                 | 节点是否可选                                                                                                                   | ^[boolean]                                                                  | false  |
| check-strictly                | 当 `show-checkbox` 为 `true` 时，节点的选中状态是否不影响其父节点和子节点                                        | ^[boolean]                                                                  | false  |
| default-checked-keys          | 初始选中节点的键数组                                                                                                     | ^[array]`Array<string \| number>`                                           | —      |
| current-node-key              | 初始选中节点的键                                                                                                               | ^[string] / ^[number]                                                       | —      |
| filter-method                 | 使用筛选方法时，将在每个节点上执行此函数。如果返回 `false`，树节点将被隐藏。                             | ^[Function]`(query: string, data: TreeNodeData, node: TreeNode) => boolean` | —      |
| indent                        | 相邻层级节点之间的水平缩进（像素）                                                                                 | ^[number]                                                                   | 16     |
| icon                          | 自定义树节点图标组件                                                                                                              | ^[string] / ^[Component]                                                    | —      |
| item-size ^(2.2.33)           | 自定义树节点高度                                                                                                                      | ^[number]                                                                   | 26     |
| scrollbar-always-on ^(2.10.4) | 始终显示滚动条                                                                                                                        | ^[boolean]                                                                  | false  |
| height                        | 树的高度                                                                                                                           | ^[number]                                                                   | 200    |

### props

| 属性      | 描述                                                                          | 类型                                                                                                | 默认值  |
| --------- | ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ------- |
| value     | 节点的唯一标识键名，其值在整个树中应唯一 | ^[string]                                                                                           | id      |
| label     | 指定节点对象中哪个键用作节点的标签                         | ^[string]                                                                                           | label   |
| children  | 指定哪个节点对象用作节点的子树                              | ^[string]                                                                                           | children |
| disabled  | 指定节点对象中哪个键表示节点的复选框是否禁用           | ^[string]                                                                                           | disabled |
| class ^(2.9.0) | 自定义节点类名                                                               | ^[string] / ^[Function]`(data: TreeNodeData, node: TreeNode) => string \| {[key: string]: boolean}` | —       |

### TreeV2 暴露方法

`Tree` 有以下方法，返回当前选中的节点数组。

| 方法                | 描述                                                                                                                   | 参数                                                           |
| ------------------- | --------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| filter              | 筛选所有树节点，筛选后的节点将被隐藏                                                                          | `(query: string)`                                              |
| getCheckedNodes     | 如果节点可选（`show-checkbox` 为 `true`），返回当前选中的节点数组                     | `(leafOnly: boolean)`                                          |
| getCheckedKeys      | 如果节点可选（`show-checkbox` 为 `true`），返回当前选中的节点键数组               | `(leafOnly: boolean)`                                          |
| setCheckedKeys      | 设置某些节点为选中                                                                                               | `(keys: TreeKey[])`                                            |
| setChecked          | 设置节点是否选中                                                                                                 | `(key: TreeKey, checked: boolean)`                             |
| setExpandedKeys     | 设置某些节点为展开                                                                                              | `(keys: TreeKey[])`                                            |
| getHalfCheckedNodes | 如果节点可选（`show-checkbox` 为 `true`），返回当前半选中的节点数组                | —                                                              |
| getHalfCheckedKeys  | 如果节点可选（`show-checkbox` 为 `true`），返回当前半选中的节点键数组          | —                                                              |
| getCurrentKey       | 返回高亮节点的键（如果没有节点高亮则为 undefined）                                                         | —                                                              |
| getCurrentNode      | 返回高亮节点的数据（如果没有节点高亮则为 undefined）                                                        | —                                                              |
| setCurrentKey       | 通过键设置高亮节点                                                                                                   | `(key: TreeKey)`                                               |
| getNode             | 通过键或数据获取节点                                                                                                       | `(data: TreeKey \| TreeNodeData)`                              |
| expandNode          | 展开指定节点                                                                                                         | `(node: TreeNode)`                                             |
| collapseNode        | 折叠指定节点                                                                                                       | `(node: TreeNode)`                                             |
| setData             | 当数据量非常大时，使用响应式数据会导致性能差，因此我们提供了一种避免这种情况的方法 | `(data: TreeData)`                                             |
| scrollTo ^(2.8.0)   | 滚动到给定位置                                                                                                    | `(offset: number)`                                             |
| scrollToNode ^(2.8.0) | 使用指定的滚动策略滚动到给定的树键                                                                     | `(key: TreeKey, strategy?: auto \| smart \| center \| start \| end)` |

### TreeV2 事件

| 名称               | 描述                                          | 参数                                                                                                                              |
| ------------------ | -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| node-click         | 当节点被点击时触发                      | `(data: TreeNodeData, node: TreeNode, e: MouseEvent)`                                                                             |
| node-drop ^(2.8.3) | 当拖拽某物并放置在节点上时触发      | `(data: TreeNodeData, node: TreeNode, e: DragEvent)`                                                                              |
| node-contextmenu   | 当右键点击节点时触发      | `(e: Event, data: TreeNodeData, node: TreeNode)`                                                                                  |
| check-change       | 当节点的选中状态改变时触发 | `(data: TreeNodeData, checked: boolean)`                                                                                        |
| check              | 点击节点的复选框后触发       | `(data: TreeNodeData, info: { checkedKeys: TreeKey[],checkedNodes: TreeData, halfCheckedKeys: TreeKey[], halfCheckedNodes: TreeData,})` |
| current-change     | 当当前节点改变时触发                   | `(data: TreeNodeData, node: TreeNode)`                                                                                            |
| node-expand        | 当当前节点展开时触发                           | `(data: TreeNodeData, node: TreeNode)`                                                                                            |
| node-collapse      | 当当前节点折叠时触发                          | `(data: TreeNodeData, node: TreeNode)`                                                                                            |

### TreeV2 插槽

| 名称           | 描述                       | 类型                                              |
| -------------- | ------------------------- | ------------------------------------------------- |
| default        | 树节点的自定义内容     | ^[object]`{ node: TreeNode, data: TreeNodeData }` |
| empty ^(2.9.0) | 数据为空时的自定义内容 | —                                                 |

## 类型声明

<details>
  <summary>显示声明</summary>

```ts
type TreeNodeData = Record<string, any>
type TreeKey = string | number
type TreeData = TreeNodeData[]

interface TreeNode {
  key: TreeKey
  level: number
  parent?: TreeNode
  children?: TreeNode[]
  data: TreeNodeData
  disabled?: boolean
  label?: string
  isLeaf?: boolean
  expanded?: boolean
  isEffectivelyChecked?: boolean
}
```

</details>
