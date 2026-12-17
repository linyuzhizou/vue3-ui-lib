

# Config Provider 全局配置

Config Provider 用于提供全局配置，使您的整个应用程序可以在任何地方访问这些配置。

## 国际化配置

通过 Config Provider 配置国际化相关属性，以实现语言切换功能。

使用两个属性提供国际化相关配置

<preview path="../examples/config-provider/usage.vue"></preview>

## Button 配置

<preview path="../examples/config-provider/button.vue"></preview>

## Link 配置 ^(2.9.11)

<preview path="../examples/config-provider/link.vue"></preview>

## Card 配置 ^(2.10.5)

<preview path="../examples/config-provider/card.vue"></preview>

## Dialog 配置 ^(2.10.7)

<preview path="../examples/config-provider/dialog.vue"></preview>

## Message 配置

<preview path="../examples/config-provider/message.vue"></preview>

## 空值配置 ^(2.7.0)

<details>
  <summary>支持的组件列表</summary>

- Cascader
- ColorPicker ^(2.10.3)
- DatePicker
- Select
- SelectV2
- TimePicker
- TimeSelect
- TreeSelect

</details>

设置 `empty-values` 以支持组件的空值。默认值为 `['', null, undefined]`。如果您认为空字符串是有意义的，请使用 `[undefined, null]`。

设置 `value-on-clear` 以设置清除时的返回值。默认值为 `undefined`。在日期组件中为 `null`。如果您想设置 `undefined`，请使用 `() => undefined`。

<preview path="../examples/config-provider/empty-values.vue"></preview>

## 实验性功能

在本节中，您可以了解如何使用 Config Provider 提供实验性功能。目前，我们还没有添加任何实验性功能，但在功能路线图中，我们将添加一些实验性功能。您可以使用此配置来管理您想要或不想要的功能。

 <!-- TODO -->

## API

### Config Provider 属性

