

# 分段控制器

显示多个选项并允许用户选择单个选项。

## 基本用法

将 `v-model` 设置为选中的选项值。

<preview path="../examples/segmented/basic.vue"></preview>

## 方向用法 ^(2.8.7)

设置 `vertical` 来改变方向。

<preview path="../examples/segmented/custom-direction.vue"></preview>

## 禁用状态

将分段控制器或选项的 `disabled` 设置为 `true` 来禁用。

<preview path="../examples/segmented/disabled.vue"></preview>

## 自定义选项的别名 ^(2.9.8)

当您的 `options` 格式与默认格式不同时，可以通过 `props` 属性自定义 `options` 的别名。

<preview path="../examples/segmented/props.vue"></preview>

## 块状显示

设置 `block` 为 `true` 来适应父元素的宽度。

<preview path="../examples/segmented/block.vue"></preview>

## 自定义内容

设置默认插槽来渲染自定义内容。

<preview path="../examples/segmented/custom-content.vue"></preview>

## 自定义样式

使用 CSS 变量设置自定义样式。

<preview path="../examples/segmented/custom-style.vue"></preview>

## API

### 属性

| 名称                     | 描述                                    | 类型                                           | 默认值    |
| ------------------------ | -------------------------------------- | ---------------------------------------------- | --------- |
| model-value / v-model    | 绑定值                                  | ^[string] / ^[number] / ^[boolean]             | —         |
| options                  | 选项的数据                              | ^[array]`Option[]`                             | []        |
| [props](#props) ^(2.9.8) | 配置选项，详见下表                      | ^[object]                                      | —         |
| size                     | 组件尺寸                                | ^[enum]`'' \| 'large' \| 'default' \| 'small'` | ''        |
| block                    | 适应父元素宽度                          | ^[boolean]                                     | false     |
| disabled                 | 分段控制器是否禁用                      | ^[boolean]                                     | false     |
| validate-event           | 是否触发表单验证                        | ^[boolean]                                     | true      |
| name                     | 原生 `name` 属性                       | ^[string]                                      | —         |
| id                       | 原生 `id` 属性                         | ^[string]                                      | —         |
| aria-label ^(a11y)       | 原生 `aria-label` 属性                 | ^[string]                                      | —         |
| direction ^(2.8.7)       | 显示方向                                | ^[enum]`'horizontal' \| 'vertical'`            | horizontal |

### props

| 属性     | 描述                                     | 类型      | 默认值  |
| -------- | --------------------------------------- | --------- | ------- |
| value    | 指定节点对象中哪个键作为节点的值    | ^[string] | value   |
| label    | 指定节点对象中哪个键作为节点的标签    | ^[string] | label   |
| disabled | 指定节点对象中哪个键作为节点的禁用状态 | ^[string] | disabled |

### 事件

| 名称   | 描述                           | 类型                            |
| ------ | ----------------------------- | ------------------------------- |
| change | 当选中的值改变时触发 | ^[Function]`(val: any) => void` |

### 插槽

| 名称    | 描述         | 类型                        |
| ------- | ----------- | --------------------------- |
| default | 选项渲染器 | ^[object]`{ item: Option }` |

## 类型声明

<details>
  <summary>显示声明</summary>

```ts
type Option = Record<string, any> | string | number | boolean
```

</details>
