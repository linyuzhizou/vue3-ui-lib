<template>
  <y-row class="tac">
    <y-col :span="12">
      <h5 class="mb-2">Default colors</h5>
      <y-menu default-active="2" class="y-menu-vertical-demo" @open="handleOpen" @close="handleClose">
        <y-sub-menu index="1">
          <template #title>
            <y-icon>
              <location />
            </y-icon>
            <span>Navigator One</span>
          </template>
          <y-menu-item-group title="Group One">
            <y-menu-item index="1-1">item one</y-menu-item>
            <y-menu-item index="1-2">item two</y-menu-item>
          </y-menu-item-group>
          <y-menu-item-group title="Group Two">
            <y-menu-item index="1-3">item three</y-menu-item>
          </y-menu-item-group>
          <y-sub-menu index="1-4">
            <template #title>item four</template>
            <y-menu-item index="1-4-1">item one</y-menu-item>
          </y-sub-menu>
        </y-sub-menu>
        <y-menu-item index="2">
          <y-icon><icon-menu /></y-icon>
          <span>Navigator Two</span>
        </y-menu-item>
        <y-menu-item index="3" disabled>
          <y-icon>
            <document />
          </y-icon>
          <span>Navigator Three</span>
        </y-menu-item>
        <y-menu-item index="4">
          <y-icon>
            <setting />
          </y-icon>
          <span>Navigator Four</span>
        </y-menu-item>
      </y-menu>
    </y-col>
    <y-col :span="12">
      <h5 class="mb-2">Custom colors</h5>
      <y-menu active-text-color="#ffd04b" background-color="#545c64" class="y-menu-vertical-demo" default-active="2"
        text-color="#fff" @open="handleOpen" @close="handleClose">
        <y-sub-menu index="1">
          <template #title>
            <y-icon>
              <location />
            </y-icon>
            <span>Navigator One</span>
          </template>
          <y-menu-item-group title="Group One">
            <y-menu-item index="1-1">item one</y-menu-item>
            <y-menu-item index="1-2">item two</y-menu-item>
          </y-menu-item-group>
          <y-menu-item-group title="Group Two">
            <y-menu-item index="1-3">item three</y-menu-item>
          </y-menu-item-group>
          <y-sub-menu index="1-4">
            <template #title>item four</template>
            <y-menu-item index="1-4-1">item one</y-menu-item>
          </y-sub-menu>
        </y-sub-menu>
        <y-menu-item index="2">
          <y-icon><icon-menu /></y-icon>
          <span>Navigator Two</span>
        </y-menu-item>
        <y-menu-item index="3" disabled>
          <y-icon>
            <document />
          </y-icon>
          <span>Navigator Three</span>
        </y-menu-item>
        <y-menu-item index="4">
          <y-icon>
            <setting />
          </y-icon>
          <span>Navigator Four</span>
        </y-menu-item>
      </y-menu>
    </y-col>
  </y-row>
</template>

<script lang="ts" setup>
import {
  Document,
  Menu as IconMenu,
  Location,
  Setting,
} from '@/index.ts'

const handleOpen = (key: string, keyPath: string[]) => {
  console.log(key, keyPath)
}
const handleClose = (key: string, keyPath: string[]) => {
  console.log(key, keyPath)
}
</script>