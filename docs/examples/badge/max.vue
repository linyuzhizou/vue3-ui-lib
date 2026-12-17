<template>
  <y-badge :value="200" :max="99" class="item">
    <y-button>comments</y-button>
  </y-badge>
  <y-badge :value="100" :max="10" class="item">
    <y-button>replies</y-button>
  </y-badge>
</template>

<style scoped>
.item {
  margin-top: 10px;
  margin-right: 40px;
}
</style>
