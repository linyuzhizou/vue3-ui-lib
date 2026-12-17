

# Dropdown 下拉菜单

将动作或菜单折叠到下拉菜单中。

## 基础用法

移动鼠标到下拉菜单上以展开更多操作。

触发元素由默认 `slot` 渲染，下拉部分由名为 `dropdown` 的 `slot` 渲染。默认情况下，当鼠标悬停在触发元素上时，下拉列表会显示，无需点击。

<preview path="../examples/dropdown/basic-usage.vue"></preview>

## 位置

支持 6 种位置。

设置 `placement` 属性使下拉菜单出现在不同位置。

<preview path="../examples/dropdown/placements.vue"></preview>

## 触发元素

使用按钮触发下拉列表。

使用 `split-button` 将触发元素拆分为按钮组，左侧按钮为普通按钮，右侧为实际触发目标。如果想在第三项和第四项之间插入分隔线，只需在第四项上添加 `divided` 属性。

<preview path="../examples/dropdown/triggering-element.vue"></preview>

## 触发方式

点击触发元素或悬停在其上。

使用 `trigger` 属性。默认情况下，它是 `hover`。

<preview path="../examples/dropdown/how-to-trigger.vue"></preview>

## 菜单隐藏行为

使用 `hide-on-click` 定义点击时是否关闭菜单。

默认情况下，点击菜单项时菜单会关闭，可以通过将 hide-on-click 设置为 false 来关闭此功能。

<preview path="../examples/dropdown/menu-hiding-behavior.vue"></preview>

## 命令事件

点击每个下拉项会触发一个事件，其参数由每个项分配。

<preview path="../examples/dropdown/command-event.vue"></preview>

## Dropdown 方法

你可以通过手动使用 `handleOpen` 或 `handleClose` 来打开或关闭下拉菜单。

<preview path="../examples/dropdown/dropdown-methods.vue"></preview>

## 尺寸

除了默认尺寸外，Dropdown 组件还提供了三种额外尺寸，供你在不同场景中选择。

使用 `size` 属性设置额外尺寸，可选 `large`、`default` 或 `small`。

<preview path="../examples/dropdown/sizes.vue"></preview>

## 虚拟触发 ^(2.11.3)

有时我们希望在某个其他触发元素上渲染下拉菜单，我们可以将触发器和内容分开。

<preview path="../examples/dropdown/virtual-trigger.vue"></preview>

## Dropdown API

### Dropdown 属性

