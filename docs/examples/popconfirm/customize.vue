<template>
  <y-popconfirm width="220" :icon="InfoFilled" icon-color="#626AEF" title="Are you sure to delete this?"
    @cancel="onCancel">
    <template #reference>
      <y-button>Delete</y-button>
    </template>
    <template #actions="{ confirm, cancel }">
      <y-button size="small" @click="cancel">No!</y-button>
      <y-button type="danger" size="small" :disabled="!clicked" @click="confirm">
        Yes?
      </y-button>
    </template>
  </y-popconfirm>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { InfoFilled } from '@/index.ts'

const clicked = ref(false)
function onCancel() {
  clicked.value = true
}
</script>
