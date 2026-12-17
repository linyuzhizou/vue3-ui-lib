<template>
  <div class="popover-base-box">
    <div class="row center">
      <y-popover title="Title" content="Top Left prompts info" placement="top-start">
        <template #reference>
          <y-button>top-start</y-button>
        </template>
      </y-popover>
      <y-popover title="Title" content="Top Center prompts info" placement="top">
        <template #reference>
          <y-button>top</y-button>
        </template>
      </y-popover>
      <y-popover title="Title" content="Top Right prompts info" placement="top-end">
        <template #reference>
          <y-button>top-end</y-button>
        </template>
      </y-popover>
    </div>
    <div class="row">
      <y-popover title="Title" content="Left Top prompts info" placement="left-start">
        <template #reference>
          <y-button>left-start</y-button>
        </template>
      </y-popover>
      <y-popover title="Title" content="Right Top prompts info" placement="right-start">
        <template #reference>
          <y-button>right-start</y-button>
        </template>
      </y-popover>
    </div>
    <div class="row">
      <y-popover title="Title" content="Left Center prompts info" placement="left">
        <template #reference>
          <y-button class="mt-3 mb-3">left</y-button>
        </template>
      </y-popover>
      <y-popover title="Title" content="Right Center prompts info" placement="right">
        <template #reference>
          <y-button>right</y-button>
        </template>
      </y-popover>
    </div>
    <div class="row">
      <y-popover title="Title" content="Left Bottom prompts info" placement="left-end">
        <template #reference>
          <y-button>left-end</y-button>
        </template>
      </y-popover>
      <y-popover title="Title" content="Right Bottom prompts info" placement="right-end">
        <template #reference>
          <y-button>right-end</y-button>
        </template>
      </y-popover>
    </div>
    <div class="row center">
      <y-popover title="Title" content="Bottom Left prompts info" placement="bottom-start">
        <template #reference> <y-button>bottom-start</y-button></template>
      </y-popover>
      <y-popover title="Title" content="Bottom Center prompts info" placement="bottom">
        <template #reference> <y-button>bottom</y-button></template>
      </y-popover>
      <y-popover title="Title" content="Bottom Right prompts info" placement="bottom-end">
        <template #reference>
          <y-button>bottom-end</y-button>
        </template>
      </y-popover>
    </div>
  </div>
</template>

<style>
.popover-base-box {
  width: 600px;
}

.popover-base-box .row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.popover-base-box .center {
  justify-content: center;
}
</style>