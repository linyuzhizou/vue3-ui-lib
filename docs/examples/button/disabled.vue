<template>
  <div class="button-example">
    <div class="button-row">
      <y-button disabled>Default</y-button>
      <y-button type="primary" disabled>Primary</y-button>
      <y-button type="success" disabled>Success</y-button>
      <y-button type="info" disabled>Info</y-button>
      <y-button type="warning" disabled>Warning</y-button>
      <y-button type="danger" disabled>Danger</y-button>
    </div>

    <div class="button-row">
      <y-button plain disabled>Plain</y-button>
      <y-button type="primary" plain disabled>Primary</y-button>
      <y-button type="success" plain disabled>Success</y-button>
      <y-button type="info" plain disabled>Info</y-button>
      <y-button type="warning" plain disabled>Warning</y-button>
      <y-button type="danger" plain disabled>Danger</y-button>
    </div>
  </div>
</template>

<style scoped>
.button-example {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.button-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
}

.button-row>* {
  margin: 0;
}
</style>
