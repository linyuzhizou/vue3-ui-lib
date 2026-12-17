<template>
  <y-badge value="new" class="item">
    <y-button>comments</y-button>
  </y-badge>
  <y-badge value="hot" class="item">
    <y-button>replies</y-button>
  </y-badge>
  <y-badge value="99" class="item">
    <y-button>share</y-button>
    <template #content="{ value }">
      <div class="custom-content">
        <y-icon>
          <Message />
        </y-icon>
        <span>{{ value }}</span>
      </div>
    </template>
  </y-badge>
</template>

<script setup lang="ts">
import { Message } from '@/index.ts'
</script>

<style scoped>
.item {
  margin-top: 10px;
  margin-right: 40px;
}

.custom-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}
</style>
