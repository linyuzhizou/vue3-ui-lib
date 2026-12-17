<template>
  <y-space direction="vertical" alignment="start" :size="30">
    <y-radio-group v-model="size">
      <y-radio value="large">Large</y-radio>
      <y-radio value="default">Default</y-radio>
      <y-radio value="small">Small</y-radio>
    </y-radio-group>

    <y-space wrap :size="size">
      <y-card v-for="i in 3" :key="i" class="box-card" style="width: 250px">
        <template #header>
          <div class="card-header">
            <span>Card name</span>
            <y-button class="button" text>Operation button</y-button>
          </div>
        </template>
        <div v-for="o in 4" :key="o" class="text item">
          {{ 'List item ' + o }}
        </div>
      </y-card>
    </y-space>
  </y-space>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

import type { ComponentSize } from 'element-plus'

const size = ref<ComponentSize>('default')
</script>
