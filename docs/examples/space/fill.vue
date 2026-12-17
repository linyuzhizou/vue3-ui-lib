<template>
  <div>
    <div style="margin-bottom: 15px">fill: <y-switch v-model="fill" /></div>
    <y-space :fill="fill" wrap>
      <y-card v-for="i in 3" :key="i" class="box-card">
        <template #header>
          <div class="card-header">
            <span>Card name</span>
            <y-button class="button" text>Operation button</y-button>
          </div>
        </template>
        <div v-for="o in 4" :key="o" class="text item">
          {{ 'List item ' + o }}
        </div>
      </y-card>
    </y-space>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const fill = ref(true)
</script>
