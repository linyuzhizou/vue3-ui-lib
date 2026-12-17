<template>
  <y-button type="primary" @click="open = true">Begin Tour</y-button>

  <y-divider />

  <y-space>
    <y-button ref="ref1">Upload</y-button>
    <y-button ref="ref2" type="primary">Save</y-button>
    <y-button ref="ref3" :icon="MoreFilled" />
  </y-space>

  <y-tour v-model="open" :mask="{
    style: {
      boxShadow: 'inset 0 0 15px #333',
    },
    color: 'rgba(80, 255, 255, .4)',
  }">
    <y-tour-step :target="ref1?.$el" title="Upload File">
      <img src="https://element-plus.org/images/element-plus-logo.svg" alt="tour.png" />
      <div>Put you files here.</div>
    </y-tour-step>
    <y-tour-step :target="ref2?.$el" title="Save" description="Save your changes" :mask="{
      style: {
        boxShadow: 'inset 0 0 15px #fff',
      },
      color: 'rgba(40, 0, 255, .4)',
    }" />
    <y-tour-step :target="ref3?.$el" title="Other Actions" description="Click to see other" :mask="false" />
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
