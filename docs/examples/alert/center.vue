<template>
  <div style="max-width: 600px">
    <y-alert title="Primary alert" type="primary" center show-icon />
    <y-alert title="Success alert" type="success" center show-icon />
    <y-alert title="Info alert" type="info" center show-icon />
    <y-alert title="Warning alert" type="warning" center show-icon />
    <y-alert title="Error alert" type="error" center show-icon />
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
