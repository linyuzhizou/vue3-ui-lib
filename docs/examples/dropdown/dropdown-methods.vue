<template>
  <div style="font-size: 14px">
    <p>open(close) the Dropdown list2 will close(open) the Dropdown List1.</p>
  </div>
  <div style="margin: 15px">
    <y-button @click="showClick">show</y-button>
  </div>
  <y-dropdown ref="dropdown1" trigger="contextmenu" style="margin-right: 30px">
    <span class="y-dropdown-link"> Dropdown List1 </span>
    <template #dropdown>
      <y-dropdown-menu>
        <y-dropdown-item>Action 1</y-dropdown-item>
        <y-dropdown-item>Action 2</y-dropdown-item>
        <y-dropdown-item>Action 3</y-dropdown-item>
        <y-dropdown-item disabled>Action 4</y-dropdown-item>
        <y-dropdown-item divided>Action 5</y-dropdown-item>
      </y-dropdown-menu>
    </template>
  </y-dropdown>

  <y-dropdown trigger="contextmenu" @visible-change="handleVisible2">
    <span class="y-dropdown-link"> Dropdown List2 </span>
    <template #dropdown>
      <y-dropdown-menu>
        <y-dropdown-item>Action 1</y-dropdown-item>
        <y-dropdown-item>Action 2</y-dropdown-item>
        <y-dropdown-item>Action 3</y-dropdown-item>
        <y-dropdown-item disabled>Action 4</y-dropdown-item>
        <y-dropdown-item divided>Action 5</y-dropdown-item>
      </y-dropdown-menu>
    </template>
  </y-dropdown>
</template>

<script setup lang="ts">
import { ref } from 'vue'

import type { DropdownInstance } from 'element-plus'

const dropdown1 = ref<DropdownInstance>()
function handleVisible2(visible: any) {
  if (!dropdown1.value) return
  if (visible) {
    dropdown1.value.handleClose()
  } else {
    dropdown1.value.handleOpen()
  }
}
function showClick() {
  if (!dropdown1.value) return
  dropdown1.value.handleOpen()
}
</script>

<style scoped>
.example-showcase .y-dropdown-link {
  cursor: pointer;
  color: var(--y-color-primary);
  display: flex;
  align-items: center;
}
</style>