| Name                    | Description                                                                                                                                                            | Type                                                                                                                                                                                                                                                           | Default                                                                                |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| locale                  | 语言包对象                                                                                                                                                          | ^[object]`{name: string, el: TranslatePair}`[](https://github.com/element-plus/element-plus/blob/a98ff9b40c0c3d2b9959f99919bd8363e3e3c25a/packages/locale/index.ts#L5) [语言包](https://github.com/element-plus/element-plus/tree/dev/packages/locale/lang) | [en](https://github.com/element-plus/element-plus/blob/dev/packages/locale/lang/en.ts) |
| size                    | 全局组件大小                                                                                                                                                  | ^[enum]`'large' \| 'default' \| 'small'`                                                                                                                                                                                                                       | default                                                                                |
| zIndex                  | 全局初始 zIndex                                                                                                                                                  | ^[number]                                                                                                                                                                                                                                                      | —                                                                                      |
| namespace               | 全局组件 className 前缀（与 [$namespace](https://github.com/element-plus/element-plus/blob/dev/packages/theme-chalk/src/mixins/config.scss#L1) 配合使用） | ^[string]                                                                                                                                                                                                                                                      | el                                                                                     |
| button                  | button 相关配置，[见下表](#button-attribute)                                                                                             | ^[object]`{autoInsertSpace?: boolean, type?: string, plain?: boolean, round?: boolean}`                                                                                                                                                                        | 见下表                                                                |
| link                    | link 相关配置，[见下表](#link-attribute)                                                                                                 | ^[object]`{type?: string, underline?: boolean \| string}`                                                                                                                                                                                                      | 见下表                                                                |
| dialog ^(2.10.7)        | dialog 相关配置，[见下表](#dialog-attribute)                                                                                             | ^[object]`{alignCenter?: boolean, draggable?: boolean, overflow?: boolean, transition?: DialogTransition}`                                                                                                                                                     | 见下表                                                                |
| message                 | message 相关配置，[见下表](#message-attribute)                                                                                           | ^[object]`{max?: number}`                                                                                                                                                                                                                                      | 见下表                                                                |
| experimental-features   | 待添加的实验性功能，所有功能默认设置为 false                                                                                | ^[object]                                                                                                                                                                                                                                                      | —                                                                                      |
| empty-values ^(2.7.0)   | 组件的全局空值                                                                                                                                      | ^[array]                                                                                                                                                                                                                                                       | —                                                                                      |
| value-on-clear ^(2.7.0) | 全局清除返回值                                                                                                                                              | ^[string] / ^[number] / ^[boolean] / ^[Function]                                                                                                                                                                                                               | —                                                                                      |

### Button 属性

| Attribute       | Description                                                                                                                                          | Type                                                                                      | Default |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ------- |
| type ^(2.9.11)  | 按钮类型，当设置 `color` 时，后者优先                                                                                               | ^[enum]`'primary' \| 'success' \| 'warning' \| 'danger' \| 'info' \| 'text' (已弃用)` | —       |
| autoInsertSpace | 自动在两个中文字符之间插入空格（仅在文本长度为 2 且所有字符为中文时生效） | ^[boolean]                                                                                | false   |
| plain ^(2.9.11) | 是否为朴素按钮                                                                                                                | ^[boolean]                                                                                | false   |
| text ^(2.11.0)  | 是否为文本按钮                                                                                                                 | ^[boolean]                                                                                | false   |
| round ^(2.9.11) | 是否为圆角按钮                                                                                                                | ^[boolean]                                                                                | false   |

### Link 属性

| Attribute           | Description                   | Type                                                                            | Default |
| ------------------- | ----------------------------- | ------------------------------------------------------------------------------- | ------- |
| type ^(2.9.11)      | 类型                          | ^[enum]`'primary' \| 'success' \| 'warning' \| 'danger' \| 'info' \| 'default'` | default |
| underline ^(2.9.11) | 何时显示下划线 | ^[enum]`'always' \| 'hover' \| 'never' \| boolean`                              | hover   |

### Card 属性

| Attribute        | Description               | Type                              | Default |
| ---------------- | ------------------------- | --------------------------------- | ------- |
| shadow ^(2.10.5) | 何时显示卡片阴影 | ^[enum]`always \| never \| hover` | —       |

### Dialog 属性

| Attribute              | Description                                                                                                                    | Type                                   | Default |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------- | ------- |
| align-center ^(2.10.7) | 是否水平和垂直居中对齐对话框                                                                   | ^[boolean]                             | false   |
| draggable ^(2.10.7)    | 为 Dialog 启用拖动功能                                                                                             | ^[boolean]                             | false   |
| overflow ^(2.10.7)     | 可拖动的 Dialog 是否可以超出视口长                                                                                | ^[boolean]                             | false   |
| transition ^(2.10.7)   | 对话框动画的自定义过渡配置。可以是字符串（过渡名称）或具有 Vue 过渡属性的对象 | ^[string] / ^[object]`TransitionProps` | —       |

### Message 属性

| Attribute           | Description                                                                    | Type                                                                                       | Default |
| ------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------- |
| max                 | 可同时显示的最大消息数量          | ^[number]                                                                                  | —       |
| grouping ^(2.8.2)   | 合并相同内容的消息，不支持 VNode 类型的消息   | ^[boolean]                                                                                 | —       |
| duration ^(2.8.2)   | 显示持续时间，毫秒。如果设置为 0，则不会自动关闭 | ^[number]                                                                                  | —       |
| showClose ^(2.8.2)  | 是否显示关闭按钮                                                 | ^[boolean]                                                                                 | —       |
| offset ^(2.8.2)     | 设置距离视口顶部的距离                                        | ^[number]                                                                                  | —       |
| plain ^(2.9.11)     | 消息是否为朴素样式                                                       | ^[boolean]                                                                                 | —       |
| placement ^(2.11.0) | 消息放置位置                                                     | ^[enum]`'top' \| 'top-left' \| 'top-right' \| 'bottom' \| 'bottom-left' \| 'bottom-right'` | —       |

### Config Provider 插槽

| Name    | Description               | Type                                                    |
| ------- | ------------------------- | ------------------------------------------------------- |
| default | 自定义默认内容 | config: 提供的全局配置（从顶层继承） |
