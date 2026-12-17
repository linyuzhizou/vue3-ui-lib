<template>
  <y-table :data="tableData" style="width: 100%">
    <y-table-column label="Date" width="180">
      <template #default="scope">
        <div style="display: flex; align-items: center">
          <y-icon>
            <timer />
          </y-icon>
          <span style="margin-left: 10px">{{ scope.row.date }}</span>
        </div>
      </template>
    </y-table-column>
    <y-table-column label="Name" width="180">
      <template #default="scope">
        <y-popover effect="light" trigger="hover" placement="top" width="auto">
          <template #default>
            <div>name: {{ scope.row.name }}</div>
            <div>address: {{ scope.row.address }}</div>
          </template>
          <template #reference>
            <y-tag>{{ scope.row.name }}</y-tag>
          </template>
        </y-popover>
      </template>
    </y-table-column>
    <y-table-column label="Operations">
      <template #default="scope">
        <y-button size="small" @click="handleEdit(scope.$index, scope.row)">
          Edit
        </y-button>
        <y-button size="small" type="danger" @click="handleDelete(scope.$index, scope.row)">
          Delete
        </y-button>
      </template>
    </y-table-column>
  </y-table>
</template>

<script lang="ts" setup>
import { Timer } from '@/index.ts'

interface User {
  date: string
  name: string
  address: string
}

const handleEdit = (index: number, row: User) => {
  console.log(index, row)
}
const handleDelete = (index: number, row: User) => {
  console.log(index, row)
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