<template>
  <y-input-tag v-model="input" clearable :clear-icon="CloseBold" placeholder="Custom clear icon" />
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { CloseBold } from '@/index.ts'

const input = ref<string[]>(['custom', 'clear', 'icon'])
</script>
