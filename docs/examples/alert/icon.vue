<template>
  <div style="max-width: 600px">
    <y-alert title="Primary alert" type="primary" show-icon />
    <y-alert title="Success alert" type="success" show-icon />
    <y-alert title="Info alert" type="info" show-icon />
    <y-alert title="Warning alert" type="warning" show-icon />
    <y-alert title="Error alert" type="error" show-icon />
    <y-alert title="Error alert with custom icon" type="error" show-icon>
      <template #icon>
        <Bell />
      </template>
    </y-alert>
  </div>
</template>

<script lang="ts" setup>
import { Bell } from '@/index.ts'
</script>

<style scoped>
.y-alert {
  margin: 20px 0 0;
}

.y-alert:first-child {
  margin: 0;
}
</style>
