<template>
  <y-space direction="vertical">
    <y-text>
      <y-icon>
        <ElementPlus />
      </y-icon>
      Element-Plus
    </y-text>
    <y-row>
      <y-text>Rate</y-text>
      <y-rate class="ml-1" />
    </y-row>
    <y-text>
      This is text mixed icon
      <y-icon>
        <Bell />
      </y-icon>
      and component
      <y-button>Button</y-button>
    </y-text>
  </y-space>
</template>

<script lang="ts" setup>
import { Bell, ElementPlus } from '@/index.ts'
</script>
