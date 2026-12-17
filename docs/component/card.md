

# Card 卡片

将信息集成在卡片容器中。

## 基础用法

卡片包括标题、内容和操作。

卡片由 `header`、`body` 和 `footer` 组成。`header` 和 `footer` 是可选的，其内容分布取决于命名插槽。

<preview path="../examples/card/basic.vue"></preview>

## 简单卡片

可以省略头部部分。

<preview path="../examples/card/simple.vue"></preview>

## 带图片

通过添加一些配置来显示更丰富的内容。

`body-style` 属性定义自定义 `body` 的 CSS 样式。

<preview path="../examples/card/with-images.vue"></preview>

## 阴影

您可以定义何时显示卡片阴影

`shadow` 属性确定何时显示卡片阴影。它可以是 `always`、`hover` 或 `never`。

<preview path="../examples/card/shadow.vue"></preview>

## API

### Attributes

| Name                  | Description                                                    | Type                              | Default |
| --------------------- | -------------------------------------------------------------- | --------------------------------- | ------- |
| header                | 卡片的标题。也接受通过 `slot#header` 传递的 DOM          | ^[string]                         | —       |
| footer ^(2.4.3)       | 卡片的页脚。也接受通过 `slot#footer` 传递的 DOM          | ^[string]                         | —       |
| body-style            | 卡片主体的 CSS 样式                                         | ^[object]`CSSProperties`          | —       |
| header-class ^(2.9.8) | 卡片头部的自定义类名                                       | ^[string]                         | —       |
| body-class ^(2.3.10)  | 卡片主体的自定义类名                                         | ^[string]                         | —       |
| footer-class ^(2.9.8) | 卡片页脚的自定义类名                                       | ^[string]                         | —       |
| shadow                | 何时显示卡片阴影                                             | ^[enum]`always \| never \| hover` | always  |

### Slots

| Name    | Description                |
| ------- | -------------------------- |
| default | 自定义默认内容             |
| header  | 卡片头部的内容             |
| footer  | 卡片页脚的内容             |
