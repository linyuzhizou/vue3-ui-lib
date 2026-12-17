<template>
  <y-tooltip :content="'Switch value: ' + value" placement="top">
    <y-switch v-model="value" style="--y-switch-on-color: #13ce66; --y-switch-off-color: #ff4949" active-value="100"
      inactive-value="0" />
  </y-tooltip>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const value = ref('100')
</script>
