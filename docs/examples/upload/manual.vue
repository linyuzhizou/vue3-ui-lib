<template>
  <y-upload ref="uploadRef" class="upload-demo" action="https://run.mocky.io/v3/9d059bf9-4660-45f2-925d-ce80ad6c4d15"
    :auto-upload="false">
    <template #trigger>
      <y-button type="primary">select file</y-button>
    </template>

    <y-button class="ml-3" type="success" @click="submitUpload">
      upload to server
    </y-button>

    <template #tip>
      <div class="y-upload__tip">
        jpg/png files with a size less than 500kb
      </div>
    </template>
  </y-upload>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

import type { UploadInstance } from 'element-plus'

const uploadRef = ref<UploadInstance>()

const submitUpload = () => {
  uploadRef.value!.submit()
}
</script>