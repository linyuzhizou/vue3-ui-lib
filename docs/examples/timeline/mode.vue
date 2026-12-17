<template>
  <y-radio-group v-model="mode">
    <y-radio-button label="start" value="start" />
    <y-radio-button label="alternate" value="alternate" />
    <y-radio-button label="alternate-reverse" value="alternate-reverse" />
    <y-radio-button label="end" value="end" />
  </y-radio-group>

  <y-timeline class="mt-4" :mode="mode">
    <y-timeline-item v-for="(activity, index) in activities" :key="index" :timestamp="activity.timestamp">
      {{ activity.content }}
    </y-timeline-item>
  </y-timeline>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

import type { TimelineProps } from 'element-plus'

const activities = [
  {
    content: 'Event start',
    timestamp: '2018-04-15',
  },
  {
    content: 'Approved',
    timestamp: '2018-04-13',
  },
  {
    content: 'Success',
    timestamp: '2018-04-11',
  },
]

const mode = ref<TimelineProps['mode']>('start')
</script>
