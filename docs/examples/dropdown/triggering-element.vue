<template>
  <div class="flex flex-wrap items-center">
    <y-dropdown>
      <y-button type="primary">
        Dropdown List<y-icon class="y-icon--right"><arrow-down /></y-icon>
      </y-button>
      <template #dropdown>
        <y-dropdown-menu>
          <y-dropdown-item>Action 1</y-dropdown-item>
          <y-dropdown-item>Action 2</y-dropdown-item>
          <y-dropdown-item>Action 3</y-dropdown-item>
          <y-dropdown-item>Action 4</y-dropdown-item>
          <y-dropdown-item>Action 5</y-dropdown-item>
        </y-dropdown-menu>
      </template>
    </y-dropdown>
    <y-dropdown split-button type="primary" @click="handleClick">
      Dropdown List
      <template #dropdown>
        <y-dropdown-menu>
          <y-dropdown-item>Action 1</y-dropdown-item>
          <y-dropdown-item>Action 2</y-dropdown-item>
          <y-dropdown-item>Action 3</y-dropdown-item>
          <y-dropdown-item divided>Action 4</y-dropdown-item>
          <y-dropdown-item>Action 5</y-dropdown-item>
        </y-dropdown-menu>
      </template>
    </y-dropdown>
  </div>
</template>

<script lang="ts" setup>
import { ArrowDown } from '@/index.ts'

const handleClick = () => {
  // eslint-disable-next-line no-alert
  alert('button click')
}
</script>

<style scoped>
.example-showcase .y-dropdown+.y-dropdown {
  margin-left: 15px;
}

.example-showcase .y-dropdown-link {
  cursor: pointer;
  color: var(--y-color-primary);
  display: flex;
  align-items: center;
}
</style>