<script setup lang="ts">
import { reactive } from 'vue'

const config = reactive({
  content: '研究院UI组件库',
  font: {
    fontSize: 16,
    color: 'rgba(0, 0, 0, 0.15)',
  },
  zIndex: -1,
  rotate: -22,
  gap: [100, 100] as [number, number],
  offset: [] as unknown as [number, number],
})
</script>

<template>
  <div class="wrapper">
    <y-watermark class="watermark" :content="config.content" :font="config.font" :z-index="config.zIndex"
      :rotate="config.rotate" :gap="config.gap" :offset="config.offset">
      <div class="watermark-container">
        <h1>研究院UI组件库</h1>
        <h2>A Vue 3 based component library for designers and developers</h2>
        <img src="/images/hamburger.png" alt="示例图片" />
      </div>
    </y-watermark>
    <y-form class="form" :model="config" label-position="top" label-width="50px">
      <y-form-item label="Content">
        <y-input v-model="config.content" />
      </y-form-item>
      <y-form-item label="Color">
        <y-color-picker v-model="config.font.color" show-alpha />
      </y-form-item>
      <y-form-item label="FontSize">
        <y-slider v-model="config.font.fontSize" />
      </y-form-item>
      <y-form-item label="zIndex">
        <y-slider v-model="config.zIndex" />
      </y-form-item>
      <y-form-item label="Rotate">
        <y-slider v-model="config.rotate" :min="-180" :max="180" />
      </y-form-item>
      <y-form-item label="Gap">
        <y-space>
          <y-input-number v-model="config.gap[0]" controls-position="right" />
          <y-input-number v-model="config.gap[1]" controls-position="right" />
        </y-space>
      </y-form-item>
      <y-form-item label="Offset">
        <y-space>
          <y-input-number v-model="config.offset[0]" placeholder="offsetLeft" controls-position="right" />
          <y-input-number v-model="config.offset[1]" placeholder="offsetTop" controls-position="right" />
        </y-space>
      </y-form-item>
    </y-form>
  </div>
</template>

<style scoped>
.wrapper {
  display: flex;
}

.watermark {
  display: flex;
  flex: auto;
}

.watermark-container {
  flex: auto;
}

.form {
  width: 330px;
  margin-left: 20px;
  border-left: 1px solid #eee;
  padding-left: 20px;
}

img {
  z-index: 10;
  width: 100%;
  max-width: 300px;
  position: relative;
}
</style>
