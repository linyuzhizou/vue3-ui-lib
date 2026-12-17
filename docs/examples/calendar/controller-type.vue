<template>
  <y-radio-group v-model="controllerType">
    <y-radio-button label="select" value="select" />
    <y-radio-button label="button" value="button" />
  </y-radio-group>

  <y-calendar v-model="value" :controller-type="controllerType" />
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const controllerType = ref<'select' | 'button'>('select')
const value = ref(new Date())
</script>
