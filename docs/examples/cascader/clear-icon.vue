<template>
  <y-cascader :options="options" clearable :clear-icon="CloseBold" placeholder="Custom clear icon" />
</template>

<script lang="ts" setup>
import { CloseBold } from '@/index.ts'

const options = [
  {
    value: 'guide',
    label: 'Guide',
    children: [
      {
        value: 'disciplines',
        label: 'Disciplines',
      },
    ],
  },
]
</script>
