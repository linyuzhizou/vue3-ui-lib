<template>
  <div>
    <y-radio-group v-model="radio1">
      <y-radio value="1" size="large" border>Option A</y-radio>
      <y-radio value="2" size="large" border>Option B</y-radio>
    </y-radio-group>
  </div>
  <div style="margin-top: 20px">
    <y-radio-group v-model="radio2">
      <y-radio value="1" border>Option A</y-radio>
      <y-radio value="2" border>Option B</y-radio>
    </y-radio-group>
  </div>
  <div style="margin-top: 20px">
    <y-radio-group v-model="radio3" size="small">
      <y-radio value="1" border>Option A</y-radio>
      <y-radio value="2" border disabled>Option B</y-radio>
    </y-radio-group>
  </div>
  <div style="margin-top: 20px">
    <y-radio-group v-model="radio4" size="small" disabled>
      <y-radio value="1" border>Option A</y-radio>
      <y-radio value="2" border>Option B</y-radio>
    </y-radio-group>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const radio1 = ref('1')
const radio2 = ref('1')
const radio3 = ref('1')
const radio4 = ref('1')
</script>
