<template>
  <y-button-group class="mb-4">
    <y-button type="primary" :icon="ArrowLeft">Previous Page</y-button>
    <y-button type="primary">
      Next Page<y-icon class="y-icon--right">
        <ArrowRight />
      </y-icon>
    </y-button>
  </y-button-group>
  <br />
  <y-radio-group v-model="direction" class="mb-2">
    <y-radio value="horizontal">Horizontal</y-radio>
    <y-radio value="vertical">Vertical</y-radio>
  </y-radio-group>
  <br />

  <y-button-group :direction="direction">
    <y-button type="primary" :icon="House" />
    <y-button type="primary" :icon="Operation" />
    <y-button type="primary" :icon="Notification" />
  </y-button-group>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  ArrowLeft,
  ArrowRight,
  House,
  Notification,
  Operation,
} from '@/index.ts'

const direction = ref<'horizontal' | 'vertical'>('horizontal')
</script>
