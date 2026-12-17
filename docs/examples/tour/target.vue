<template>
  <y-button type="primary" @click="open = true">Begin Tour</y-button>

  <y-divider />

  <y-space>
    <y-button id="btn1">Upload</y-button>
    <y-button id="btn2" type="primary">Save</y-button>
    <y-button ref="btnRef" :icon="MoreFilled" />
  </y-space>

  <y-tour v-model="open">
    <y-tour-step target="#btn1" title="Upload File" description="Put you files here." />
    <y-tour-step :target="el" title="Save" description="Save your changes" />
    <y-tour-step :target="btnRef?.$el" title="Other Actions" description="Click to see other" />
  </y-tour>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { MoreFilled } from '@/index.ts'

import type { ButtonInstance } from 'element-plus'

const el = () => document.querySelector<HTMLElement>('#btn2')
const btnRef = ref<ButtonInstance>()

const open = ref(false)
</script>
