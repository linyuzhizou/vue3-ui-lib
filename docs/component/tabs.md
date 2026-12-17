

# 标签页

将相关但属于不同类型的数据集合进行划分。

## 基本用法

基础简洁的标签页。

标签页提供选择性卡片功能。默认情况下第一个标签页被选为激活状态，您可以通过设置 `value` 属性来激活任何标签页。

<preview path="../examples/tabs/basic.vue"></preview>

## 卡式风格

样式为卡片的标签页。

设置 `type` 为 `card` 可以获得卡式风格的标签页。

<preview path="../examples/tabs/card-style.vue"></preview>

## 边框卡片

带边框的卡片标签页。

设置 `type` 为 `border-card`。

<preview path="../examples/tabs/border-card.vue"></preview>

## 标签页位置

您可以使用 `tab-position` 属性设置标签页的位置。

您可以从四个方向中选择：`tabPosition="left|right|top|bottom"`

<preview path="../examples/tabs/tab-position.vue"></preview>

## 自定义标签

您可以使用命名插槽自定义标签标题内容。

<preview path="../examples/tabs/custom-tab.vue"></preview>

## 添加和关闭标签页

只有卡式类型的标签页支持可添加和可关闭。

<preview path="../examples/tabs/dynamic-tabs.vue"></preview>

## 自定义添加按钮图标 ^(2.4.0)

<preview path="../examples/tabs/customized-add-button-icon.vue"></preview>

## 自定义新标签页的触发按钮

<preview path="../examples/tabs/customized-trigger.vue"></preview>

## 默认值 ^(2.11.9)

<preview path="../examples/tabs/default-value.vue"></preview>

## 标签页 API

### 标签页属性

| 名称                    | 描述                                                                                                                             | 类型                                                                                             | 默认值    |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ---------- |
| model-value / v-model   | 绑定值，选中标签页的名称，默认值为第一个标签页的名称                                                                                     | ^[string] / ^[number]                                                                            | —          |
| default-value ^(2.11.9) | 初始渲染时应激活的标签页的值（避免初始过渡）                                                                                             | ^[string] / ^[number]                                                                            | —          |
| type                    | 标签页的类型                                                                                                                             | ^[enum]`'' \| 'card' \| 'border-card'`                                                           | ''         |
| closable                | 标签页是否可关闭                                                                                                                 | ^[boolean]                                                                                       | false      |
| addable                 | 标签页是否可添加                                                                                                                  | ^[boolean]                                                                                       | false      |
| editable                | 标签页是否可添加和可关闭                                                                                                     | ^[boolean]                                                                                       | false      |
| tab-position            | 标签页的位置                                                                                                                        | ^[enum]`'top' \| 'right' \| 'bottom' \| 'left'`                                                  | top        |
| stretch                 | 标签页宽度是否自动适应其容器                                                                                   | ^[boolean]                                                                                       | false      |
| before-leave            | 切换标签页前的钩子函数。如果返回 `false` 或返回 `Promise` 并被拒绝，切换将被阻止 | ^[Function]`(activeName: TabPaneName, oldActiveName: TabPaneName) => Awaitable<void \| boolean>` | () => true |
| tabindex ^(2.11.7)      | 标签页的 tabindex                                                                                                                           | ^[string] / ^[number]                                                                            | 0          |

### 标签页事件

| 名称       | 描述                                           | 参数                                                                           |
| ---------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------ |
| tab-click  | 点击标签页时触发                        | ^[Function]`(pane: TabsPaneContext, ev: Event) => void`                              |
| tab-change | `activeName` 改变时触发                 | ^[Function]`(name: TabPaneName) => void`                                             |
| tab-remove | 点击标签页移除按钮时触发            | ^[Function]`(name: TabPaneName) => void`                                             |
| tab-add    | 点击标签页添加按钮时触发               | ^[Function]`() => void`                                                              |
| edit       | 点击标签页添加按钮或移除按钮时触发 | ^[Function]`(paneName: TabPaneName \| undefined, action: 'remove' \| 'add') => void` |

### 标签页插槽

| 名称                           | 描述               | 子标签  |
| ------------------------------ | ------------------------- | -------- |
| default                        | 自定义默认内容 | Tab-pane |
| add-icon ^(2.5.4)              | 自定义添加按钮图标 | —        |
| addIcon ^(2.4.0) ^(已弃用) | 自定义添加按钮图标 | —        |

### 标签页暴露方法

| 名称                | 描述                | 类型                                        |
| ------------------- | -------------------------- | ------------------------------------------- |
| currentName         | 当前激活的标签页名称   | ^[object]`Ref<TabPaneName>`                 |
| tabNavRef ^(2.9.10) | 标签导航组件实例 | ^[object]`Ref<TabNavInstance \| undefined>` |

## 标签导航 API

### 标签导航暴露方法

| 名称                 | 描述                 | 类型                                        |
| -------------------- | --------------------------- | ------------------------------------------- |
| scrollToActiveTab    | 滚动到激活的标签页    | ^[Function]`() => Promise<void>`            |
| removeFocus          | 移除焦点状态         | ^[Function]`() => boolean`                  |
| tabListRef ^(2.9.10) | y-tabs__nav HTML 元素 | ^[object]`Ref<HTMLDivElement \| undefined>` |
| tabBarRef ^(2.9.10)  | y-tabs__nav bar 实例 | ^[object]`Ref<TabBarInstance \| undefined>` |

## 标签页项 API

### 标签页项属性

| 名称     | 描述                                                                                                                                                                         | 类型                  | 默认值 |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | ------- |
| label    | 标签页的标题                                                                                                                                                                    | ^[string]             | ''      |
| disabled | 标签页是否禁用                                                                                                                                                             | ^[boolean]            | false   |
| name     | 对应标签页名称的标识符，代表标签页项的别名，默认为标签页项在序列中的序号，例如第一个标签页项是 '0' | ^[string] / ^[number] | —       |
| closable | 标签页是否可关闭                                                                                                                                                             | ^[boolean]            | false   |
| lazy     | 标签页是否延迟渲染                                                                                                                                                      | ^[boolean]            | false   |

### 标签页项插槽

| 名称    | 描述        |
| ------- | ------------------ |
| default | 标签页项的内容 |
| label   | 标签页项的标签   |

## 类型声明

<details>
  <summary>显示声明</summary>

```ts
type TabBarInstance = InstanceType<typeof TabBar> & {
  /** @description tab root html element */
  ref: barRef
  /** @description method to manually update tab bar style */
  update
}
```

</details>

## 常见问题

#### 如何使用可排序/可拖拽的标签页？

我们暴露了必要的信息供您自行实现。
您可以使用原生方式实现，[示例](https://tinyurl.com/2jkyw82j)。
或使用 [SortableJs](https://github.com/SortableJS/Sortable)，[示例](https://tinyurl.com/2r8js24y)。