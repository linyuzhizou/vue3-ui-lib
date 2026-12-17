<template>
  <y-page-header>
    <template #breadcrumb>
      <y-breadcrumb separator="/">
        <y-breadcrumb-item :to="{ path: './page-header.html' }">
          homepage
        </y-breadcrumb-item>
        <y-breadcrumb-item><a href="./page-header.html">route 1</a></y-breadcrumb-item>
        <y-breadcrumb-item>route 2</y-breadcrumb-item>
      </y-breadcrumb>
    </template>
    <template #content>
      <span class="text-large font-600 mr-3"> Title </span>
    </template>
  </y-page-header>
</template>
