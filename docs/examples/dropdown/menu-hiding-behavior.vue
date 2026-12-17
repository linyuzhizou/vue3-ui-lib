<template>
  <y-dropdown :hide-on-click="false">
    <span class="y-dropdown-link">
      Dropdown List<y-icon class="y-icon--right"><arrow-down /></y-icon>
    </span>
    <template #dropdown>
      <y-dropdown-menu>
        <y-dropdown-item>Action 1</y-dropdown-item>
        <y-dropdown-item>Action 2</y-dropdown-item>
        <y-dropdown-item>Action 3</y-dropdown-item>
        <y-dropdown-item disabled>Action 4</y-dropdown-item>
        <y-dropdown-item divided>Action 5</y-dropdown-item>
        <y-dropdown-item divided>Action 6</y-dropdown-item>
      </y-dropdown-menu>
    </template>
  </y-dropdown>
</template>

<script lang="ts" setup>
import { ArrowDown } from '@/index.ts'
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
