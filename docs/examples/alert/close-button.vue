<template>
  <div style="max-width: 600px">
    <y-alert title="Unclosable alert" type="success" :closable="false" />
    <y-alert title="Customized close text" type="info" close-text="Gotcha" />
    <y-alert title="Alert with callback" type="warning" @close="hello" />
  </div>
</template>

<script lang="ts" setup>
const hello = () => {
  // eslint-disable-next-line no-alert
  alert('Hello World!')
}
</script>

<style scoped>
.y-alert {
  margin: 20px 0 0;
}

.y-alert:first-child {
  margin: 0;
}
</style>
