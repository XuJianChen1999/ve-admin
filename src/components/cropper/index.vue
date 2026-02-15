<template>
  <div class="cropper-wrapper">
    <div class="cropper-main">
      <cropper-canvas
        ref="cropperCanvasRef"
        :background="background"
        :disabled="disabled"
        :theme-color="canvasThemeColor"
        class="cropper-canvas"
        @action="(event: any) => handleCropperEvent(event, 'action')"
        @actionstart="(event: any) => handleCropperEvent(event, 'actionStart')"
        @actionmove="(event: any) => handleCropperEvent(event, 'actionMove')"
        @actionend="(event: any) => handleCropperEvent(event, 'actionEnd')"
      >
        <cropper-image
          ref="cropperImageRef"
          :src="imageUrl"
          alt="Picture"
          crossorigin="anonymous"
          :rotatable="rotatable"
          :scalable="scalable"
          :skewable="skewable"
          :translatable="translatable"
          @transform="(event: any) => handleCropperEvent(event, 'transform')"
        ></cropper-image>
        <cropper-shade :hidden="hidden" :theme-color="shadeThemeColor"></cropper-shade>
        <cropper-handle action="select" :plain="plain"></cropper-handle>
        <cropper-selection
          ref="cropperSelectionRef"
          id="cropperSelection"
          :initial-coverage="0.5"
          :aspect-ratio="aspectRatio"
          :width="width"
          :height="height"
          :movable="movable"
          :resizable="resizable"
        >
          <cropper-grid role="grid" :covered="covered"></cropper-grid>
          <cropper-crosshair :centered="centered"></cropper-crosshair>
          <cropper-handle action="move" :theme-color="handleThemeColor"></cropper-handle>
          <cropper-handle action="n-resize"></cropper-handle>
          <cropper-handle action="e-resize"></cropper-handle>
          <cropper-handle action="s-resize"></cropper-handle>
          <cropper-handle action="w-resize"></cropper-handle>
          <cropper-handle action="ne-resize"></cropper-handle>
          <cropper-handle action="nw-resize"></cropper-handle>
          <cropper-handle action="se-resize"></cropper-handle>
          <cropper-handle action="sw-resize"></cropper-handle>
        </cropper-selection>
      </cropper-canvas>
    </div>

    <div class="cropper-preview__container">
      <h4>{{ title }}</h4>
      <div class="cropper-preview__box">
        <cropper-viewer
          selection="#cropperSelection"
          class="cropper-preview__viewer"
        ></cropper-viewer>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import 'cropperjs'
import { isFunc } from '@/utils/type'
import type { CropperCanvas, CropperImage, CropperSelection } from 'cropperjs'
import type { CropperProps, CropperExpose, CropperInitOptions, CropperEventName } from './types'

const props = withDefaults(defineProps<CropperProps>(), {
  src: '',
  title: '预览',
  handleThemeColor: 'rgba(255, 255, 255, 0.16)',
  canvasThemeColor: '',
  shadeThemeColor: 'rgba(0, 0, 0, 0.5)',
  aspectRatio: NaN,
  compress: 0.8,
  background: true,
  disabled: false,
  rotatable: true,
  scalable: true,
  skewable: true,
  translatable: true,
  plain: true,
  movable: true,
  resizable: true,
  covered: true,
  centered: true,
  hidden: true,
})
const emits = defineEmits<{
  (event: CropperEventName, ...args: any[]): void
}>()

const imageUrl = computed(() => {
  const { src } = props
  if (!src) return ''
  // 防止跨域缓存错误
  if (src.startsWith('data:')) return src
  const sep = src.includes('?') ? '&' : '?'
  return `${src}${sep}t=${new Date().getTime()}`
})

const cropperCanvasRef = useTemplateRef<CropperCanvas | null>('cropperCanvasRef')
const cropperImageRef = useTemplateRef<CropperImage | null>('cropperImageRef')
const cropperSelectionRef = useTemplateRef<CropperSelection | null>('cropperSelectionRef')

const initOptions = ref<CropperInitOptions>({})
let scaleX = 1
let scaleY = 1

onMounted(() => {
  const selectionEl = cropperSelectionRef.value!
  initOptions.value = {
    width: selectionEl.clientWidth,
    height: selectionEl.clientHeight,
  }
})

