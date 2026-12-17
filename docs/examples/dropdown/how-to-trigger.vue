<template>
  <y-row class="block-col-2">
    <y-col :span="8">
      <span class="demonstration">hover to trigger</span>
      <y-dropdown>
        <span class="y-dropdown-link">
          Dropdown List<y-icon class="y-icon--right"><arrow-down /></y-icon>
        </span>
        <template #dropdown>
          <y-dropdown-menu>
            <y-dropdown-item :icon="Plus">Action 1</y-dropdown-item>
            <y-dropdown-item :icon="CirclePlusFilled">
              Action 2
            </y-dropdown-item>
            <y-dropdown-item :icon="CirclePlus">Action 3</y-dropdown-item>
            <y-dropdown-item :icon="Check">Action 4</y-dropdown-item>
            <y-dropdown-item :icon="CircleCheck">Action 5</y-dropdown-item>
          </y-dropdown-menu>
        </template>
      </y-dropdown>
    </y-col>
    <y-col :span="8">
      <span class="demonstration">click to trigger</span>
      <y-dropdown trigger="click">
        <span class="y-dropdown-link">
          Dropdown List<y-icon class="y-icon--right"><arrow-down /></y-icon>
        </span>
        <template #dropdown>
          <y-dropdown-menu>
            <y-dropdown-item :icon="Plus">Action 1</y-dropdown-item>
            <y-dropdown-item :icon="CirclePlusFilled">
              Action 2
            </y-dropdown-item>
            <y-dropdown-item :icon="CirclePlus">Action 3</y-dropdown-item>
            <y-dropdown-item :icon="Check">Action 4</y-dropdown-item>
            <y-dropdown-item :icon="CircleCheck">Action 5</y-dropdown-item>
          </y-dropdown-menu>
        </template>
      </y-dropdown>
    </y-col>
    <y-col :span="8">
      <span class="demonstration">right click to trigger</span>
      <y-dropdown trigger="contextmenu">
        <span class="y-dropdown-link">
          Dropdown List<y-icon class="y-icon--right"><arrow-down /></y-icon>
        </span>
        <template #dropdown>
          <y-dropdown-menu>
            <y-dropdown-item :icon="Plus">Action 1</y-dropdown-item>
            <y-dropdown-item :icon="CirclePlusFilled">
              Action 2
            </y-dropdown-item>
            <y-dropdown-item :icon="CirclePlus">Action 3</y-dropdown-item>
            <y-dropdown-item :icon="Check">Action 4</y-dropdown-item>
            <y-dropdown-item :icon="CircleCheck">Action 5</y-dropdown-item>
          </y-dropdown-menu>
        </template>
      </y-dropdown>
    </y-col>
  </y-row>
</template>

<script lang="ts" setup>
import {
  ArrowDown,
  Check,
  CircleCheck,
  CirclePlus,
  CirclePlusFilled,
  Plus,
} from '@/index.ts'
</script>

<style scoped>
.block-col-2 .demonstration {
  display: block;
  color: var(--y-text-color-secondary);
  font-size: 14px;
  margin-bottom: 20px;
}

.block-col-2 .y-dropdown-link {
  display: flex;
  align-items: center;
}
</style>