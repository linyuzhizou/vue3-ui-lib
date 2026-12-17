
# 树形选择器

下拉菜单的树形选择器，结合了 `y-tree` 和 `y-select` 组件的功能。

## 基本用法

用于树形结构的选择器。

<preview path="../examples/tree-select/basic.vue"></preview>

## 选择任意层级

当使用 `check-strictly=true` 属性时，可以选择任意节点，否则仅支持叶节点。

:::tip

当使用 `show-checkbox` 时，由于 `check-on-click-node` 默认为 false，只能通过勾选来选中，您可以将其设置为 true，然后点击节点即可选中。

:::

<preview path="../examples/tree-select/check-strictly.vue"></preview>

:::warning

当使用 show-checkbox 时，由于 `check-on-click-leaf` 默认为 true，最后一个树子节点可以通过点击其节点来选中。

:::

## 多选

使用点击或复选框进行多选。

<preview path="../examples/tree-select/multiple.vue"></preview>

## 禁用选择

使用 disabled 字段禁用选项。

<preview path="../examples/tree-select/disabled.vue"></preview>

## 可筛选

使用关键字筛选或自定义筛选方法。`filterMethod` 可以自定义数据的筛选方法，`filterNodeMethod` 可以自定义数据节点的筛选方法。

<preview path="../examples/tree-select/filterable.vue"></preview>

## 自定义内容

自定义树节点的内容。

<preview path="../examples/tree-select/slots.vue"></preview>

## 懒加载

树节点的懒加载，适用于大数据列表。

<preview path="../examples/tree-select/lazy.vue"></preview>

## 使用 node-key 属性

默认情况下 `modelValue` 查找的是 `value` 键。对于不同的数据结构，必须提供 `node-key` 才能正常工作。

:::tip

1. `node-key` 在整个树中应该是唯一的。
2. `value-key` 与 `node-key` 具有相同的目标。
3. 与选择器组件相反，树形选择器无法检索对象值。

:::

<preview path="../examples/tree-select/node-key.vue"></preview>

## API

### 属性

由于此组件结合了 `y-tree` 和 `y-select` 组件的功能，原始属性未作更改，因此不再重复，请前往原始组件查看文档。

