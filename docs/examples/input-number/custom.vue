<template>
  <y-space direction="vertical">
    <y-space>
      <y-input-number v-model="num" />
      <y-input-number v-model="num">
        <template #decrease-icon>
          <y-icon>
            <ArrowDown />
          </y-icon>
        </template>
        <template #increase-icon>
          <y-icon>
            <ArrowUp />
          </y-icon>
        </template>
      </y-input-number>
    </y-space>
    <y-space>
      <y-input-number v-model="num" controls-position="right" />
      <y-input-number v-model="num" controls-position="right">
        <template #decrease-icon>
          <y-icon>
            <Minus />
          </y-icon>
        </template>
        <template #increase-icon>
          <y-icon>
            <Plus />
          </y-icon>
        </template>
      </y-input-number>
    </y-space>
  </y-space>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { ArrowDown, ArrowUp, Minus, Plus } from '@/index.ts'

const num = ref(1)
</script>