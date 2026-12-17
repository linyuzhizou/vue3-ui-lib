<template>
  <y-tooltip :disabled="disabled" content="click to close tooltip function" placement="bottom" effect="light">
    <y-button @click="disabled = !disabled">
      click to {{ disabled ? 'active' : 'close' }} tooltip function
    </y-button>
  </y-tooltip>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const disabled = ref(false)
</script>