| 属性                              | 暴露方法                            | 事件                              | 插槽                              |
| --------------------------------- | ----------------------------------- | --------------------------------- | --------------------------------- |
| [tree](./tree.md#attributes)      | [tree](./tree.md#exposes)          | [tree](./tree.md#events)          | [tree](./tree.md#slots)          |
| [select](./select.md#select-attributes) | [select](./select.md#select-exposes) | [select](./select.md#select-events) | [select](./select.md#select-slots) |

#### 自有属性

| 名称                 | 描述                                                                 | 类型                    | 默认值 |
| -------------------- | ------------------------------------------------------------------- | ----------------------- | ------ |
| cache-data ^(2.2.26) | 懒加载节点的缓存数据，结构与数据相同，用于获取未加载数据的标签 | ^[array]`CacheOption[]` | []     |

### 暴露方法

:::warning

tree 和 select 组件下的暴露方法已**弃用**，并**将在** ^(3.0.0) 中移除，请在其组件层下使用：`tree` 和 `select`。

:::

| 名称                                 | 描述                                                                                                               | 类型                                                                                                                                                                                                                                                                                        |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| treeRef ^(2.11.3)                    | 树组件实例                                                                                                         | `TreeInstance`                                                                                                                                                                                                                                                                              |
| selectRef ^(2.11.3)                  | 选择器组件实例                                                                                                     | `SelectInstance`                                                                                                                                                                                                                                                                            |
| filter ^(已弃用)                     | 筛选所有树节点，筛选后的节点将被隐藏                                                                               | 接受一个参数，该参数将用作 filter-node-method 的第一个参数                                                                                                                                                                                                                                     |
| updateKeyChildren ^(已弃用)          | 为节点设置新数据，仅在分配了 `node-key` 时有效                                                                     | (key, data) 接受两个参数：1. 节点的键 2. 新数据                                                                                                                                                                                                                                               |
| getCheckedNodes ^(已弃用)            | 如果节点可选（`show-checkbox` 为 `true`），返回当前选中的节点数组                                                   | (leafOnly, includeHalfChecked) 接受两个布尔类型参数：1. 默认值为 `false`。如果参数为 `true`，则仅返回当前选中的子节点数组。2. 默认值为 `false`。如果参数为 `true`，返回值包含半选中的节点                                                                                                  |
| setCheckedNodes ^(已弃用)            | 设置某些节点为选中，仅在分配了 `node-key` 时有效                                                                    | 要选中的节点数组                                                                                                                                                                                                                                                                               |
| getCheckedKeys ^(已弃用)             | 如果节点可选（`show-checkbox` 为 `true`），返回当前选中的节点键数组                                                  | (leafOnly) 接受一个布尔类型参数，默认值为 `false`。如果参数为 `true`，则仅返回当前选中的子节点数组。                                                                                                                                                                                           |
| setCheckedKeys ^(已弃用)             | 设置某些节点为选中，仅在分配了 `node-key` 时有效                                                                    | (keys, leafOnly) 接受两个参数：1. 要选中的节点键数组 2. 布尔参数。如果设置为 `true`，则仅设置叶节点的选中状态。默认值为 `false`。                                                                                                                                                             |
| setChecked ^(已弃用)                 | 设置节点是否选中，仅在分配了 `node-key` 时有效                                                                      | (key/data, checked, deep) 接受三个参数：1. 要选中的节点的键或数据 2. 布尔类型参数，表示是否选中。3. 布尔类型参数，表示是否深度。                                                                                                                                                             |
| getHalfCheckedNodes ^(已弃用)       | 如果节点可选（`show-checkbox` 为 `true`），返回当前半选中的节点数组                                                 | —                                                                                                                                                                                                                                                                                           |
| getHalfCheckedKeys ^(已弃用)        | 如果节点可选（`show-checkbox` 为 `true`），返回当前半选中的节点键数组                                                 | —                                                                                                                                                                                                                                                                                           |
| getCurrentKey ^(已弃用)              | 返回高亮节点的键（如果没有节点高亮则为 null）                                                                       | —                                                                                                                                                                                                                                                                                           |
| getCurrentNode ^(已弃用)             | 返回高亮节点的数据（如果没有节点高亮则为 null）                                                                      | —                                                                                                                                                                                                                                                                                           |
| setCurrentKey ^(已弃用)              | 通过键设置高亮节点，仅在分配了 `node-key` 时有效                                                                    | (key, shouldAutoExpandParent=true) 1. 要高亮显示的节点的键。如果为 `null`，则取消当前高亮节点 2. 是否自动展开父节点                                                                                                                                                                             |
| setCurrentNode ^(已弃用)             | 设置高亮节点，仅在分配了 `node-key` 时有效                                                                          | (node, shouldAutoExpandParent=true) 1. 要高亮显示的节点 2. 是否自动展开父节点                                                                                                                                                                                                                  |
| getNode ^(已弃用)                   | 通过数据或键获取节点                                                                                               | (data) 节点的数据或键                                                                                                                                                                                                                                                                         |
| remove ^(已弃用)                    | 移除节点，仅在分配了 node-key 时有效                                                                               | (data) 要删除的节点的数据或节点                                                                                                                                                                                                                                                               |
| append ^(已弃用)                    | 向树中的给定节点追加子节点                                                                                         | (data, parentNode) 1. 要追加的子节点数据 2. 父节点的数据、键或节点                                                                                                                                                                                                                             |
| insertBefore ^(已弃用)              | 在树中给定节点前插入节点                                                                                           | (data, refNode) 1. 要插入的节点数据 2. 参考节点的数据、键或节点                                                                                                                                                                                                                               |
| insertAfter ^(已弃用)               | 在树中给定节点后插入节点                                                                                           | (data, refNode) 1. 要插入的节点数据 2. 参考节点的数据、键或节点                                                                                                                                                                                                                               |
| focus ^(已弃用)                     | 聚焦输入框组件                                                                                                   | ^[Function]`() => void`                                                                                                                                                                                                                                                                     |
| blur ^(已弃用)                      | 失焦输入框组件，并隐藏下拉框                                                                                       | ^[Function]`() => void`                                                                                                                                                                                                                                                                     |
| selectedLabel ^(2.8.5) ^(已弃用) | 获取当前选中的标签                                                                                               | ^[object]`ComputedRef<string \| string[]>`                                                                                                                                                                                                                                                  |

## 类型声明

<details>
  <summary>显示声明</summary>

```ts
type CacheOption = {
  value: string | number | boolean | object
  currentLabel: string | number
  isDisabled: boolean
}
```

</details>
