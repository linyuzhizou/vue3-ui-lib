<template>
  <y-upload action="#" list-type="picture-card" :auto-upload="false">
    <y-icon>
      <Plus />
    </y-icon>

    <template #file="{ file }">
      <div>
        <img class="y-upload-list__item-thumbnail" :src="file.url" alt="" />
        <span class="y-upload-list__item-actions">
          <span class="y-upload-list__item-preview" @click="handlePictureCardPreview(file)">
            <y-icon><zoom-in /></y-icon>
          </span>
          <span v-if="!disabled" class="y-upload-list__item-delete" @click="handleDownload(file)">
            <y-icon>
              <Download />
            </y-icon>
          </span>
          <span v-if="!disabled" class="y-upload-list__item-delete" @click="handleRemove(file)">
            <y-icon>
              <Delete />
            </y-icon>
          </span>
        </span>
      </div>
    </template>
  </y-upload>

  <y-dialog v-model="dialogVisible">
    <img w-full :src="dialogImageUrl" alt="Preview Image" />
  </y-dialog>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { Delete, Download, Plus, ZoomIn } from '@/index.ts'

import type { UploadFile } from 'element-plus'

const dialogImageUrl = ref('')
const dialogVisible = ref(false)
const disabled = ref(false)

const handleRemove = (file: UploadFile) => {
  console.log(file)
}

const handlePictureCardPreview = (file: UploadFile) => {
  dialogImageUrl.value = file.url!
  dialogVisible.value = true
}

const handleDownload = (file: UploadFile) => {
  console.log(file)
}
</script>