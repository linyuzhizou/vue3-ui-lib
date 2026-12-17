<template>
  <div class="demo-color-sizes">
    <y-color-picker v-model="color" size="large" />
    <y-color-picker v-model="color" />
    <y-color-picker v-model="color" size="small" />
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const color = ref('#409EFF')
</script>

<style>
.demo-color-sizes .y-color-picker:not(:last-child) {
  margin-right: 16px;
}
</style>
