

# 树形控件

显示具有层次结构的数据集。

## 基本用法

基本的树形结构。

<preview path="../examples/tree/basic.vue"></preview>

## 可选

用于节点选择。

此示例还展示了如何异步加载节点数据。

<preview path="../examples/tree/selectable.vue"></preview>

:::warning

当使用 show-checkbox 时，由于 `check-on-click-leaf` 默认为 true，可以通过点击最后一个树子节点的节点来选中它们。

:::

## 懒加载模式下的自定义叶节点

节点的数据直到被点击时才会获取，因此树无法预测节点是否为叶节点。这就是为什么每个节点都会添加一个下拉按钮，如果它是叶节点，点击时下拉按钮会消失。也就是说，您也可以提前告诉树节点是否为叶节点，避免在叶节点前渲染下拉按钮。

<preview path="../examples/tree/custom-leaf.vue"></preview>

## 多次懒加载 ^(2.6.3)

当远程懒加载节点数据时，懒加载有时可能会失败。在这种情况下，您可以调用 reject 来保持节点状态不变，并允许继续远程加载。

<preview path="../examples/tree/multiple-times-load.vue"></preview>

## 禁用复选框

节点的复选框可以设置为禁用。

在示例中，'disabled' 属性在 defaultProps 中声明，并且一些节点被设置为 'disabled:true'。相应的复选框被禁用且无法点击。

<preview path="../examples/tree/disabled.vue"></preview>

## 默认展开和默认选中

树节点可以初始展开或选中。

使用 `default-expanded-keys` 和 `default-checked-keys` 分别设置初始展开和初始选中的节点。注意，要使它们工作，需要 `node-key`。它的值是数据对象中键的名称，该键的值在整个树中应该是唯一的。

<preview path="../examples/tree/default-state.vue"></preview>

## 检查树节点

此示例展示了如何获取和设置选中的节点。两种方法都可以实现：节点和键。如果采用键方法，则需要 `node-key`。

<preview path="../examples/tree/checking-tree.vue"></preview>

## 自定义节点内容

可以自定义树节点的内容，因此您可以按需添加图标或按钮。

有两种自定义树节点模板的方法：`render-content` 和作用域插槽。使用 `render-content` 分配一个返回树节点内容的渲染函数。有关渲染函数的详细介绍，请参阅 Vue 的文档。如果喜欢作用域插槽，您将可以访问 `node` 和 `data`，分别代表当前节点的 TreeNode 对象和节点数据。注意，`render-content` 演示无法在 JSFiddle 中运行，因为它不支持 JSX 语法。在实际项目中，如果正确配置了相关依赖，`render-content` 将起作用。

<preview path="../examples/tree/customized-node.vue"></preview>

## 自定义节点类

可以自定义树节点的类。

使用 `props.class` 构建节点的类名。

<preview path="../examples/tree/custom-node-class.vue"></preview>

## 树节点筛选

可以筛选树节点。

调用 Tree 实例的 `filter` 方法来筛选树节点。其参数是筛选关键字。注意，要使它工作，`filter-node-method` 是必需的，其值是筛选方法。

<preview path="../examples/tree/filtering.vue"></preview>

## 手风琴模式

同一级别一次只能展开一个节点。

<preview path="../examples/tree/accordion.vue"></preview>

## 可拖拽

通过添加 `draggable` 属性，可以拖放树节点。

<preview path="../examples/tree/draggable.vue"></preview>

## 树形控件 API

### 树形控件属性

