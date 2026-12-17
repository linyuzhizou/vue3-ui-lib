<template>
  <div style="max-width: 600px">
    <y-alert title="Primary alert" type="primary" description="More text description" show-icon />
    <y-alert title="Success alert" type="success" description="More text description" show-icon />
    <y-alert title="Info alert" type="info" description="More text description" show-icon />
    <y-alert title="Warning alert" type="warning" description="More text description" show-icon />
    <y-alert title="Error alert" type="error" description="More text description" show-icon />
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.y-alert {
  margin: 20px 0 0;
}

.y-alert:first-child {
  margin: 0;
}
</style>
