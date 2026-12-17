<template>
  <div>
    <y-radio-group v-model="radio" size="large" fill="#409eff">
      <y-radio-button label="New York" value="New York" />
      <y-radio-button label="Washington" value="Washington" />
      <y-radio-button label="Los Angeles" value="Los Angeles" />
      <y-radio-button label="Chicago" value="Chicago" />
    </y-radio-group>
  </div>
  <div style="margin-top: 20px">
    <y-radio-group v-model="radio" text-color="#fff" fill="#6c6cff">
      <y-radio-button label="New York" value="New York" />
      <y-radio-button label="Washington" value="Washington" />
      <y-radio-button label="Los Angeles" value="Los Angeles" />
      <y-radio-button label="Chicago" value="Chicago" />
    </y-radio-group>
  </div>
  <div style="margin-top: 20px">
    <y-radio-group v-model="radio" size="small">
      <y-radio-button label="New York" value="New York" />
      <y-radio-button label="Washington" value="Washington" disabled />
      <y-radio-button label="Los Angeles" value="Los Angeles" />
      <y-radio-button label="Chicago" value="Chicago" />
    </y-radio-group>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const radio = ref('New York')
</script>
