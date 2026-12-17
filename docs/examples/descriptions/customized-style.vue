<template>
  <y-descriptions title="Customized style list" :column="3" border>
    <y-descriptions-item label="Username" label-align="right" align="center" label-class-name="my-label"
      class-name="my-content" width="150px">
      kooriookami
    </y-descriptions-item>
    <y-descriptions-item label="Telephone" label-align="right" align="center">
      18100000000
    </y-descriptions-item>
    <y-descriptions-item label="Place" label-align="right" align="center">
      Suzhou
    </y-descriptions-item>
    <y-descriptions-item label="Remarks" label-align="right" align="center">
      <y-tag size="small">School</y-tag>
    </y-descriptions-item>
    <y-descriptions-item label="Address" label-align="right" align="center">
      No.1188, Wuzhong Avenue, Wuzhong District, Suzhou, Jiangsu Province
    </y-descriptions-item>
  </y-descriptions>
</template>

<style scoped>
:deep(.my-label) {
  background: var(--y-color-success-light-9) !important;
}

:deep(.my-content) {
  background: var(--y-color-danger-light-9);
}
</style>
