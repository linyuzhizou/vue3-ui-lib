<template>
  <y-radio-group v-model="radio">
    <y-radio :value="3">Option A</y-radio>
    <y-radio :value="6">Option B</y-radio>
    <y-radio :value="9">Option C</y-radio>
  </y-radio-group>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const radio = ref(3)
</script>
