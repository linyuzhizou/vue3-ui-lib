<template>
  <y-button @click="resetDateFilter">reset date filter</y-button>
  <y-button @click="clearFilter">reset all filters</y-button>
  <y-table ref="tableRef" row-key="date" :data="tableData" style="width: 100%">
    <y-table-column prop="date" label="Date" sortable width="180" column-key="date" :filters="[
      { text: '2016-05-01', value: '2016-05-01' },
      { text: '2016-05-02', value: '2016-05-02' },
      { text: '2016-05-03', value: '2016-05-03' },
      { text: '2016-05-04', value: '2016-05-04' },
    ]" :filter-method="filterHandler" />
    <y-table-column prop="name" label="Name" width="180" />
    <y-table-column prop="address" label="Address" :formatter="formatter" />

    <y-table-column prop="tag" label="Tag" width="100" :filters="[
      { text: 'Home', value: 'Home' },
      { text: 'Office', value: 'Office' },
    ]" :filter-method="filterTag" filter-placement="bottom-end">
      <template #default="scope">
        <y-tag :type="scope.row.tag === 'Home' ? 'primary' : 'success'" disable-transitions>{{ scope.row.tag
        }}</y-tag>
      </template>
    </y-table-column>
  </y-table>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

import type { TableColumnCtx, TableInstance } from 'element-plus'

interface User {
  date: string
  name: string
  address: string
  tag: string
}

const tableRef = ref<TableInstance>()

const resetDateFilter = () => {
  tableRef.value!.clearFilter(['date'])
}
const clearFilter = () => {
  tableRef.value!.clearFilter()
}
const formatter = (row: User, column: TableColumnCtx<User>) => {
  return row.address
}
const filterTag = (value: string, row: User) => {
  return row.tag === value
}
const filterHandler = (
  value: string,
  row: User,
  column: TableColumnCtx<User>
) => {
  const property = column['property']
  return row[property] === value
}

const tableData: User[] = [
  {
    date: '2016-05-03',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
    tag: 'Home',
  },
  {
    date: '2016-05-02',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
    tag: 'Office',
  },
  {
    date: '2016-05-04',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
    tag: 'Home',
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
    tag: 'Office',
  },
]
</script>
