<template>
  <div class="demo-progress">
    <y-progress :percentage="50">
      <y-button text>Content</y-button>
    </y-progress>
    <y-progress :text-inside="true" :stroke-width="20" :percentage="50" status="exception">
      <span>Content</span>
    </y-progress>
    <y-progress type="circle" :percentage="100" status="success">
      <y-button type="success" :icon="Check" circle />
    </y-progress>
    <y-progress type="dashboard" :percentage="80">
      <template #default="{ percentage }">
        <span class="percentage-value">{{ percentage }}%</span>
        <span class="percentage-label">Progressing</span>
      </template>
    </y-progress>
  </div>
</template>

<script lang="ts" setup>
import { Check } from '@/index.ts'
</script>

<style scoped>
.percentage-value {
  display: block;
  margin-top: 10px;
  font-size: 28px;
}

.percentage-label {
  display: block;
  margin-top: 10px;
  font-size: 12px;
}

.demo-progress .y-progress--line {
  margin-bottom: 15px;
  max-width: 600px;
}

.demo-progress .y-progress--circle {
  margin-right: 15px;
}
</style>
