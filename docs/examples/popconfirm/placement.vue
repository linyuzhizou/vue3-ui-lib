<template>
  <div class="popconfirm-base-box">
    <div class="row center">
      <y-popconfirm class="box-item" title="Top Left prompts info" placement="top-start">
        <template #reference>
          <y-button>top-start</y-button>
        </template>
      </y-popconfirm>
      <y-popconfirm class="box-item" title="Top Center prompts info" placement="top">
        <template #reference>
          <y-button>top</y-button>
        </template>
      </y-popconfirm>
      <y-popconfirm class="box-item" title="Top Right prompts info" placement="top-end">
        <template #reference>
          <y-button>top-end</y-button>
        </template>
      </y-popconfirm>
    </div>
    <div class="row">
      <y-popconfirm class="box-item" title="Left Top prompts info" placement="left-start">
        <template #reference>
          <y-button>left-start</y-button>
        </template>
      </y-popconfirm>
      <y-popconfirm class="box-item" title="Right Top prompts info" placement="right-start">
        <template #reference>
          <y-button>right-start</y-button>
        </template>
      </y-popconfirm>
    </div>
    <div class="row">
      <y-popconfirm class="box-item" title="Left Center prompts info" placement="left">
        <template #reference>
          <y-button class="mt-3 mb-3">left</y-button>
        </template>
      </y-popconfirm>
      <y-popconfirm class="box-item" title="Right Center prompts info" placement="right">
        <template #reference>
          <y-button>right</y-button>
        </template>
      </y-popconfirm>
    </div>
    <div class="row">
      <y-popconfirm class="box-item" title="Left Bottom prompts info" placement="left-end">
        <template #reference>
          <y-button>left-end</y-button>
        </template>
      </y-popconfirm>
      <y-popconfirm class="box-item" title="Right Bottom prompts info" placement="right-end">
        <template #reference>
          <y-button>right-end</y-button>
        </template>
      </y-popconfirm>
    </div>
    <div class="row center">
      <y-popconfirm class="box-item" title="Bottom Left prompts info" placement="bottom-start">
        <template #reference> <y-button>bottom-start</y-button></template>
      </y-popconfirm>
      <y-popconfirm class="box-item" title="Bottom Center prompts info" placement="bottom">
        <template #reference> <y-button>bottom</y-button></template>
      </y-popconfirm>
      <y-popconfirm class="box-item" title="Bottom Right prompts info" placement="bottom-end">
        <template #reference>
          <y-button>bottom-end</y-button>
        </template>
      </y-popconfirm>
    </div>
  </div>
</template>

<style>
.popconfirm-base-box {
  width: 600px;
}

.popconfirm-base-box .row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.popconfirm-base-box .center {
  justify-content: center;
}

.popconfirm-base-box .box-item {
  width: 110px;
  margin-top: 10px;
}
</style>