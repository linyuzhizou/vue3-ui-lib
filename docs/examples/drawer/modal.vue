<template>
  <y-button plain @click="drawerVisible = true">
    Open the modal Drawer
  </y-button>

  <y-drawer v-model="drawerVisible" :modal="false" modal-penetrable>
    <span>It's a modal Drawer</span>
    <template #footer>
      <div class="drawer-footer">
        <y-button @click="drawerVisible = false">Cancel</y-button>
        <y-button type="primary" @click="drawerVisible = false">
          Confirm
        </y-button>
      </div>
    </template>
  </y-drawer>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const drawerVisible = ref(false)
</script>
