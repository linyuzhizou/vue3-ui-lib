<template>
  <y-radio-group v-model="isCollapse" style="margin-bottom: 20px">
    <y-radio-button :value="false">expand</y-radio-button>
    <y-radio-button :value="true">collapse</y-radio-button>
  </y-radio-group>
  <y-menu default-active="2" class="y-menu-vertical-demo" :collapse="isCollapse" @open="handleOpen"
    @close="handleClose">
    <y-sub-menu index="1">
      <template #title>
        <y-icon>
          <location />
        </y-icon>
        <span>Navigator One</span>
      </template>
      <y-menu-item-group>
        <template #title><span>Group One</span></template>
        <y-menu-item index="1-1">item one</y-menu-item>
        <y-menu-item index="1-2">item two</y-menu-item>
      </y-menu-item-group>
      <y-menu-item-group title="Group Two">
        <y-menu-item index="1-3">item three</y-menu-item>
      </y-menu-item-group>
      <y-sub-menu index="1-4">
        <template #title><span>item four</span></template>
        <y-menu-item index="1-4-1">item one</y-menu-item>
      </y-sub-menu>
    </y-sub-menu>
    <y-menu-item index="2">
      <y-icon><icon-menu /></y-icon>
      <template #title>Navigator Two</template>
    </y-menu-item>
    <y-menu-item index="3" disabled>
      <y-icon>
        <document />
      </y-icon>
      <template #title>Navigator Three</template>
    </y-menu-item>
    <y-menu-item index="4">
      <y-icon>
        <setting />
      </y-icon>
      <template #title>Navigator Four</template>
    </y-menu-item>
  </y-menu>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import {
  Document,
  Menu as IconMenu,
  Location,
  Setting,
} from '@/index.ts'

const isCollapse = ref(true)
const handleOpen = (key: string, keyPath: string[]) => {
  console.log(key, keyPath)
}
const handleClose = (key: string, keyPath: string[]) => {
  console.log(key, keyPath)
}
</script>

<style>
.y-menu-vertical-demo:not(.y-menu--collapse) {
  width: 200px;
  min-height: 400px;
}
</style>