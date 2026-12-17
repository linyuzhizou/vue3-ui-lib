<template>
  <div class="tooltip-base-box">
    <div class="row center">
      <y-tooltip class="box-item" effect="dark" content="Top Left prompts info" placement="top-start">
        <y-button>top-start</y-button>
      </y-tooltip>
      <y-tooltip class="box-item" effect="dark" content="Top Center prompts info" placement="top">
        <y-button>top</y-button>
      </y-tooltip>
      <y-tooltip class="box-item" effect="dark" content="Top Right prompts info" placement="top-end">
        <y-button>top-end</y-button>
      </y-tooltip>
    </div>
    <div class="row">
      <y-tooltip class="box-item" effect="dark" content="Left Top prompts info" placement="left-start">
        <y-button>left-start</y-button>
      </y-tooltip>
      <y-tooltip class="box-item" effect="dark" content="Right Top prompts info" placement="right-start">
        <y-button>right-start</y-button>
      </y-tooltip>
    </div>
    <div class="row">
      <y-tooltip class="box-item" effect="dark" content="Left Center prompts info" placement="left">
        <y-button class="mt-3 mb-3">left</y-button>
      </y-tooltip>
      <y-tooltip class="box-item" effect="dark" content="Right Center prompts info" placement="right">
        <y-button>right</y-button>
      </y-tooltip>
    </div>
    <div class="row">
      <y-tooltip class="box-item" effect="dark" content="Left Bottom prompts info" placement="left-end">
        <y-button>left-end</y-button>
      </y-tooltip>
      <y-tooltip class="box-item" effect="dark" content="Right Bottom prompts info" placement="right-end">
        <y-button>right-end</y-button>
      </y-tooltip>
    </div>
    <div class="row center">
      <y-tooltip class="box-item" effect="dark" content="Bottom Left prompts info" placement="bottom-start">
        <y-button>bottom-start</y-button>
      </y-tooltip>
      <y-tooltip class="box-item" effect="dark" content="Bottom Center prompts info" placement="bottom">
        <y-button>bottom</y-button>
      </y-tooltip>
      <y-tooltip class="box-item" effect="dark" content="Bottom Right prompts info" placement="bottom-end">
        <y-button>bottom-end</y-button>
      </y-tooltip>
    </div>
  </div>
</template>

<style>
.tooltip-base-box {
  width: 600px;
}

.tooltip-base-box .row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.tooltip-base-box .center {
  justify-content: center;
}

.tooltip-base-box .box-item {
  width: 110px;
  margin-top: 10px;
}
</style>
