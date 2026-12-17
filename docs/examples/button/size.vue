<template>
  <div class="flex flex-wrap items-center mb-4">
    <y-button size="large">Large</y-button>
    <y-button>Default</y-button>
    <y-button size="small">Small</y-button>
    <y-button size="large" :icon="Search">Search</y-button>
    <y-button :icon="Search">Search</y-button>
    <y-button size="small" :icon="Search">Search</y-button>
  </div>
  <div class="flex flex-wrap items-center mb-4">
    <y-button size="large" round>Large</y-button>
    <y-button round>Default</y-button>
    <y-button size="small" round>Small</y-button>
    <y-button size="large" :icon="Search" round>Search</y-button>
    <y-button :icon="Search" round>Search</y-button>
    <y-button size="small" :icon="Search" round>Search</y-button>
  </div>
  <div class="flex flex-wrap items-center">
    <y-button :icon="Search" size="large" circle />
    <y-button :icon="Search" circle />
    <y-button :icon="Search" size="small" circle />
  </div>
</template>

<script setup lang="ts">
import { Search } from '@/index.ts'
</script>
