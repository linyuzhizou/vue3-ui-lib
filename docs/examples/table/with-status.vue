<template>
  <y-table
    :data="tableData"
    style="width: 100%"
    :row-class-name="tableRowClassName"
  >
    <y-table-column prop="date" label="Date" width="180" />
    <y-table-column prop="name" label="Name" width="180" />
    <y-table-column prop="address" label="Address" />
  </y-table>
</template>

<script lang="ts" setup>
interface User {
  date: string
  name: string
  address: string
}

const tableRowClassName = ({
  row,
  rowIndex,
}: {
  row: User
  rowIndex: number
}) => {
  if (rowIndex === 1) {
    return 'warning-row'
  } else if (rowIndex === 3) {
    return 'success-row'
  }
  return ''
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

<style>
.y-table .warning-row {
  --y-table-tr-bg-color: var(--y-color-warning-light-9);
}
.y-table .success-row {
  --y-table-tr-bg-color: var(--y-color-success-light-9);
}
</style>
