<template>
  <y-row>
    <y-col :sm="12" :lg="6" :xl="4">
      <y-result icon="primary" title="Primary Tip" sub-title="Please follow the instructions">
        <template #extra>
          <y-button type="primary">Back</y-button>
        </template>
      </y-result>
    </y-col>
    <y-col :sm="12" :lg="6" :xl="4">
      <y-result icon="success" title="Success Tip" sub-title="Please follow the instructions">
        <template #extra>
          <y-button type="primary">Back</y-button>
        </template>
      </y-result>
    </y-col>
    <y-col :sm="12" :lg="6" :xl="4">
      <y-result icon="warning" title="Warning Tip" sub-title="Please follow the instructions">
        <template #extra>
          <y-button type="primary">Back</y-button>
        </template>
      </y-result>
    </y-col>
    <y-col :sm="12" :lg="6" :xl="4">
      <y-result icon="error" title="Error Tip" sub-title="Please follow the instructions">
        <template #extra>
          <y-button type="primary">Back</y-button>
        </template>
      </y-result>
    </y-col>
    <y-col :sm="12" :lg="6" :xl="4">
      <y-result icon="info" title="Info Tip">
        <template #sub-title>
          <p>Using slot as subtitle</p>
        </template>
        <template #extra>
          <y-button type="primary">Back</y-button>
        </template>
      </y-result>
    </y-col>
  </y-row>
</template>

<script setup lang="ts"></script>