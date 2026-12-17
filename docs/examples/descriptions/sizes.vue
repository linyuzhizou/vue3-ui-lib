<template>
  <y-radio-group v-model="size">
    <y-radio value="large">Large</y-radio>
    <y-radio value="default">Default</y-radio>
    <y-radio value="small">Small</y-radio>
  </y-radio-group>

  <y-descriptions class="margin-top" title="With border" :column="3" :size="size" border>
    <template #extra>
      <y-button type="primary">Operation</y-button>
    </template>
    <y-descriptions-item>
      <template #label>
        <div class="cell-item">
          <y-icon :style="iconStyle">
            <user />
          </y-icon>
          Username
        </div>
      </template>
      kooriookami
    </y-descriptions-item>
    <y-descriptions-item>
      <template #label>
        <div class="cell-item">
          <y-icon :style="iconStyle">
            <iphone />
          </y-icon>
          Telephone
        </div>
      </template>
      18100000000
    </y-descriptions-item>
    <y-descriptions-item>
      <template #label>
        <div class="cell-item">
          <y-icon :style="iconStyle">
            <location />
          </y-icon>
          Place
        </div>
      </template>
      Suzhou
    </y-descriptions-item>
    <y-descriptions-item>
      <template #label>
        <div class="cell-item">
          <y-icon :style="iconStyle">
            <tickets />
          </y-icon>
          Remarks
        </div>
      </template>
      <y-tag size="small">School</y-tag>
    </y-descriptions-item>
    <y-descriptions-item>
      <template #label>
        <div class="cell-item">
          <y-icon :style="iconStyle">
            <office-building />
          </y-icon>
          Address
        </div>
      </template>
      No.1188, Wuzhong Avenue, Wuzhong District, Suzhou, Jiangsu Province
    </y-descriptions-item>
  </y-descriptions>

  <y-descriptions class="margin-top" title="Without border" :column="3" :size="size" :style="blockMargin">
    <template #extra>
      <y-button type="primary">Operation</y-button>
    </template>
    <y-descriptions-item label="Username">kooriookami</y-descriptions-item>
    <y-descriptions-item label="Telephone">18100000000</y-descriptions-item>
    <y-descriptions-item label="Place">Suzhou</y-descriptions-item>
    <y-descriptions-item label="Remarks">
      <y-tag size="small">School</y-tag>
    </y-descriptions-item>
    <y-descriptions-item label="Address">
      No.1188, Wuzhong Avenue, Wuzhong District, Suzhou, Jiangsu Province
    </y-descriptions-item>
  </y-descriptions>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  Iphone,
  Location,
  OfficeBuilding,
  Tickets,
  User,
} from '@/index.ts'

import type { ComponentSize } from 'element-plus'

const size = ref<ComponentSize>('default')

const iconStyle = computed(() => {
  const marginMap = {
    large: '8px',
    default: '6px',
    small: '4px',
  }
  return {
    marginRight: marginMap[size.value] || marginMap.default,
  }
})
const blockMargin = computed(() => {
  const marginMap = {
    large: '32px',
    default: '28px',
    small: '24px',
  }
  return {
    marginTop: marginMap[size.value] || marginMap.default,
  }
})
</script>

<style scoped>
.y-descriptions {
  margin-top: 20px;
}

.cell-item {
  display: flex;
  align-items: center;
}

.margin-top {
  margin-top: 20px;
}
</style>