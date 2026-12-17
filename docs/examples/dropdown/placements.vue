<template>
  <div class="flex flex-wrap items-center gap-4">
    <y-dropdown placement="top-start">
      <y-button> topStart </y-button>
      <template #dropdown>
        <y-dropdown-menu>
          <y-dropdown-item>The Action 1st</y-dropdown-item>
          <y-dropdown-item>The Action 2nd</y-dropdown-item>
          <y-dropdown-item>The Action 3rd</y-dropdown-item>
        </y-dropdown-menu>
      </template>
    </y-dropdown>
    <y-dropdown placement="top">
      <y-button> top </y-button>
      <template #dropdown>
        <y-dropdown-menu>
          <y-dropdown-item>The Action 1st</y-dropdown-item>
          <y-dropdown-item>The Action 2nd</y-dropdown-item>
          <y-dropdown-item>The Action 3rd</y-dropdown-item>
        </y-dropdown-menu>
      </template>
    </y-dropdown>
    <y-dropdown placement="top-end">
      <y-button> topEnd </y-button>
      <template #dropdown>
        <y-dropdown-menu>
          <y-dropdown-item>The Action 1st</y-dropdown-item>
          <y-dropdown-item>The Action 2nd</y-dropdown-item>
          <y-dropdown-item>The Action 3rd</y-dropdown-item>
        </y-dropdown-menu>
      </template>
    </y-dropdown>
    <y-dropdown placement="bottom-start">
      <y-button> bottomStart </y-button>
      <template #dropdown>
        <y-dropdown-menu>
          <y-dropdown-item>The Action 1st</y-dropdown-item>
          <y-dropdown-item>The Action 2nd</y-dropdown-item>
          <y-dropdown-item>The Action 3rd</y-dropdown-item>
        </y-dropdown-menu>
      </template>
    </y-dropdown>
    <y-dropdown placement="bottom">
      <y-button> bottom </y-button>
      <template #dropdown>
        <y-dropdown-menu>
          <y-dropdown-item>The Action 1st</y-dropdown-item>
          <y-dropdown-item>The Action 2nd</y-dropdown-item>
          <y-dropdown-item>The Action 3rd</y-dropdown-item>
        </y-dropdown-menu>
      </template>
    </y-dropdown>
    <y-dropdown placement="bottom-end">
      <y-button> bottomEnd </y-button>
      <template #dropdown>
        <y-dropdown-menu>
          <y-dropdown-item>The Action 1st</y-dropdown-item>
          <y-dropdown-item>The Action 2nd</y-dropdown-item>
          <y-dropdown-item>The Action 3rd</y-dropdown-item>
        </y-dropdown-menu>
      </template>
    </y-dropdown>
  </div>
</template>