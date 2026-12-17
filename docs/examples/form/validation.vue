<template>
  <y-form ref="ruleFormRef" style="max-width: 600px" :model="ruleForm" :rules="rules" label-width="auto">
    <y-form-item label="Activity name" prop="name">
      <y-input v-model="ruleForm.name" />
    </y-form-item>
    <y-form-item label="Activity zone" prop="region">
      <y-select v-model="ruleForm.region" placeholder="Activity zone">
        <y-option label="Zone one" value="shanghai" />
        <y-option label="Zone two" value="beijing" />
      </y-select>
    </y-form-item>
    <y-form-item label="Activity count" prop="count">
      <y-select-v2 v-model="ruleForm.count" placeholder="Activity count" :options="options" />
    </y-form-item>
    <y-form-item label="Activity time" required>
      <y-col :span="11">
        <y-form-item prop="date1">
          <y-date-picker v-model="ruleForm.date1" type="date" aria-label="Pick a date" placeholder="Pick a date"
            style="width: 100%" />
        </y-form-item>
      </y-col>
      <y-col class="text-center" :span="2">
        <span class="text-gray-500">-</span>
      </y-col>
      <y-col :span="11">
        <y-form-item prop="date2">
          <y-time-picker v-model="ruleForm.date2" aria-label="Pick a time" placeholder="Pick a time"
            style="width: 100%" />
        </y-form-item>
      </y-col>
    </y-form-item>
    <y-form-item label="Instant delivery" prop="delivery">
      <y-switch v-model="ruleForm.delivery" />
    </y-form-item>
    <y-form-item label="Activity location" prop="location">
      <y-segmented v-model="ruleForm.location" :options="locationOptions" />
    </y-form-item>
    <y-form-item label="Activity type" prop="type">
      <y-checkbox-group v-model="ruleForm.type">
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
    <y-form-item label="Resources" prop="resource">
      <y-radio-group v-model="ruleForm.resource">
        <y-radio value="Sponsorship">Sponsorship</y-radio>
        <y-radio value="Venue">Venue</y-radio>
      </y-radio-group>
    </y-form-item>
    <y-form-item label="Activity form" prop="desc">
      <y-input v-model="ruleForm.desc" type="textarea" />
    </y-form-item>
    <y-form-item>
      <y-button type="primary" @click="submitForm(ruleFormRef)">
        Create
      </y-button>
      <y-button @click="resetForm(ruleFormRef)">Reset</y-button>
    </y-form-item>
  </y-form>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue'

import type { FormInstance, FormRules } from 'element-plus'

interface RuleForm {
  name: string
  region: string
  count: string
  date1: string
  date2: string
  delivery: boolean
  location: string
  type: string[]
  resource: string
  desc: string
}

const ruleFormRef = ref<FormInstance>()
const ruleForm = reactive<RuleForm>({
  name: 'Hello',
  region: '',
  count: '',
  date1: '',
  date2: '',
  delivery: false,
  location: '',
  type: [],
  resource: '',
  desc: '',
})

const locationOptions = ['Home', 'Company', 'School']

const rules = reactive<FormRules<RuleForm>>({
  name: [
    { required: true, message: 'Please input Activity name', trigger: 'blur' },
    { min: 3, max: 5, message: 'Length should be 3 to 5', trigger: 'blur' },
  ],
  region: [
    {
      required: true,
      message: 'Please select Activity zone',
      trigger: 'change',
    },
  ],
  count: [
    {
      required: true,
      message: 'Please select Activity count',
      trigger: 'change',
    },
  ],
  date1: [
    {
      type: 'date',
      required: true,
      message: 'Please pick a date',
      trigger: 'change',
    },
  ],
  date2: [
    {
      type: 'date',
      required: true,
      message: 'Please pick a time',
      trigger: 'change',
    },
  ],
  location: [
    {
      required: true,
      message: 'Please select a location',
      trigger: 'change',
    },
  ],
  type: [
    {
      type: 'array',
      required: true,
      message: 'Please select at least one activity type',
      trigger: 'change',
    },
  ],
  resource: [
    {
      required: true,
      message: 'Please select activity resource',
      trigger: 'change',
    },
  ],
  desc: [
    { required: true, message: 'Please input activity form', trigger: 'blur' },
  ],
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid, fields) => {
    if (valid) {
      console.log('submit!')
    } else {
      console.log('error submit!', fields)
    }
  })
}

const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.resetFields()
}

const options = Array.from({ length: 10000 }).map((_, idx) => ({
  value: `${idx + 1}`,
  label: `${idx + 1}`,
}))
</script>
