<template>
  <div class="flex flex-wrap gap-1">
    <y-button class="!ml-0" plain @click="dialogTableVisible = true">
      Open a Table nested Dialog
    </y-button>

    <y-button class="!ml-0" plain @click="dialogFormVisible = true">
      Open a Form nested Dialog
    </y-button>
  </div>

  <y-dialog v-model="dialogTableVisible" title="Shipping address" width="800">
    <y-table :data="gridData">
      <y-table-column property="date" label="Date" width="150" />
      <y-table-column property="name" label="Name" width="200" />
      <y-table-column property="address" label="Address" />
    </y-table>
  </y-dialog>

  <y-dialog v-model="dialogFormVisible" title="Shipping address" width="500">
    <y-form :model="form">
      <y-form-item label="Promotion name" :label-width="formLabelWidth">
        <y-input v-model="form.name" autocomplete="off" />
      </y-form-item>
      <y-form-item label="Zones" :label-width="formLabelWidth">
        <y-select v-model="form.region" placeholder="Please select a zone">
          <y-option label="Zone No.1" value="shanghai" />
          <y-option label="Zone No.2" value="beijing" />
        </y-select>
      </y-form-item>
    </y-form>
    <template #footer>
      <div class="dialog-footer">
        <y-button @click="dialogFormVisible = false">Cancel</y-button>
        <y-button type="primary" @click="dialogFormVisible = false">
          Confirm
        </y-button>
      </div>
    </template>
  </y-dialog>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue'

const dialogTableVisible = ref(false)
const dialogFormVisible = ref(false)
const formLabelWidth = '140px'

const form = reactive({
  name: '',
  region: '',
  date1: '',
  date2: '',
  delivery: false,
  type: [],
  resource: '',
  desc: '',
})

const gridData = [
  {
    date: '2016-05-02',
    name: 'John Smith',
    address: 'No.1518,  Jinshajiang Road, Putuo District',
  },
  {
    date: '2016-05-04',
    name: 'John Smith',
    address: 'No.1518,  Jinshajiang Road, Putuo District',
  },
  {
    date: '2016-05-01',
    name: 'John Smith',
    address: 'No.1518,  Jinshajiang Road, Putuo District',
  },
  {
    date: '2016-05-03',
    name: 'John Smith',
    address: 'No.1518,  Jinshajiang Road, Putuo District',
  },
]
</script>
