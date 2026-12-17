<template>
  <y-steps style="max-width: 600px" :active="1">
    <y-step title="Step 1" :icon="Edit" />
    <y-step title="Step 2" :icon="Upload" />
    <y-step title="Step 3" :icon="Picture" />
  </y-steps>
</template>

<script lang="ts" setup>
import { Edit, Picture, Upload } from '@/index.ts'
</script>
