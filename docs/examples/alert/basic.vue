<template>
  <div style="max-width: 600px">
    <y-alert title="Primary alert" type="primary" />
    <y-alert title="Success alert" type="success" />
    <y-alert title="Info alert" type="info" />
    <y-alert title="Warning alert" type="warning" />
    <y-alert title="Error alert" type="error" />
  </div>
</template>

<style scoped>
.y-alert {
  margin: 20px 0 0;
}

.y-alert:first-child {
  margin: 0;
}
</style>
