<template>
  <div class="mb-4 flex items-center">
    <y-form-item label="Scroll pixels" class="mr-4">
      <y-input v-model="scrollDelta" />
    </y-form-item>
    <y-form-item label="Scroll rows">
      <y-input v-model="scrollRows" />
    </y-form-item>
  </div>
  <div class="mb-4 flex items-center">
    <y-button @click="scrollByPixels"> Scroll by pixels </y-button>
    <y-button @click="scrollByRows"> Scroll by rows </y-button>
  </div>
  <div style="height: 400px">
    <y-auto-resizer>
      <template #default="{ height, width }">
        <y-table-v2 ref="tableRef" :columns="columns" :data="data" :width="width" :height="height" fixed />
      </template>
    </y-auto-resizer>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

import type { TableV2Instance } from 'element-plus'

const generateColumns = (length = 10, prefix = 'column-', props?: any) =>
  Array.from({ length }).map((_, columnIndex) => ({
    ...props,
    key: `${prefix}${columnIndex}`,
    dataKey: `${prefix}${columnIndex}`,
    title: `Column ${columnIndex}`,
    width: 150,
  }))

const generateData = (
  columns: ReturnType<typeof generateColumns>,
  length = 200,
  prefix = 'row-'
) =>
  Array.from({ length }).map((_, rowIndex) => {
    return columns.reduce(
      (rowData, column, columnIndex) => {
        rowData[column.dataKey] = `Row ${rowIndex} - Col ${columnIndex}`
        return rowData
      },
      {
        id: `${prefix}${rowIndex}`,
        parentId: null,
      }
    )
  })

const columns = generateColumns(10)
const data = generateData(columns, 200)
const tableRef = ref<TableV2Instance>()
const scrollDelta = ref(200)
const scrollRows = ref(10)

function scrollByPixels() {
  tableRef.value?.scrollToTop(scrollDelta.value)
}

function scrollByRows() {
  tableRef.value?.scrollToRow(scrollRows.value)
}
</script>
