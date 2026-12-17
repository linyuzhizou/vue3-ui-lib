<template>
  <div>
    <y-button @click="show = !show">Click Me</y-button>

    <div class="transition-container">
      <transition name="y-zoom-in-left">
        <div v-show="show" class="transition-box">.y-zoom-in-left</div>
      </transition>

      <transition name="y-zoom-in-center">
        <div v-show="show" class="transition-box">.y-zoom-in-center</div>
      </transition>

      <transition name="y-zoom-in-top">
        <div v-show="show" class="transition-box">.y-zoom-in-top</div>
      </transition>

      <transition name="y-zoom-in-bottom">
        <div v-show="show" class="transition-box">.y-zoom-in-bottom</div>
      </transition>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const show = ref(true)
</script>

<style scoped>
.transition-container {
  display: flex;
  margin-top: 20px;
  min-height: 100px;
  flex-wrap: wrap;
  gap: 16px;
}

.transition-box {
  width: 200px;
  height: 100px;
  border-radius: var(--y-border-radius-base);
  background-color: var(--y-color-primary);
  text-align: center;
  color: #fff;
  padding: 20px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  word-break: break-word;
  font-size: 14px;
}
</style>
