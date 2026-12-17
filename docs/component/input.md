

# Input 输入框

使用鼠标或键盘输入数据。

## 基础用法

<preview path="../examples/input/basic.vue"></preview>

## 禁用

使用 `disabled` 属性禁用输入框。

<preview path="../examples/input/disabled.vue"></preview>

## 可清除

使用 `clearable` 属性使输入框可清除。

<preview path="../examples/input/clearable.vue"></preview>

## 自定义清除图标 ^(2.11.0)

您可以通过设置 `clear-icon` 属性来自定义清除图标。

<preview path="../examples/input/clear-icon.vue"></preview>

## 格式化

使用 `formatter` 在其情境中显示值，我们通常同时使用 `parser`。

<preview path="../examples/input/formatter.vue"></preview>

## 密码框

使用 `show-password` 属性制作可切换的密码输入框。

<preview path="../examples/input/password.vue"></preview>

## 带图标的输入框

添加图标以指示输入类型。

要在输入框中添加图标，您可以简单地使用 `prefix-icon` 和 `suffix-icon` 属性。此外，`prefix` 和 `suffix` 命名插槽也可以工作。

<preview path="../examples/input/with-icon.vue"></preview>

## 文本域

可调整大小，用于输入多行文本信息。添加属性 `type="textarea"` 将 `input` 更改为原生 `textarea`。

通过设置 `rows` 属性控制高度。

<preview path="../examples/input/textarea.vue"></preview>

## 自适应文本域

为文本域类型的输入框设置 `autosize` 属性，使高度根据内容自动调整。可以向 `autosize` 提供一个选项对象，以指定文本域可以自动调整的最小和最大行数。

<preview path="../examples/input/auto-sizing-textarea.vue"></preview>

## 混合输入

前置或附加元素，通常是标签或按钮。

使用 `slot` 分配前置或附加到输入框的元素。

<preview path="../examples/input/mixed-input.vue"></preview>

## 尺寸

添加 `size` 属性来更改输入框的尺寸。除了默认尺寸外，还有两个其他选项：`large`、`small`。

<preview path="../examples/input/various-size.vue"></preview>

## 限制长度

输入框的 `maxlength` 和 `minlength` 属性，它们声明用户可以输入的字符数限制。"字符数"使用 JavaScript 字符串长度测量。为文本或文本域类型的输入框设置 `maxlength` 属性可以限制输入值的长度，允许您通过将 `show-word-limit` 设置为 `true` 来显示字数统计。在 ^(2.11.5) 中，您可以将 `word-limit-position` 设置为 `outside` 以在输入框外部显示字数统计。

<preview path="../examples/input/length-limiting.vue"></preview>

## API

### 属性

