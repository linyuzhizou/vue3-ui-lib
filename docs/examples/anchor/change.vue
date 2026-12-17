<template>
  <y-anchor :offset="70" @change="handleChange">
    <y-anchor-link :href="`#basic-usage`">
      basic-usage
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

<script setup lang="ts">
const handleChange = (href: string) => {
  console.log(`anchor change: ${href}`)
}
</script>
