<template>
  <y-form ref="formRef" style="max-width: 600px" :model="dynamicValidateForm" label-width="auto" class="demo-dynamic">
    <y-form-item prop="email" label="Email" :rules="[
      {
        required: true,
        message: 'Please input email address',
        trigger: 'blur',
      },
      {
        type: 'email',
        message: 'Please input correct email address',
        trigger: ['blur', 'change'],
      },
    ]">
      <y-input v-model="dynamicValidateForm.email" />
    </y-form-item>
    <y-form-item v-for="(domain, index) in dynamicValidateForm.domains" :key="domain.key" :label="'Domain' + index"
      :prop="'domains.' + index + '.value'" :rules="{
        required: true,
        message: 'domain can not be null',
        trigger: 'blur',
      }">
      <y-input v-model="domain.value" />
      <y-button class="mt-2" @click.prevent="removeDomain(domain)">
        Delete
      </y-button>
    </y-form-item>
    <y-form-item>
      <y-button type="primary" @click="submitForm(formRef)">Submit</y-button>
      <y-button @click="addDomain">New domain</y-button>
      <y-button @click="resetForm(formRef)">Reset</y-button>
    </y-form-item>
  </y-form>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue'

import type { FormInstance } from 'element-plus'

const formRef = ref<FormInstance>()
const dynamicValidateForm = reactive<{
  domains: DomainItem[]
  email: string
}>({
  domains: [
    {
      key: 1,
      value: '',
    },
  ],
  email: '',
})

interface DomainItem {
  key: number
  value: string
}

const removeDomain = (item: DomainItem) => {
  const index = dynamicValidateForm.domains.indexOf(item)
  if (index !== -1) {
    dynamicValidateForm.domains.splice(index, 1)
  }
}

const addDomain = () => {
  dynamicValidateForm.domains.push({
    key: Date.now(),
    value: '',
  })
}

const submitForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate((valid) => {
    if (valid) {
      console.log('submit!')
    } else {
      console.log('error submit!')
    }
  })
}

const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.resetFields()
}
</script>
