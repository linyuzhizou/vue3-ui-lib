<template>
  <y-form :label-position="labelPosition" label-width="auto" :model="formLabelAlign" style="max-width: 600px">
    <y-form-item label="Form Align" label-position="right">
      <y-radio-group v-model="labelPosition" aria-label="label position">
        <y-radio-button value="left">Left</y-radio-button>
        <y-radio-button value="right">Right</y-radio-button>
        <y-radio-button value="top">Top</y-radio-button>
      </y-radio-group>
    </y-form-item>
    <y-form-item label="Form Item Align" label-position="right">
      <y-radio-group v-model="itemLabelPosition" aria-label="item label position">
        <y-radio-button value="">Empty</y-radio-button>
        <y-radio-button value="left">Left</y-radio-button>
        <y-radio-button value="right">Right</y-radio-button>
        <y-radio-button value="top">Top</y-radio-button>
      </y-radio-group>
    </y-form-item>
    <y-form-item label="Name" :label-position="itemLabelPosition">
      <y-input v-model="formLabelAlign.name" />
    </y-form-item>
    <y-form-item label="Activity zone" :label-position="itemLabelPosition">
      <y-input v-model="formLabelAlign.region" />
    </y-form-item>
    <y-form-item label="Activity form" :label-position="itemLabelPosition">
      <y-input v-model="formLabelAlign.type" />
    </y-form-item>
  </y-form>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue'

import type { FormItemProps, FormProps } from 'element-plus'

const labelPosition = ref<FormProps['labelPosition']>('right')
const itemLabelPosition = ref<FormItemProps['labelPosition']>('')
const formLabelAlign = reactive({
  name: '',
  region: '',
  type: '',
})
</script>
