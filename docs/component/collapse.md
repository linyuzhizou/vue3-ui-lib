

# Collapse 折叠面板

使用折叠面板来存储内容。

## 基础用法

您可以展开多个面板

<preview path="../examples/collapse/basic.vue"></preview>

## 手风琴模式

在手风琴模式下，一次只能展开一个面板

使用 `accordion` 属性激活手风琴模式。

<preview path="../examples/collapse/accordion.vue"></preview>

## 自定义标题

除了使用 `title` 属性外，您还可以使用命名插槽自定义面板标题，这使得添加自定义内容（例如图标）成为可能。

:::tip

从 ^(2.9.10) 版本开始，`title` 插槽提供了一个 `isActive` 属性，指示当前折叠项是否处于活动状态。

:::

<preview path="../examples/collapse/customization.vue"></preview>

## 自定义图标 ^(2.8.3)

除了使用 `icon` 属性外，您还可以使用命名插槽自定义面板项的图标，这使得添加自定义内容成为可能。

<preview path="../examples/collapse/custom-icon.vue"></preview>

## Custom icon position ^(2.9.10)

using the `expand-icon-position` attribute, you can customize icon position.

<preview path="../examples/collapse/custom-icon-position.vue"></preview>

## Prevent collapsing ^(2.9.11)

set the `before-collapse` property, If `false` is returned or a `Promise` is returned and then is rejected, will stop collapsing.

<preview path="../examples/collapse/prevent-collapsing.vue"></preview>

## Collapse API

### Collapse Attributes

| Name                           | Description                                                                                                                                          | Type                                           | Default |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- | ------- |
| model-value / v-model          | 当前活动的面板，手风琴模式下类型为 `string`，否则为 `array`                                                              | ^[string] / ^[array]                           | []      |
| accordion                      | 是否激活手风琴模式                                                                                                                   | ^[boolean]                                     | false   |
| expand-icon-position ^(2.9.10) | 设置展开图标位置                                                                                                                             | ^[enum]`'left' \| 'right' `                    | right   |
| before-collapse ^(2.9.11)      | 折叠状态改变前的 before-collapse 钩子。如果返回 `false` 或返回一个 `Promise` 然后被拒绝，将停止折叠 | ^[Function]`() => Promise<boolean> \| boolean` | —       |

### Collapse 事件

| 名称   | 描述                                                                                                   | 类型                                                |
| ------ | ------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| change | 当活动面板改变时触发，手风琴模式下参数类型为 `string`，否则为 `array` | ^[Function]`(activeNames: array \| string) => void` |

### Collapse 插槽

| 名称    | 描述               | 子标签       |
| ------- | ------------------------- | ------------- |
| default | 自定义默认内容 | Collapse Item |

### Collapse Exposes

| Name           | Description                  | Type                                                     |
| -------------- | ---------------------------- | -------------------------------------------------------- |
| activeNames    | currently active panel names | ^[object]`ComputedRef<(string \| number)[]>`             |
| setActiveNames | set active panel names       | ^[Function]`(activeNames: (string \| number)[]) => void` |

## Collapse Item API

### Collapse Item Attributes

| Name          | Description                        | Type                     | Default    |
| ------------- | ---------------------------------- | ------------------------ | ---------- |
| name          | 面板的唯一标识 | ^[string] / ^[number]    | —          |
| title         | 面板的标题                 | ^[string]                | ''         |
| icon ^(2.8.3) | 折叠项的图标          | ^[string] / ^[Component] | ArrowRight |
| disabled      | 禁用折叠项          | ^[boolean]               | false      |

### Collapse Item 插槽

| 名称          | 描述                    | 类型                             |
| ------------- | ------------------------------ | -------------------------------- |
| default       | Collapse Item 的内容       | —                                |
| title         | Collapse Item 标题的内容 | ^[object]`{ isActive: boolean }` |
| icon ^(2.8.3) | Collapse Item 图标的内容  | ^[object]`{ isActive: boolean }` |

### Collapse Item 暴露

| 名称     | 描述                                 | 类型                                         |
| -------- | ------------------------------------------- | -------------------------------------------- |
| isActive | whether the current collapse item is active | ^[object]`ComputedRef<boolean \| undefined>` |
