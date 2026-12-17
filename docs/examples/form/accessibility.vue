<template>
  <y-form label-position="left" label-width="auto" style="max-width: 600px">
    <y-space fill>
      <y-alert type="info" show-icon :closable="false">
        <p>"Full Name" label is automatically attached to the input:</p>
      </y-alert>
      <y-form-item label="Full Name">
        <y-input v-model="formAccessibility.fullName" />
      </y-form-item>
    </y-space>
    <y-space fill>
      <y-alert type="info" show-icon :closable="false">
        <p>
          "Your Information" serves as a label for the group of inputs. <br />
          You must specify labels on the individal inputs. Placeholders are not
          replacements for using the "label" attribute.
        </p>
      </y-alert>
      <y-form-item label="Your Information">
        <y-row :gutter="20">
          <y-col :span="12">
            <y-input v-model="formAccessibility.firstName" aria-label="First Name" placeholder="First Name" />
          </y-col>
          <y-col :span="12">
            <y-input v-model="formAccessibility.lastName" aria-label="Last Name" placeholder="Last Name" />
          </y-col>
        </y-row>
      </y-form-item>
    </y-space>
  </y-form>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'

const formAccessibility = reactive({
  fullName: '',
  firstName: '',
  lastName: '',
})
</script>
