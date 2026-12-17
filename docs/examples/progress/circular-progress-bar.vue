<template>
  <div class="demo-progress">
    <y-progress type="circle" :percentage="0" />
    <y-progress type="circle" :percentage="25" />
    <y-progress type="circle" :percentage="100" status="success" />
    <y-progress type="circle" :percentage="70" status="warning" />
    <y-progress type="circle" :percentage="50" status="exception" />
  </div>
</template>

<style scoped>
.demo-progress .y-progress--circle {
  margin-right: 15px;
}
</style>
