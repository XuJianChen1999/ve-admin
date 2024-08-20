<!--
 * @Author: Xujianchen
 * @Date: 2024-08-13 16:21:31
 * @LastEditors: xujianchen
 * @LastEditTime: 2024-08-20 17:18:20
 * @Description: 上传图片
-->
<template>
  <div
    class="upload"
    :style="style"
  >
    <el-upload
      ref="uploadRef"
      :action="action"
      :accept="accept"
      :auto-upload="autoUpload"
      :data="data"
      :disabled="disabled"
      :drag="drag"
      :limit="limit"
      :list-type="'picture-card'"
      :multiple="multiple"
      :show-file-list="showFileList"
      :http-request="handleUpload"
      :on-change="onChange"
      :before-upload="onBeforeUpload"
      :on-success="onSuccess"
      :on-error="onError"
      :on-exceed="onExceed"
    >
      <div
        :style="uploadStyle"
        :class="['upload__picture-card', 'flex', { 'upload__round': round }]"
      >
        <icon
          :name="iconName"
          :type="iconType"
          :size="iconSize"
        />
        <h4>{{ title }}</h4>
      </div>
      <template #file="{ file }">
        <img
          class="el-upload-list__item-thumbnail"
          :src="file.url"
          alt=""
        />
        <span class="el-upload-list__item-actions">
          <span class="el-upload-list__item-preview">
            <icon name="View" />
          </span>
          <span class="el-upload-list__item-delete">
            <icon name="Delete" />
          </span>
        </span>
      </template>
    </el-upload>
  </div>
</template>

<script setup>
import { ElMessage } from 'element-plus'
import { addUnit } from '@/app/style'
import { uploadProps } from './props'

const modelValue = defineModel({ type: Array, default: () => [] })
const props = defineProps(uploadProps)
const emit = defineEmits(['change', 'before-upload', 'success', 'error', 'exceed'])

const uploadStyle = computed(() => {
  const p = props

  return {
    width: addUnit(+p.width),
    height: addUnit(+p.height),
  }
})

const uploadRef = ref(null)
const fileList = ref([])

function handleUpload() {
  console.log('handleUpload');
}

function onBeforeUpload(file) {
  const p = props
  const isExceedSize = file.size / 1024 / 1024 < p.maxSize
  if (!isExceedSize) {
    return ElMessage.warning(`上传的图片大小不能超过${p.maxSize}MB`)
  }
}

function onChange(file, files) {
  const maxSize = props.maxSize
  const isExceedSize = Array.from(files).some((item) => item.size / 1024 / 1024 > maxSize)
  if (isExceedSize) {
    ElMessage.warning(`所选的图片大小不能超过${maxSize}MB`)
  }
  const flt = files
    .filter((item) => item.size / 1024 / 1024 <= maxSize)
    .map((item) => ({ ...item, tmpUrl: URL.createObjectURL(file.raw) }))
  fileList.value = flt

  emit('change', fileList.value)
}

function onSuccess(res, file, files) {
  console.log('onSuccess', res, file, files)
}

function onError(res, file, files) {
  console.log('onError', res, file, files)
}

function onExceed(files) {
  console.log('onExceed', files)
}
</script>

<style scoped lang="scss">
:deep(.el-upload--picture-card) {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  border: none;
}

:deep(.el-upload-list__item-delete > .el-icon) {
  color: var(--el-color-error);
}

.upload.upload-round {
  border-radius: 50%;
}

.upload {
  width: 100%;
  height: 100%;

  &__picture-card {
    justify-content: center;
    flex-direction: column;
    width: v-bind('props.width || "100%"');
    height: v-bind('props.height || "100%"');
    background-color: var(--el-fill-color-lighter);
    border: 1px dashed var(--el-border-color-darker);
    border-radius: 4px;

    &:hover {
      color: var(--el-color-primary);
      border-color: var(--el-color-primary);

      h4 {
        color: var(--el-color-primary);
      }
    }

    h4 {
      color: var(--el-text-color-regular);
      font-size: $font-size-medium;
      margin-top: $space-small;
    }
  }

  &__round {
    border-radius: 50% !important;
    overflow: hidden;

    .upload__picture-card {
      border-radius: 0;
      // width: 100%;
      // height: 100%;
    }
  }
}
</style>
