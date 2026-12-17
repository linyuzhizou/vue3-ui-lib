<template>
  <div class="flex flex-wrap gap-1">
    <y-button class="!ml-0" :plain="true" @click="open5">Primary</y-button>
    <y-button class="!ml-0" :plain="true" @click="open2">Success</y-button>
    <y-button class="!ml-0" :plain="true" @click="open3">Warning</y-button>
    <y-button class="!ml-0" :plain="true" @click="open1">Info</y-button>
    <y-button class="!ml-0" :plain="true" @click="open4">Error</y-button>
  </div>
</template>

<script lang="ts" setup>
import { ElMessage } from 'element-plus'

const open1 = () => {
  ElMessage('This is a info message.')
}
const open2 = () => {
  ElMessage({
    message: 'Congrats, this is a success message.',
    type: 'success',
  })
}
const open3 = () => {
  ElMessage({
    message: 'Warning, this is a warning message.',
    type: 'warning',
  })
}
const open4 = () => {
  ElMessage.error('Oops, this is a error message.')
}
const open5 = () => {
  ElMessage.primary('This is a primary message.')
}
</script>
