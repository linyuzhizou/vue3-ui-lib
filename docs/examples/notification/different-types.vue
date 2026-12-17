<template>
  <div class="flex flex-wrap gap-1">
    <y-button class="!ml-0" plain @click="open5">Primary</y-button>
    <y-button class="!ml-0" plain @click="open1">Success</y-button>
    <y-button class="!ml-0" plain @click="open2">Warning</y-button>
    <y-button class="!ml-0" plain @click="open3">Info</y-button>
    <y-button class="!ml-0" plain @click="open4">Error</y-button>
  </div>
</template>

<script lang="ts" setup>
import { ElNotification } from 'element-plus'

const open1 = () => {
  ElNotification({
    title: 'Success',
    message: 'This is a success message',
    type: 'success',
  })
}

const open2 = () => {
  ElNotification({
    title: 'Warning',
    message: 'This is a warning message',
    type: 'warning',
  })
}

const open3 = () => {
  ElNotification({
    title: 'Info',
    message: 'This is an info message',
    type: 'info',
  })
}

const open4 = () => {
  ElNotification({
    title: 'Error',
    message: 'This is an error message',
    type: 'error',
  })
}

const open5 = () => {
  ElNotification({
    title: 'Primary',
    message: 'This is a primary message',
    type: 'primary',
  })
}
</script>
