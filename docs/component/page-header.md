

# 页头

如果页面路径简单，建议使用页头组件代替面包屑。

## 完整示例

<preview path="../examples/page-header/complete.vue"></preview>

## 基本用法

标准的页头组件，适用于简单场景。

<preview path="../examples/page-header/basic.vue"></preview>

## 自定义图标

默认图标可能无法满足您的需求，您可以像示例中那样通过设置 `icon` 属性来自定义图标。

<preview path="../examples/page-header/custom-icon.vue"></preview>

## 无图标

有时页面已经充满元素，您可能不希望显示图标，可以将 `icon` 属性设置为 `""` 来移除图标。

<preview path="../examples/page-header/no-icon.vue"></preview>

## 面包屑

页头组件允许您通过 `breadcrumb` 插槽添加面包屑，为用户提供路由信息。

<preview path="../examples/page-header/breadcrumb.vue"></preview>

## 额外操作区域

页头可以根据需要变得复杂，您可以添加额外的区域来实现丰富的交互。

<preview path="../examples/page-header/additional-sections.vue"></preview>

## 主要内容

有时我们希望页头显示一些相关内容，可以使用 `default` 插槽来实现。

<preview path="../examples/page-header/main-content.vue"></preview>

## 结构组成

该组件由以下部分组成：

```vue
<template>
  <y-page-header>
    <!-- Line 1 -->
    <template #breadcrumb />
    <!-- Line 2 -->
    <template #icon />
    <template #title />
    <template #content />
    <template #extra />
    <!-- Lines after 2 -->
    <template #default />
  </y-page-header>
</template>
```

## API

### 属性

| 名称    | 描述                                                   | 类型                     | 默认值 |
| ------- | ------------------------------------------------------ | ------------------------ | ------ |
| icon    | 页头的图标组件                                         | ^[string] / ^[Component] | Back   |
| title   | 页头的主标题，默认为具有无障碍功能的"返回"             | ^[string]                | ''     |
| content | 页头的内容                                             | ^[string]                | ''     |

### 事件

| 名称 | 描述               | 类型                    |
| ---- | ------------------ | ----------------------- |
| back | 点击右侧时触发     | ^[Function]`() => void` |

### 插槽

| 名称       | 描述               |
| ---------- | ------------------ |
| icon       | 作为图标的内容     |
| title      | 作为标题的内容     |
| content    | 内容               |
| extra      | 额外内容           |
| breadcrumb | 作为面包屑的内容   |
| default    | 主要内容           |
