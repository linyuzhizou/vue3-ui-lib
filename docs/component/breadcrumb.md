

# Breadcrumb 面包屑

显示当前页面的位置，使浏览器返回更加容易。

## 基础用法

在 `y-breadcrumb` 中，每个 `y-breadcrumb-item` 是一个代表从首页开始的每个级别的标签。该组件有一个 `String` 属性 `separator`，它确定分隔符。其默认值为 '/'。

<preview path="../examples/breadcrumb/basic.vue"></preview>

## 图标分隔符

设置 `separator-icon` 使用 `svg 图标` 作为分隔符，它将覆盖 `separator`

<preview path="../examples/breadcrumb/icon.vue"></preview>

## Breadcrumb API

### Breadcrumb Attributes

| Name           | Description                      | Type                     | Default |
| -------------- | -------------------------------- | ------------------------ | ------- |
| separator      | 分隔符字符                      | ^[string]                | /       |
| separator-icon | 图标分隔符的图标组件            | ^[string] / ^[Component] | —       |

### Breadcrumb Slots

| Name    | Description               | Subtags         |
| ------- | ------------------------- | --------------- |
| default | 自定义默认内容             | Breadcrumb Item |

## BreadcrumbItem API

### BreadcrumbItem Attributes

| Name    | Description                                               | Type                                    | Default |
| ------- | --------------------------------------------------------- | --------------------------------------- | ------- |
| to      | 链接的目标路由，与 `vue-router` 的 `to` 相同               | ^[string] / ^[object]`RouteLocationRaw` | ''      |
| replace | 如果为 `true`，导航将不会留下历史记录                    | ^[boolean]                              | false   |

### BreadcrumbItem Slots

| Name    | Description               |
| ------- | ------------------------- |
| default | 自定义默认内容           |
