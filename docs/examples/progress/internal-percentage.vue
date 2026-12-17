<template>
  <div class="demo-progress">
    <y-progress :text-inside="true" :stroke-width="26" :percentage="70" />
    <y-progress :text-inside="true" :stroke-width="24" :percentage="100" status="success" />
    <y-progress :text-inside="true" :stroke-width="22" :percentage="80" status="warning" />
    <y-progress :text-inside="true" :stroke-width="20" :percentage="50" status="exception" />
  </div>
</template>

<style scoped>
.demo-progress .y-progress--line {
  margin-bottom: 15px;
  max-width: 600px;
}
</style>
