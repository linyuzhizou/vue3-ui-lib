<template>
  <y-table ref="singleTableRef" :data="tableData" highlight-current-row style="width: 100%"
    @current-change="handleCurrentChange">
    <y-table-column type="index" width="50" />
    <y-table-column property="date" label="Date" width="120" />
    <y-table-column property="name" label="Name" width="120" />
    <y-table-column property="address" label="Address" />
  </y-table>
  <div style="margin-top: 20px">
    <y-button @click="setCurrent(tableData[1])">Select second row</y-button>
    <y-button @click="setCurrent()">Clear selection</y-button>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

import type { TableInstance } from 'element-plus'

interface User {
  date: string
  name: string
  address: string
}

const currentRow = ref()
const singleTableRef = ref<TableInstance>()

const setCurrent = (row?: User) => {
  singleTableRef.value!.setCurrentRow(row)
}
const handleCurrentChange = (val: User | undefined) => {
  currentRow.value = val
}
const tableData: User[] = [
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