| 属性名                         | 说明                                                                                                           | 类型                                                                                                         | 默认值                                                                    |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| type                         | 菜单按钮类型，参考 `Button` 组件，仅在 `split-button` 为 true 时有效                                 | ^[enum]`'' \| 'default' \| 'primary' \| 'success' \| 'warning' \| 'info' \| 'danger' \| 'text' (deprecated)` | ''                                                                         |
| size                         | 菜单尺寸，同样作用于拆分按钮                                                                             | ^[enum]`'' \| 'large' \| 'default' \| 'small'`                                                               | ''                                                                         |
| button-props                 | 按钮组件的属性，参考 [Button 属性](./button.html#button-attributes)                         | ^[object]                                                                                                    | —                                                                          |
| max-height                   | 菜单最大高度                                                                                                | ^[string] / ^[number]                                                                                        | ''                                                                         |
| split-button                 | 是否显示按钮组                                                                                   | ^[boolean]                                                                                                   | false                                                                      |
| disabled                     | 是否禁用                                                                                                    | ^[boolean]                                                                                                   | false                                                                      |
| placement                    | 弹出菜单位置                                                                                                 | ^[enum]`'top' \| 'top-start' \| 'top-end' \| 'bottom' \| 'bottom-start' \| 'bottom-end'`                     | bottom                                                                     |
| effect                       | Tooltip 主题，内置主题：`dark` / `light`                                                                       | ^[enum]`'dark' \| 'light'` / ^[string]                                                                       | light                                                                      |
| trigger                      | 触发方式                                                                                                        | ^[enum]`'click' \| 'hover' \| 'contextmenu'` / ^[array]`Array<'click' \| 'hover' \| 'contextmenu'>`          | hover                                                                      |
| trigger-keys ^(2.9.1)        | 指定按下哪些键盘按键可以触发                                                           | ^[array]`string[]`                                                                                           | `['Enter', 'Space', 'ArrowDown', 'NumpadEnter']`                           |
| virtual-triggering ^(2.11.3) | 是否启用虚拟触发                                                                       | ^[boolean]                                                                                                   | —                                                                          |
| virtual-ref ^(2.11.3)        | 指定下拉菜单附加到的参考元素                                                     | ^[HTMLElement]                                                                                               | —                                                                          |
| hide-on-click                | 点击菜单项后是否隐藏菜单                                                                         | ^[boolean]                                                                                                   | true                                                                       |
| show-arrow ^(2.11.3)         | Tooltip 内容是否显示箭头                                                                              | ^[boolean]                                                                                                   | true                                                                       |
| show-timeout                 | 显示下拉菜单前的延迟时间（仅在 trigger 为 `hover` 时有效）                                                | ^[number]                                                                                                    | 150                                                                        |
| hide-timeout                 | 隐藏下拉菜单前的延迟时间（仅在 trigger 为 `hover` 时有效）                                                | ^[number]                                                                                                    | 150                                                                        |
| role                         | 下拉菜单的 ARIA role 属性。根据使用场景，你可能希望将其更改为 'navigation' | ^[enum]`'dialog' \| 'grid' \| 'group' \| 'listbox' \| 'menu' \| 'navigation' \| 'tooltip' \| 'tree'`         | menu                                                                       |
| tabindex                     | Dropdown 的 [tabindex](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/tabindex)                  | ^[number] / ^[string]                                                                                        | 0                                                                          |
| popper-class                 | Dropdown 下拉菜单的自定义类名                                                                             | ^[string] / ^[object]                                                                                        | ''                                                                         |
| popper-style ^(2.11.5)       | Dropdown 下拉菜单的自定义样式                                                                                  | ^[string] / ^[object]                                                                                        | —                                                                          |
| popper-options               | [popper.js](https://popper.js.org/docs/v2/) 参数                                                                | ^[object]                                                                                                    | `{modifiers: [{name: 'computeStyles',options: {gpuAcceleration: false}}]}` |
| teleported ^(2.2.20)         | 是否将下拉菜单弹出框传送到 body                                                                  | ^[boolean]                                                                                                   | true                                                                       |
| append-to ^(2.13.0)          | 下拉菜单内容附加到哪个元素                                                                         | ^[CSSSelector] / ^[HTMLElement]                                                                              | —                                                                          |
| persistent ^(2.9.5)          | 当下拉菜单不活动且 `persistent` 为 `false` 时，下拉菜单将被销毁                                  | ^[boolean]                                                                                                   | true                                                                       |

### Dropdown 插槽

| 插槽名     | 说明                                                                                                                                   | 子组件       |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| default  | Dropdown 的内容。注意：必须是一个有效的 html dom 元素（例如 `<span>, <button> 等`）或 `y-component`，以附加触发监听器 | —             |
| dropdown | 下拉菜单的内容，通常是一个 `<y-dropdown-menu>` 元素                                                                          | Dropdown-Menu |

### Dropdown 事件

| 事件名           | 说明                                                                                               | 类型                                  |
| -------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| click          | 如果 `split-button` 为 `true`，则在点击左侧按钮时触发                                         | ^[Function]`(e: MouseEvent) => void`  |
| command        | 点击下拉项时触发，参数是从下拉项分发的命令 | ^[Function]`(...args: any[]) => void` |
| visible-change | 下拉菜单出现/消失时触发，出现时参数为 true，否则为 false     | ^[Function]`(val: boolean) => void`   |

### Dropdown 暴露方法

| 方法名      | 说明             | 类型                    |
| ----------- | ----------------------- | ----------------------- |
| handleOpen  | 打开下拉菜单  | ^[Function]`() => void` |
| handleClose | 关闭下拉菜单 | ^[Function]`() => void` |

## Dropdown-Menu API

### Dropdown-Menu 插槽

| 插槽名    | 说明              | 子组件       |
| ------- | ------------------------ | ------------- |
| default | 下拉菜单的内容 | Dropdown-Item |

## Dropdown-Item API

### Dropdown-Item 属性

| 属性名     | 说明                                                 | 类型                              | 默认值 |
| -------- | ----------------------------------------------------------- | --------------------------------- | ------- |
| command  | 分发到 Dropdown 的 `command` 回调的命令 | ^[string] / ^[number] / ^[object] | —       |
| disabled | 是否禁用该项                                | ^[boolean]                        | false   |
| divided  | 是否显示分隔线                              | ^[boolean]                        | false   |
| icon     | 自定义图标                                                 | ^[string] / ^[Component]          | —       |

### Dropdown-Item 插槽

| 插槽名           | 说明                                 |
| -------------- | ------------------------------------------- |
| default        | 自定义下拉项内容                  |
| icon ^(2.13.1) | 自定义图标，将覆盖 icon 属性 |
