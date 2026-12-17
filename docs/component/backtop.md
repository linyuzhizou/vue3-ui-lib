

# Backtop 回到顶部

一个返回顶部的按钮。

## 基础用法

向下滚动以查看右下角的按钮。

<preview path="../examples/backtop/basic.vue"></preview>

## 自定义

显示区域为 40px * 40px。

<preview path="../examples/backtop/custom.vue"></preview>

## API

### Attributes

| Name              | Description                                                          | Type      | Default |
| ----------------- | -------------------------------------------------------------------- | --------- | ------- |
| target            | 触发滚动的目标。                                                     | ^[string] | —       |
| visibility-height | 滚动高度达到此值时才会显示按钮。                                     | ^[number] | 200     |
| right             | 距离右侧的距离。                                                     | ^[number] | 40      |
| bottom            | 距离底部的距离。                                                     | ^[number] | 40      |

### Events

| Name  | Description          | Parameters                             |
| ----- | -------------------- | -------------------------------------- |
| click | 点击时触发。         | ^[Function]`(evt: MouseEvent) => void` |

### Slots

| Name    | Description                |
| ------- | -------------------------- |
| default | 自定义默认内容。           |
