
# Icon 图标

zyy-ui 结合 Element Plus 提供了一组常用图标。

## 图标使用

<!-- - 如果您想像示例一样**直接使用**，需要在使用前[全局注册](https://v3.vuejs.org/guide/component-registration.html#global-registration)组件。 -->

- 如果您想查看所有可用的 SVG 图标，请查看 [@element-plus/icons-vue@1.x](https://unpkg.com/browse/@element-plus/icons-vue@1/dist/es/)[@element-plus/icons-vue@latest](https://unpkg.com/browse/@element-plus/icons-vue@latest/dist/types/components/) 和源码 [element-plus-icons](https://github.com/element-plus/element-plus-icons) 或 [图标集合](#icon-collection)

<!-- ## 安装

### 使用包管理器

选择您喜欢的包管理器。

::: code-group

```shell [npm]
$ npm install @element-plus/icons-vue
```

```shell [yarn]
$ yarn add @element-plus/icons-vue
```

```shell [pnpm]
$ pnpm install @element-plus/icons-vue
```

:::

### 注册所有图标

您需要从 `@element-plus/icons-vue` 导入所有图标并全局注册它们。

```ts
// main.ts

// 如果您使用的是 CDN，请删除此行。
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

const app = createApp(App)
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
```

您也可以参考[此模板](https://codepen.io/sxzz/pen/xxpvdrg)。

### 在浏览器中导入

通过浏览器 HTML 标签直接导入 Element Plus 图标，并使用全局变量 `ElementPlusIconsVue`。

根据不同的 CDN 提供商，有不同的引入方法。
这里我们使用 [unpkg](https://unpkg.com) 和 [jsDelivr](https://jsdelivr.com) 作为示例。
您也可以使用其他 CDN 提供商。

#### unpkg

```html
<script src="//unpkg.com/@element-plus/icons-vue"></script>
```

#### jsDelivr

```html
<script src="//cdn.jsdelivr.net/npm/@element-plus/icons-vue"></script>
```

:::tip

我们建议使用 CDN 导入 Element Plus 的用户锁定链接地址上的版本，以免 Element Plus
未来升级时受到不兼容更新的影响。请查看 [unpkg.com](https://unpkg.com) 了解
锁定版本的方法。

:::

### 自动导入

使用 [unplugin-icons](https://github.com/antfu/unplugin-icons) 和 [unplugin-auto-import](https://github.com/antfu/unplugin-auto-import)
从 iconify 自动导入任何图标集合。
您可以参考[此模板](https://github.com/sxzz/element-plus-best-practices/blob/db2dfc983ccda5570033a0ac608a1bd9d9a7f658/vite.config.ts#L21-L58)。 -->

## 简单用法

:::warning

因为 HTML 标准已经定义了一个名为 [menu](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/menu) 的标签，
所以您需要使用别名来渲染图标，如果您直接注册 `Menu`，它将不起作用。

:::

```vue
<!-- 使用 y-icon 为 SVG 图标提供属性 -->
<template>
  <div>
    <y-icon :size="size" :color="color">
      <Edit />
    </y-icon>
    <!-- 或者独立使用而不从父组件派生属性 -->
    <Edit />
  </div>
</template>
```

<script setup>
import { Edit, Share, Delete, Search, Loading } from '@element-plus/icons-vue'
</script>

<ElRow>
  <div>
    <ElIcon :size="30">
      <Edit style="width: 2em;" />
    </ElIcon>
    <Edit style="width: 2em;" />
  </div>
</ElRow>

## 结合 y-icon 使用

`y-icon` 为原始 SVG 图标提供额外属性，有关更多详细信息，请阅读到结尾。

```vue
<template>
  <p>
    添加额外的类 <b>is-loading</b>，您的图标可以在 2
    秒内旋转 360 度，您也可以覆盖此设置
  </p>
  <y-icon :size="20">
    <Edit />
  </y-icon>
  <y-icon color="#409efc" class="no-inherit">
    <Share />
  </y-icon>
  <y-icon>
    <Delete />
  </y-icon>
  <y-icon class="is-loading">
    <Loading />
  </y-icon>
  <y-button type="primary">
    <y-icon style="vertical-align: middle">
      <Search />
    </y-icon>
    <span style="vertical-align: middle"> 搜索 </span>
  </y-button>
</template>
```

<ElRow>
  <p>
    添加额外的类 <b>is-loading</b>，您的图标可以在 2
    秒内旋转 360 度，您也可以覆盖此设置
  </p>
  <div style="display: flex; align-items: center; justify-content: space-between; width: 100%;">
    <ElIcon :size="20">
      <Edit />
    </ElIcon>
    <ElIcon color="#409efc" class="no-inherit">
      <Share />
    </ElIcon>
    <ElIcon>
      <Delete />
    </ElIcon>
    <ElIcon class="is-loading">
      <Loading />
    </ElIcon>
    <ElButton type="primary">
      <ElIcon style="vertical-align: middle; color: #fff;">
        <Search />
      </ElIcon>
      <span style="vertical-align: middle;"> Search </span>
    </ElButton>
  </div>
</ElRow>

## 直接使用 SVG 图标

```vue
<template>
  <div style="font-size: 20px">
    <!-- 由于 svg 图标默认不携带任何属性 -->
    <!-- 您需要直接提供属性 -->
    <Edit style="width: 1em; height: 1em; margin-right: 8px" />
    <Share style="width: 1em; height: 1em; margin-right: 8px" />
    <Delete style="width: 1em; height: 1em; margin-right: 8px" />
    <Search style="width: 1em; height: 1em; margin-right: 8px" />
  </div>
</template>
```

<ElRow>
  <div style="font-size: 20px;">
    <!-- 由于 svg 图标默认不携带任何属性 -->
    <!-- 您需要直接提供属性 -->
    <Edit style="width: 1em; height: 1em; margin-right: 8px;" />
    <Share style="width: 1em; height: 1em; margin-right: 8px;" />
    <Delete style="width: 1em; height: 1em; margin-right: 8px;" />
    <Search style="width: 1em; height: 1em; margin-right: 8px;" />
  </div>
</ElRow>

## 图标集合{#icon-collection}

:::tip

**您可以在任何版本中使用 SVG 图标**，只要您安装了它

**您可以点击图标来复制它**

:::

<IconList />

## API

### 属性

| 属性名  | 说明                | 类型                  | 默认值                |
| ----- | -------------------------- | --------------------- | ---------------------- |
| color | SVG 标签的填充属性   | ^[string]             | 继承颜色     |
| size  | SVG 图标大小，尺寸 x 尺寸 | ^[number] / ^[string] | 继承字体大小 |

### 插槽

| 插槽名    | 说明               |
| ------- | ------------------------- |
| default | 自定义默认内容 |
