<template>
  <y-checkbox v-model="checked1" disabled>Disabled</y-checkbox>
  <y-checkbox v-model="checked2">Not disabled</y-checkbox>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const checked1 = ref(false)
const checked2 = ref(true)
</script>
