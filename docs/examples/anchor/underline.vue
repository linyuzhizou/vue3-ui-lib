<template>
  <y-anchor type="underline" :offset="70">
    <y-anchor-link :href="`#basic-usage`">
      Basic Usage
    </y-anchor-link>
    <y-anchor-link :href="`#horizontal-mode`">
      Horizontal Mode
    </y-anchor-link>
    <y-anchor-link :href="`#scroll-container`">
      Scroll Container
    </y-anchor-link>
    <y-anchor-link :href="`#anchor-api`">
      Anchor API
      <template #sub-link>
        <y-anchor-link :href="`#anchor-attributes`">
          Anchor Attributes
        </y-anchor-link>
        <y-anchor-link :href="`#anchor-events`">
          Anchor Events
        </y-anchor-link>
      </template>
    </y-anchor-link>
  </y-anchor>
</template>