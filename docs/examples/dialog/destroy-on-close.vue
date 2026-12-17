<template>
  <y-button plain @click="centerDialogVisible = true">
    Click to open Dialog
  </y-button>

  <y-dialog v-model="centerDialogVisible" title="Notice" width="500" destroy-on-close center>
    <span>
      Notice: before the dialog is opened for the first time, this node and the
      one below will not be rendered.
    </span>
    <div>
      <strong>Extra content (Not rendered)</strong>
    </div>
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
