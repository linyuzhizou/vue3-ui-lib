<template>
  <y-tabs v-model="activeName" type="card" class="demo-tabs" @tab-click="handleClick">
    <y-tab-pane label="User" name="first">User</y-tab-pane>
    <y-tab-pane label="Config" name="second">Config</y-tab-pane>
    <y-tab-pane label="Role" name="third">Role</y-tab-pane>
    <y-tab-pane label="Task" name="fourth">Task</y-tab-pane>
  </y-tabs>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

import type { TabsPaneContext } from 'element-plus'

const activeName = ref('first')

const handleClick = (tab: TabsPaneContext, event: Event) => {
  console.log(tab, event)
}
</script>

<style>
.demo-tabs>.y-tabs__content {
  padding: 32px;
  color: #6b778c;
  font-size: 32px;
  font-weight: 600;
}
</style>
