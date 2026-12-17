<template>
  <y-input-tag v-model="input" clearable placeholder="Please input">
    <template #prefix>
      <y-icon>
        <ElementPlus />
      </y-icon>
    </template>
    <template #suffix>
      <y-icon>
        <Search />
      </y-icon>
    </template>
  </y-input-tag>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { ElementPlus, Search } from '@/index.ts'

const input = ref<string[]>()
</script>
