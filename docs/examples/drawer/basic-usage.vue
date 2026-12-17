<template>
  <y-radio-group v-model="direction">
    <y-radio value="ltr">left to right</y-radio>
    <y-radio value="rtl">right to left</y-radio>
    <y-radio value="ttb">top to bottom</y-radio>
    <y-radio value="btt">bottom to top</y-radio>
  </y-radio-group>

  <y-button type="primary" style="margin-left: 16px" @click="drawer = true">
    open
  </y-button>
  <y-button type="primary" style="margin-left: 16px" @click="drawer2 = true">
    with footer
  </y-button>

  <y-drawer v-model="drawer" title="I am the title" :direction="direction" :before-close="handleClose">
    <span>Hi, there!</span>
  </y-drawer>
  <y-drawer v-model="drawer2" :direction="direction">
    <template #header>
      <h4>set title by slot</h4>
    </template>
    <template #default>
      <div>
        <y-radio v-model="radio1" value="Option 1" size="large">
          Option 1
        </y-radio>
        <y-radio v-model="radio1" value="Option 2" size="large">
          Option 2
        </y-radio>
      </div>
    </template>
    <template #footer>
      <div style="flex: auto">
        <y-button @click="cancelClick">cancel</y-button>
        <y-button type="primary" @click="confirmClick">confirm</y-button>
      </div>
    </template>
  </y-drawer>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { ElMessageBox } from 'element-plus'

import type { DrawerProps } from 'element-plus'

const drawer = ref(false)
const drawer2 = ref(false)
const direction = ref<DrawerProps['direction']>('rtl')
const radio1 = ref('Option 1')
const handleClose = (done: () => void) => {
  ElMessageBox.confirm('Are you sure you want to close this?')
    .then(() => {
      done()
    })
    .catch(() => {
      // catch error
    })
}
function cancelClick() {
  drawer2.value = false
}
function confirmClick() {
  ElMessageBox.confirm(`Are you confirm to chose ${radio1.value} ?`)
    .then(() => {
      drawer2.value = false
    })
    .catch(() => {
      // catch error
    })
}
</script>
