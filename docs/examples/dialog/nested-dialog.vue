<template>
  <y-button plain @click="outerVisible = true">
    Open the outer Dialog
  </y-button>

  <y-dialog v-model="outerVisible" title="Outer Dialog" width="800">
    <span>This is the outer Dialog</span>
    <y-dialog v-model="innerVisible" width="500" title="Inner Dialog" append-to-body>
      <span>This is the inner Dialog</span>
    </y-dialog>
    <template #footer>
      <div class="dialog-footer">
        <y-button @click="outerVisible = false">Cancel</y-button>
        <y-button type="primary" @click="innerVisible = true">
          Open the inner Dialog
        </y-button>
      </div>
    </template>
  </y-dialog>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const outerVisible = ref(false)
const innerVisible = ref(false)
</script>
