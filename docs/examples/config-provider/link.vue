<template>
  <div>
    <div class="flex gap-4">
      <div class="flex flex-col basis-150px gap-1">
        <span>Type:</span>
        <y-select v-model="config.type">
          <y-option v-for="type in linkTypes" :key="type" :value="type" />
        </y-select>
      </div>
      <div class="flex flex-col basis-150px gap-1">
        <span>Underline:</span>
        <y-select v-model="config.underline">
          <y-option v-for="type in underlineOptions" :key="type" :value="type" />
        </y-select>
      </div>
    </div>
    <y-divider />
    <y-config-provider :link="config">
      <y-link>Link desu!</y-link>
    </y-config-provider>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'

import type { LinkConfigContext } from 'element-plus'

const linkTypes = ['primary', 'success', 'warning', 'info', 'danger', 'default']
const underlineOptions = ['always', 'never', 'hover']

const config = reactive<LinkConfigContext>({
  type: 'success',
  underline: 'always',
})
</script>
