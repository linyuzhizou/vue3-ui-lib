<template>
  <y-dropdown size="large" split-button type="primary">
    Large
    <template #dropdown>
      <y-dropdown-menu>
        <y-dropdown-item>Action 1</y-dropdown-item>
        <y-dropdown-item>Action 2</y-dropdown-item>
        <y-dropdown-item>Action 3</y-dropdown-item>
        <y-dropdown-item>Action 4</y-dropdown-item>
      </y-dropdown-menu>
    </template>
  </y-dropdown>

  <y-dropdown split-button type="primary">
    Default
    <template #dropdown>
      <y-dropdown-menu>
        <y-dropdown-item>Action 1</y-dropdown-item>
        <y-dropdown-item>Action 2</y-dropdown-item>
        <y-dropdown-item>Action 3</y-dropdown-item>
        <y-dropdown-item>Action 4</y-dropdown-item>
      </y-dropdown-menu>
    </template>
  </y-dropdown>

  <y-dropdown size="small" split-button type="primary">
    Small
    <template #dropdown>
      <y-dropdown-menu>
        <y-dropdown-item>Action 1</y-dropdown-item>
        <y-dropdown-item>Action 2</y-dropdown-item>
        <y-dropdown-item>Action 3</y-dropdown-item>
        <y-dropdown-item>Action 4</y-dropdown-item>
      </y-dropdown-menu>
    </template>
  </y-dropdown>
</template>

<style scoped>
.example-showcase .y-dropdown+.y-dropdown {
  margin-left: 15px;
}
</style>