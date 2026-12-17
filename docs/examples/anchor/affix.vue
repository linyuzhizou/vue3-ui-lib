<template>
  <y-affix :offset="60">
    <y-anchor :offset="70" style="width: 300px">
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
  </y-affix>
</template>
