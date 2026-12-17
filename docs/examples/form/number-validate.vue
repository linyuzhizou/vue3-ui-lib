<template>
  <y-form ref="formRef" style="max-width: 600px" :model="numberValidateForm" label-width="auto" class="demo-ruleForm">
    <y-form-item label="age" prop="age" :rules="[
      { required: true, message: 'age is required' },
      { type: 'number', message: 'age must be a number' },
    ]">
      <y-input v-model.number="numberValidateForm.age" type="text" autocomplete="off" />
    </y-form-item>
    <y-form-item>
      <y-button type="primary" @click="submitForm(formRef)">Submit</y-button>
      <y-button @click="resetForm(formRef)">Reset</y-button>
    </y-form-item>
  </y-form>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue'

import type { FormInstance } from 'element-plus'

const formRef = ref<FormInstance>()

const numberValidateForm = reactive({
  age: '',
})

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
