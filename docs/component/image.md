

# Image 图片

除了 img 的原生特性外，还支持懒加载、自定义占位符和加载失败等。

## 基础用法

通过 `fit` 确定图片如何调整大小以适应其容器，与原生 [object-fit](https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit) 相同。

<preview path="../examples/image/basic-usage.vue"></preview>

## 占位符

通过 `slot = placeholder` 自定义图片尚未加载时的占位符内容

<preview path="../examples/image/placeholder.vue"></preview>

## 加载失败

通过 `slot = error` 和 `slot = viewer-error` 自定义图片加载出错时的内容。

<preview path="../examples/image/load-failed.vue"></preview>

## 懒加载

:::tip

从 ^(2.2.3) 开始支持原生 `loading`，您可以使用 `loading = "lazy"` 替代 `lazy = true`。

如果当前浏览器支持原生懒加载，则优先使用原生懒加载，否则通过滚动实现。

:::

通过 `lazy = true` 使用懒加载。设置后，图片将滚动到视图时加载。您可以通过 `scroll-container` 指定添加滚动侦听器的滚动容器。如果未定义，则为最近的 overflow 属性为 auto 或 scroll 的父容器。

<preview path="../examples/image/lazy-load.vue"></preview>

## 图片预览

通过设置 `previewSrcList` 属性允许大图预览。您可以通过 `initial-index` 初始化第一张预览图片的位置。默认初始位置为 0。

<preview path="../examples/image/image-preview.vue"></preview>

## 手动打开预览 ^(2.9.4)

<preview path="../examples/image/manually-preview.vue"></preview>

## 自定义工具栏 ^(2.9.4)

通过 `toolbar` 插槽自定义工具栏内容，从 ^(2.9.7) 版本开始，该插槽有一个新的 `setActiveItem` 函数，可以根据索引进行切换。

<preview path="../examples/image/custom-toolbar.vue"></preview>

## 自定义进度 ^(2.9.4)

通过设置 `show-progress` 属性控制预览图片时是否显示进度。在 ^(2.9.8) 版本之后，只要使用了 `progress` 插槽，就会显示进度内容。

<preview path="../examples/image/custom-progress.vue"></preview>

## Image API

### Image 属性

