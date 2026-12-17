<template>
  <y-checkbox-group v-model="checkList">
    <y-checkbox label="Option A" value="Value A" />
    <y-checkbox label="Option B" value="Value B" />
    <y-checkbox label="Option C" value="Value C" />
    <y-checkbox label="disabled" value="Value disabled" disabled />
    <y-checkbox
      label="selected and disabled"
      value="Value selected and disabled"
      disabled
    />
  </y-checkbox-group>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const checkList = ref(['Value selected and disabled', 'Value A'])
</script>
