

# InputTag 标签输入

InputTag 组件允许用户将内容添加为标签。

## 基础用法

按下 Enter 键将输入添加为标签。

<preview path="../examples/input-tag/basic.vue"></preview>

## 自定义触发器

您可以自定义用于触发输入标签的键。默认键为 Enter。

<preview path="../examples/input-tag/trigger.vue"></preview>

## 最大标签数

您可以设置可添加标签数量的限制。

<preview path="../examples/input-tag/max.vue"></preview>

## 折叠标签 ^(2.11.0)

使用折叠标签属性将它们合并为一段文本。您可以使用折叠标签工具提示属性来启用悬停在折叠文本上以显示特定选定值的行为。使用折叠标签工具提示属性将使 max 属性无效。

<preview path="../examples/input-tag/collapse.vue"></preview>

## 禁用

您可以将 InputTag 设置为禁用。

<preview path="../examples/input-tag/disabled.vue"></preview>

## 可清除

您可以设置是否显示清除按钮。

<preview path="../examples/input-tag/clearable.vue"></preview>

## 自定义清除图标 ^(2.11.0)

您可以通过设置 `clear-icon` 属性来自定义清除图标。

<preview path="../examples/input-tag/clear-icon.vue"></preview>

## 可拖拽

您可以设置标签是否可以拖拽。

<preview path="../examples/input-tag/draggable.vue"></preview>

## 分隔符 ^(2.9.9)

当匹配分隔符时，您可以添加标签。

<preview path="../examples/input-tag/delimiter.vue"></preview>

## 尺寸

添加 `size` 属性来更改 InputTag 的尺寸。除了默认尺寸外，还有两个其他选项：`large`、`small`。

<preview path="../examples/input-tag/size.vue"></preview>

## 自定义标签

您可以通过 `tag` 插槽自定义标签内容。

<preview path="../examples/input-tag/tag.vue"></preview>

## 自定义前缀和后缀

您可以通过 `prefix` 和 `suffix` 插槽自定义 InputTag 的前缀和后缀。

<preview path="../examples/input-tag/prefix-suffix.vue"></preview>

## API

### 属性

| 属性名                            | 说明                                                                                                    | 类型                                                        | 默认值     |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- | ----------- |
| model-value / v-model           | 绑定值                                                                                                  | ^[array]`string[]`                                          | —           |
| max                             | 可输入的最大标签数                                                                              | ^[number]                                                   | —           |
| tag-type                        | 标签类型                                                                                                       | ^[enum]`'' \| 'success' \| 'info' \| 'warning' \| 'danger'` | info        |
| tag-effect                      | 标签效果                                                                                                     | ^[enum]`'' \| 'light' \| 'dark' \| 'plain'`                 | light       |
| effect ^(2.13.2)                | 工具提示主题，内置主题：`dark` / `light`                                                                | ^[enum]`'dark' \| 'light'` / ^[string]                      | light       |
| trigger                         | 触发输入标签的键                                                                                   | ^[enum]`'Enter' \| 'Space'`                                 | Enter       |
| draggable                       | 标签是否可以拖拽                                                                                    | ^[boolean]                                                  | false       |
| delimiter ^(2.9.9)              | 当匹配分隔符时添加标签                                                                          | ^[string] / ^[regex]                                        | —           |
| size                            | 输入框尺寸                                                                                                 | ^[enum]`'large' \| 'default' \| 'small'`                    | —           |
| collapse-tags ^(2.11.0)         | 多选时是否将标签折叠为文本                                                     | ^[boolean]                                                  | false       |
| collapse-tags-tooltip ^(2.11.0) | 鼠标悬停在折叠标签文本上时是否显示所有选定标签。要使用此功能，collapse-tags 必须为 true | ^[boolean]                                                  | false       |
| save-on-blur ^(2.9.7)           | 输入失去焦点时是否保存输入值                                                     | ^[boolean]                                                  | true        |
| clearable                       | 是否显示清除按钮                                                                                   | ^[boolean]                                                  | false       |
| clear-icon ^(2.11.0)            | 自定义清除图标组件                                                                                    | ^[string] / ^[object]`Component`                            | CircleClose |
| disabled                        | 是否禁用 input-tag                                                                                   | ^[boolean]                                                  | false       |
| validate-event                  | 是否触发表单验证                                                                             | ^[boolean]                                                  | true        |
| readonly                        | 与原生 input 中的 `readonly` 相同                                                                             | ^[boolean]                                                  | false       |
| autofocus                       | 与原生 input 中的 `autofocus` 相同                                                                            | ^[boolean]                                                  | false       |
| id                              | 与原生 input 中的 `id` 相同                                                                                   | ^[string]                                                   | —           |
| tabindex                        | 与原生 input 中的 `tabindex` 相同                                                                             | ^[string] / ^[number]                                       | —           |
| max-collapse-tags ^(2.11.0)     | 要显示的最大标签数。要使用此功能，collapse-tags 必须为 true                                       | ^[number]                                                   | 1           |
| maxlength                       | 与原生 input 中的 `maxlength` 相同                                                                            | ^[string] / ^[number]                                       | —           |
| minlength                       | 与原生 input 中的 `minlength` 相同                                                                            | ^[string] / ^[number]                                       | —           |
| placeholder                     | 输入框的占位符                                                                                           | ^[string]                                                   | —           |
| autocomplete                    | 与原生 input 中的 `autocomplete` 相同                                                                         | ^[string]                                                   | off         |
| aria-label ^(a11y)              | 原生 `aria-label` 属性                                                                                  | ^[string]                                                   | —           |

### 事件

| 事件名               | 说明                             | 类型                                                                     |
| ------------------ | --------------------------------------- | ------------------------------------------------------------------------ |
| change             | modelValue 改变时触发     | ^[Function]`(value: string[]) => void`                                   |
| input              | 输入值改变时触发    | ^[Function]`(value: string) => void`                                     |
| add-tag            | 添加标签时触发            | ^[Function]`(value: string \| string []) => void`                        |
| remove-tag         | 移除标签时触发          | ^[Function]`(value: string, index: number) => void`                      |
| drag-tag ^(2.11.3) | 拖拽标签时触发          | ^[Function]`(oldIndex: number, newIndex: number, value: string) => void` |
| focus              | InputTag 获得焦点时触发          | ^[Function]`(event: FocusEvent) => void`                                 |
| blur               | InputTag 失去焦点时触发            | ^[Function]`(event: FocusEvent) => void`                                 |
| clear              | 点击清除图标时触发 | ^[Function]`() => void`                                                  |

### 插槽

| 插槽名   | 说明                | 类型                                        |
| ------ | -------------------------- | ------------------------------------------- |
| tag    | 作为标签的内容             | ^[object]`{ value: string, index: number }` |
| prefix | 作为 InputTag 前缀的内容 | —                                           |
| suffix | 作为 InputTag 后缀的内容 | —                                           |

### 暴露方法

| 方法名  | 说明             | 类型                    |
| ----- | ----------------------- | ----------------------- |
| focus | 使输入元素获得焦点 | ^[Function]`() => void` |
| blur  | 使输入元素失去焦点  | ^[Function]`() => void` |
