<template>
  <y-space :size="size" spacer="|">
    <div v-for="i in 2" :key="i">
      <y-button> button {{ i }} </y-button>
    </div>
  </y-space>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const size = ref(10)
</script>
