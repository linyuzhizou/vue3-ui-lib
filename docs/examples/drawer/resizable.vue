<template>
  <y-radio-group v-model="direction" @change="drawer = true">
    <y-radio-button value="ttb">top</y-radio-button>
    <y-radio-button value="rtl">right</y-radio-button>
    <y-radio-button value="btt">bottom</y-radio-button>
    <y-radio-button value="ltr">left</y-radio-button>
  </y-radio-group>

  <y-drawer v-model="drawer" :direction="direction" resizable>
    This is drawer content.
  </y-drawer>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

import type { DrawerProps } from 'element-plus'

const direction = ref<DrawerProps['direction']>()
const drawer = ref(false)
</script>
