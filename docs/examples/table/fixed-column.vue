<template>
  <y-table :data="tableData" style="width: 100%">
    <y-table-column fixed prop="date" label="Date" width="150" />
    <y-table-column prop="name" label="Name" width="120" />
    <y-table-column prop="state" label="State" width="120" />
    <y-table-column prop="city" label="City" width="120" />
    <y-table-column prop="address" label="Address" width="600" />
    <y-table-column prop="zip" label="Zip" width="120" />
    <y-table-column fixed="right" label="Operations" min-width="120">
      <template #default>
        <y-button link type="primary" size="small" @click="handleClick">
          Detail
        </y-button>
        <y-button link type="primary" size="small">Edit</y-button>
      </template>
    </y-table-column>
  </y-table>
</template>

<script lang="ts" setup>
const handleClick = () => {
  console.log('click')
}

const tableData = [
  {
    date: '2016-05-03',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
    tag: 'Home',
  },
  {
    date: '2016-05-02',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
    tag: 'Office',
  },
  {
    date: '2016-05-04',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
    tag: 'Home',
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
    tag: 'Office',
  },
]
</script>
