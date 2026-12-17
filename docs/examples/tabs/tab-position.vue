<template>
  <y-radio-group v-model="tabPosition" style="margin-bottom: 30px">
    <y-radio-button value="top">top</y-radio-button>
    <y-radio-button value="right">right</y-radio-button>
    <y-radio-button value="bottom">bottom</y-radio-button>
    <y-radio-button value="left">left</y-radio-button>
  </y-radio-group>

  <y-tabs :tab-position="tabPosition" style="height: 200px" class="demo-tabs">
    <y-tab-pane label="User">User</y-tab-pane>
    <y-tab-pane label="Config">Config</y-tab-pane>
    <y-tab-pane label="Role">Role</y-tab-pane>
    <y-tab-pane label="Task">Task</y-tab-pane>
  </y-tabs>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

import type { TabsInstance } from 'element-plus'

const tabPosition = ref<TabsInstance['tabPosition']>('left')
</script>

<style>
.demo-tabs>.y-tabs__content {
  padding: 32px;
  color: #6b778c;
  font-size: 32px;
  font-weight: 600;
}

.y-tabs--right .y-tabs__content,
.y-tabs--left .y-tabs__content {
  height: 100%;
}
</style>
