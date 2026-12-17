<template>
  <div class="alignment-container">
    <y-space>
      string
      <y-button> button </y-button>
      <y-card>
        <template #header> header </template>
        body
      </y-card>
    </y-space>
  </div>
  <div class="alignment-container">
    <y-space alignment="flex-start">
      string
      <y-button> button </y-button>
      <y-card>
        <template #header> header </template>
        body
      </y-card>
    </y-space>
  </div>
  <div class="alignment-container">
    <y-space alignment="flex-end">
      string
      <y-button> button </y-button>
      <y-card>
        <template #header> header </template>
        body
      </y-card>
    </y-space>
  </div>
</template>

<style>
.alignment-container {
  width: 240px;
  margin-bottom: 20px;
  padding: 8px;
  border: 1px solid var(--y-border-color);
}
</style>
