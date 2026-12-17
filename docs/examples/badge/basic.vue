<template>
  <y-badge :value="12" class="item">
    <y-button>comments</y-button>
  </y-badge>
  <y-badge :value="3" class="item">
    <y-button>replies</y-button>
  </y-badge>
  <y-badge :value="1" class="item" type="primary">
    <y-button>comments</y-button>
  </y-badge>
  <y-badge :value="2" class="item" type="warning">
    <y-button>replies</y-button>
  </y-badge>
  <y-badge :value="1" class="item" color="green">
    <y-button>custom background</y-button>
  </y-badge>
  <y-dropdown trigger="click">
    <span class="y-dropdown-link">
      Click Me
      <y-icon class="y-icon--right"><caret-bottom /></y-icon>
    </span>
    <template #dropdown>
      <y-dropdown-menu>
        <y-dropdown-item class="clearfix">
          comments
          <y-badge class="mark" :value="12" />
        </y-dropdown-item>
        <y-dropdown-item class="clearfix">
          replies
          <y-badge class="mark" :value="3" />
        </y-dropdown-item>
      </y-dropdown-menu>
    </template>
  </y-dropdown>
</template>

<script lang="ts" setup>
import { CaretBottom } from '@/index.ts'
</script>

<style scoped>
.item {
  margin-top: 10px;
  margin-right: 30px;
}

.y-dropdown {
  margin-top: 1.1rem;
}
</style>
