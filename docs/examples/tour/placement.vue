<template>
  <y-button ref="btnRef" type="primary" @click="open = true">
    Begin Tour
  </y-button>

  <y-tour v-model="open">
    <y-tour-step title="Center" description="Displayed in the center of screen." />
    <y-tour-step title="Right" description="On the right of target." placement="right" :target="btnRef?.$el" />
    <y-tour-step title="Top" description="On the top of target." placement="top" :target="btnRef?.$el" />
  </y-tour>
</template>

<script setup lang="ts">
import { ref } from 'vue'

import type { ButtonInstance } from 'element-plus'

const btnRef = ref<ButtonInstance>()

const open = ref(false)
</script>
