<template>
  <y-tabs type="border-card" class="demo-tabs">
    <y-tab-pane>
      <template #label>
        <span class="custom-tabs-label">
          <y-icon>
            <calendar />
          </y-icon>
          <span>Route</span>
        </span>
      </template>
      Route
    </y-tab-pane>
    <y-tab-pane label="Config">Config</y-tab-pane>
    <y-tab-pane label="Role">Role</y-tab-pane>
    <y-tab-pane label="Task">Task</y-tab-pane>
  </y-tabs>
</template>

<script lang="ts" setup>
import { Calendar } from '@/index.ts'
</script>

<style>
.demo-tabs>.y-tabs__content {
  padding: 32px;
  color: #6b778c;
  font-size: 32px;
  font-weight: 600;
}

.demo-tabs .custom-tabs-label .y-icon {
  vertical-align: middle;
}

.demo-tabs .custom-tabs-label span {
  vertical-align: middle;
  margin-left: 4px;
}
</style>