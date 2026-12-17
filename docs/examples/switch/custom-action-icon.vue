<template>
  <y-switch v-model="value1" :active-action-icon="View" :inactive-action-icon="Hide" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Hide, View } from '@/index.ts'

const value1 = ref(true)
</script>
