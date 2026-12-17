<template>
  <y-badge is-dot class="item">query</y-badge>
  <y-badge is-dot class="item">
    <y-button class="share-button" :icon="Share" type="primary" />
  </y-badge>
</template>

<script lang="ts" setup>
import { Share } from '@/index.ts'
</script>

<style scoped>
.item {
  margin-top: 10px;
  margin-right: 40px;
}
</style>
