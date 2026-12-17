<template>
  <y-radio v-model="radio" disabled value="disabled">Option A</y-radio>
  <y-radio v-model="radio" disabled value="selected and disabled">
    Option B
  </y-radio>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const radio = ref('selected and disabled')
</script>
