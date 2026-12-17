<template>
  <y-space>
    <y-input-number v-model="num" :min="1" :max="10">
      <template #prefix>
        <span>￥</span>
      </template>
    </y-input-number>
    <y-input-number v-model="num" :min="1" :max="10">
      <template #suffix>
        <span>RMB</span>
      </template>
    </y-input-number>
  </y-space>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const num = ref(1)
</script>