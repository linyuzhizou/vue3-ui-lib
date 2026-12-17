

# 分割面板 ^(beta)

水平或垂直划分区域，并自由拖动调整各区域大小。

## 基本用法

最基本的用法，如果没有传递默认大小，将自动平均分割。

<preview path="../examples/splitter/basic.vue"></preview>

## 垂直布局

使用垂直方向。

<preview path="../examples/splitter/vertical.vue"></preview>

## 可折叠

配置 `collapsible` 提供快速收缩功能。您可以使用 `min` 属性来防止折叠后通过拖动展开。

<preview path="../examples/splitter/collapsible.vue"></preview>

## 禁用拖动

当任一面板禁用 `resizable` 时，拖动将被禁用。

<preview path="../examples/splitter/disableDrag.vue"></preview>

## 面板尺寸

`v-model:size` 可以获取面板尺寸。

<preview path="../examples/splitter/size.vue"></preview>

## 懒加载 ^(2.11.0)

当启用 `lazy` 时，面板尺寸在拖动过程中不会实时更新，只有在拖动结束后才会更新。

<preview path="../examples/splitter/lazy.vue"></preview>

## 分割面板 API

### 分割面板属性

| 名称           | 描述                      | 类型                                | 默认值    |
| -------------- | ------------------------ | ----------------------------------- | ---------- |
| layout         | 分割面板的布局方向        | ^[enum]`'horizontal' \| 'vertical'` | horizontal |
| lazy ^(2.11.0) | 是否启用懒加载模式        | ^[boolean]                          | false      |

### 分割面板事件

| 名称               | 描述                                                              | 类型                                                                          |
| ------------------ | ---------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| resize-start       | 开始调整面板大小时触发，`index` 是拖动条索引                     | ^[Function]`(index: number, sizes: number[]) => void`                         |
| resize             | 调整面板大小时触发，`index` 是拖动条索引                        | ^[Function]`(index: number, sizes: number[]) => void`                         |
| resize-end         | 面板调整大小结束时触发，`index` 是拖动条索引                     | ^[Function]`(index: number, sizes: number[]) => void`                         |
| collapse ^(2.10.3) | 面板折叠时触发，`index` 是拖动条索引                            | ^[Function]`(index: number, type: 'start' \| 'end', sizes: number[]) => void` |

## 分割面板项 API

### 分割面板项属性

| 名称                | 描述                                         | 类型                  | 默认值 |
| ------------------- | ------------------------------------------- | --------------------- | ------- |
| size / v-model:size | 面板尺寸（像素或百分比）                    | ^[string] / ^[number] | -       |
| min                 | 面板最小尺寸（像素或百分比）                | ^[string] / ^[number] | -       |
| max                 | 面板最大尺寸（像素或百分比）                | ^[string] / ^[number] | -       |
| resizable           | 面板是否可调整大小                          | ^[boolean]            | true    |
| collapsible         | 面板是否可折叠                              | ^[boolean]            | false   |

### 分割面板项事件

| 名称        | 描述                       | 类型                                |
| ----------- | ------------------------- | ----------------------------------- |
| update:size | 面板尺寸变化时触发        | ^[Function]`(size: number) => void` |

### 分割面板项插槽

| 名称              | 描述                                     |
| ----------------- | ---------------------------------------- |
| default           | 面板的默认内容                          |
| start-collapsible | 开始折叠按钮的自定义内容                |
| end-collapsible   | 结束折叠按钮的自定义内容                |

### 分割面板项暴露方法

| 名称                       | 描述                 | 类型                           |
| -------------------------- | ------------------- | ------------------------------ |
| splitterPanelRef ^(2.11.9) | 分割面板项 HTML 元素 | ^[object]`Ref<HTMLDivElement>` |