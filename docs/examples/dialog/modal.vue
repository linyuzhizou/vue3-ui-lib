<template>
  <y-button plain @click="dialogVisible = true">
    Open the modal Dialog
  </y-button>

  <y-dialog v-model="dialogVisible" :modal="false" modal-penetrable>
    <span>It's a modal Dialog</span>
    <template #footer>
      <div class="dialog-footer">
        <y-button @click="dialogVisible = false">Cancel</y-button>
        <y-button type="primary" @click="dialogVisible = false">
          Confirm
        </y-button>
      </div>
    </template>
  </y-dialog>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const dialogVisible = ref(false)
</script>
