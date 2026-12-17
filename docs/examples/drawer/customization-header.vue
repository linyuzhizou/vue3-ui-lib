<template>
  <y-button @click="visible = true">
    Open Drawer with customized header
  </y-button>
  <y-drawer v-model="visible" :show-close="false">
    <template #header="{ close, titleId, titleClass }">
      <h4 :id="titleId" :class="titleClass">This is a custom header!</h4>
      <y-button type="danger" @click="close">
        <y-icon class="y-icon--left">
          <CircleCloseFilled />
        </y-icon>
        Close
      </y-button>
    </template>
    This is drawer content.
  </y-drawer>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { CircleCloseFilled } from '@/index.ts'

const visible = ref(false)
</script>
