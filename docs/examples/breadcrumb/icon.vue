<template>
  <y-breadcrumb :separator-icon="ArrowRight">
    <y-breadcrumb-item :to="{ path: '/' }">homepage</y-breadcrumb-item>
    <y-breadcrumb-item>promotion management</y-breadcrumb-item>
    <y-breadcrumb-item>promotion list</y-breadcrumb-item>
    <y-breadcrumb-item>promotion detail</y-breadcrumb-item>
  </y-breadcrumb>
</template>

<script lang="ts" setup>
import { ArrowRight } from '@/index.ts'
</script>
