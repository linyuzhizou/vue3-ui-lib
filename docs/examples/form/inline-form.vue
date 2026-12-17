<template>
  <y-form :inline="true" :model="formInline" class="demo-form-inline">
    <y-form-item label="Approved by">
      <y-input v-model="formInline.user" placeholder="Approved by" clearable />
    </y-form-item>
    <y-form-item label="Activity zone">
      <y-select v-model="formInline.region" placeholder="Activity zone" clearable>
        <y-option label="Zone one" value="shanghai" />
        <y-option label="Zone two" value="beijing" />
      </y-select>
    </y-form-item>
    <y-form-item label="Activity time">
      <y-date-picker v-model="formInline.date" type="date" placeholder="Pick a date" clearable />
    </y-form-item>
    <y-form-item>
      <y-button type="primary" @click="onSubmit">Query</y-button>
    </y-form-item>
  </y-form>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'

const formInline = reactive({
  user: '',
  region: '',
  date: '',
})

const onSubmit = () => {
  console.log('submit!')
}
</script>

<style>
.demo-form-inline .y-input {
  --y-input-width: 220px;
}

.demo-form-inline .y-select {
  --y-select-width: 220px;
}
</style>
