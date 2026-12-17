

# 菜单

为您的网站提供导航的菜单组件。

::: tip

如果您想要覆盖 y-menu 的默认高度，可以使用以下 CSS：

```css
.y-menu--horizontal {
  --y-menu-horizontal-height: 100px;
}
```

:::

## 顶部导航栏

顶部导航栏菜单可用于多种场景。

默认情况下菜单是垂直的，但您可以通过将 mode 属性设置为 'horizontal' 来将其更改为水平。此外，您可以使用子菜单组件创建二级菜单。菜单提供 `background-color`、`text-color` 和 `active-text-color` 来自定义颜色。

<preview path="../examples/menu/basic.vue"></preview>

## 左右对齐

您可以使菜单项向左或向右对齐。

<preview path="../examples/menu/left-and-right.vue"></preview>

## 侧边栏

带有子菜单的垂直菜单。

您可以使用 y-menu-item-group 组件创建菜单组，组的名称由 title 属性或命名插槽决定。

<preview path="../examples/menu/vertical.vue"></preview>

## 折叠

垂直菜单可以折叠。

<preview path="../examples/menu/collapse.vue"></preview>

## 弹出框偏移量 ^(2.4.4)

带有 popperOffset 的子菜单将覆盖菜单的 `popper-offset`。

<preview path="../examples/menu/popper-offset.vue"></preview>

## 菜单 API

### 菜单属性

| 名称                            | 描述                                                                                                                           | 类型                                                                  | 默认值   |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | -------- |
| mode                            | 菜单显示模式                                                                                                                     | ^[enum]`'horizontal' \| 'vertical'`                                  | vertical |
| collapse                        | 菜单是否折叠（仅在垂直模式下可用）                                                                                                     | ^[boolean]                                                            | false    |
| ellipsis                        | 菜单是否显示省略号（仅在水平模式下可用）                                                                                                | ^[boolean]                                                            | true     |
| ellipsis-icon ^(2.4.4)          | 自定义省略号图标（仅在水平模式且 ellipsis 为 true 时可用）                                                                               | ^[string] / ^[Component]                                              | —        |
| popper-offset ^(2.4.4)          | 弹出框的偏移量（对所有子菜单有效）                                                                                                     | ^[number]                                                             | 6        |
| default-active                  | 页面加载时激活菜单的索引                                                                                                           | ^[string]                                                             | ''       |
| default-openeds                 | 包含当前激活子菜单索引的数组                                                                                                         | ^[array]`string[]`                                                   | []       |
| unique-opened                   | 是否只允许一个子菜单激活                                                                                                           | ^[boolean]                                                            | false    |
| menu-trigger                    | 子菜单的触发方式，仅在 `mode` 为 'horizontal' 时有效                                                                                   | ^[enum]`'hover' \| 'click'`                                           | hover    |
| router                          | 是否启用 `vue-router` 模式。如果为 true，index 将被用作 'path' 来激活路由操作。与 `default-active` 一起使用以在加载时设置激活项。 | ^[boolean]                                                            | false    |
| collapse-transition             | 是否启用折叠过渡动画                                                                                                               | ^[boolean]                                                            | true     |
| popper-effect ^(2.2.26)         | 工具提示主题，内置主题：`dark` / `light`（当菜单折叠时）                                                                              | ^[enum]`'dark' \| 'light'` / ^[string]                                | dark     |
| close-on-click-outside ^(2.4.4) | 可选，点击外部时菜单是否折叠                                                                                                       | ^[boolean]                                                            | false    |
| popper-class ^(2.5.0)           | 所有弹出菜单和标题工具提示的自定义类名                                                                                               | ^[string]                                                             | —        |
| popper-style ^(2.11.5)          | 所有弹出菜单和标题工具提示的自定义样式                                                                                                | ^[string] / ^[object]                                                | —        |
| show-timeout ^(2.5.0)           | 控制所有菜单显示前的超时时间                                                                                                       | ^[number]                                                             | 300      |
| hide-timeout ^(2.5.0)           | 控制所有菜单隐藏前的超时时间                                                                                                       | ^[number]                                                             | 300      |
| background-color ^(已弃用)  | 菜单的背景颜色（十六进制格式）（改用样式类中的 `--y-menu-bg-color`）                                                                 | ^[string]                                                             | #ffffff  |
| text-color ^(已弃用)        | 菜单的文本颜色（十六进制格式）（改用样式类中的 `--y-menu-text-color`）                                                              | ^[string]                                                             | #303133  |
| active-text-color ^(已弃用) | 当前激活菜单项的文本颜色（十六进制格式）（改用样式类中的 `--y-menu-active-color`）                                               | ^[string]                                                             | #409eff  |
| persistent ^(2.9.5)             | 当菜单非活动状态且 `persistent` 为 `false` 时，下拉菜单将被销毁                                                                      | ^[boolean]                                                            | true     |

### 菜单事件

| 名称   | 描述                               | 类型                         |
| ------ | --------------------------------- | ---------------------------- |
| select | 菜单激活时的回调函数  | ^[Function]`MenuSelectEvent` |
| open   | 子菜单展开时的回调函数   | ^[Function]`MenuOpenEvent`   |
| close  | 子菜单折叠时的回调函数 | ^[Function]`MenuCloseEvent`  |

### 菜单插槽

