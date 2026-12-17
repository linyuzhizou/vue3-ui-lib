<template>
  <y-popconfirm confirm-button-text="Yes" cancel-button-text="No" :icon="InfoFilled" icon-color="#626AEF"
    title="Are you sure to delete this?" @confirm="confirmEvent" @cancel="cancelEvent">
    <template #reference>
      <y-button>Delete</y-button>
    </template>
  </y-popconfirm>
</template>

<script setup lang="ts">
import { InfoFilled } from '@/index.ts'

const confirmEvent = () => {
  console.log('confirm!')
}
const cancelEvent = () => {
  console.log('cancel!')
}
</script>
