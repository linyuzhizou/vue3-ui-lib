<template>
  <div style="max-width: 600px">
    <y-alert title="Primary alert" type="primary" effect="dark" />
    <y-alert title="Success alert" type="success" effect="dark" />
    <y-alert title="Info alert" type="info" effect="dark" />
    <y-alert title="Warning alert" type="warning" effect="dark" />
    <y-alert title="Error alert" type="error" effect="dark" />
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
