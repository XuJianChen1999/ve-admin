<template>
  <div class="upload" :class="{ 'upload-round': round }" :style="style">
    <div v-if="file && file.status !== 'success'" class="upload__uploading">
      <div class="upload__progress">
        <el-progress
          :percentage="file.percentage"
          :text-inside="true"
          :stroke-width="16"
        />
      </div>
      <el-image class="image" :src="file.tempFile" fit="cover" />
    </div>
    <div v-if="file && file.status === 'success'" class="upload__img">
      <el-image
        class="image"
        :src="file.url"
        :preview-src-list="[file.url]"
        fit="cover"
        hide-on-click-modal
        append-to-body
        :z-index="9999"
      >
        <template #placeholder>
          <div class="upload__img-slot">Loading...</div>
        </template>
      </el-image>
      <div v-if="!disabled" class="upload__img-actions">
        <span class="del" @click="handleRemove()">
          <icon name="Delete" />
        </span>
      </div>
    </div>
    <el-upload
      v-if="!file"
      ref="uploadRef"
      class="uploader"
      :auto-upload="autoUpload"
      :disabled="disabled"
      :show-file-list="showFileList"
      :action="action"
      :name="name"
      :data="data"
      :accept="accept"
      :limit="1"
      :http-request="handleUpload"
      :on-change="handleChange"
      :before-upload="onBefore"
      :on-success="handleSuccess"
      :on-error="handleError"
      :on-exceed="handleExceed"
    >
      <slot>
        <div class="el-upload--picture-card">
          <div class="file-empty">
            <el-icon><component :is="icon" /></el-icon>
            <h4 v-if="title">{{ title }}</h4>
          </div>
        </div>
      </slot>
    </el-upload>
    <span style="display: none !important"
      ><el-input v-model="tValue"></el-input
    ></span>
  </div>
</template>

<script setup>
import { genFileId, ElMessage } from 'element-plus'
import { uploadProps } from './props'
import request from '@/app/request'

const modelValue = defineModel({ type: String, default: '' })
const props = defineProps(uploadProps)
const emit = defineEmits(['update'])

const style = computed(() => {
  const p = props
  return {
    width: p.width + 'px',
    height: p.height + 'px',
  }
})

const tValue = ref('')
const file = ref(null)
const uploadRef = ref(null)

watch(
  () => modelValue.value,
  (newVal) => {
    tValue.value = newVal
    handleNewFile(newVal)
  },
)

watch(tValue, (newVal) => {
  modelValue.value = newVal
  emit('update', newVal)
})

onMounted(() => {
  const modelVal = modelValue.value
  tValue.value = modelVal
  handleNewFile(modelVal)
})

function handleNewFile(url) {
  file.value = url
    ? {
        status: 'success',
        url,
      }
    : null
}

async function clearFiles() {
  URL.revokeObjectURL(file.value.tempFile)
  tValue.value = ''
  file.value = null
  await nextTick()
  uploadRef.value.clearFiles()
}

function handleChange(tmpFile, files) {
  if (files.length > 1) {
    files.splice(0, 1)
  }
  if (tmpFile.status == 'ready') {
    const acceptIncludes = ['image/gif', 'image/jpeg', 'image/png'].includes(
      tmpFile.raw.type,
    )
    if (!acceptIncludes) {
      ElMessage.warning({
        title: '上传文件警告',
        message: '选择的文件非图像类文件',
      })
      return false
    }
    return false
  }
  file.value = tmpFile
  if (tmpFile.status === 'ready') {
    tmpFile.tempFile = URL.createObjectURL(tmpFile.raw)
  }
}

function onBefore(tmpFile) {
  const p = props
  const acceptIncludes = p.accept
    .replace(/\s/g, '')
    .split(',')
    .includes(tmpFile.type)
  if (!acceptIncludes) {
    ElMessage.warning({
      title: '上传文件警告',
      message: '选择的文件非图像类文件',
    })
    clearFiles()
    return false
  }
  const maxSize = tmpFile.size / 1024 / 1024 < p.maxSize
  if (!maxSize) {
    ElMessage.warning(`上传文件大小不能超过 ${p.maxSize}MB!`)
    clearFiles()
    return false
  }
}

async function handleSuccess(res, tmpFile) {
  // 释放内存删除blob
  URL.revokeObjectURL(tmpFile.tempFile)
  delete tmpFile.tempFile
  const resp = props.onSuccess(res, file)
  if (resp !== undefined && resp === false) {
    await nextTick()
    file.value = null
    tValue.value = ''
    return false
  }
  file.value.url = res.src
  tValue.value = tmpFile.url
}

async function handleError(err) {
  await nextTick()
  clearFiles()
  ElMessage.error({
    title: '上传文件未成功',
    message: err,
  })
}

function handleExceed(files) {
  const file = files[0]
  file.uid = genFileId()
  uploadRef.value.handleStart(file)
}

async function handleUpload(param) {
  const data = new FormData()
  data.append(param.filename, param.file)
  for (const key in param.data) {
    data.append(key, param.data[key])
  }

  request({
    url: props.action,
    method: 'post',
    data,
  })
    .then((res) => {
      param.onSuccess(res)
    })
    .catch((err) => {
      param.onError(err)
    })
}
</script>

<style scoped>
.el-form-item.is-error .upload .el-upload--picture-card {
  border-color: var(--el-color-danger);
}
.upload .el-upload--picture-card {
  border-radius: 0;
}

.upload .uploader,
.upload:deep(.el-upload) {
  width: 100%;
  height: 100%;
}

.upload__img {
  width: 100%;
  height: 100%;
  position: relative;
}
.upload__img .image {
  width: 100%;
  height: 100%;
}
.upload__img-actions {
  position: absolute;
  top: 0;
  right: 0;
  display: none;
}
.upload__img-actions span {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 25px;
  height: 25px;
  cursor: pointer;
  color: #fff;
}
.upload__img-actions span i {
  font-size: 12px;
}
.upload__img-actions .del {
  background: #f56c6c;
}
.upload__img:hover .upload__img-actions {
  display: block;
}
.upload__img-slot {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  font-size: 12px;
  background-color: var(--el-fill-color-lighter);
}

.upload__uploading {
  width: 100%;
  height: 100%;
  position: relative;
}
.upload__progress {
  position: absolute;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--el-overlay-color-lighter);
  z-index: 1;
  padding: 10px;
}
.upload__progress .el-progress {
  width: 100%;
}
.upload__uploading .image {
  width: 100%;
  height: 100%;
}

.upload .file-empty {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
}
.upload .file-empty i {
  font-size: 28px;
}
.upload .file-empty h4 {
  font-size: 12px;
  font-weight: normal;
  color: #8c939d;
  margin-top: 8px;
}

.upload.upload-round {
  border-radius: 50%;
  overflow: hidden;
}
.upload.upload-round .el-upload--picture-card {
  border-radius: 50%;
}
.upload.upload-round .upload__img-actions {
  top: auto;
  left: 0;
  right: 0;
  bottom: 0;
}
.upload.upload-round .upload__img-actions span {
  width: 100%;
}
</style>
