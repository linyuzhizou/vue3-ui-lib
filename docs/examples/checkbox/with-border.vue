<template>
  <div>
    <y-checkbox v-model="checked1" label="Option1" size="large" border />
    <y-checkbox v-model="checked2" label="Option2" size="large" border />
  </div>
  <div class="mt-4">
    <y-checkbox v-model="checked3" label="Option1" border />
    <y-checkbox v-model="checked4" label="Option2" border />
  </div>
  <div class="mt-4">
    <y-checkbox-group v-model="checkboxGroup1" size="small">
      <y-checkbox label="Option1" value="Value1" border />
      <y-checkbox label="Option2" value="Value2" border />
    </y-checkbox-group>
  </div>
  <div class="mt-4">
    <y-checkbox-group v-model="checkboxGroup1" size="small">
      <y-checkbox label="Option1" value="Value1" border disabled />
      <y-checkbox label="Option2" value="Value2" border disabled />
    </y-checkbox-group>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const checked1 = ref(true)
const checked2 = ref(false)
const checked3 = ref(false)
const checked4 = ref(true)
const checkboxGroup1 = ref(['Value1'])
</script>
