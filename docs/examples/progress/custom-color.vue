<template>
  <div class="demo-progress">
    <y-progress :percentage="percentage" :color="customColor" />

    <y-progress :percentage="percentage" :color="customColorMethod" />

    <y-progress :percentage="percentage" :color="customColors" />
    <y-progress :percentage="percentage" :color="customColors" />
    <div>
      <y-button-group>
        <y-button :icon="Minus" @click="decrease" />
        <y-button :icon="Plus" @click="increase" />
      </y-button-group>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Minus, Plus } from '@/index.ts'

const percentage = ref(20)
const customColor = ref('#409eff')

const customColors = [
  { color: '#f56c6c', percentage: 20 },
  { color: '#e6a23c', percentage: 40 },
  { color: '#5cb87a', percentage: 60 },
  { color: '#1989fa', percentage: 80 },
  { color: '#6f7ad3', percentage: 100 },
]

const customColorMethod = (percentage: number) => {
  if (percentage < 30) {
    return '#909399'
  }
  if (percentage < 70) {
    return '#e6a23c'
  }
  return '#67c23a'
}
const increase = () => {
  percentage.value += 10
  if (percentage.value > 100) {
    percentage.value = 100
  }
}
const decrease = () => {
  percentage.value -= 10
  if (percentage.value < 0) {
    percentage.value = 0
  }
}
</script>

<style scoped>
.demo-progress .y-progress--line {
  margin-bottom: 15px;
  max-width: 600px;
}
</style>
