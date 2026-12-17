<template>
  <y-steps class="mb-4" style="max-width: 600px" :space="200" :active="1" simple>
    <y-step title="Step 1" :icon="Edit" />
    <y-step title="Step 2" :icon="UploadFilled" />
    <y-step title="Step 3" :icon="Picture" />
  </y-steps>

  <y-steps style="max-width: 600px" :active="1" finish-status="success" simple>
    <y-step title="Step 1" />
    <y-step title="Step 2" />
    <y-step title="Step 3" />
  </y-steps>
</template>

<script lang="ts" setup>
import { Edit, Picture, UploadFilled } from '@/index.ts'
</script>
