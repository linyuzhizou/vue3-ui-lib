<script lang="ts" setup>
import { reactive } from 'vue'

import type { CardConfigContext } from 'element-plus'

const config = reactive<CardConfigContext>({
  shadow: 'always',
})
</script>

<template>
  Shadow:
  <div class="flex flex-col justify-center">
    <y-radio-group v-model="config.shadow">
      <y-radio value="always">always</y-radio>
      <y-radio value="hover">hover</y-radio>
      <y-radio value="never">never</y-radio>
    </y-radio-group>
    <y-divider />
    <y-config-provider :card="config">
      <y-card>Card desu!</y-card>
    </y-config-provider>
  </div>
</template>
