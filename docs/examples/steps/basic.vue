<template>
  <y-steps style="max-width: 600px" :active="active" finish-status="success">
    <y-step title="Step 1" />
    <y-step title="Step 2" />
    <y-step title="Step 3" />
  </y-steps>

  <y-button style="margin-top: 12px" @click="next">Next step</y-button>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const active = ref(0)

const next = () => {
  if (active.value++ > 2) active.value = 0
}
</script>
