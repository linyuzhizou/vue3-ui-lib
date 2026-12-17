

# Anchor 锚点

通过锚点，您可以快速找到当前页面上信息内容的位置。

## 基础用法

最基本的用法

<preview path="../examples/anchor/basic.vue"></preview>

## 水平模式

水平对齐的锚点

:::tip

水平模式不支持 `sub-link` 插槽

:::

<preview path="../examples/anchor/horizontal.vue"></preview>

## 滚动容器

自定义滚动区域，使用 `offset` 属性可以设置锚点滚动偏移量，监听 `link-click` 事件并阻止浏览器默认行为，这样就不会改变历史记录。

<preview path="../examples/anchor/scroll.vue"></preview>

## 锚点链接变化

监听锚点链接变化

<preview path="../examples/anchor/change.vue"></preview>

## 下划线类型

设置 `type="underline"` 改为下划线类型

<preview path="../examples/anchor/underline.vue"></preview>

## 固钉模式

使用固钉组件将锚点固定在页面内。

<preview path="../examples/anchor/affix.vue"></preview>

## Anchor API

### Anchor Attributes

| 属性                   | 描述                                                | 类型                                   | 默认值    |
| -------------------------- | ---------------------------------------------------------- | -------------------------------------- | ---------- |
| container                  | 滚动容器。                                                 | `string` \| `HTMLElement` \| `Window ` | —          |
| offset                     | 设置锚点滚动的偏移量。                                     | `number`                               | 0          |
| bound                      | 元素开始触发锚点的偏移量。                                 | `number`                               | 15         |
| duration                   | 设置容器滚动的持续时间，单位为毫秒。                        | `number`                               | 300        |
| marker                     | 是否显示标记。                                             | ^[boolean]                             | true       |
| type                       | 设置 Anchor 类型。                                         | ^[enum]`'default' \| 'underline'`      | `default`  |
| direction                  | 设置 Anchor 方向。                                         | ^[enum]`'vertical' \| 'horizontal'`    | `vertical` |
| select-scroll-top ^(2.9.2) | 滚动时链接是否在顶部被选中                                 | ^[boolean]                             | false      |

### Anchor Events

| Name   | Description                                | Type                                                |
| ------ | ------------------------------------------ | --------------------------------------------------- |
| change | 步骤改变时的回调                           | ^[Function]`(href: string) => void`                 |
| click  | 用户点击链接时触发                         | ^[Function]`(e: MouseEvent, href?: string) => void` |

### Anchor Exposes

| Name     | Description                               | Type                                |
| -------- | ----------------------------------------- | ----------------------------------- |
| scrollTo | 手动滚动到特定位置。                      | ^[Function]`(href: string) => void` |

### Anchor Slots

| Name    | Description               |
| ------- | ------------------------- |
| default | AnchorLink 组件列表       |

### AnchorLink Attributes

| Property | Description                          | Type     | Default |
| -------- | ------------------------------------ | -------- | ------- |
| title    | 锚点链接的文本内容。                 | `string` | —       |
| href     | 锚点链接的地址。                     | `string` | —       |

### AnchorLink Slots

| Name     | Description                     |
| -------- | ------------------------------- |
| default  | 锚点链接的内容。                |
| sub-link | 子链接的插槽。                  |
