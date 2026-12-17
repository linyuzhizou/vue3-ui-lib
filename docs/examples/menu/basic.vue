<template>
  <y-menu :default-active="activeIndex" class="y-menu-demo" mode="horizontal" @select="handleSelect">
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
    <y-menu-item index="3" disabled>Info</y-menu-item>
    <y-menu-item index="4">Orders</y-menu-item>
  </y-menu>
  <div class="h-6" />
  <y-menu :default-active="activeIndex2" class="y-menu-demo" mode="horizontal" background-color="#545c64"
    text-color="#fff" active-text-color="#ffd04b" @select="handleSelect">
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
    <y-menu-item index="3" disabled>Info</y-menu-item>
    <y-menu-item index="4">Orders</y-menu-item>
  </y-menu>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const activeIndex = ref('1')
const activeIndex2 = ref('1')
const handleSelect = (key: string, keyPath: string[]) => {
  console.log(key, keyPath)
}
</script>