<template>
  <y-form :model="form" label-width="auto" style="max-width: 600px">
    <y-form-item label="Activity name">
      <y-input v-model="form.name" />
    </y-form-item>
    <y-form-item label="Activity zone">
      <y-select v-model="form.region" placeholder="please select your zone">
        <y-option label="Zone one" value="shanghai" />
        <y-option label="Zone two" value="beijing" />
      </y-select>
    </y-form-item>
    <y-form-item label="Activity time">
      <y-col :span="11">
        <y-date-picker v-model="form.date1" type="date" placeholder="Pick a date" style="width: 100%" />
      </y-col>
      <y-col :span="2" class="text-center">
        <span class="text-gray-500">-</span>
      </y-col>
      <y-col :span="11">
        <y-time-picker v-model="form.date2" placeholder="Pick a time" style="width: 100%" />
      </y-col>
    </y-form-item>
    <y-form-item label="Instant delivery">
      <y-switch v-model="form.delivery" />
    </y-form-item>
    <y-form-item label="Activity type">
      <y-checkbox-group v-model="form.type">
        <y-checkbox value="Online activities" name="type">
          Online activities
        </y-checkbox>
        <y-checkbox value="Promotion activities" name="type">
          Promotion activities
        </y-checkbox>
        <y-checkbox value="Offline activities" name="type">
          Offline activities
        </y-checkbox>
        <y-checkbox value="Simple brand exposure" name="type">
          Simple brand exposure
        </y-checkbox>
      </y-checkbox-group>
    </y-form-item>
    <y-form-item label="Resources">
      <y-radio-group v-model="form.resource">
        <y-radio value="Sponsor">Sponsor</y-radio>
        <y-radio value="Venue">Venue</y-radio>
      </y-radio-group>
    </y-form-item>
    <y-form-item label="Activity form">
      <y-input v-model="form.desc" type="textarea" />
    </y-form-item>
    <y-form-item>
      <y-button type="primary" @click="onSubmit">Create</y-button>
      <y-button>Cancel</y-button>
    </y-form-item>
  </y-form>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'

// do not use same name with ref
const form = reactive({
  name: '',
  region: '',
  date1: '',
  date2: '',
  delivery: false,
  type: [],
  resource: '',
  desc: '',
})

const onSubmit = () => {
  console.log('submit!')
}
</script>
