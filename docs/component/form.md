

# Form 表单

表单由 `input`、`radio`、`select`、`checkbox` 等组成。通过表单，您可以收集、验证和提交数据。

:::tip

该组件已升级为 flex 布局，以替代旧的 float 布局。

:::

## 基础表单

包括各种输入项，如 `input`、`select`、`radio` 和 `checkbox`。

在每个 `form` 组件中，需要一个 `form-item` 字段作为输入项的容器。

<preview path="../examples/form/basic-form.vue"></preview>

:::tip

[W3C](https://www.w3.org/MarkUp/html-spec/html-spec_8.html#SEC8.2) 规定

> <i>当表单中只有一个单行文本输入字段时，用户代理应该接受该字段中的 Enter 作为提交表单的请求。</i>

为了防止这种行为，您可以在 `<y-form>` 上添加 `@submit.prevent`。

:::

## 行内表单

当垂直空间有限且表单相对简单时，您可以将其放在一行中。

将 `inline` 属性设置为 `true`，表单将变为行内形式。

<preview path="../examples/form/inline-form.vue"></preview>

## 对齐方式

根据您的设计，有几种不同的方式来对齐您的标签元素。

您可以单独设置 `y-form-item` 的 `label-position` ^(2.7.7)。如果值为空，则使用 `y-form` 的 `label-position`。

`label-position` 属性决定标签如何对齐，可以是 `top` 或 `left`。当设置为 `top` 时，标签将放置在表单字段的顶部。

<preview path="../examples/form/alignment.vue"></preview>

## 表单验证

表单组件允许您验证数据，帮助您发现和纠正错误。

只需为 `Form` 组件添加 `rules` 属性，传递验证规则，并为 `FormItem` 设置 `prop` 属性作为需要验证的特定键。有关更多信息，请参阅 [async-validator](https://github.com/yiminghe/async-validator)。

<preview path="../examples/form/validation.vue"></preview>

## 自定义验证规则

此示例展示如何自定义验证规则以完成两步密码验证。

这里我们使用 `status-icon` 将验证结果反映为图标。

<preview path="../examples/form/custom-validation.vue"></preview>

:::tip

必须调用自定义验证回调函数。有关更多高级用法，请参阅 [async-validator](https://github.com/yiminghe/async-validator)。

:::

## 动态增减表单项

除了在表单组件上一次性传递所有验证规则外，您还可以在单个表单字段上动态传递验证规则或删除规则。

<preview path="../examples/form/form-items.vue"></preview>

## 数字验证

数字验证需要在输入 `v-model` 绑定上添加 `.number` 修饰符，它用于将字符串值转换为 Vue 提供的数字。

<preview path="../examples/form/number-validate.vue"></preview>

:::tip

当一个 `y-form-item` 嵌套在另一个 `y-form-item` 中时，其标签宽度将为 `0`。如果需要，您可以在该 `y-form-item` 上设置 `label-width`。

:::

## 尺寸控制

表单中的所有组件都从该表单继承其 `size` 属性。同样，FormItem 也有一个 `size` 属性。

如果您不希望组件从 Form 或 FormItem 继承其尺寸，仍然可以微调每个组件的 `size`。

<preview path="../examples/form/size-control.vue"></preview>

## 无障碍访问

当 `y-form-item` 中只有一个输入（或相关控件，如 select 或 checkbox）时，表单项的标签将自动附加到该输入。但是，如果 `y-form-item` 中有多个输入，表单项将被分配 [WAI-ARIA](https://www.w3.org/WAI/standards-guidelines/aria/) 的 [group](https://www.w3.org/TR/wai-aria/#group) 角色。在这种情况下，您有责任为各个输入分配辅助标签。

<preview path="../examples/form/accessibility.vue"></preview>

## Form API

### Form 属性

| 属性名                              | 说明                                                                                                                                                                                                                      | 类型                                           | 默认值 |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- | ------- |
| model                             | 表单组件的数据。                                                                                                                                                                                                          | ^[object]`Record<string, any>`                 | —       |
| rules                             | 表单的验证规则。                                                                                                                                                                                                        | ^[object]`FormRules`                           | —       |
| inline                            | 表单是否为行内形式。                                                                                                                                                                                                      | ^[boolean]                                     | false   |
| label-position                    | 标签的位置。如果设置为 `'left'` 或 `'right'`，还需要 `label-width` 属性。                                                                                                                                         | ^[enum]`'left' \| 'right' \| 'top'`            | right   |
| label-width                       | 标签的宽度，例如 `'50px'`。其所有直接子表单项将继承此值。支持 `auto`。                                                                                                                     | ^[string] / ^[number]                          | ''      |
| label-suffix                      | 标签的后缀。                                                                                                                                                                                                             | ^[string]                                      | ''      |
| hide-required-asterisk            | 是否隐藏必填字段旁边的红色星号（星号）。                                                                                                                                           | ^[boolean]                                     | false   |
| require-asterisk-position         | 星号的位置。                                                                                                                                                                                                            | ^[enum]`'left' \| 'right'`                     | left    |
| show-message                      | 是否显示错误消息。                                                                                                                                                                                               | ^[boolean]                                     | true    |
| inline-message                    | 是否与表单项一起内联显示错误消息。                                                                                                                                                                  | ^[boolean]                                     | false   |
| status-icon                       | 是否显示指示验证结果的图标。                                                                                                                                                                     | ^[boolean]                                     | false   |
| validate-on-rule-change           | 当更改 `rules` 属性时是否触发验证。                                                                                                                                                                  | ^[boolean]                                     | true    |
| size                              | 控制此表单中组件的尺寸。                                                                                                                                                                                     | ^[enum]`'' \| 'large' \| 'default' \| 'small'` | —       |
| disabled                          | 是否禁用此表单中的所有组件。在 ^(2.12.0) 之前，如果设置为 `true`，它将覆盖内部组件的 `disabled` 属性。在 ^(2.12.0) 之后，内部组件的配置优先。 | ^[boolean]                                     | false   |
| scroll-to-error                   | 验证失败时，滚动到第一个错误表单项。                                                                                                                                                                     | ^[boolean]                                     | false   |
| scroll-into-view-options ^(2.3.2) | 验证失败时，根据 scrollIntoView 选项滚动到第一个错误项。[scrollIntoView](https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView)。                                         | ^[object]`ScrollIntoViewOptions` / ^[boolean]  | true    |

### Form 事件

| 事件名     | 说明                             | 类型                                                                         |
| -------- | --------------------------------------- | ---------------------------------------------------------------------------- |
| validate | 表单项验证后触发 | ^[Function]`(prop: FormItemProp, isValid: boolean, message: string) => void` |

### Form 插槽

| 插槽名    | 说明               | 子组件  |
| ------- | ------------------------- | -------- |
| default | 自定义默认内容 | FormItem |

### Form 暴露方法

| 方法名                       | 说明                                                                                                                                              | 类型                                                                                                                              |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| validate                   | 验证整个表单。接收回调或返回 `Promise`。                                                                                       | ^[Function]`(callback?: FormValidateCallback) => Promise<void>`                                                                   |
| validateField              | 验证指定字段。                                                                                                                               | ^[Function]`(props?: Arrayable<FormItemProp> \| undefined, callback?: FormValidateCallback \| undefined) => FormValidationResult` |
| resetFields                | 重置指定字段并删除验证结果。                                                                                                     | ^[Function]`(props?: Arrayable<FormItemProp> \| undefined) => void`                                                               |
| scrollToField              | 滚动到指定字段。                                                                                                                          | ^[Function]`(prop: FormItemProp) => void`                                                                                         |
| clearValidate              | 清除所有或指定字段的验证消息。                                                                                                   | ^[Function]`(props?: Arrayable<FormItemProp> \| undefined) => void`                                                               |
| fields ^(2.7.3)            | 获取所有字段上下文。                                                                                                                                  | ^[array]`FormItemContext[]`                                                                                                       |
| getField ^(2.10.2)         | 获取字段上下文。                                                                                                                                     | ^[Function]`(prop: FormItemProp) => FormItemContext \| undefined`                                                                 |
| setInitialValues ^(2.13.1) | 设置表单字段的初始值。调用 `resetFields` 时，字段将重置为这些值。仅更新 `initModel` 中存在的字段。 | ^[Function]`(initModel: Record<string, any>) => void`                                                                             |

## FormItem API

### FormItem 属性

| 属性名                    | 说明                                                                                                                                                            | 类型                                                | 默认值 |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- | ------- |
| prop                    | `model` 的一个键。它可以是属性的路径（例如 `a.b.0` 或 `['a', 'b', '0']`）。在使用 `validate` 和 `resetFields` 方法时，此属性是必需的。 | ^[string] / ^[string&#91;&#93;]                     | —       |
| label                   | 标签文本。                                                                                                                                                            | ^[string]                                           | —       |
| label-position ^(2.7.7) | 项标签的位置。如果设置为 `'left'` 或 `'right'`，还需要 `label-width` 属性。默认继承 `form` 的 `label-position`。                               | ^[enum]`'left' \| 'right' \| 'top'`                 | ''      |
| label-width             | 标签的宽度，例如 `'50px'`。支持 `'auto'`。                                                                                                                  | ^[string] / ^[number]                               | —       |
| required                | 字段是否必填，如果省略，则由验证规则决定。                                                                                                                               | ^[boolean]                                          | —       |
| rules                   | 表单的验证规则，请参阅[下表](#formitemrule)，更多高级用法请参阅 [async-validator](https://github.com/yiminghe/async-validator)。             | ^[object]`Arrayable<FormItemRule>`                  | —       |
| error                   | 字段错误消息，设置其值后，字段将验证错误并立即显示此消息。                                                                                                                                | ^[string]                                           | —       |
| show-message            | 是否显示错误消息。                                                                                                                                     | ^[boolean]                                          | true    |
| inline-message          | 内联样式验证消息。                                                                                                                                         | ^[boolean]                                          | false   |
| size                    | 控制此表单项中组件的尺寸。                                                                                                                      | ^[enum]`'' \| 'large' \| 'default' \| 'small'`      | —       |
| for                     | 与原生标签中的 for 相同。                                                                                                                                           | ^[string]                                           | —       |
| validate-status         | formItem 的验证状态。                                                                                                                                          | ^[enum]`'' \| 'error' \| 'validating' \| 'success'` | —       |

#### FormItemRule

| 属性名    | 说明                     | 类型                        | 默认值 |
| ------- | ------------------------------- | --------------------------- | ------- |
| trigger | 验证器如何触发。 | ^[enum]`'blur' \| 'change'` | —       |

:::tip

如果您不想基于输入事件触发验证器，请在相应的输入类型组件（`<y-input>`、`<y-radio>`、`<y-select>` 等）上将 `validate-event` 属性设置为 `false`。

:::

### FormItem 插槽

| 插槽名    | 说明                                   | 类型                         |
| ------- | --------------------------------------------- | ---------------------------- |
| default | Form Item 的内容。                         | —                            |
| label   | 在标签上显示的自定义内容。           | ^[object]`{ label: string }` |
| error   | 显示验证消息的自定义内容。 | ^[object]`{ error: string }` |

### FormItem 暴露方法

| 方法名                      | 说明                                                                                        | 类型                                                                                                 |
| ------------------------- | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| size                      | 表单项尺寸。                                                                                    | ^[object]`ComputedRef<'' \| 'large' \| 'default' \| 'small'>`                                        |
| validateMessage           | 验证消息。                                                                                | ^[object]`Ref<string>`                                                                               |
| validateState             | 验证状态。                                                                                  | ^[object]`Ref<'' \| 'error' \| 'validating' \| 'success'>`                                           |
| validate                  | 验证表单项。                                                                                | ^[Function]`(trigger: string, callback?: FormValidateCallback \| undefined) => FormValidationResult` |
| resetField                | 重置当前字段并删除验证结果。                                                  | ^[Function]`() => void`                                                                              |
| clearValidate             | 删除字段的验证状态。                                                             | ^[Function]`() => void`                                                                              |
| setInitialValue ^(2.13.1) | 设置此字段的初始值。调用 `resetField` 时，字段将重置为此值。 | ^[Function]`(value: any) => void`                                                                    |

## 类型声明

<details>
  <summary>显示声明</summary>

```ts
type Arrayable<T> = T | T[]

type FormValidationResult = Promise<boolean>

// ValidateFieldsError: 参见 [async-validator](https://github.com/yiminghe/async-validator/blob/master/src/interface.ts)
type FormValidateCallback = (
  isValid: boolean,
  invalidFields?: ValidateFieldsError
) => Promise<void> | void

// RuleItem: 参见 [async-validator](https://github.com/yiminghe/async-validator/blob/master/src/interface.ts)
interface FormItemRule extends RuleItem {
  trigger?: Arrayable<string>
}

type Primitive = null | undefined | string | number | boolean | symbol | bigint
type BrowserNativeObject = Date | FileList | File | Blob | RegExp
type IsTuple<T extends ReadonlyArray<any>> = number extends T['length']
  ? false
  : true
type ArrayMethodKey = keyof any[]
type TupleKey<T extends ReadonlyArray<any>> = Exclude<keyof T, ArrayMethodKey>
type ArrayKey = number
type PathImpl<K extends string | number, V> = V extends
  | Primitive
  | BrowserNativeObject
  ? `${K}`
  : `${K}` | `${K}.${Path<V>}`
type Path<T> =
  T extends ReadonlyArray<infer V>
    ? IsTuple<T> extends true
      ? {
          [K in TupleKey<T>]-?: PathImpl<Exclude<K, symbol>, T[K]>
        }[TupleKey<T>]
      : PathImpl<ArrayKey, V>
    : {
        [K in keyof T]-?: PathImpl<Exclude<K, symbol>, T[K]>
      }[keyof T]
type FieldPath<T> = T extends object ? Path<T> : never
// MaybeRef: 参见 [@vueuse/core](https://github.com/vueuse/vueuse/blob/main/packages/shared/utils/types.ts)
// UnwrapRef: 参见 [vue](https://github.com/vuejs/core/blob/main/packages/reactivity/src/ref.ts)
type FormRules<T extends MaybeRef<Record<string, any> | string> = string> =
  Partial<
    Record<
      UnwrapRef<T> extends string ? UnwrapRef<T> : FieldPath<UnwrapRef<T>>,
      Arrayable<FormItemRule>
    >
  >

type FormItemValidateState = (typeof formItemValidateStates)[number]
type FormItemProps = ExtractPropTypes<typeof formItemProps>

type FormItemContext = FormItemProps & {
  $el: HTMLDivElement | undefined
  size: ComponentSize
  validateMessage: string
  validateState: FormItemValidateState
  isGroup: boolean
  labelId: string
  inputIds: string[]
  hasLabel: boolean
  fieldValue: any
  propString: string
  addInputId: (id: string) => void
  removeInputId: (id: string) => void
  validate: (
    trigger: string,
    callback?: FormValidateCallback
  ) => FormValidationResult
  resetField(): void
  clearValidate(): void
  setInitialValue: (value: any) => void
}
```

</details>
