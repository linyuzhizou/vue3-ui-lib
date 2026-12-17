<template>
  <y-calendar ref="calendar">
    <template #header="{ date }">
      <span>Custom header content</span>
      <span>{{ date }}</span>
      <y-button-group>
        <y-button size="small" @click="selectDate('prev-year')">
          Previous Year
        </y-button>
        <y-button size="small" @click="selectDate('prev-month')">
          Previous Month
        </y-button>
        <y-button size="small" @click="selectDate('today')">Today</y-button>
        <y-button size="small" @click="selectDate('next-month')">
          Next Month
        </y-button>
        <y-button size="small" @click="selectDate('next-year')">
          Next Year
        </y-button>
      </y-button-group>
    </template>
  </y-calendar>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

import type { CalendarDateType, CalendarInstance } from 'element-plus'

const calendar = ref<CalendarInstance>()
const selectDate = (val: CalendarDateType) => {
  if (!calendar.value) return
  calendar.value.selectDate(val)
}
</script>
