<template>
  <y-button text @click="table = true">
    Open Drawer with nested table
  </y-button>
  <y-button text @click="dialog = true">
    Open Drawer with nested form
  </y-button>
  <y-drawer v-model="table" title="I have a nested table inside!" direction="rtl" size="50%">
    <y-table :data="gridData">
      <y-table-column property="date" label="Date" width="150" />
      <y-table-column property="name" label="Name" width="200" />
      <y-table-column property="address" label="Address" />
    </y-table>
  </y-drawer>

  <y-drawer v-model="dialog" title="I have a nested form inside!" :before-close="handleClose" direction="ltr"
    class="demo-drawer">
    <div class="demo-drawer__content">
      <y-form :model="form">
        <y-form-item label="Name" :label-width="formLabelWidth">
          <y-input v-model="form.name" autocomplete="off" />
        </y-form-item>
        <y-form-item label="Area" :label-width="formLabelWidth">
          <y-select v-model="form.region" placeholder="Please select activity area">
            <y-option label="Area1" value="shanghai" />
            <y-option label="Area2" value="beijing" />
          </y-select>
        </y-form-item>
      </y-form>
      <div class="demo-drawer__footer">
        <y-button @click="cancelForm">Cancel</y-button>
        <y-button type="primary" :loading="loading" @click="onClick">
          {{ loading ? 'Submitting ...' : 'Submit' }}
        </y-button>
      </div>
    </div>
  </y-drawer>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue'
import { ElMessageBox } from 'element-plus'

const formLabelWidth = '80px'
let timer

const table = ref(false)
const dialog = ref(false)
const loading = ref(false)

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
    name: 'Peter Parker',
    address: 'Queens, New York City',
  },
  {
    date: '2016-05-04',
    name: 'Peter Parker',
    address: 'Queens, New York City',
  },
  {
    date: '2016-05-01',
    name: 'Peter Parker',
    address: 'Queens, New York City',
  },
  {
    date: '2016-05-03',
    name: 'Peter Parker',
    address: 'Queens, New York City',
  },
]

const onClick = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    dialog.value = false
  }, 400)
}

const handleClose = (done) => {
  if (loading.value) {
    return
  }
  ElMessageBox.confirm('Do you want to submit?')
    .then(() => {
      loading.value = true
      timer = setTimeout(() => {
        done()
        // 动画关闭需要一定的时间
        setTimeout(() => {
          loading.value = false
        }, 400)
      }, 2000)
    })
    .catch(() => {
      // catch error
    })
}

const cancelForm = () => {
  loading.value = false
  dialog.value = false
  clearTimeout(timer)
}
</script>