| 属性名                   | 说明                                                                                                                                       | 类型                                                                    | 默认值 |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ------- |
| src                    | 图片源，与原生相同。                                                                                                                     | ^[string]                                                               | ''      |
| fit                    | 指示图片如何调整大小以适应其容器，与 [object-fit](https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit) 相同。 | ^[enum]`'' \| 'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | ''      |
| hide-on-click-modal    | 启用预览时，使用此标志控制点击背景是否可以退出预览模式。                                               | ^[boolean]                                                              | false   |
| loading ^(2.2.3)       | 指示浏览器应如何加载图片，与 [原生](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img#attr-loading) 相同。    | ^[enum]`'eager' \| 'lazy'`                                              | —       |
| lazy                   | 是否使用懒加载。                                                                                                                         | ^[boolean]                                                              | false   |
| scroll-container       | 使用懒加载时添加滚动侦听器的容器。默认情况下，使用懒加载时添加滚动侦听器的容器。                 | ^[string] / ^[object]`HTMLElement`                                      | —       |
| alt                    | 原生属性 `alt`。                                                                                                                           | ^[string]                                                               | —       |
| referrerpolicy         | 原生属性 [referrerPolicy](https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/referrerPolicy)。                              | ^[string]                                                               | —       |
| crossorigin            | 原生属性 [crossorigin](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/crossorigin)。                                         | ^[enum]`'' \| 'anonymous' \| 'use-credentials'`                         | —       |
| preview-src-list       | 允许大图预览。                                                                                                                          | ^[array]`string[]`                                                      | []      |
| z-index                | 设置图片预览 z-index。                                                                                                                        | ^[number]                                                               | —       |
| initial-index          | 初始预览图片索引，小于 `url-list` 的长度。                                                                                  | ^[number]                                                               | 0       |
| close-on-press-escape  | 是否可以通过按 ESC 关闭图片查看器。                                                                                           | ^[boolean]                                                              | true    |
| preview-teleported     | 是否将图片查看器附加到 body。嵌套父元素属性 transform 应将此属性设置为 `true`。                     | ^[boolean]                                                              | false   |
| infinite               | 查看器预览是否无限循环。                                                                                                           | ^[boolean]                                                              | true    |
| zoom-rate              | 图片查看器缩放事件的缩放速率。                                                                                                     | ^[number]                                                               | 1.2     |
| scale ^(2.11.3)        | 预览图片缩放比例。                                                                                                                          | ^[number]                                                               | 1       |
| min-scale ^(2.4.0)     | 图片查看器缩放事件的最小缩放比例。                                                                                                     | ^[number]                                                               | 0.2     |
| max-scale ^(2.4.0)     | 图片查看器缩放事件的最大缩放比例。                                                                                                     | ^[number]                                                               | 7       |
| show-progress ^(2.9.4) | 是否显示预览图片进度内容。                                                                                            | ^[boolean]                                                              | false   |

### Image 事件

| 事件名   | 说明                                                                                       | 类型                                 |
| ------ | ------------------------------------------------------------------------------------------------- | ------------------------------------ |
| load   | 与原生 load 相同。                                                                              | ^[Function]`(e: Event) => void`      |
| error  | 与原生 error 相同。                                                                             | ^[Function]`(e: Event) => void`      |
| switch | 切换图片时触发。                                                                    | ^[Function]`(index: number) => void` |
| close  | 点击关闭按钮或启用 `hide-on-click-modal` 时点击背景时触发。 | ^[Function]`() => void`              |
| show   | 查看器显示时触发。                                                                  | ^[Function]`() => void`              |

### Image 插槽

| 插槽名                                      | 说明                                                           | 类型 |
| ----------------------------------------- | --------------------------------------------------------------------- | ---- |
| placeholder                               | 图片尚未加载时的自定义占位符内容。              | -    |
| error                                     | 自定义图片加载失败内容。                                     | -    |
| [image viewer slots](#image-viewer-slots) | 当您允许大图预览时，可以使用所有图片查看器插槽。 | -    |

### Image 暴露方法

| 方法名                 | 说明                     | 类型                    |
| -------------------- | ------------------------------- | ----------------------- |
| showPreview ^(2.9.4) | 手动打开大图预览 | ^[Function]`() => void` |

## Image Viewer API

### Image Viewer 属性

| 属性名                   | 说明                                                                                                                   | 类型                  | 默认值 |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------- | --------------------- | ------- |
| url-list               | 预览链接列表。                                                                                                            | ^[array]`string[]`    | []      |
| z-index                | 预览背景 z-index。                                                                                                     | ^[number] / ^[string] | —       |
| initial-index          | 初始预览图片索引，小于或等于 `url-list` 的长度。                                              | ^[number]             | 0       |
| infinite               | 预览是否无限循环。                                                                                                  | ^[boolean]            | true    |
| hide-on-click-modal    | 用户点击背景时是否可以触发关闭事件。                                                                     | ^[boolean]            | false   |
| teleported             | 是否将图片本身附加到 body。嵌套父元素属性 transform 应将此属性设置为 `true`。 | ^[boolean]            | false   |
| zoom-rate ^(2.2.27)    | 图片查看器缩放事件的缩放速率。                                                                                 | ^[number]             | 1.2     |
| scale ^(2.11.3)        | 预览图片缩放比例。                                                                                                      | ^[number]             | 1       |
| min-scale ^(2.4.0)     | 图片查看器缩放事件的最小缩放比例。                                                                                 | ^[number]             | 0.2     |
| max-scale ^(2.4.0)     | 图片查看器缩放事件的最大缩放比例。                                                                                 | ^[number]             | 7       |
| close-on-press-escape  | 是否可以通过按 ESC 关闭图片查看器。                                                                       | ^[boolean]            | true    |
| show-progress ^(2.9.4) | 是否显示预览图片进度内容。                                                                         | ^[boolean]            | false   |

### Image Viewer 事件

| 事件名             | 说明                                                                                       | 类型                                 |
| ---------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------ |
| close            | 点击关闭按钮或启用 `hide-on-click-modal` 时点击背景时触发。 | ^[Function]`() => void`              |
| error ^(2.11.3)  | 与原生 error 相同。                                                                             | ^[Function]`(e: Event) => void`      |
| switch           | 切换图片时触发。                                                                    | ^[Function]`(index: number) => void` |
| rotate ^(2.3.13) | 旋转图片时触发。                                                                     | ^[Function]`(deg: number) => void`   |

### Image Viewer 插槽

| 插槽名                   | 说明                                                            | 类型                                                                                                                                                                                                              |
| ---------------------- | ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| viewer                 | 自定义内容                                                         | -                                                                                                                                                                                                                 |
| progress ^(2.9.4)      | 自定义进度内容（优先级高于 `show-progress` 属性） | ^[object]`{ activeIndex: number, total: number }`                                                                                                                                                                 |
| toolbar ^(2.9.4)       | 自定义工具栏内容                                                 | ^[object]`{actions: (action: ImageViewerAction, options?: ImageViewerActionOptions ) => void, prev: ()=> void, next: () => void,reset: () => void, activeIndex: number }, setActiveItem: (index: number) => void` |
| viewer-error ^(2.11.3) | 自定义图片加载失败内容。                                      | ^[object]`{ activeIndex: number, src: string }`                                                                                                                                                                   |

### Image Viewer 暴露方法

| 方法名          | 说明           | 类型                                 |
| ------------- | --------------------- | ------------------------------------ |
| setActiveItem | 手动切换图片 | ^[Function]`(index: number) => void` |

## 类型声明

<details>
  <summary>显示声明</summary>

```ts
type ImageViewerAction = 'zoomIn' | 'zoomOut' | 'clockwise' | 'anticlockwise'
type ImageViewerActionOptions = {
  enableTransition?: boolean
  zoomRate?: number
  rotateDeg?: number
}
```

</details>
