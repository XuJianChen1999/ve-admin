<!--
 * @Author: Xujianchen
 * @Date: 2024-08-02 10:48:47
 * @LastEditors: Xujianchen
 * @LastEditTime: 2024-08-02 15:43:08
 * @Description: 图片裁剪组件
-->
<template>
  <div class="cropper">
    <div class="cropper-img">
      <img ref="imgRef" :src="src" />
    </div>
    <div class="cropper-preview">
      <h4>图像预览</h4>
      <div ref="previewRef" class="cropper-preview-img" />
    </div>
  </div>
</template>

<script setup>
import { isFunc, isArray } from '@/utils/type'
import Cropper from 'cropperjs'
import copperProps from './props'
import 'cropperjs/dist/cropper.css'

const props = defineProps(copperProps)

const previewRef = ref(null)
const cropperRef = ref(null)
const imgRef = ref(null)
let scaleX = 1
let scaleY = 1

onMounted(() => {
  cropperRef.value = new Cropper(imgRef.value, {
    viewMode: 2,
    zoomable: true,
    zoomOnTouch: true,
    zoomOnWheel: true,
    cropBoxMovable: true,
    cropBoxResizable: true,
    toggleDragModeOnDblclick: true,
    autoCrop: true,
    background: true,
    highlight: true,
    center: true,
    responsive: true,
    restore: true,
    checkCrossOrigin: true,
    checkOrientation: true,
    scalable: true,
    modal: true,
    guides: true,
    movable: true,
    rotatable: true,
    aspectRatio: props.aspectRatio,
    preview: previewRef.value,
  })
})

watch(
  () => props.aspectRatio,
  (newVal) => setAspectRatio(newVal),
)

function setAspectRatio(aspectRatio) {
  cropperRef.value.setAspectRatio(aspectRatio)
}

function getCropData(callback, type = 'image/jpeg') {
  if (!isFunc(callback)) {
    throw new Error('first parameter: callback must be a function')
  }
  callback(cropperRef.value.getCroppedCanvas().toDataURL(type, props.compress))
}

function getCropBlob(callback, type = 'image/jpeg') {
  if (!isFunc(callback)) {
    throw new Error('first parameter: callback must be a function')
  }
  cropperRef.value
    .getCroppedCanvas()
    .toBlob((blob) => callback(blob), type, props.compress)
}

function getCropFile(callback, fileName = 'fileName.jpg', type = 'image/jpeg') {
  if (!isFunc(callback)) {
    throw new Error('first parameter: callback must be a function')
  }
  cropperRef.value.getCroppedCanvas().toBlob(
    (blob) => {
      let file = new File([blob], fileName, { type: type })
      callback(file)
    },
    type,
    props.compress,
  )
}

function handleCropper(eventName, arg) {
  if (eventName === 'scaleX') {
    scaleX = arg = scaleX === -1 ? 1 : -1
  }

  if (eventName === 'scaleY') {
    scaleY = arg = scaleY === -1 ? 1 : -1
  }
  arg && isArray(arg)
    ? cropperRef.value?.[eventName]?.(...arg)
    : cropperRef.value?.[eventName]?.(arg)
}

defineExpose({
  cropperRef,
  getCropData,
  getCropBlob,
  getCropFile,
  handleCropper,
})
</script>

<style scoped lang="scss">
.cropper {
  height: 300px;
  &-img {
    width: 400px;
    height: 100%;
    float: left;
    background-color: #ebeef5;
    img {
      display: block;
    }
  }
  &-preview {
    width: 120px;
    margin-left: $space-medium-s;
    float: left;
    h4 {
      font-size: $font-size-medium-x;
      color: var(--el-text-color-secondary);
      font-weight: normal;
      margin-bottom: $space-medium-s;
    }
    &-img {
      width: 120px;
      height: 120px;
      overflow: hidden;
      border: 1px solid var(--el-border-color);
    }
  }
}
:deep(.cropper-view-box),
:deep(.cropper-face) {
  border-radius: v-bind("props.circle ? '50%' : 0");
}
</style>
