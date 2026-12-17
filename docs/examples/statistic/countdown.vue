<template>
  <y-row :gutter="16">
    <y-col :xs="24" :sm="12" :md="8" class="text-center mb-4">
      <y-countdown title="Start to grab" :value="value" />
    </y-col>
    <y-col :xs="24" :sm="12" :md="8" class="text-center mb-4">
      <y-countdown title="Remaining VIP time" format="HH:mm:ss" :value="value1" />
      <y-button class="countdown-footer" type="primary" @click="reset">
        Reset
      </y-button>
    </y-col>
    <y-col :xs="24" :sm="12" :md="8" class="text-center mb-4">
      <y-countdown format="DD [days] HH:mm:ss" :value="value2">
        <template #title>
          <div style="display: inline-flex; align-items: center">
            <y-icon style="margin-right: 4px" :size="12">
              <Calendar />
            </y-icon>
            Still to go until next month
          </div>
        </template>
      </y-countdown>
      <div class="countdown-footer">{{ value2.format('YYYY-MM-DD') }}</div>
    </y-col>
  </y-row>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import dayjs from 'dayjs'
import { Calendar } from '@/index.ts'

const value = ref(Date.now() + 1000 * 60 * 60 * 7)
const value1 = ref(Date.now() + 1000 * 60 * 60 * 24 * 2)
const value2 = ref(dayjs().add(1, 'month').startOf('month'))

function reset() {
  value1.value = Date.now() + 1000 * 60 * 60 * 24 * 2
}
</script>

<style scoped>
.countdown-footer {
  margin-top: 8px;
}
</style>
