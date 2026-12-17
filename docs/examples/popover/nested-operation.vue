<template>
  <y-popover :visible="visible" placement="top" :width="180">
    <p>Are you sure to delete this?</p>
    <div style="text-align: right; margin: 0">
      <y-button size="small" text @click="visible = false">cancel</y-button>
      <y-button size="small" type="primary" @click="visible = false">
        confirm
      </y-button>
    </div>
    <template #reference>
      <y-button @click="visible = true">Delete</y-button>
    </template>
  </y-popover>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const visible = ref(false)
</script>