watch(
  () => props.aspectRatio,
  async (newVal) => {
    await nextTick()
    const selectionEl = cropperSelectionRef.value!
    if (!newVal) {
      const initValue = initOptions.value
      selectionEl.width = initValue.width!
      selectionEl.height = initValue.height!
    }
  }
)

const handleCropperEvent = (event: any, eventName: CropperEventName) => {
  emits(eventName as CropperEventName, event)
}

const handleCropper = (eventName: string, arg?: number | number[]) => {
  const imageEl = cropperImageRef.value
  const canvasEl = cropperCanvasRef.value
  const selectionEl = cropperSelectionRef.value!
  if (!imageEl || !canvasEl) {
    console.warn('Cropper elements not initialized yet.')
    return
  }

  try {
    switch (eventName) {
      case 'scaleX':
        scaleX = scaleX === -1 ? 1 : -1
        // $scale 是 image 的方法
        imageEl.$scale(scaleX, scaleY)
        break

      case 'scaleY':
        scaleY = scaleY === -1 ? 1 : -1
        imageEl.$scale(scaleX, scaleY)
        break

      case 'rotate':
        if (typeof arg === 'number') {
          imageEl.$rotate(arg)
        }
        break

      case 'zoom':
        if (typeof arg === 'number') {
          // $zoom 通常是 canvas 的方法 (缩放画布视图)
          imageEl.$zoom(arg)
        }
        break

      case 'reset':
        scaleX = 1
        scaleY = 1

        if (imageEl.$rotate) imageEl.$rotate(0)
        if (imageEl.$scale) imageEl.$scale(1, 1)
        if (imageEl.$center) imageEl.$center('contain')

        selectionEl && selectionEl.$reset()
        selectionEl.width = initOptions.value.width!
        selectionEl.height = initOptions.value.height!
        break

      default:
        console.warn(`Unknown cropper event: ${eventName}`)
    }
  } catch (error) {
    console.error('Cropper operation failed:', error)
  }
}

// 获取裁剪后的 Blob 数据
const getCropBlob = async (callback: (blob: Blob | null) => void) => {
  if (!cropperSelectionRef.value) return
  const canvas = await cropperSelectionRef.value.$toCanvas()
  canvas.toBlob((blob) => callback(blob), 'image/jpeg', props.compress)
}

// 获取裁剪后的 File 数据
const getCropFile = async (
  callback: (file: File | null) => void,
  fileName = 'fileName.jpg',
  type = 'image/jpeg'
) => {
  if (!isFunc(callback)) {
    throw new Error('first parameter: callback must be a function')
  }
  if (!cropperSelectionRef.value) return

  const canvas = await cropperSelectionRef.value.$toCanvas()
  canvas.toBlob(
    (blob) => {
      if (!blob) {
        callback(null)
        return
      }
      const file = new File([blob], fileName, { type })
      callback(file)
    },
    type,
    props.compress
  )
}

// 获取裁剪后的 DataURL 数据
const getCropData = async (callback: (data: string) => void, type = 'image/jpeg') => {
  if (!isFunc(callback)) {
    throw new Error('first parameter: callback must be a function')
  }
  if (!cropperSelectionRef.value) return

  const canvas = await cropperSelectionRef.value.$toCanvas({
    width: cropperSelectionRef.value.width,
    height: cropperSelectionRef.value.height,
  })

  callback(canvas.toDataURL(type, props.compress))
}

defineExpose<CropperExpose>({
  cropperCanvas: cropperCanvasRef,
  cropperImage: cropperImageRef,
  cropperSelection: cropperSelectionRef,
  handleCropper,
  getCropBlob,
  getCropFile,
  getCropData,
})
</script>

<style scoped lang="scss">
.cropper {
  &-wrapper {
    display: flex;
    gap: 20px;
    width: 100%;
    height: 500px;
  }
  &-main {
    flex: 1;
    position: relative;
    overflow: hidden;
  }
  &-canvas {
    width: 100%;
    height: 100%;
  }

  &-preview {
    &__container {
      width: 200px;
      display: flex;
      flex-direction: column;
      h4 {
        margin: 0 0 10px 0;
        text-align: center;
      }
    }
    &__box {
      // width: 100%;
      height: fit-content;
      padding: calc(var(--app-spacing-small) * 2);
      border: 1px solid var(--el-border-color);
      overflow: hidden;
      border-radius: var(--el-border-radius-base);
    }
    &__viewer {
      display: block;
      width: 100%;
      height: 100%;
    }
  }
}
</style>