| 名称    | 描述               | 子标签                               |
| ------- | ----------------- | ------------------------------------- |
| default | 自定义默认内容 | SubMenu / Menu-Item / Menu-Item-Group |

### 菜单暴露方法

| 名称                       | 描述                                                            | 类型                                 |
| -------------------------- | ---------------------------------------------------------------------- | ------------------------------------ |
| open                       | 打开特定子菜单，参数是要打开的子菜单索引   | ^[Function]`(index: string) => void` |
| close                      | 关闭特定子菜单，参数是要关闭的子菜单索引 | ^[Function]`(index: string) => void` |
| handleResize               | 手动触发菜单宽度重新计算                              | ^[Function]`() => void`              |
| updateActiveIndex ^(2.9.8) | 设置激活菜单的索引                                               | ^[Function]`(index: string) => void` |

## 子菜单 API

### 子菜单属性

| 名称                   | 描述                                                                                                                                   | 类型                     | 默认值   |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | --------- |
| index ^(必需)      | 唯一标识                                                                                                                         | ^[string]                | —         |
| popper-class           | 弹出菜单的自定义类名                                                                                                          | ^[string]                | —         |
| popper-style ^(2.11.5) | 弹出菜单的自定义样式                                                                                                               | ^[string] / ^[object]    | —         |
| show-timeout           | 显示子菜单前的超时时间（默认继承菜单的 `show-timeout`）                                                             | ^[number]                | —         |
| hide-timeout           | 隐藏子菜单前的超时时间（默认继承菜单的 `hide-timeout`）                                                              | ^[number]                | —         |
| disabled               | 子菜单是否禁用                                                                                                              | ^[boolean]               | false     |
| teleported             | 弹出菜单是否传送到 body，默认一级子菜单为 true，其他子菜单为 false                         | ^[boolean]               | undefined |
| popper-offset          | 弹出框的偏移量（覆盖菜单的 `popper`）                                                                                         | ^[number]                | —         |
| expand-close-icon      | 菜单展开且子菜单关闭时的图标，`expand-close-icon` 和 `expand-open-icon` 需要一起传递才能生效      | ^[string] / ^[Component] | —         |
| expand-open-icon       | 菜单展开且子菜单打开时的图标，`expand-open-icon` 和 `expand-close-icon` 需要一起传递才能生效      | ^[string] / ^[Component] | —         |
| collapse-close-icon    | 菜单折叠且子菜单关闭时的图标，`collapse-close-icon` 和 `collapse-open-icon` 需要一起传递才能生效 | ^[string] / ^[Component] | —         |
| collapse-open-icon     | 菜单折叠且子菜单打开时的图标，`collapse-open-icon` 和 `collapse-close-icon` 需要一起传递才能生效 | ^[string] / ^[Component] | —         |

### 子菜单插槽

| 名称    | 描述               | 子标签                               |
| ------- | ------------------------- | ------------------------------------- |
| default | 自定义默认内容 | SubMenu / Menu-Item / Menu-Item-Group |
| title   | 自定义标题内容   | —                                     |

## 菜单项 API

### 菜单项属性

| 名称              | 描述                          | 类型                  | 默认值 |
| ----------------- | ------------------------------------ | --------------------- | ------- |
| index ^(必需) | 唯一标识                | ^[string]             | —       |
| route             | Vue Router 路由位置参数 | ^[string] / ^[object] | —       |
| disabled          | 是否禁用                     | ^[boolean]            | false   |

### 菜单项事件

| 名称  | 描述                                                                  | 类型                                            |
| ----- | ---------------------------------------------------------------------------- | ----------------------------------------------- |
| click | 菜单项点击时的回调函数，参数是菜单项实例 | ^[Function]`(item: MenuItemRegistered) => void` |

### 菜单项插槽

| 名称    | 描述               |
| ------- | ------------------------- |
| default | 自定义默认内容 |
| title   | 自定义标题内容   |

## 菜单项组 API

### 菜单项组属性

| 名称  | 描述 | 类型      | 默认值 |
| ----- | ----------- | --------- | ------- |
| title | 组标题 | ^[string] | —       |

### 菜单项组插槽

| 名称    | 描述               | 子标签   |
| ------- | ------------------------- | --------- |
| default | 自定义默认内容 | Menu-Item |
| title   | 自定义组标题     | —         |

## 类型声明

<details>
  <summary>显示声明</summary>

```ts
/**
 * @param index index of activated menu
 * @param indexPath index path of activated menu
 * @param item the selected menu item
 * @param routerResult result returned by `vue-router` if `router` is enabled
 */
type MenuSelectEvent = (
  index: string,
  indexPath: string[],
  item: MenuItemClicked,
  routerResult?: Promise<void | NavigationFailure>
) => void

/**
 * @param index index of expanded sub-menu
 * @param indexPath index path of expanded sub-menu
 */
type MenuOpenEvent = (index: string, indexPath: string[]) => void

/**
 * @param index index of collapsed sub-menu
 * @param indexPath index path of collapsed sub-menu
 */
type MenuCloseEvent = (index: string, indexPath: string[]) => void

interface MenuItemRegistered {
  index: string
  indexPath: string[]
  active: boolean
}

interface MenuItemClicked {
  index: string
  indexPath: string[]
  route?: RouteLocationRaw
}
```

</details>
