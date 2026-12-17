

# 链接

文本超链接

:::warning 安全警告
`href` 属性将直接渲染到 `<a>` 标签。如果您传递了类似 `javascript:alert(1)` 的值或恶意 URL，可能会导致 **XSS** 或**开放重定向漏洞**。

使用前请始终验证和清理 URL。例如：

<details>
<summary>显示代码示例</summary>

```js
function sanitizeUrl(url) {
  const allowedProtocols = ['http:', 'https:']
  try {
    const parsed = new URL(url, window.location.origin)
    return allowedProtocols.includes(parsed.protocol) ? parsed.href : '#'
  } catch {
    return '#'
  }
}
```

</details>

:::

## 基础

基础文本链接

<preview path="../examples/link/basic.vue"></preview>

## 禁用

链接的禁用状态

<preview path="../examples/link/disabled.vue"></preview>

## 下划线

控制下划线何时出现

:::warning

`boolean` 值已**弃用**，并**将在** ^(3.0.0) 中移除，请考虑切换到新值。

:::

:::tip

从 ^(2.9.9) 开始，您可以使用 `'always' | 'hover' | 'never'` 来控制下划线何时出现。文档中的示例都使用这些值。如果您使用的版本**低于** ^(2.9.9)，请参考：

:::

```vue
<template>
  <!-- works before 2.9.9, use 'hover' after, removed in 3.0.0 -->
  <y-link underline>link</y-link>
  <!-- works before 2.9.9, use 'never' after, removed in 3.0.0 -->
  <y-link :underline="false">link</y-link>
</template>
```

<preview path="../examples/link/underline.vue"></preview>

## 图标

带图标的链接

:::tip

使用 `icon` 属性添加图标。您可以传递预先注册的组件名称字符串或 SVG Vue 组件本身。Element Plus 提供了一套图标，您可以在 [图标](./icon.md) 中找到。

:::

<preview path="../examples/link/with-icon.vue"></preview>

## API

### 属性

| 名称      | 描述                         | 类型                                                                            | 默认值 |
| --------- | ---------------------------- | ------------------------------------------------------------------------------- | ------ |
| type      | 类型                         | ^[enum]`'primary' \| 'success' \| 'warning' \| 'danger' \| 'info' \| 'default'` | default |
| underline | 下划线何时出现               | ^[enum]`'always' \| 'hover' \| 'never' \| boolean`                              | hover  |
| disabled  | 组件是否禁用                 | ^[boolean]                                                                      | false  |
| href      | 同原生超链接的 `href`       | ^[string]                                                                       | —      |
| target    | 同原生超链接的 `target`     | ^[enum]`'_blank' \| '_parent' \| '_self' \| '_top'`                             | \_self  |
| icon      | 图标组件                     | ^[string] / ^[Component]                                                        | —      |

### 插槽

| 名称    | 描述                   |
| ------- | ---------------------- |
| default | 自定义默认内容         |
| icon    | 自定义图标组件         |
