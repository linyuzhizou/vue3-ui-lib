<template>
  <y-switch v-model="isCollapsible" active-text="enable" inactive-text="disable" inline-prompt class="mb-2" />
  <div style="height: 250px; box-shadow: var(--y-border-color-light) 0px 0px 10px">
    <y-splitter>
      <y-splitter-panel :collapsible="isCollapsible" min="50">
        <div class="demo-panel">1</div>
      </y-splitter-panel>
      <y-splitter-panel :collapsible="isCollapsible">
        <div class="demo-panel">2</div>
      </y-splitter-panel>
      <y-splitter-panel>
        <div class="demo-panel">3</div>
      </y-splitter-panel>
      <y-splitter-panel :collapsible="isCollapsible">
        <y-splitter layout="vertical">
          <y-splitter-panel :collapsible="isCollapsible">
            <div class="demo-panel">4</div>
          </y-splitter-panel>
          <y-splitter-panel :collapsible="isCollapsible">
            <div class="demo-panel">5</div>
          </y-splitter-panel>
        </y-splitter>
      </y-splitter-panel>
    </y-splitter>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const isCollapsible = ref(true)
</script>

<style scoped>
.demo-panel {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
}
</style>
