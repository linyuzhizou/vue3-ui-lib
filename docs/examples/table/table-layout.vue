<template>
  <y-radio-group v-model="tableLayout" class="mb-2">
    <y-radio-button value="fixed">fixed</y-radio-button>
    <y-radio-button value="auto">auto</y-radio-button>
  </y-radio-group>
  <y-table :data="tableData" :table-layout="tableLayout">
    <y-table-column prop="date" label="Date" />
    <y-table-column prop="name" label="Name" />
    <y-table-column prop="address" label="Address" />
  </y-table>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

import type { TableInstance } from 'element-plus'

const tableLayout = ref<TableInstance['tableLayout']>('fixed')

const tableData = [
  {
    date: '2016-05-03',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-02',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-04',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
]
</script>
