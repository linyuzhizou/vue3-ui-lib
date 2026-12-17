<template>
  <y-button plain @click="centerDialogVisible = true">
    Click to open the Dialog
  </y-button>

  <y-dialog v-model="centerDialogVisible" title="Warning" width="500" align-center>
    <span>Open the dialog from the center from the screen</span>
    <template #footer>
      <div class="dialog-footer">
        <y-button @click="centerDialogVisible = false">Cancel</y-button>
        <y-button type="primary" @click="centerDialogVisible = false">
          Confirm
        </y-button>
      </div>
    </template>
  </y-dialog>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const centerDialogVisible = ref(false)
</script>
