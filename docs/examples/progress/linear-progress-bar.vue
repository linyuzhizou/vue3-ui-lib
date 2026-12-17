<template>
  <div class="demo-progress">
    <y-progress :percentage="50" />
    <y-progress :percentage="100" :format="format" />
    <y-progress :percentage="100" status="success" />
    <y-progress :percentage="100" status="warning" />
    <y-progress :percentage="50" status="exception" />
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
