<template>
  <y-button type="primary" @click="open = true">Begin Tour</y-button>

  <y-divider />

  <y-space>
    <y-button ref="ref1">Upload</y-button>
    <y-button ref="ref2" type="primary">Save</y-button>
    <y-button ref="ref3" :icon="MoreFilled" />
  </y-space>

  <y-tour v-model="open">
    <y-tour-step :target="ref1?.$el" title="Upload File" description="Put you files here." />
    <y-tour-step :target="ref2?.$el" title="Save" description="Save your changes" />
    <y-tour-step :target="ref3?.$el" title="Other Actions" description="Click to see other" />
    <template #indicators="{ current, total }">
      <span>{{ current + 1 }} / {{ total }}</span>
    </template>
  </y-tour>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { MoreFilled } from '@/index.ts'

import type { ButtonInstance } from 'element-plus'

const ref1 = ref<ButtonInstance>()
const ref2 = ref<ButtonInstance>()
const ref3 = ref<ButtonInstance>()

const open = ref(false)
</script>
