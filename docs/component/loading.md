
# 加载

在加载数据时显示动画。

## 容器内加载

在容器（如表）中加载数据时显示动画。

Element Plus 提供了两种调用 Loading 的方式：指令和服务。对于自定义指令 `v-loading`，您只需将 `boolean` 值绑定到它。默认情况下，加载遮罩将附加到使用指令的元素上。添加 `body` 修饰符可使遮罩附加到 body 元素。

<preview path="../examples/loading/basic.vue"></preview>

## 自定义

您可以自定义加载文本、加载指示器和背景颜色。

将 `element-loading-text` 属性添加到绑定 `v-loading` 的元素上，其值将显示在指示器下方。类似地，`element-loading-spinner / element-loading-svg` 和 `element-loading-background` 属性分别用于设置 SVG 图标、背景颜色值和加载图标。

<preview path="../examples/loading/customization.vue"></preview>

:::warning

尽管 `element-loading-spinner / element-loading-svg` 属性支持传入 HTML 片段，但在网站上动态渲染任意 HTML 非常危险，因为它容易导致 [XSS 攻击](https://en.wikipedia.org/wiki/Cross-site_scripting)。请确保 `element-loading-spinner / element-loading-svg` 的内容是可信的。**永远不要**将用户提交的内容分配给 `element-loading-spinner / element-loading-svg` 属性。

:::

## 全屏加载

在加载数据时显示全屏动画。

当用作指令时，全屏 Loading 需要 `fullscreen` 修饰符，它将附加到 body。在这种情况下，如果您希望禁用 body 上的滚动，可以添加另一个修饰符 `lock`。当用作服务时，Loading 默认是全屏的。

<preview path="../examples/loading/fullscreen.vue"></preview>

## 服务

您还可以通过服务调用 Loading。导入 Loading 服务：

```ts
import { ElLoading } from 'element-plus'
```

调用它：

```ts
ElLoading.service(options)
```

参数 `options` 是 Loading 的配置，其详细信息可以在下表中找到。`LoadingService` 返回一个 Loading 实例，您可以通过调用其 `close` 方法来关闭它：

```ts
const loadingInstance = ElLoading.service(options)
nextTick(() => {
  // Loading should be closed asynchronously
  loadingInstance.close()
})
```

请注意，在这种情况下，全屏 Loading 是单例的。如果在现有全屏 Loading 关闭之前调用了新的全屏 Loading，将返回现有的全屏 Loading 实例，而不是实际创建另一个 Loading 实例：

```ts
const loadingInstance1 = ElLoading.service({ fullscreen: true })
const loadingInstance2 = ElLoading.service({ fullscreen: true })
console.log(loadingInstance1 === loadingInstance2) // true
```

调用其中任何一个的 `close` 方法都可以关闭此全屏 Loading。

如果完整导入了 Element Plus，将在 `app.config.globalProperties` 上注册一个全局方法 `$loading`。您可以这样调用它：`this.$loading(options)`，它也会返回一个 Loading 实例。

## 应用上下文继承 ^(2.9.10)

现在 loading 接受一个 `context` 作为 loading 构造函数的第二个参数，这允许您将当前应用的上下文注入到 loading 中，从而继承应用的所有属性。

您可以这样使用：

:::tip

如果您全局注册了 ElLoading 组件，它将自动继承您的应用上下文。

:::

```ts
import { getCurrentInstance } from 'vue'
import { ElLoading } from 'element-plus'

// in your setup method
const { appContext } = getCurrentInstance()!
ElLoading.service({}, appContext)
```

## API

### 选项

| 名称                 | 描述                                                                                                                                                              | 类型                                     | 默认值       |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------- | ------------- |
| target               | Loading 需要覆盖的 DOM 节点。接受 DOM 对象或字符串。如果是字符串，它将传递给 `document.querySelector` 以获取相应的 DOM 节点 | ^[string] / ^[HTMLElement]               | document.body |
| body                 | 与 `v-loading` 的 `body` 修饰符相同                                                                                                                               | ^[boolean]                               | false         |
| fullscreen           | 与 `v-loading` 的 `fullscreen` 修饰符相同                                                                                                                         | ^[boolean]                               | true          |
| lock                 | 与 `v-loading` 的 `lock` 修饰符相同                                                                                                                               | ^[boolean]                               | false         |
| text                 | 显示在指示器下方的加载文本                                                                                                                             | ^[string] / ^[VNode] / ^[array]`VNode[]` | —             |
| spinner              | 自定义指示器的类名                                                                                                                                         | ^[string]                                | —             |
| background           | 遮罩的背景颜色                                                                                                                                             | ^[string]                                | —             |
| customClass          | loading 的自定义类名                                                                                                                                            | ^[string]                                | —             |
| svg                  | 自定义 SVG 元素以覆盖默认的加载指示器                                                                                                               | ^[string]                                | —             |
| svgViewBox           | 设置 loading svg 元素的 viewBox 属性                                                                                                                       | ^[string]                                | —             |
| beforeClose ^(2.7.8) | loading 尝试关闭前执行的函数。如果此函数返回 false，则中止关闭过程。否则，loading 将关闭。              | ^[Function]`() => boolean`               | —             |
| closed ^(2.7.8)      | loading 完全关闭后触发的函数                                                                                                                   | ^[Function]`() => void`                  | —             |

### 指令

| 名称                         | 描述                                                  | 类型                           |
| ---------------------------- | ------------------------------------------------------------ | ------------------------------ |
| v-loading                    | 加载数据时显示动画                            | ^[boolean] / ^[LoadingOptions] |
| element-loading-text         | 显示在指示器下方的加载文本                 | ^[string]                      |
| element-loading-spinner      | 自定义指示器的图标                                   | ^[string]                      |
| element-loading-svg          | 自定义指示器的图标（与 element-loading-spinner 相同） | ^[string]                      |
| element-loading-svg-view-box | 设置 loading svg 元素的 viewBox 属性           | ^[string]                      |
| element-loading-background   | 遮罩的背景颜色                                 | ^[string]                      |
| element-loading-custom-class | loading 的自定义类名                                | ^[string]                      |