| 名称                         | 描述                                                                                                                                                                                                                                                           | 类型                                                   | 默认值 |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | ------- |
| data                         | 树数据                                                                                                                                                                                                                                                         | ^[array]`Array<{[key: string]: any}>`                  | —       |
| empty-text                   | 数据为空时显示的文本                                                                                                                                                                                                                                           | ^[string]                                              | —       |
| node-key                     | 节点的唯一标识键名，其值在整个树中应唯一                                                                                                                                                                                                                          | ^[string]                                              | —       |
| [props](#props)              | 配置选项，详见下表                                                                                                                                                                                                                                             | ^[object]                                              | —       |
| render-after-expand          | 是否仅在父节点第一次展开时渲染子节点                                                                                                                                                                                                                             | ^[boolean]                                             | true    |
| load                         | 加载子树数据的方法，仅在 `lazy` 为 true 时有效                                                                                                                                                                                                                  | ^[Function]`(node, resolve, reject) => void`           | —       |
| render-content               | 树节点的渲染函数                                                                                                                                                                                                                                               | ^[Function]`(h, { node, data, store }) => void`        | —       |
| highlight-current            | 是否高亮当前节点                                                                                                                                                                                                                                              | ^[boolean]                                             | false   |
| default-expand-all           | 是否默认展开所有节点                                                                                                                                                                                                                                            | ^[boolean]                                             | false   |
| expand-on-click-node         | 点击节点时是否展开或折叠节点，如果为 false，则仅当点击箭头图标时展开或折叠节点。                                                                                                                                                                                      | ^[boolean]                                             | true    |
| check-on-click-node          | 点击节点时是否选中或取消选中节点，如果为 false，则节点只能通过点击复选框来选中或取消选中。                                                                                                                                                                             | ^[boolean]                                             | false   |
| check-on-click-leaf ^(2.9.6) | 点击叶节点（最后一个子节点）时是否选中或取消选中节点。                                                                                                                                                                                                             | ^[boolean]                                             | true    |
| auto-expand-parent           | 子节点展开时是否展开父节点                                                                                                                                                                                                                                       | ^[boolean]                                             | true    |
| default-expanded-keys        | 初始展开节点的键数组                                                                                                                                                                                                                                            | ^[array]`Array<string \| number>`                      | —       |
| show-checkbox                | 节点是否可选                                                                                                                                                                                                                                                  | ^[boolean]                                             | false   |
| check-strictly               | 当 `show-checkbox` 为 `true` 时，节点的选中状态是否不影响其父节点和子节点                                                                                                                                                                                         | ^[boolean]                                             | false   |
| default-checked-keys         | 初始选中节点的键数组                                                                                                                                                                                                                                            | ^[array]`Array<string \| number>`                      | —       |
| current-node-key             | 初始选中节点的键                                                                                                                                                                                                                                               | ^[string] / ^[number]                                  | —       |
| filter-node-method           | 使用筛选方法时，将在每个节点上执行此函数。如果返回 `false`，树节点将被隐藏。                                                                                                                                                                                         | ^[Function]`(value, data, node) => boolean`            | —       |
| accordion                    | 同一级别是否一次只能展开一个节点                                                                                                                                                                                                                                 | ^[boolean]                                             | false   |
| indent                       | 相邻层级节点之间的水平缩进（像素）                                                                                                                                                                                                                                | ^[number]                                              | 18      |
| icon                         | 自定义树节点图标组件                                                                                                                                                                                                                                            | ^[string] / ^[Component]                               | —       |
| lazy                         | 是否懒加载叶节点，与 `load` 属性一起使用                                                                                                                                                                                                                         | ^[boolean]                                             | false   |
| draggable                    | 是否启用树节点拖放                                                                                                                                                                                                                                             | ^[boolean]                                             | false   |
| allow-drag                   | 拖拽节点前执行的函数。如果返回 `false`，则节点无法拖拽。                                                                                                                                                                                                          | ^[Function]`(node) => boolean`                         | —       |
| allow-drop                   | 拖拽节点放置前执行的函数。如果返回 `false`，则拖拽节点无法放置在目标节点上。`type` 有三个可能的值：'prev'（在目标节点之前插入拖拽节点）、'inner'（将拖拽节点插入到目标节点）和 'next'（在目标节点之后插入拖拽节点） | ^[Function]`(draggingNode, dropNode, type) => boolean` | —       |

### props

| 属性     | 描述                                                                           | 类型                                             | 默认值 |
| -------- | ----------------------------------------------------------------------------- | ------------------------------------------------ | ------- |
| label    | 指定节点对象中哪个键用作节点的标签                                             | ^[string] / ^[Function]`(data, node) => string`  | —       |
| children | 指定哪个节点对象用作节点的子树                                                 | ^[string]                                        | —       |
| disabled | 指定节点对象中哪个键表示节点的复选框是否禁用                                   | ^[string] / ^[Function]`(data, node) => boolean` | —       |
| isLeaf   | 指定节点是否为叶节点，仅在启用懒加载时有效                                     | ^[string] / ^[Function]`(data, node) => boolean` | —       |
| class    | 自定义节点类名                                                                | ^[string] / ^[Function]`(data, node) => string`  | —       |

### 暴露方法

`Tree` 有以下方法，返回当前选中的节点数组。

| 方法              | 描述                                                                                                                               | 参数                                                                                                                                                                                                                                                                                  |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| filter            | 筛选所有树节点，筛选后的节点将被隐藏                                                                                                     | 接受一个参数，该参数将用作 filter-node-method 的第一个参数                                                                                                                                                                                                                             |
| updateKeyChildren | 为节点设置新数据，仅在分配了 `node-key` 时有效                                                                                         | (key, data) 接受两个参数：1. 节点的键 2. 新数据                                                                                                                                                                                                                                       |
| getCheckedNodes   | 如果节点可选（`show-checkbox` 为 `true`），返回当前选中的节点数组                                                                       | (leafOnly, includeHalfChecked) 接受两个布尔类型参数：1. 默认值为 `false`。如果参数为 `true`，则仅返回当前选中的子节点数组。2. 默认值为 `false`。如果参数为 `true`，则返回值包含半选中的节点                                                                                          |
| setCheckedNodes   | 设置某些节点为选中，仅在分配了 `node-key` 时有效                                                                                       | (nodes, leafOnly) 接受两个参数：1. 要选中的节点对象数组 2. 布尔参数。如果设置为 `true`，则仅设置叶节点的选中状态。默认值为 `false`                                                                                                                                               |
| getCheckedKeys    | 如果节点可选（`show-checkbox` 为 `true`），返回当前选中的节点键数组                                                                     | (leafOnly) 接受一个布尔类型参数，默认值为 `false`。如果参数为 `true`，则仅返回当前选中的子节点数组。                                                                                                                                                                                   |
| setCheckedKeys    | 设置某些节点为选中，仅在分配了 `node-key` 时有效                                                                                       | (keys, leafOnly) 接受两个参数：1. 要选中的节点键数组 2. 布尔参数。如果设置为 `true`，则仅设置叶节点的选中状态。默认值为 `false`                                                                                                                                                 |
| setChecked        | 设置节点是否选中，仅在分配了 `node-key` 时有效                                                                                         | (key/data, checked, deep) 接受三个参数：1. 要选中的节点的键或数据 2. 布尔类型参数，表示是否选中。3. 布尔类型参数，表示是否深度（注意 `check-strictly` 必须为 `false`）                                                                                                                 |
| getHalfCheckedNodes | 如果节点可选（`show-checkbox` 为 `true`），返回当前半选中的节点数组                                                                   | —                                                                                                                                                                                                                                                                                     |
| getHalfCheckedKeys | 如果节点可选（`show-checkbox` 为 `true`），返回当前半选中的节点键数组                                                                   | —                                                                                                                                                                                                                                                                                     |
| getCurrentKey     | 返回高亮节点的键（如果没有节点高亮则为 null）                                                                                         | —                                                                                                                                                                                                                                                                                     |
| getCurrentNode    | 返回高亮节点的数据（如果没有节点高亮则为 null）                                                                                        | —                                                                                                                                                                                                                                                                                     |
| setCurrentKey     | 通过键设置高亮节点，仅在分配了 `node-key` 时有效                                                                                      | (key, shouldAutoExpandParent=true) 1. 要高亮显示的节点的键。如果为 `null`，则取消当前高亮节点 2. 是否自动展开父节点                                                                                                                                                                     |
| setCurrentNode    | 设置高亮节点，仅在分配了 `node-key` 时有效                                                                                            | (node, shouldAutoExpandParent=true) 1. 要高亮显示的节点 2. 是否自动展开父节点                                                                                                                                                                                                            |
| getNode           | 通过数据或键获取节点                                                                                                                  | (data) 节点的数据或键                                                                                                                                                                                                                                                                 |
| remove            | 移除节点，仅在分配了 node-key 时有效                                                                                                  | (data) 要删除的节点的数据或节点                                                                                                                                                                                                                                                        |
| append            | 在树中给定节点后追加子节点                                                                                                            | (data, parentNode) 1. 要追加的子节点数据 2. 父节点的数据、键或节点                                                                                                                                                                                                                      |
| insertBefore      | 在树中给定节点前插入节点                                                                                                              | (data, refNode) 1. 要插入的节点数据 2. 参考节点的数据、键或节点                                                                                                                                                                                                                         |
| insertAfter       | 在树中给定节点后插入节点                                                                                                              | (data, refNode) 1. 要插入的节点数据 2. 参考节点的数据、键或节点                                                                                                                                                                                                                         |

### 事件

| 名称             | 描述                                               | 参数                                                                                                                                                                                       |
| ---------------- | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| node-click       | 点击节点时触发                                     | 四个参数：对应被点击节点的节点对象，TreeNode 的 `node` 属性，TreeNode 本身，事件对象                                                                                                       |
| node-contextmenu | 右键点击节点时触发                                 | 四个参数：事件，对应被点击节点的节点对象，TreeNode 的 `node` 属性，TreeNode 本身                                                                                                          |
| check-change     | 节点选中状态改变时触发                             | 三个参数：对应选中状态改变的节点的节点对象，节点是否被选中，节点的子树是否有选中的节点                                                                                                     |
| check            | 点击节点复选框后触发                               | 两个参数：对应被选中/取消选中的节点的节点对象，树选中状态对象，该对象有四个属性：checkedNodes、checkedKeys、halfCheckedNodes、halfCheckedKeys                                             |
| current-change   | 当前节点改变时触发                                 | 两个参数：对应当前节点的节点对象，TreeNode 的 `node` 属性                                                                                                                                   |
| node-expand      | 当前节点展开时触发                                 | 三个参数：对应被展开节点的节点对象，TreeNode 的 `node` 属性，TreeNode 本身                                                                                                               |
| node-collapse    | 当前节点折叠时触发                                 | 三个参数：对应被折叠节点的节点对象，TreeNode 的 `node` 属性，TreeNode 本身                                                                                                               |
| node-drag-start  | 开始拖拽时触发                                     | 两个参数：对应拖拽节点的节点对象，事件                                                                                                                                                   |
| node-drag-enter  | 拖拽节点进入另一个节点时触发                         | 三个参数：对应拖拽节点的节点对象，对应进入节点的节点对象，事件                                                                                                                             |
| node-drag-leave  | 拖拽节点离开节点时触发                             | 三个参数：对应拖拽节点的节点对象，对应离开节点的节点对象，事件                                                                                                                             |
| node-drag-over   | 在节点上拖拽时触发（类似 mouseover 事件）           | 三个参数：对应拖拽节点的节点对象，对应拖拽经过节点的节点对象，事件                                                                                                                         |
| node-drag-end    | 拖拽结束时触发                                     | 四个参数：对应拖拽节点的节点对象，对应拖拽结束节点的节点对象（可能为 `undefined`），节点放置类型（before / after / inner），事件                                                         |
| node-drop        | 拖拽节点放置后触发                                 | 四个参数：对应拖拽节点的节点对象，对应放置节点的节点对象，节点放置类型（before / after / inner），事件                                                                                     |

### 插槽

| 名称           | 描述                       | 类型                                                                                |
| -------------- | ------------------------- | ----------------------------------------------------------------------------------- |
| default        | 树节点的自定义内容     | ^[object]`{ node: UnwrapRef<RootTreeType['root']>, data: Tree \| TreeOptionProps }` |
| empty ^(2.3.4) | 数据为空时的自定义内容 | —                                                                                   |

## 类型声明

<details>
  <summary>显示声明</summary>

```ts
interface RootTreeType {
  root: Ref<Node>
  // ...
}

// UnwrapRef<RootTreeType['root']> => Node
type Node = {
  canFocus: boolean
  checked: boolean
  childNodes: Node[]
  data: TreeNodeData
  expanded: boolean
  id: number
  indeterminate: boolean
  isCurrent: boolean
  isEffectivelyChecked: boolean
  isLeaf?: boolean
  isLeafByUser?: boolean
  level: number
  loaded: boolean
  loading: boolean
  parent: Node | null
  store: TreeStore
  text: string | null
  visible: boolean
}

// TreeNodeData => Tree / TreeOptionProps
// Tree type is your prop type.
// TreeOptionProps is default prop type
interface TreeOptionProps {
  children?: string
  label?: string | ((data: TreeNodeData, node: Node) => string)
  disabled?: string | ((data: TreeNodeData, node: Node) => boolean)
  isLeaf?: string | ((data: TreeNodeData, node: Node) => boolean)
  class?: (
    data: TreeNodeData,
    node: Node
  ) => string | { [key: string]: boolean }
}
```

</details>
