<template>
  <y-button plain @click="visible = true">
    Open Dialog with customized header
  </y-button>

  <y-dialog v-model="visible" :show-close="false" width="500">
    <template #header="{ close, titleId, titleClass }">
      <div class="my-header">
        <h4 :id="titleId" :class="titleClass">This is a custom header!</h4>
        <y-button type="danger" @click="close">
          <y-icon class="y-icon--left">
            <CircleCloseFilled />
          </y-icon>
          Close
        </y-button>
      </div>
    </template>
    This is dialog content.
  </y-dialog>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { CircleCloseFilled } from '@/index.ts'

const visible = ref(false)
</script>

<style scoped>
.my-header {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 16px;
}
</style>
