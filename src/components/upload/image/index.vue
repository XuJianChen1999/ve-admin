<!--
 * @Author: Xujianchen
 * @Date: 2026-02-02 15:30:10
 * @LastEditTime: 2026-02-02 17:53:47
 * @LastEditors: Xujianchen
 * @Description: 上传图片
-->
<template>
  <div class="upload-box" :style="customStyle">
    <el-upload
      v-model:file-list="_fileList"
      action="#"
      accept="image/gif, image/jpeg, image/png"
      list-type="picture-card"
      :class="['upload', { disabled, 'no-border': drag }]"
      :multiple="true"
      :disabled="disabled"
      :limit="limit"
      :http-request="handleUpload"
      :before-upload="beforeUpload"
      :on-exceed="handleExceed"
      :on-success="handleSuccess"
      :on-error="handleError"
      :drag="drag"
    >
      <slot>
        <div class="upload-uploader flex">
          <icon :name="iconName" :svg="svg" :size="iconSize" />
          <span>{{ title }}</span>
        </div>
      </slot>
      <template #file="{ file }">
        <div>
          <img :src="file.url" class="el-upload-list__item-thumbnail" />
          <span class="el-upload-list__item-actions" @click.stop>
            <span
              class="el-upload-list__item-preview upload-action flex"
              @click="handlePreview(file)"
            >
              <icon :name="previewIcon" />
              <span class="upload-action__text">{{ previewText }}</span>
            </span>
            <span
              v-if="!disabled"
              class="el-upload-list__item-delete upload-action flex"
              @click="handleRemove(file)"
            >
              <icon :name="deleteIcon" color="var(--el-color-danger)" />
              <span class="upload-action__text">{{ deleteText }}</span>
            </span>
          </span>
        </div>
      </template>
    </el-upload>
    <div class="el-upload__tip">
      <slot name="tip">
        <span>大小不超过{{ maxSize }}M</span>
      </slot>
    </div>
    <el-image-viewer
      v-if="previewVisible"
      :url-list="[previewUrl]"
      @close="previewVisible = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus'
import {
  type UploadImageProps,
  type UploadFile,
  type UploadEmits,
  DefaultUploadProps,
} from '../types'

const modelValue = defineModel<UploadFile[]>({
  type: Array,
  default: () => [],
})
const props = withDefaults(defineProps<UploadImageProps>(), {
  ...DefaultUploadProps,
  data: () => ({}),
  customStyle: () => ({}),
  round: false,
  accept: 'image/gif, image/jpeg, image/png',
  previewText: '预览',
  previewIcon: 'View',
  deleteText: '删除',
  deleteIcon: 'Delete',
})
const emits = defineEmits<UploadEmits>()

const radius = computed(() => {
  const p = props
  return p.round ? '50%' : p.borderRadius
})

const _fileList = ref<UploadFile[]>([])
const previewUrl = ref<string>('')
const previewVisible = ref<boolean>(false)

watch(
  () => modelValue.value,
  (newVal) => {
    _fileList.value = newVal
    console.log(newVal)
  }
)

// 上传前校验
const beforeUpload = (file: UploadFile) => {
  const { maxSize, accept } = props
  const imgSize = file.size! / 1024 / 1024 < maxSize
  const imgType = accept.includes(file.type)
  emits('before-upload', file)
  if (!imgType) {
    return ElMessage.warning('请选择正确的图片格式')
  }
  if (!imgSize) {
    return ElMessage.warning(`图片大小不能超过${maxSize}MB`)
  }

  return imgSize && imgType
}

// 上传
const handleUpload = async (options: Record<string, any>) => {
  const formData = new FormData()
  const data = options.data || {}
  formData.append(options.filename, options.file)
  for (const key in data) {
    formData.append(key, data[key])
  }

  const { api } = props
  if (api) {
    try {
      const res = await api(formData)
      options.onSuccess(res)
      const list = _fileList.value
      emits('success', list)
      emits('upload', list)
    } catch (error) {
      options.onError(error)
      emits('error')
    }
  }
}

// 上传成功
const handleSuccess = (res: any, file: UploadFile) => {
  if (!res) return

  file.url = res.url
  modelValue.value = _fileList.value
  ElMessage.success('上传成功')
  emits('success', _fileList.value)
}

// 上传失败
const handleError = (error: any, file: UploadFile) => {
  console.error(error, file)
  ElMessage.error('上传失败')
  emits('error')
}

const handleRemove = (file: UploadFile) => {
  const files = _fileList.value.filter((item) => item.url !== file.url || item.name !== file.name)
  _fileList.value = files
  modelValue.value = files
  emits('remove', files)
}

const handleExceed = () => {
  ElMessage.warning(`最多只能上传${props.limit}张图片`)
  emits('exceed')
}

const handlePreview = (file: UploadFile) => {
  previewUrl.value = file.url!
  previewVisible.value = true
  emits('preview', _fileList.value)
}
</script>

<style scoped lang="scss">
:deep(.el-upload--picture-card) {
  width: v-bind('props.width');
  height: v-bind('props.height');
  background-color: transparent;
  border-radius: v-bind('radius');
  &:hover {
    .upload-uploader > .el-icon,
    .upload-uploader > svg {
      color: var(--el-color-primary) !important;
    }
  }
}
:deep(.el-upload-list__item-delete) {
  color: var(--el-color-danger) !important;
}

.upload {
  &-uploader {
    justify-content: center;
    flex-direction: column;
    span {
      font-size: 14px;
      margin-top: 10px;
    }
    .el-icon,
    svg {
      color: var(--el-text-color-secondary) !important;
    }
  }
  &-action {
    flex-direction: column;
    justify-content: center;
    &__text {
      font-size: 14px;
      margin-top: var(--app-spacing-small);
    }
  }
}
</style>
