

# ColorPickerPanel 颜色选择器面板 ^(beta)

`ColorPickerPanel` 是 `ColorPicker` 的核心组件。

## 基础用法

ColorPickerPanel 需要一个字符串类型的变量绑定到 v-model。

<preview path="../examples/color-picker-panel/basic.vue"></preview>

## 透明度

ColorPickerPanel 支持透明度通道选择。要激活透明度选择，只需添加 `show-alpha` 属性。

<preview path="../examples/color-picker-panel/alpha.vue"></preview>

## 预定义颜色

ColorPickerPanel 支持预定义颜色选项

<preview path="../examples/color-picker-panel/predefined-color.vue"></preview>

## 边框

默认情况下，color-picker-panel 有边框，但在某些情况下您可能不希望有边框。

<preview path="../examples/color-picker-panel/border.vue"></preview>

## 禁用

`disabled` 属性确定颜色选择器是否完全禁用。

<preview path="../examples/color-picker-panel/disabled.vue"></preview>

## API

### Attributes

| Name                     | Description                                | Type                                                                                                             | Default |
| ------------------------ | ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- | ------- |
| model-value / v-model    | binding value                              | ^[string]                                                                                                        | —       |
| border                   | 颜色选择器面板是否有边框 | ^[boolean]                                                                                                       | true    |
| disabled                 | 是否禁用颜色选择器        | ^[boolean]                                                                                                       | false   |
| show-alpha               | 是否显示透明度滑块        | ^[boolean]                                                                                                       | false   |
| color-format             | v-model 的颜色格式                    | ^[enum]`'hsl' \| 'hsv' \| 'hex' \| 'rgb' \| 'hex' (when show-alpha is false) \| 'rgb' (when show-alpha is true)` | —       |
| predefine                | 预定义颜色选项                   | ^[array]`string[]`                                                                                               | —       |
| validate-event ^(2.11.7) | 是否触发表单验证         | ^[boolean]                                                                                                       | true    |

### 插槽

| 名称   | 描述                       |
| ------ | --------------------------------- |
| footer | 在 Input 之后追加的内容 |

### 暴露

| 名称             | 描述           | 类型                     |
| ---------------- | --------------------- | ------------------------ |
| color            | 当前颜色对象  | ^[object]`Color`         |
| inputRef         | 自定义输入框引用      | ^[object]`InputInstance` |
| update ^(2.11.4) | update sub components | ^[Function]`() => void`  |
