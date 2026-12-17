<template>
  <div class="demo-progress">
    <y-progress :percentage="50" :indeterminate="true" />
    <y-progress :percentage="100" :format="format" :indeterminate="true" />
    <y-progress :percentage="100" status="success" :indeterminate="true" :duration="5" />
    <y-progress :percentage="100" status="warning" :indeterminate="true" :duration="1" />
    <y-progress :percentage="50" status="exception" :indeterminate="true" />
  </div>
</template>

<script lang="ts" setup>
const format = (percentage) => (percentage === 100 ? 'Full' : `${percentage}%`)
</script>

<style scoped>
.demo-progress .y-progress--line {
  margin-bottom: 15px;
  max-width: 600px;
}
</style>
