<template>
  <div class="flex flex-wrap gap-1">
    <y-button class="!ml-0" plain @click="open1"> Top Right </y-button>
    <y-button class="!ml-0" plain @click="open2"> Bottom Right </y-button>
    <y-button class="!ml-0" plain @click="open3"> Bottom Left </y-button>
    <y-button class="!ml-0" plain @click="open4"> Top Left </y-button>
  </div>
</template>

<script lang="ts" setup>
import { ElNotification } from 'element-plus'

const open1 = () => {
  ElNotification({
    title: 'Custom Position',
    message: "I'm at the top right corner",
  })
}

const open2 = () => {
  ElNotification({
    title: 'Custom Position',
    message: "I'm at the bottom right corner",
    position: 'bottom-right',
  })
}

const open3 = () => {
  ElNotification({
    title: 'Custom Position',
    message: "I'm at the bottom left corner",
    position: 'bottom-left',
  })
}

const open4 = () => {
  ElNotification({
    title: 'Custom Position',
    message: "I'm at the top left corner",
    position: 'top-left',
  })
}
</script>
