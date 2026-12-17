<template>
  <y-dropdown @command="handleCommand">
    <span class="y-dropdown-link">
      Dropdown List<y-icon class="y-icon--right"><arrow-down /></y-icon>
    </span>
    <template #dropdown>
      <y-dropdown-menu>
        <y-dropdown-item command="a">Action 1</y-dropdown-item>
        <y-dropdown-item command="b">Action 2</y-dropdown-item>
        <y-dropdown-item command="c">Action 3</y-dropdown-item>
        <y-dropdown-item command="d" disabled>Action 4</y-dropdown-item>
        <y-dropdown-item command="e" divided>Action 5</y-dropdown-item>
      </y-dropdown-menu>
    </template>
  </y-dropdown>
</template>

<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { ArrowDown } from '@/index.ts'

const handleCommand = (command: string | number | object) => {
  ElMessage(`click on item ${command}`)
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
