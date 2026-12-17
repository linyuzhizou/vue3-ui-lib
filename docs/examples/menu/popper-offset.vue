<template>
  <y-menu ellipsis class="y-menu-popper-demo" mode="horizontal" :popper-offset="16" style="max-width: 600px">
    <y-menu-item index="1">Processing Center</y-menu-item>
    <y-sub-menu index="2">
      <template #title>Workspace</template>
      <y-menu-item index="2-1">item one</y-menu-item>
      <y-menu-item index="2-2">item two</y-menu-item>
      <y-menu-item index="2-3">item three</y-menu-item>
      <y-sub-menu index="2-4">
        <template #title>item four</template>
        <y-menu-item index="2-4-1">item one</y-menu-item>
        <y-menu-item index="2-4-2">item two</y-menu-item>
        <y-menu-item index="2-4-3">item three</y-menu-item>
      </y-sub-menu>
    </y-sub-menu>
    <y-sub-menu index="3" :popper-offset="8">
      <template #title>Override Popper Offset</template>
      <y-menu-item index="3-1">item one</y-menu-item>
      <y-menu-item index="3-2">item two</y-menu-item>
      <y-menu-item index="3-3">item three</y-menu-item>
      <y-sub-menu index="3-4" :popper-offset="20">
        <template #title>override child</template>
        <y-menu-item index="3-4-1">item one</y-menu-item>
        <y-menu-item index="3-4-2">item two</y-menu-item>
        <y-menu-item index="3-4-3">item three</y-menu-item>
      </y-sub-menu>
    </y-sub-menu>
    <y-menu-item index="4" disabled>Info</y-menu-item>
    <y-menu-item index="5">Orders</y-menu-item>
  </y-menu>
</template>

<script lang="ts" setup></script>