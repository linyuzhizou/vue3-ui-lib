<template>
  <div>
    <div>
      <y-checkbox v-model="config.autoInsertSpace">
        autoInsertSpace
      </y-checkbox>
      <y-checkbox v-model="config.plain"> plain </y-checkbox>
      <y-checkbox v-model="config.round"> round </y-checkbox>
      <y-checkbox v-model="config.text"> text </y-checkbox>
      <y-select v-model="config.type" class="ml-5" style="max-width: 150px">
        <y-option v-for="type in buttonTypes.filter(Boolean)" :key="type" :value="type" />
      </y-select>
    </div>
    <y-divider />
    <y-config-provider :button="config">
      <y-button>中文</y-button>
    </y-config-provider>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { buttonTypes } from 'element-plus'

import type { ButtonConfigContext } from 'element-plus'

const config = reactive<ButtonConfigContext>({
  autoInsertSpace: true,
  type: 'default',
  plain: true,
  round: true,
  text: false,
})
</script>
