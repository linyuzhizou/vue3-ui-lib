<template>
  <div class="demo-input-with-icon">
    <div class="input-group">
      <span class="label">Using attributes</span>
      <div class="input-container">
        <y-input v-model="input1" class="responsive-input" placeholder="Pick a date" :suffix-icon="Calendar" />
        <y-input v-model="input2" class="responsive-input" placeholder="Type something" :prefix-icon="Search" />
      </div>
    </div>
    <div class="input-group">
      <span class="label">Using slots</span>
      <div class="input-container">
        <y-input v-model="input3" class="responsive-input" placeholder="Pick a date">
          <template #suffix>
            <y-icon class="y-input__icon">
              <calendar />
            </y-icon>
          </template>
        </y-input>
        <y-input v-model="input4" class="responsive-input" placeholder="Type something">
          <template #prefix>
            <y-icon class="y-input__icon">
              <search />
            </y-icon>
          </template>
        </y-input>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Calendar, Search } from '@/index.ts'

const input1 = ref('')
const input2 = ref('')
const input3 = ref('')
const input4 = ref('')
</script>

<style scoped>
.demo-input-with-icon {
  width: 100%;
}

.input-group {
  margin-bottom: 1.5rem;
}

.label {
  display: block;
  margin-bottom: 1rem;
  color: var(--y-text-color-regular);
}

.input-container {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.responsive-input {
  width: 240px;
}

@media (max-width: 768px) {
  .input-container {
    flex-direction: column;
    gap: 1rem;
  }

  .responsive-input {
    width: 100%;
  }
}
</style>