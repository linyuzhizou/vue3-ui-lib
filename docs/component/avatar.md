

# Avatar 头像

头像可以用来代表人物或对象。它支持图片、图标或字符。

## 基础用法

使用 `shape` 和 `size` 属性来设置头像的形状和大小。

<preview path="../examples/avatar/basic.vue"></preview>

## 类型

支持图片、图标或字符。

<preview path="../examples/avatar/types.vue"></preview>

## 回退内容

当图片加载错误时的回退内容。

<preview path="../examples/avatar/fallback.vue"></preview>

## 适应容器

设置图片头像如何适应其容器，与 [object-fit](https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit) 相同。

<preview path="../examples/avatar/fit.vue"></preview>

## 头像组 ^(2.13.1)

以头像组的形式显示。

使用标签 `<y-avatar-group>` 来将您的头像分组。

<preview path="../examples/avatar/group.vue"></preview>

## Avatar API

### Avatar Attributes

| Name    | Description                                               | Type                                                              | Default |
| ------- | --------------------------------------------------------- | ----------------------------------------------------------------- | ------- |
| icon    | 表示类型为图标，更多关于图标组件的信息。                 | ^[string] / ^[Component]                                          | —       |
| size    | 头像大小。                                                 | ^[number] / ^[enum]`'large' \| 'default' \| 'small'`              | —       |
| shape   | 头像形状。                                                 | ^[enum]`'circle' \| 'square'`                                     | —       |
| src     | 图片头像的图片源。                                         | `string`                                                          | —       |
| src-set | 图片头像的原生属性 `srcset`。                              | `string`                                                          | —       |
| alt     | 图片头像的原生属性 `alt`。                                 | `string`                                                          | —       |
| fit     | 设置图片头像如何适应其容器。                               | ^[enum]`'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | cover   |

### Avatar Events

| Name  | Description                    | Type                            |
| ----- | ------------------------------ | ------------------------------- |
| error | 当图片加载错误时触发。         | ^[Function]`(e: Event) => void` |

### Avatar Slots

| Name    | Description               |
| ------- | ------------------------- |
| default | 自定义头像内容。          |

## AvatarGroup API ^(2.13.1)

### AvatarGroup Attributes

| Name                     | Description                                                                                                                   | Type                                                                                                                                                                        | Default |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| size                     | 控制头像组中头像的大小                                                                                                         | ^[number] / ^[enum]`'large' \| 'default' \| 'small'`                                                                                                                        | —       |
| shape                    | 控制头像组中头像的形状                                                                                                         | ^[enum]`'circle' \| 'square'`                                                                                                                                               | —       |
| collapse-avatars         | 是否折叠头像                                                                                                                   | ^[boolean]                                                                                                                                                                  | false   |
| collapse-avatars-tooltip | 当鼠标悬停在折叠头像文本上时是否显示所有折叠的头像。要使用此功能，`collapse-avatars` 必须为 true                                    | ^[boolean]                                                                                                                                                                  | false   |
| max-collapse-avatars     | 要显示的最大头像数量。要使用此功能，`collapse-avatars` 必须为 true                                                             | ^[number]                                                                                                                                                                   | 1       |
| effect                   | 工具提示主题，内置主题：`dark` / `light`                                                                                      | ^[enum]`'dark' \| 'light'` / ^[string]                                                                                                                                      | light   |
| placement                | 工具提示的位置                                                                                                                 | ^[enum]`'top' \| 'top-start' \| 'top-end' \| 'bottom' \| 'bottom-start' \| 'bottom-end' \| 'left' \| 'left-start' \| 'left-end' \| 'right' \| 'right-start' \| 'right-end'` | top     |
| popper-class             | 工具提示的自定义类名                                                                                                           | ^[string]                                                                                                                                                                   | ''      |
| popper-style             | 工具提示的自定义样式                                                                                                           | ^[string] / ^[object]                                                                                                                                                       | —       |
| collapse-class           | 折叠头像的自定义类名                                                                                                           | ^[string]                                                                                                                                                                   | ''      |
| collapse-style           | 折叠头像的自定义样式                                                                                                           | ^[string] / ^[object]                                                                                                                                                       | —       |
