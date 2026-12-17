<template>
  <y-radio-group v-model="size">
    <y-radio value="large">Large</y-radio>
    <y-radio value="default">Default</y-radio>
    <y-radio value="small">Small</y-radio>
  </y-radio-group>

  <y-descriptions title="Vertical list with border" direction="vertical" :column="4" :size="size" border>
    <y-descriptions-item label="Username">kooriookami</y-descriptions-item>
    <y-descriptions-item label="Telephone">18100000000</y-descriptions-item>
    <y-descriptions-item label="Place" :span="2">Suzhou</y-descriptions-item>
    <y-descriptions-item label="Remarks">
      <y-tag size="small">School</y-tag>
    </y-descriptions-item>
    <y-descriptions-item label="Address">
      No.1188, Wuzhong Avenue, Wuzhong District, Suzhou, Jiangsu Province
    </y-descriptions-item>
  </y-descriptions>

  <y-descriptions title="Vertical list without border" :column="4" :size="size" direction="vertical"
    :style="blockMargin">
    <y-descriptions-item label="Username">kooriookami</y-descriptions-item>
    <y-descriptions-item label="Telephone">18100000000</y-descriptions-item>
    <y-descriptions-item label="Place" :span="2">Suzhou</y-descriptions-item>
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

import type { ComponentSize } from 'element-plus'

const size = ref<ComponentSize>('default')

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
</style>
