

# 滚动条

用于替换浏览器的原生滚动条。

## 基本用法

使用 `height` 属性设置滚动条的高度，如果不设置，则根据父容器高度自适应。

<preview path="../examples/scrollbar/basic-usage.vue"></preview>

## 水平滚动

当元素宽度大于滚动条宽度时，显示水平滚动条。

<preview path="../examples/scrollbar/horizontal-scroll.vue"></preview>

## 最大高度

只有当元素高度超过最大高度时才显示滚动条。

<preview path="../examples/scrollbar/max-height.vue"></preview>

## 手动滚动

使用 `setScrollTop` 和 `setScrollLeft` 方法可以手动控制滚动条。

<preview path="../examples/scrollbar/manual-scroll.vue"></preview>

## 无限滚动 ^(2.10.0)

当滚动条到达末尾时触发 `end-reached`。可以用作无限滚动。

<preview path="../examples/scrollbar/infinite-scroll.vue"></preview>

## API

### 属性

| 名称                              | 描述                                                                                                                     | 类型                                                                | 默认值 |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ------- |
| height                            | 滚动条高度                                                                                                               | ^[string] / ^[number]                                               | —       |
| max-height                        | 滚动条最大高度                                                                                                           | ^[string] / ^[number]                                               | —       |
| native                            | 是否使用原生滚动条样式                                                                                                   | ^[boolean]                                                          | false   |
| wrap-style                        | 包裹容器的样式                                                                                                           | ^[string] / ^[object]`CSSProperties \| CSSProperties[] \| string[]` | —       |
| wrap-class                        | 包裹容器的类名                                                                                                           | ^[string]                                                           | —       |
| view-style                        | 视图的样式                                                                                                               | ^[string] / ^[object]`CSSProperties \| CSSProperties[] \| string[]` | —       |
| view-class                        | 视图的类名                                                                                                               | ^[string]                                                           | —       |
| noresize                          | 不响应容器大小变化，如果容器大小不变，最好设置它以优化性能                                                               | ^[boolean]                                                          | false   |
| tag                               | 视图的元素标签                                                                                                           | ^[string]                                                           | div     |
| always                            | 始终显示滚动条                                                                                                           | ^[boolean]                                                          | false   |
| min-size                          | 滚动条的最小尺寸                                                                                                         | ^[number]                                                           | 20      |
| id ^(2.4.0)                       | 视图的 id                                                                                                                | ^[string]                                                           | —       |
| role ^(2.4.0) ^(a11y)             | 视图的角色                                                                                                               | ^[string]                                                           | —       |
| aria-label ^(2.4.0) ^(a11y)       | 视图的 aria-label                                                                                                        | ^[string]                                                           | —       |
| aria-orientation ^(2.4.0) ^(a11y) | 视图的 aria-orientation                                                                                                  | ^[enum]`'horizontal' \| 'vertical'`                                 | —       |
| tabindex ^(2.8.3)                 | 包裹容器的 tabindex                                                                                                      | ^[number] / ^[string]                                               | —       |
| distance ^(2.10.5)                | 触发 end-reached 事件的距离(px)                                                                                         | ^[number]                                                           | 0       |

### 事件

| 名称                  | 描述                                           | 类型                                                                     |
| --------------------- | --------------------------------------------- | ------------------------------------------------------------------------ |
| scroll                | 滚动时触发，返回滚动距离                       | ^[Function]`({ scrollLeft: number, scrollTop: number }) => void`         |
| end-reached ^(2.10.0) | 当滚动到达末尾时触发                           | ^[Function]`(direction: 'top' \| 'bottom' \| 'left' \| 'right') => void` |

### 插槽

| 名称    | 描述               |
| ------- | ------------------ |
| default | 自定义默认内容     |

### 暴露方法

| 名称          | 描述                                | 类型                                                                       |
| ------------- | ---------------------------------- | -------------------------------------------------------------------------- |
| handleScroll  | 处理滚动事件                        | ^[Function]`() => void`                                                    |
| scrollTo      | 滚动到特定坐标集                    | ^[Function]`(options: ScrollToOptions \| number, yCoord?: number) => void` |
| setScrollTop  | 设置滚动到顶部的距离                | ^[Function]`(scrollTop: number) => void`                                   |
| setScrollLeft | 设置滚动到左侧的距离                | ^[Function]`(scrollLeft: number) => void`                                  |
| update        | 手动更新滚动条状态                  | ^[Function]`() => void`                                                    |
| wrapRef       | 滚动条包裹容器的 ref                | ^[object]`Ref<HTMLDivElement>`                                             |