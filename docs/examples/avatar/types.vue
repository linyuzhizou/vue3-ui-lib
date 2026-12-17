<template>
  <div class="demo-type">
    <div>
      <y-avatar :icon="UserFilled" />
    </div>
    <div>
      <y-avatar src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png" />
    </div>
    <div>
      <y-avatar> user </y-avatar>
    </div>
  </div>
</template>

<script setup lang="ts">
import { UserFilled } from '@/index.ts'
</script>

<style scoped>
.demo-type {
  display: flex;
}

.demo-type>div {
  flex: 1;
  text-align: center;
}

.demo-type>div:not(:last-child) {
  border-right: 1px solid var(--y-border-color);
}
</style>
