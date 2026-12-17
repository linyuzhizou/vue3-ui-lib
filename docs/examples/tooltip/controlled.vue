<template>
  <y-tooltip :visible="visible">
    <template #content>
      <span>Content</span>
    </template>
    <y-button @mouseenter="visible = true" @mouseleave="visible = false">
      Hover me
    </y-button>
  </y-tooltip>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const visible = ref(false)
</script>