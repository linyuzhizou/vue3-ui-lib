

:::warning 已弃用的指令

我们不再维护此指令。它将在 ^(3.0.0) 中**删除**，请改用 [y-scrollbar infinite scroll](./scrollbar#infinite-scroll)。

:::

# Infinite Scroll 无限滚动

滚动到页面底部时加载更多数据

## 基础用法

将 `v-infinite-scroll` 添加到列表中，以便在滚动到底部时自动执行加载方法。

<preview path="../examples/infinite-scroll/basic.vue"></preview>

## Disable Loading

<preview path="../examples/infinite-scroll/disable-loading.vue"></preview>

## 指令

| 名称                      | 说明                                                                                                      | 类型        | 默认值 |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------- | ----------- | ------- |
| v-infinite-scroll         | 滚动到页面底部时加载更多数据                                                                    | ^[Function] | —       |
| infinite-scroll-disabled  | 是否禁用                                                                                                      | ^[boolean]  | false   |
| infinite-scroll-delay     | 节流延迟（毫秒）                                                                                              | ^[number]   | 200     |
| infinite-scroll-distance  | 触发距离（像素）                                                                                            | ^[number]   | 0       |
| infinite-scroll-immediate | 是否立即执行加载方法，以防初始状态下内容无法填满。 | ^[boolean]  | true    |
