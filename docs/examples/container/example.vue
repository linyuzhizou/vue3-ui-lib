<template>
  <y-container class="layout-container-demo" style="height: 500px">
    <y-aside width="200px">
      <y-scrollbar>
        <y-menu :default-openeds="['1', '3']">
          <y-sub-menu index="1">
            <template #title>
              <y-icon>
                <message />
              </y-icon>Navigator One
            </template>
            <y-menu-item-group>
              <template #title>Group 1</template>
              <y-menu-item index="1-1">Option 1</y-menu-item>
              <y-menu-item index="1-2">Option 2</y-menu-item>
            </y-menu-item-group>
            <y-menu-item-group title="Group 2">
              <y-menu-item index="1-3">Option 3</y-menu-item>
            </y-menu-item-group>
            <y-sub-menu index="1-4">
              <template #title>Option4</template>
              <y-menu-item index="1-4-1">Option 4-1</y-menu-item>
            </y-sub-menu>
          </y-sub-menu>
          <y-sub-menu index="2">
            <template #title>
              <y-icon><icon-menu /></y-icon>Navigator Two
            </template>
            <y-menu-item-group>
              <template #title>Group 1</template>
              <y-menu-item index="2-1">Option 1</y-menu-item>
              <y-menu-item index="2-2">Option 2</y-menu-item>
            </y-menu-item-group>
            <y-menu-item-group title="Group 2">
              <y-menu-item index="2-3">Option 3</y-menu-item>
            </y-menu-item-group>
            <y-sub-menu index="2-4">
              <template #title>Option 4</template>
              <y-menu-item index="2-4-1">Option 4-1</y-menu-item>
            </y-sub-menu>
          </y-sub-menu>
          <y-sub-menu index="3">
            <template #title>
              <y-icon>
                <setting />
              </y-icon>Navigator Three
            </template>
            <y-menu-item-group>
              <template #title>Group 1</template>
              <y-menu-item index="3-1">Option 1</y-menu-item>
              <y-menu-item index="3-2">Option 2</y-menu-item>
            </y-menu-item-group>
            <y-menu-item-group title="Group 2">
              <y-menu-item index="3-3">Option 3</y-menu-item>
            </y-menu-item-group>
            <y-sub-menu index="3-4">
              <template #title>Option 4</template>
              <y-menu-item index="3-4-1">Option 4-1</y-menu-item>
            </y-sub-menu>
          </y-sub-menu>
        </y-menu>
      </y-scrollbar>
    </y-aside>

    <y-container>
      <y-header style="text-align: right; font-size: 12px">
        <div class="toolbar">
          <y-dropdown>
            <y-icon style="margin-right: 8px; margin-top: 1px">
              <setting />
            </y-icon>
            <template #dropdown>
              <y-dropdown-menu>
                <y-dropdown-item>View</y-dropdown-item>
                <y-dropdown-item>Add</y-dropdown-item>
                <y-dropdown-item>Delete</y-dropdown-item>
              </y-dropdown-menu>
            </template>
          </y-dropdown>
          <span>Tom</span>
        </div>
      </y-header>

      <y-main>
        <y-scrollbar>
          <y-table :data="tableData">
            <y-table-column prop="date" label="Date" width="140" />
            <y-table-column prop="name" label="Name" width="120" />
            <y-table-column prop="address" label="Address" />
          </y-table>
        </y-scrollbar>
      </y-main>
    </y-container>
  </y-container>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Menu as IconMenu, Message, Setting } from '@/index.ts'

const item = {
  date: '2016-05-02',
  name: 'Tom',
  address: 'No. 189, Grove St, Los Angeles',
}
const tableData = ref(Array.from({ length: 20 }).fill(item))
</script>

<style scoped>
.layout-container-demo .y-header {
  position: relative;
  background-color: var(--y-color-primary-light-7);
  color: var(--y-text-color-primary);
}

.layout-container-demo .y-aside {
  color: var(--y-text-color-primary);
  background: var(--y-color-primary-light-8);
}

.layout-container-demo .y-menu {
  border-right: none;
}

.layout-container-demo .y-main {
  padding: 0;
}

.layout-container-demo .toolbar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  right: 20px;
}
</style>