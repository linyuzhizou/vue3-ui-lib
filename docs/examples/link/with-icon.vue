<template>
  <div>
    <y-link :icon="Edit">Edit</y-link>
    <y-link>
      Check<y-icon class="y-icon--right"><icon-view /></y-icon>
    </y-link>
  </div>
</template>

<script setup lang="ts">
import { Edit, View as IconView } from '@/index.ts'
</script>

<style scoped>
.y-link {
  margin-right: 8px;
}
</style>
