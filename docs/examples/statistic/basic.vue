<template>
  <y-row :gutter="16">
    <y-col :xs="24" :sm="12" :md="6" class="text-center mb-4">
      <y-statistic title="Daily active users" :value="268500" />
    </y-col>
    <y-col :xs="24" :sm="12" :md="6" class="text-center mb-4">
      <y-statistic :value="138">
        <template #title>
          <div style="display: inline-flex; align-items: center">
            Ratio of men to women
            <y-icon style="margin-left: 4px" :size="12">
              <Male />
            </y-icon>
          </div>
        </template>
        <template #suffix>/100</template>
      </y-statistic>
    </y-col>
    <y-col :xs="24" :sm="12" :md="6" class="text-center mb-4">
      <y-statistic title="Total Transactions" :value="outputValue" />
    </y-col>
    <y-col :xs="24" :sm="12" :md="6" class="text-center mb-4">
      <y-statistic title="Feedback number" :value="562">
        <template #suffix>
          <y-icon style="vertical-align: -0.125em">
            <ChatLineRound />
          </y-icon>
        </template>
      </y-statistic>
    </y-col>
  </y-row>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useTransition } from '@vueuse/core'
import { ChatLineRound, Male } from '@/index.ts'

const source = ref(0)
const outputValue = useTransition(source, {
  duration: 1500,
})
source.value = 172000
</script>