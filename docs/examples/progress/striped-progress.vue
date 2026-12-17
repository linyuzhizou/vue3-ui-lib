<template>
  <div class="demo-progress">
    <y-progress :percentage="50" :stroke-width="15" striped />
    <y-progress :percentage="30" :stroke-width="15" status="warning" striped striped-flow />
    <y-progress :percentage="100" :stroke-width="15" status="success" striped striped-flow :duration="10" />
    <y-progress :percentage="percentage" :stroke-width="15" status="exception" striped striped-flow
      :duration="duration" />
    <y-button-group>
      <y-button :icon="Minus" @click="decrease" />
      <y-button :icon="Plus" @click="increase" />
    </y-button-group>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import { Minus, Plus } from '@/index.ts'

const percentage = ref<number>(70)
const duration = computed(() => Math.floor(percentage.value / 10))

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
