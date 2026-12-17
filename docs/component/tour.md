

# 导览

用于引导用户了解产品的弹窗组件。当您需要引导用户熟悉产品时使用。

## 基本用法

最基本的用法。

<preview path="../examples/tour/basic.vue"></preview>

## 非模态框

使用 `:mask="false"` 使导览成为非模态框。同时建议与 `type="primary"` 一起使用以突出显示导览本身。

<preview path="../examples/tour/non-modal.vue"></preview>

## 位置

更改导览相对于目标的位置，有12个可用位置。当 `target` 为空时，导览将显示在中心。

<preview path="../examples/tour/placement.vue"></preview>

## 自定义遮罩样式

自定义遮罩样式。

<preview path="../examples/tour/mask.vue"></preview>

## 自定义指示器

自定义指示器。

<preview path="../examples/tour/indicator.vue"></preview>

## 目标

目标的各种参数传递类型。字符串和函数类型自 ^(2.5.2) 版本起支持。

<preview path="../examples/tour/target.vue"></preview>

## 导览 API

:::tip
同名的 tour-step 组件配置具有更高优先级
:::

### 导览属性

| 属性                    | 描述                                                                 | 类型                                                                                                                                                                        | 默认值                            |
| ----------------------- | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| append-to               | 导览内容附加到的元素                                                | ^[CSSSelector] / ^[HTMLElement]                                                                                                                                             | `body`                             |
| show-arrow              | 是否显示箭头                                                        | ^[boolean]                                                                                                                                                                  | true                               |
| placement               | 导览卡片相对于目标元素的位置                                        | ^[enum]`'top' \| 'top-start' \| 'top-end' \| 'bottom' \| 'bottom-start' \| 'bottom-end' \| 'left' \| 'left-start' \| 'left-end' \| 'right' \| 'right-start' \| 'right-end'` | `bottom`                           |
| content-style           | 内容的自定义样式                                                    | ^[object]`CSSProperties`                                                                                                                                                    | —                                  |
| mask                    | 是否启用遮罩，通过传递自定义属性更改遮罩样式和填充颜色              | ^[boolean] / ^[Object]`{ style?: CSSProperties; color?: string; }`                                                                                                          | `true`                             |
| gap                     | 遮罩和目标之间的透明间隙                                            | ^[object]`TourGap`                                                                                                                                                          | ^[Object]`{ offset: 6, radius: 2}` |
| type                    | 类型，影响背景颜色和文本颜色                                        | ^[enum]`'default' \| 'primary'`                                                                                                                                             | `default`                          |
| model-value / v-model   | 打开导览                                                            | ^[boolean]                                                                                                                                                                  | `false`                            |
| current / v-model:current | 当前步骤                                                            | ^[number]                                                                                                                                                                   | `0`                                |
| scroll-into-view-options | 支持传递自定义 scrollIntoView 选项                                  | ^[boolean] / ^[object]`ScrollIntoViewOptions`                                                                                                                               | ^[Object]`{ block: 'center' }`     |
| z-index                 | 导览的 zIndex                                                      | ^[number]                                                                                                                                                                   | `2001`                             |
| show-close              | 是否显示关闭按钮                                                    | ^[boolean]                                                                                                                                                                  | `true`                             |
| close-icon              | 自定义关闭图标，默认为 Close                                        | ^[string] / ^[Component]                                                                                                                                                    | —                                  |
| close-on-press-escape   | 是否可以通过按 ESC 键关闭对话框                                     | ^[boolean]                                                                                                                                                                  | `true`                             |
| target-area-clickable   | 使用遮罩时目标元素是否可点击                                        | ^[boolean]                                                                                                                                                                  | `true`                             |

### 导览插槽

| 名称        | 描述               | 类型                                          |
| ----------- | ----------------- | --------------------------------------------- |
| default     | tour-step 组件列表 | —                                             |
| indicators | 自定义指示器       | ^[object]`{ current: number, total: number }` |

### 导览事件

| 名称   | 描述                     | 类型                                   |
| ------ | ----------------------- | -------------------------------------- |
| close  | 关闭时的回调函数        | ^[Function]`(current: number) => void` |
| finish | 完成时的回调函数        | ^[Function]`() => void`                |
| change | 步骤更改时的回调函数    | ^[Function]`(current: number) => void` |

## 导览步骤 API

### 导览步骤属性

| 属性                 | 描述                                                                                                                                                                                            | 类型                                                                                                                                                                        | 默认值   |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| target               | 获取导览卡片指向的元素。为空时使其显示在屏幕中心。字符串和函数类型自 ^(2.5.2) 版本起支持。字符串类型是 document.querySelector 的选择器。 | ^[HTMLElement] / ^[string] / ^[Function]`() => HTMLElement`                                                                                                                 | —         |
| show-arrow           | 是否显示箭头                                                                                                                                                                                   | ^[boolean]                                                                                                                                                                  | —         |
| title                | 标题                                                                                                                                                                                           | ^[string]                                                                                                                                                                   | —         |
| description          | 描述                                                                                                                                                                                           | ^[string]                                                                                                                                                                   | —         |
| placement            | 导览卡片相对于目标元素的位置                                                                                                                                                                   | ^[enum]`'top' \| 'top-start' \| 'top-end' \| 'bottom' \| 'bottom-start' \| 'bottom-end' \| 'left' \| 'left-start' \| 'left-end' \| 'right' \| 'right-start' \| 'right-end'` | `bottom`  |
| content-style        | 内容的自定义样式                                                                                                                                                                               | ^[object]`CSSProperties`                                                                                                                                                    | —         |
| mask                 | 是否启用遮罩，通过传递自定义属性更改遮罩样式和填充颜色                                                                                                                                         | ^[boolean] / ^[Object]`{ style?: CSSProperties; color?: string; }`                                                                                                          | —         |
| type                 | 类型，影响背景颜色和文本颜色                                                                                                                                                                   | ^[enum]`'default' \| 'primary'`                                                                                                                                              | `default` |
| next-button-props    | 下一步按钮的属性                                                                                                                                                                               | ^[Object]`{ children: VueNode \| string; onClick: Function }`                                                                                                               | —         |
| prev-button-props    | 上一步按钮的属性                                                                                                                                                                               | ^[Object]`{ children: VueNode \| string; onClick: Function }`                                                                                                               | —         |
| scroll-into-view-options | 支持传递自定义 scrollIntoView 选项，默认遵循 Tour 的 `scrollIntoViewOptions` 属性                                                                                                            | ^[boolean] / ^[object]`ScrollIntoViewOptions`                                                                                                                               | —         |
| show-close           | 是否显示关闭按钮                                                                                                                                                                               | ^[boolean]                                                                                                                                                                  | —         |
| close-icon           | 自定义关闭图标，默认为 Close                                                                                                                                                                   | ^[string] / ^[Component]                                                                                                                                                    | —         |

### 导览步骤插槽

| 名称    | 描述             |
| ------- | --------------- |
| default | 自定义描述内容 |
| header  | 自定义头部内容 |

### 导览步骤事件

| 名称  | 描述                   | 参数               |
| ----- | --------------------- | ------------------- |
| close | 关闭时的回调函数      | ^[Function]`() => void` |
