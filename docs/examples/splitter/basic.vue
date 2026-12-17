<template>
  <div style="height: 250px; box-shadow: var(--y-border-color-light) 0px 0px 10px">
    <y-splitter>
      <y-splitter-panel size="30%">
        <div class="demo-panel">1</div>
      </y-splitter-panel>
      <y-splitter-panel :min="200">
        <div class="demo-panel">2</div>
      </y-splitter-panel>
    </y-splitter>
  </div>
</template>

<style scoped>
.demo-panel {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
}
</style>
