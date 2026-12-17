<template>
  <y-select v-model="value" placeholder="Select" style="width: 240px">
    <y-option v-for="item in cities" :key="item.value" :label="item.label" :value="item.value" />
    <template #footer>
      <y-button v-if="!isAdding" text bg size="small" @click="onAddOption">
        Add an option
      </y-button>
      <template v-else>
        <y-input v-model="optionName" class="option-input" placeholder="input option name" size="small" />
        <y-button type="primary" size="small" @click="onConfirm">
          confirm
        </y-button>
        <y-button size="small" @click="clear">cancel</y-button>
      </template>
    </template>
  </y-select>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

import type { CheckboxValueType } from 'element-plus'

const isAdding = ref(false)
const value = ref<CheckboxValueType[]>([])
const optionName = ref('')
const cities = ref([
  {
    value: 'Beijing',
    label: 'Beijing',
  },
  {
    value: 'Shanghai',
    label: 'Shanghai',
  },
  {
    value: 'Nanjing',
    label: 'Nanjing',
  },
  {
    value: 'Chengdu',
    label: 'Chengdu',
  },
  {
    value: 'Shenzhen',
    label: 'Shenzhen',
  },
  {
    value: 'Guangzhou',
    label: 'Guangzhou',
  },
])

const onAddOption = () => {
  isAdding.value = true
}

const onConfirm = () => {
  if (optionName.value) {
    cities.value.push({
      label: optionName.value,
      value: optionName.value,
    })
    clear()
  }
}

const clear = () => {
  optionName.value = ''
  isAdding.value = false
}
</script>

<style>
.option-input {
  width: 100%;
  margin-bottom: 8px;
}
</style>
