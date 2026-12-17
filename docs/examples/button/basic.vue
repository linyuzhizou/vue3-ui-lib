<template>
  <div class="button-example">
    <div class="button-row">
      <y-button>Default</y-button>
      <y-button type="primary">Primary</y-button>
      <y-button type="success">Success</y-button>
      <y-button type="info">Info</y-button>
      <y-button type="warning">Warning</y-button>
      <y-button type="danger">Danger</y-button>
    </div>

    <div class="button-row">
      <y-button plain>Plain</y-button>
      <y-button type="primary" plain>Primary</y-button>
      <y-button type="success" plain>Success</y-button>
      <y-button type="info" plain>Info</y-button>
      <y-button type="warning" plain>Warning</y-button>
      <y-button type="danger" plain>Danger</y-button>
    </div>

    <div class="button-row">
      <y-button round>Round</y-button>
      <y-button type="primary" round>Primary</y-button>
      <y-button type="success" round>Success</y-button>
      <y-button type="info" round>Info</y-button>
      <y-button type="warning" round>Warning</y-button>
      <y-button type="danger" round>Danger</y-button>
    </div>

    <div class="button-row">
      <y-button :icon="Search" circle />
      <y-button type="primary" :icon="Edit" circle />
      <y-button type="success" :icon="Check" circle />
      <y-button type="info" :icon="Message" circle />
      <y-button type="warning" :icon="Star" circle />
      <y-button type="danger" :icon="Delete" circle />
    </div>
  </div>
</template>

<script lang="ts" setup>
import {
  Check,
  Delete,
  Edit,
  Message,
  Search,
  Star,
} from '@/index.ts'
</script>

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
