<template>
  <y-menu :default-active="activeIndex" class="y-menu-demo" mode="horizontal" :ellipsis="false" @select="handleSelect">
    <y-menu-item index="0">
      <img style="width: 100px" src="/images/element-plus-logo.svg" alt="Element logo" />
    </y-menu-item>
    <y-menu-item index="1">Processing Center</y-menu-item>
    <y-sub-menu index="2">
      <template #title>Workspace</template>
      <y-menu-item index="2-1">item one</y-menu-item>
      <y-menu-item index="2-2">item two</y-menu-item>
      <y-menu-item index="2-3">item three</y-menu-item>
      <y-sub-menu index="2-4">
        <template #title>item four</template>
        <y-menu-item index="2-4-1">item one</y-menu-item>
        <y-menu-item index="2-4-2">item two</y-menu-item>
        <y-menu-item index="2-4-3">item three</y-menu-item>
      </y-sub-menu>
    </y-sub-menu>
  </y-menu>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const activeIndex = ref('1')
const handleSelect = (key: string, keyPath: string[]) => {
  console.log(key, keyPath)
}
</script>

<style scoped>
.y-menu--horizontal>.y-menu-item:nth-child(1) {
  margin-right: auto;
}
</style>