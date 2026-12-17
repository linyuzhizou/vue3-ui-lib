<template>
  <div class="custom-style">
    <y-segmented v-model="value" :options="options" />
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const value = ref('Delicacy')

const options = ['Delicacy', 'Desserts&Drinks', 'Fresh foods', 'Supermarket']
</script>

<style scoped>
.custom-style .y-segmented {
  --y-segmented-item-selected-color: var(--y-text-color-primary);
  --y-segmented-item-selected-bg-color: #ffd100;
  --y-border-radius-base: 16px;
}
</style>
