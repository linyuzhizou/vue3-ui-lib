

# 穿梭框

## 基本用法

通过 `data` 属性将数据传递给穿梭框。数据需要是一个对象数组，每个对象应具有以下属性：`key` 是数据项的唯一标识，`label` 是显示的文本，`disabled` 表示数据项是否被禁用。目标列表中的项目与绑定到 `v-model` 的变量同步，该变量的值是目标项目键的数组。因此，如果您不希望目标列表初始为空，可以使用数组初始化 `v-model`。

<preview path="../examples/transfer/basic.vue"></preview>

## 可筛选

您可以搜索和筛选数据项。

将 `filterable` 属性设置为 `true` 以启用筛选模式。默认情况下，如果数据项的 `label` 包含搜索关键字，它将被包含在搜索结果中。此外，您可以使用 `filter-method` 属性实现自己的筛选方法。它接受一个方法，并在关键字更改时将搜索关键字和每个数据项传递给它。对于某个数据项，如果该方法返回 true，它将被包含在结果列表中。

<preview path="../examples/transfer/filterable.vue"></preview>

## 可自定义

您可以自定义列表标题、按钮文本、数据项的渲染函数、列表页脚的选中状态文本和列表页脚内容。

分别使用 `titles`、`button-texts`、`render-content` 和 `format` 来自定义列表标题、按钮文本、数据项的渲染函数和列表页头的选中状态文本。此外，您还可以使用作用域插槽来自定义数据项。对于列表页脚内容，提供了两个命名插槽：`left-footer` 和 `right-footer`。另外，如果您希望某些项目初始被选中，可以使用 `left-default-checked` 和 `right-default-checked`。最后，此示例演示了 `change` 事件。请注意，由于 JSFiddle 不支持 JSX 语法，此演示无法在 JSFiddle 中运行。在实际项目中，如果正确配置了相关依赖，`render-content` 将起作用。

<preview path="../examples/transfer/customizable.vue"></preview>

## 自定义空内容 ^(2.9.0)

您可以自定义列表为空或没有筛选结果时的内容。

使用 `left-empty` 和 `right-empty` 插槽来自定义每个面板的空内容。

<preview path="../examples/transfer/empty-content.vue"></preview>

## 属性别名

默认情况下，穿梭框在数据项中查找 `key`、`label` 和 `disabled`。如果您的数据项具有不同的键名，可以使用 `props` 属性定义别名。

此示例中的数据项没有 `key` 或 `label`，而是具有 `value` 和 `desc`。因此，您需要为 `key` 和 `label` 设置别名。

<preview path="../examples/transfer/prop-alias.vue"></preview>

## 穿梭框 API

### 穿梭框属性

| 名称                        | 描述                                                                                                                                                                                                        | 类型                                                               | 默认值   |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ | -------- |
| model-value / v-model       | 绑定值                                                                                                                                                                                                      | ^[array]`Array<string \| number>`                                  | []       |
| data                        | 数据源                                                                                                                                                                                                      | ^[array]`Record<string, any>[]`                                    | []       |
| filterable                  | 穿梭框是否可筛选                                                                                                                                                                                             | ^[boolean]                                                         | false    |
| filter-placeholder          | 筛选输入框的占位符                                                                                                                                                                                           | ^[string]                                                          | —        |
| filter-method               | 自定义筛选方法                                                                                                                                                                                               | ^[Function]`(query: string, item: Record<string, any>) => boolean` | —        |
| target-order                | 目标列表中元素的排序策略。如果设置为 `original`，元素将保持与数据源相同的顺序。如果设置为 `push`，新添加的元素将被推到底部。如果设置为 `unshift`，新添加的元素将被插入到顶部 | ^[enum]`'original' \| 'push' \| 'unshift'`                         | original |
| titles                      | 自定义列表标题                                                                                                                                                                                               | ^[array]`[string, string]`                                         | []       |
| button-texts                | 自定义按钮文本                                                                                                                                                                                               | ^[array]`[string, string]`                                         | []       |
| render-content              | 数据项的自定义渲染函数                                                                                                                                                                                       | ^[object]`renderContent`                                           | —        |
| format                      | 列表页头中选中状态的文本                                                                                                                                                                                     | ^[object]`TransferFormat`                                          | {}       |
| [props](#类型声明)          | 数据源的属性别名                                                                                                                                                                                             | ^[object]`TransferPropsAlias`                                      | —        |
| left-default-checked        | 左侧列表初始选中数据项的键数组                                                                                                                                                                               | ^[array]`Array<string \| number>`                                  | []       |
| right-default-checked       | 右侧列表初始选中数据项的键数组                                                                                                                                                                               | ^[array]`Array<string \| number>`                                  | []       |
| validate-event              | 是否触发表单验证                                                                                                                                                                                             | ^[boolean]                                                         | true     |

### 穿梭框事件

| 名称               | 描述                                                                         | 类型                                                                                                |
| ------------------ | ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| change             | 右侧列表中的数据项更改时触发                                   | ^[Function]`(value: TransferKey[], direction: TransferDirection, movedKeys: TransferKey[]) => void` |
| left-check-change  | 最终用户更改左侧列表中任何数据项的选中状态时触发  | ^[Function]`(value: TransferKey[], movedKeys?: TransferKey[]) => void`                              |
| right-check-change | 最终用户更改右侧列表中任何数据项的选中状态时触发 | ^[Function]`(value: TransferKey[], movedKeys?: TransferKey[]) => void`                              |

### 穿梭框插槽

| 名称                 | 描述                                                          | 类型                                    |
| -------------------- | -------------------------------------------------------------------- | --------------------------------------- |
| default              | 数据项的自定义内容。                                       | ^[object]`{ option: TransferDataItem }` |
| left-footer          | 左侧列表页脚的内容                                          | —                                       |
| right-footer         | 右侧列表页脚的内容                                         | —                                       |
| left-empty ^(2.9.0)  | 左侧面板为空或没有数据匹配筛选器时的内容  | —                                       |
| right-empty ^(2.9.0) | 右侧面板为空或没有数据匹配筛选器时的内容 | —                                       |

### 穿梭框暴露方法

| 名称       | 描述                                 | 类型                                            |
| ---------- | ------------------------------------------- | ----------------------------------------------- |
| clearQuery | 清除某个面板的筛选关键字 | ^[Function]`(which: TransferDirection) => void` |
| leftPanel  | 左侧面板引用                              | ^[object]`Ref<TransferPanelInstance>`           |
| rightPanel | 右侧面板引用                             | ^[object]`Ref<TransferPanelInstance>`           |

## 穿梭框面板 API

### 穿梭框面板暴露方法

| 名称  | 描述    | 类型      |
| ----- | -------------- | --------- |
| query | 筛选关键字 | ^[string] |

## 类型声明

<details>
  <summary>显示声明</summary>

```ts
import type { h as H, VNode } from 'vue'

type TransferKey = string | number

type TransferDirection = 'left' | 'right'

type TransferDataItem = Record<string, any>

type renderContent = (h: typeof H, option: TransferDataItem) => VNode | VNode[]

interface TransferFormat {
  noChecked?: string
  hasChecked?: string
}

interface TransferPropsAlias {
  label?: string
  key?: string
  disabled?: string
}
```

</details>
