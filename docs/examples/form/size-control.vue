<template>
  <div>
    <y-radio-group v-model="size" aria-label="size control">
      <y-radio-button value="large">large</y-radio-button>
      <y-radio-button value="default">default</y-radio-button>
      <y-radio-button value="small">small</y-radio-button>
    </y-radio-group>
    <y-radio-group v-model="labelPosition" aria-label="position control">
      <y-radio-button value="left">Left</y-radio-button>
      <y-radio-button value="right">Right</y-radio-button>
      <y-radio-button value="top">Top</y-radio-button>
    </y-radio-group>
  </div>
  <br />
  <y-form style="max-width: 600px" :model="sizeForm" label-width="auto" :label-position="labelPosition" :size="size">
    <y-form-item label="Activity name">
      <y-input v-model="sizeForm.name" />
    </y-form-item>
    <y-form-item label="Activity zone">
      <y-select v-model="sizeForm.region" placeholder="please select your zone">
        <y-option label="Zone one" value="shanghai" />
        <y-option label="Zone two" value="beijing" />
      </y-select>
    </y-form-item>
    <y-form-item label="Activity time">
      <y-col :span="11">
        <y-date-picker v-model="sizeForm.date1" type="date" aria-label="Pick a date" placeholder="Pick a date"
          style="width: 100%" />
      </y-col>
      <y-col class="text-center" :span="1" style="margin: 0 0.5rem">-</y-col>
      <y-col :span="11">
        <y-time-picker v-model="sizeForm.date2" aria-label="Pick a time" placeholder="Pick a time"
          style="width: 100%" />
      </y-col>
    </y-form-item>
    <y-form-item label="Activity type">
      <y-checkbox-group v-model="sizeForm.type">
        <y-checkbox-button value="Online activities" name="type">
          Online activities
        </y-checkbox-button>
        <y-checkbox-button value="Promotion activities" name="type">
          Promotion activities
        </y-checkbox-button>
      </y-checkbox-group>
    </y-form-item>
    <y-form-item label="Resources">
      <y-radio-group v-model="sizeForm.resource">
        <y-radio border value="Sponsor">Sponsor</y-radio>
        <y-radio border value="Venue">Venue</y-radio>
      </y-radio-group>
    </y-form-item>
    <y-form-item>
      <y-button type="primary" @click="onSubmit">Create</y-button>
      <y-button>Cancel</y-button>
    </y-form-item>
  </y-form>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue'

import type { ComponentSize, FormProps } from 'element-plus'

const size = ref<ComponentSize>('default')
const labelPosition = ref<FormProps['labelPosition']>('right')

const sizeForm = reactive({
  name: '',
  region: '',
  date1: '',
  date2: '',
  delivery: false,
  type: [],
  resource: '',
  desc: '',
})

function onSubmit() {
  console.log('submit!')
}
</script>

<style>
.y-radio-group {
  margin-right: 12px;
}
</style>
