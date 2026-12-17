<template>
  <div class="affix-container">
    <y-affix target=".affix-container" :offset="80">
      <y-button type="primary">Target container</y-button>
    </y-affix>
  </div>
</template>

<style scoped>
.affix-container {
  text-align: center;
  height: 400px;
  border-radius: 4px;
  background: var(--y-color-primary-light-9);
}
</style>