| 属性名                          | 说明                                                                                                                            | 类型                                                                                                | 默认值     |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ----------- |
| type                          | 输入框类型，更多信息请参阅 [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#Form_%3Cinput%3E_types)               | ^[string]`'text' \| 'textarea' \| 'number' \| 'password' \| 'email' \| 'search' \| 'tel' \|  'url'` | text        |
| model-value / v-model         | 绑定值                                                                                                                          | ^[string] / ^[number]                                                                               | —           |
| model-modifiers ^(2.11.5)     | v-model 修饰符，参考 [Vue 修饰符](https://vuejs.org/guide/essentials/forms.html#modifiers)                                  | ^[object]`{ lazy?: true, number?: true, trim?: true }`                                              | —           |
| maxlength                     | 与原生 input 中的 `maxlength` 相同                                                                                                    | ^[string] / ^[number]                                                                               | —           |
| minlength                     | 与原生 input 中的 `minlength` 相同                                                                                                    | ^[string] / ^[number]                                                                               | —           |
| show-word-limit               | 是否显示字数统计，仅当 `type` 为 'text' 或 'textarea' 时有效                                                                | ^[boolean]                                                                                          | false       |
| word-limit-position ^(2.11.5) | 字数统计位置，当 `show-word-limit` 为 true 时有效                                                                              | ^[enum]`'inside' \| 'outside' `                                                                     | "inside"    |
| placeholder                   | 输入框的占位符                                                                                                                   | ^[string]                                                                                           | —           |
| clearable                     | 是否显示清除按钮，仅当 `type` 不是 'textarea' 时有效                                                                 | ^[boolean]                                                                                          | false       |
| clear-icon ^(2.11.0)          | 自定义清除图标组件                                                                                                            | ^[string] / ^[object]`Component`                                                                    | CircleClose |
| formatter                     | 指定输入框中显示的值的格式。（仅当 `type` 为 'text' 时有效）                                                   | ^[Function]`(value: string \| number) => string`                                                    | —           |
| parser                        | 指定从格式化输入中提取的值。（仅当 `type` 为 'text' 时有效）                                                  | ^[Function]`(value: string) => string`                                                              | —           |
| show-password                 | 是否显示可切换的密码输入框                                                                                              | ^[boolean]                                                                                          | false       |
| disabled                      | 输入框是否被禁用                                                                                                              | ^[boolean]                                                                                          | false       |
| size                          | 输入框尺寸，仅当 `type` 不是 'textarea' 时有效                                                                                     | ^[enum]`'large' \| 'default' \| 'small'`                                                            | —           |
| prefix-icon                   | 前缀图标组件                                                                                                                  | ^[string] / ^[Component]                                                                            | —           |
| suffix-icon                   | 后缀图标组件                                                                                                                  | ^[string] / ^[Component]                                                                            | —           |
| rows                          | 文本域的行数，仅当 `type` 为 'textarea' 时有效                                                                       | ^[number]                                                                                           | 2           |
| autosize                      | 文本域是否具有自适应高度，仅当 `type` 为 'textarea' 时有效。可以接受一个对象，例如 `{ minRows: 2, maxRows: 6 }` | ^[boolean] / ^[object]`{ minRows?: number, maxRows?: number }`                                      | false       |
| autocomplete                  | 与原生 input 中的 `autocomplete` 相同                                                                                                 | ^[string]                                                                                           | off         |
| name                          | 与原生 input 中的 `name` 相同                                                                                                         | ^[string]                                                                                           | —           |
| readonly                      | 与原生 input 中的 `readonly` 相同                                                                                                     | ^[boolean]                                                                                          | false       |
| max                           | 与原生 input 中的 `max` 相同                                                                                                          | —                                                                                                   | —           |
| min                           | 与原生 input 中的 `min` 相同                                                                                                          | —                                                                                                   | —           |
| step                          | 与原生 input 中的 `step` 相同                                                                                                         | —                                                                                                   | —           |
| resize                        | 控制可调整大小性                                                                                                               | ^[enum]`'none' \| 'both' \| 'horizontal' \| 'vertical'`                                             | —           |
| autofocus                     | 与原生 input 中的 `autofocus` 相同                                                                                                    | ^[boolean]                                                                                          | false       |
| form                          | 与原生 input 中的 `form` 相同                                                                                                         | `string`                                                                                            | —           |
| aria-label ^(a11y) ^(2.7.2)   | 与原生 input 中的 `aria-label` 相同                                                                                                   | ^[string]                                                                                           | —           |
| tabindex                      | 输入框 tabindex                                                                                                                         | ^[string] / ^[number]                                                                               | —           |
| validate-event                | 是否触发表单验证                                                                                                     | ^[boolean]                                                                                          | true        |
| input-style                   | 输入框元素或文本域元素的样式                                                                                     | ^[string] / ^[object]`CSSProperties \| CSSProperties[] \| string[]`                                 | {}          |
| label ^(a11y) ^(deprecated)   | 与原生 input 中的 `aria-label` 相同（已弃用）                                                                                                   | ^[string]                                                                                           | —           |
| inputmode ^(2.10.3)           | 与原生 input 中的 `inputmode` 相同                                                                                                    | ^[string]                                                                                           | —           |

### 事件

| 事件名              | 说明                                                                                           | 类型                                                        |
| ----------------- | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| blur              | 输入框失去焦点时触发                                                                             | ^[Function]`(event: FocusEvent) => void`                    |
| focus             | 输入框获得焦点时触发                                                                           | ^[Function]`(event: FocusEvent) => void`                    |
| change            | 输入框失去焦点或用户按下 Enter 时触发，仅当 modelValue 已更改时 | ^[Function]`(value: string \| number, evt?: Event) => void` |
| input             | 输入框值改变时触发                                                                  | ^[Function]`(value: string \| number) => void`              |
| clear             | 通过点击清除按钮清除输入框时触发                                       | ^[Function]`() => void`                                     |
| keydown           | 按下键时触发                                                                   | ^[Function]`(event: KeyboardEvent \| Event) => void`        |
| mouseleave        | 鼠标离开输入框元素时触发                                                      | ^[Function]`(event: MouseEvent) => void`                    |
| mouseenter        | 鼠标进入输入框元素时触发                                                      | ^[Function]`(event: MouseEvent) => void`                    |
| compositionstart  | 组合输入开始时触发                                                                  | ^[Function]`(event: CompositionEvent) => void`              |
| compositionupdate | 组合输入更新时触发                                                              | ^[Function]`(event: CompositionEvent) => void`              |
| compositionend    | 组合输入结束时触发                                                                    | ^[Function]`(event: CompositionEvent) => void`              |

### 插槽

| 插槽名    | 说明                                                               |
| ------- | ------------------------------------------------------------------------- |
| prefix  | 作为输入框前缀的内容，仅当 `type` 不是 'textarea' 时有效         |
| suffix  | 作为输入框后缀的内容，仅当 `type` 不是 'textarea' 时有效         |
| prepend | 在输入框之前前置的内容，仅当 `type` 不是 'textarea' 时有效 |
| append  | 在输入框之后附加的内容，仅当 `type` 不是 'textarea' 时有效   |

### 暴露方法

| 方法名                 | 说明                      | 类型                                                    |
| -------------------- | -------------------------------- | ------------------------------------------------------- |
| blur                 | 使输入元素失去焦点           | ^[Function]`() => void`                                 |
| clear                | 清除输入值                | ^[Function]`() => void`                                 |
| focus                | 使输入元素获得焦点          | ^[Function]`() => void`                                 |
| input                | HTML 输入元素               | ^[object]`Ref<HTMLInputElement>`                        |
| ref                  | HTML 元素，输入框或文本域  | ^[object]`Ref<HTMLInputElement \| HTMLTextAreaElement>` |
| resizeTextarea       | 调整文本域大小                  | ^[Function]`() => void`                                 |
| select               | 选择输入元素中的文本 | ^[Function]`() => void`                                 |
| textarea             | HTML 文本域元素            | ^[object]`Ref<HTMLTextAreaElement>`                     |
| textareaStyle        | 文本域的样式                | ^[object]`Ref<StyleValue>`                              |
| isComposing ^(2.8.0) | 是否正在输入组合               | ^[object]`Ref<boolean>`                                 |

## 常见问题

#### 为什么 ElInput 组件的宽度会因为 clearable 而扩展？

Typical issue: [#7287](https://github.com/element-plus/element-plus/issues/7287)

PS：由于 ElInput 组件没有默认宽度，当显示清除图标时，组件的宽度会扩展，这可以通过设置宽度来解决。

```vue
<y-input v-model="input" clearable style="width: 200px" />
```
