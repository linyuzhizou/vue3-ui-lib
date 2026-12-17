

# ColorPicker 颜色选择器

ColorPicker 是一个支持多种颜色格式的颜色选择器。

## 基础用法

ColorPicker 需要一个字符串类型的变量绑定到 v-model。

<preview path="../examples/color-picker/basic.vue"></preview>

## 透明度

ColorPicker 支持透明度通道选择。要激活透明度选择，只需添加 `show-alpha` 属性。

<preview path="../examples/color-picker/alpha.vue"></preview>

## 预定义颜色

ColorPicker 支持预定义颜色选项

<preview path="../examples/color-picker/predefined-color.vue"></preview>

## 尺寸

<preview path="../examples/color-picker/sizes.vue"></preview>

## API

### 属性

| 名称                        | 描述                                                                                        | 类型                                                                                                             | 默认值 |
| --------------------------- | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ------- |
| model-value / v-model       | 绑定值                                                                                      | ^[string]                                                                                                        | —       |
| disabled                    | 是否禁用 ColorPicker                                                                 | ^[boolean]                                                                                                       | false   |
| clearable ^(2.13.1)         | 是否显示清除按钮                                                                       | ^[boolean]                                                                                                       | true    |
| size                        | ColorPicker 的尺寸                                                                                | ^[enum]`'large' \| 'default' \| 'small'`                                                                         | —       |
| show-alpha                  | 是否显示透明度滑块                                                                | ^[boolean]                                                                                                       | false   |
| color-format                | v-model 的颜色格式                                                                            | ^[enum]`'hsl' \| 'hsv' \| 'hex' \| 'rgb' \| 'hex' (when show-alpha is false) \| 'rgb' (when show-alpha is true)` | —       |
| popper-class                | ColorPicker 下拉菜单的自定义类名                                                       | ^[string] / ^[object]                                                                                            | ''      |
| popper-style ^(2.11.4)      | ColorPicker 下拉菜单的自定义样式                                                            | ^[string] / ^[object]                                                                                            | —       |
| predefine                   | 预定义颜色选项                                                                           | ^[array]`string[]`                                                                                               | —       |
| validate-event              | 是否触发表单验证                                                                 | ^[boolean]                                                                                                       | true    |
| tabindex                    | ColorPicker tabindex                                                                               | ^[string] / ^[number]                                                                                            | 0       |
| aria-label ^(a11y) ^(2.7.2) | ColorPicker aria-label                                                                             | ^[string]                                                                                                        | —       |
| empty-values ^(2.10.3)      | 组件的空值，[请参阅 config-provider](./config-provider.md#empty-values-configurations) | ^[array]                                                                                                         | —       |
| value-on-clear ^(2.10.3)    | 清除时的返回值，[请参阅 config-provider](./config-provider.md#empty-values-configurations)        | ^[string] / ^[number] / ^[boolean] / ^[Function]                                                                 | —       |
| id                          | ColorPicker id                                                                                     | ^[string]                                                                                                        | —       |
| teleported ^(2.7.2)         | 是否将颜色选择器的弹出框传送至 body                                              | ^[boolean]                                                                                                       | true    |
| label ^(a11y) ^(deprecated) | ColorPicker aria-label                                                                             | ^[string]                                                                                                        | —       |
| persistent ^(2.10.5)        | 当颜色选择器处于非活动状态且 persistent 为 false 时，颜色面板将被销毁              | ^[boolean]                                                                                                       | true    |
| append-to ^(2.10.5)         | 颜色选择器面板附加到哪个元素                                                    | ^[CSSSelector] / ^[HTMLElement]                                                                                  | -       |

### Events

| 名称            | 描述                                    | 类型                                     |
| --------------- | ---------------------------------------------- | ---------------------------------------- |
| change          | 当 input 值发生变化时触发              | ^[Function]`(value: string) => void`     |
| active-change   | 当当前激活颜色改变时触发 | ^[Function]`(value: string) => void`     |
| focus ^(2.4.0)  | 当组件获得焦点时触发                | ^[Function]`(event: FocusEvent) => void` |
| blur ^(2.4.0)   | 当组件失去焦点时触发                  | ^[Function]`(event: FocusEvent) => void` |
| clear ^(2.13.1) | 当点击清除按钮时触发      | ^[Function]`() => void`                  |

### Exposes

| 名称            | 描述               | 类型                    |
| --------------- | ------------------------- | ----------------------- |
| color           | 当前颜色对象      | ^[object]`Color`        |
| show ^(2.3.3)   | 手动显示 ColorPicker | ^[Function]`() => void` |
| hide ^(2.3.3)   | 手动隐藏 ColorPicker | ^[Function]`() => void` |
| focus ^(2.3.13) | 使选择器元素获得焦点  | ^[Function]`() => void` |
| blur ^(2.3.13)  | 使选择器元素失去焦点   | ^[Function]`() => void` |
