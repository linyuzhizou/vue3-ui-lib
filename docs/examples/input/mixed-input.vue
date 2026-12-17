<template>
  <div>
    <y-input v-model="input1" style="max-width: 600px" placeholder="Please input">
      <template #prepend>Http://</template>
    </y-input>
  </div>
  <div class="mt-4">
    <y-input v-model="input2" style="max-width: 600px" placeholder="Please input">
      <template #append>.com</template>
    </y-input>
  </div>
  <div class="mt-4">
    <y-input v-model="input3" style="max-width: 600px" placeholder="Please input" class="input-with-select">
      <template #prepend>
        <y-select v-model="select" placeholder="Select" style="width: 115px">
          <y-option label="Restaurant" value="1" />
          <y-option label="Order No." value="2" />
          <y-option label="Tel" value="3" />
        </y-select>
      </template>
      <template #append>
        <y-button :icon="Search" />
      </template>
    </y-input>
  </div>
  <div class="mt-4">
    <y-input v-model="input3" style="max-width: 600px" placeholder="Please input" class="input-with-select">
      <template #prepend>
        <y-button :icon="Search" />
      </template>
      <template #append>
        <y-select v-model="select" placeholder="Select" style="width: 115px">
          <y-option label="Restaurant" value="1" />
          <y-option label="Order No." value="2" />
          <y-option label="Tel" value="3" />
        </y-select>
      </template>
    </y-input>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Search } from '@/index.ts'

const input1 = ref('')
const input2 = ref('')
const input3 = ref('')
const select = ref('')
</script>

<style>
.input-with-select .y-input-group__prepend {
  background-color: var(--y-fill-color-blank);
}
</style>
