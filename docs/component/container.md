

# Container 布局容器

用于布局的容器组件，方便快速搭建页面的基本结构：

`<y-container>`：外层容器。当子元素中包含 `<y-header>` 或 `<y-footer>` 时，全部子元素会垂直上下排列，否则会水平左右排列。

`<y-header>`：顶栏容器。

`<y-aside>`：侧边栏容器。

`<y-main>`：主要区域容器。

`<y-footer>`：底栏容器。

:::tip

以上组件采用了 flex 布局，请确保您的浏览器支持它。此外，`<y-container>` 的子元素只能是后四个组件，后四个组件的父元素也只能是 `<y-container>`。

:::

## 常见页面布局

<style lang="scss">
@use '../examples/container/common-layout.scss';
</style>

<preview path="../examples/container/layout-hm.vue"></preview>

<preview path="../examples/container/layout-hmf.vue"></preview>

<preview path="../examples/container/layout-am.vue"></preview>

<preview path="../examples/container/layout-ham.vue"></preview>

<preview path="../examples/container/layout-hamf.vue"></preview>

<preview path="../examples/container/layout-ahm.vue"></preview>

<preview path="../examples/container/layout-ahmf.vue"></preview>

## 实例

<preview path="../examples/container/example.vue"></preview>

## Container API

### Container Attributes

| Name      | Description                         | Type                                | Default                                                                    |
| --------- | ----------------------------------- | ----------------------------------- | -------------------------------------------------------------------------- |
| direction | 子元素的排列方向 | ^[enum]`'horizontal' \| 'vertical'` | 子元素中有 `y-header` 或 `y-footer` 时为 vertical，否则为 horizontal |

### Container Slots

| Name    | Description               | Subtags                                    |
| ------- | ------------------------- | ------------------------------------------ |
| default | 自定义默认内容 | Container / Header / Aside / Main / Footer |

## Header API

### Header Attributes

| Name   | Description          | Type      | Default |
| ------ | -------------------- | --------- | ------- |
| height | 顶栏高度 | ^[string] | 60px    |

### Header Slots

| Name    | Description               |
| ------- | ------------------------- |
| default | 自定义默认内容 |

## Aside API

### Aside Attributes

| Name  | Description               | Type      | Default |
| ----- | ------------------------- | --------- | ------- |
| width | 侧边栏宽度 | ^[string] | 300px   |

### Aside Slots

| Name    | Description               |
| ------- | ------------------------- |
| default | 自定义默认内容 |

## Main API

### Main Slots

| Name    | Description               |
| ------- | ------------------------- |
| default | 自定义默认内容 |

## Footer API

### Footer Attributes

| Name   | Description          | Type      | Default |
| ------ | -------------------- | --------- | ------- |
| height | 底栏高度 | ^[string] | 60px    |

### Footer Slots

| Name    | Description               |
| ------- | ------------------------- |
| default | 自定义默认内容 |
