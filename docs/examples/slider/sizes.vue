<template>
  <div class="slider-demo-block">
    <y-slider v-model="value" show-input size="large" />
    <y-slider v-model="value" show-input />
    <y-slider v-model="value" show-input size="small" />
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const value = ref(0)
</script>

<style scoped>
.slider-demo-block {
  max-width: 600px;
}

.y-slider {
  margin-top: 20px;
}

.y-slider:first-child {
  margin-top: 0;
}
</style>
