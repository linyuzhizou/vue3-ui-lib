<template>
  <y-tooltip content="Top center" placement="top">
    <y-button>Dark</y-button>
  </y-tooltip>
  <y-tooltip content="Bottom center" placement="bottom" effect="light">
    <y-button>Light</y-button>
  </y-tooltip>

  <y-tooltip content="Bottom center" effect="customized">
    <y-button>Customized theme</y-button>
  </y-tooltip>
</template>

<style>
.y-popper.is-customized {
  /* Set padding to ensure the height is 32px */
  padding: 6px 12px;
  background: linear-gradient(90deg, rgb(159, 229, 151), rgb(204, 229, 129));
}

.y-popper.is-customized .y-popper__arrow::before {
  background: linear-gradient(45deg, #b2e68d, #bce689);
  right: 0;
}
</style>
