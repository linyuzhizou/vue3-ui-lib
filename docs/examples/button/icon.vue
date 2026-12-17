<template>
  <div>
    <y-button type="primary" :icon="Edit" />
    <y-button type="primary" :icon="Share" />
    <y-button type="primary" :icon="Delete" />
    <y-button type="primary" :icon="Search">Search</y-button>
    <y-button type="primary">
      Upload<y-icon class="y-icon--right">
        <Upload />
      </y-icon>
    </y-button>
  </div>
</template>

<script setup lang="ts">
import { Delete, Edit, Search, Share, Upload } from '@/index.ts'
</script>
