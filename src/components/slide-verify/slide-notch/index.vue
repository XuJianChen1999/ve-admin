<!--
 * @Author: Xujianchen
 * @Date: 2026-02-03 08:20:21
 * @LastEditTime: 2026-04-01 22:05:35
 * @LastEditors: Xujianchen
 * @Description: 图片滑动验证（缺口式）
-->
<template>
  <div class="slide-verify">
    <div class="slide-verify__img-container" :style="dragVerifyImgStyle">
      <img
        ref="checkImgRef"
        crossOrigin="anonymous"
        class="slide-verify__img"
        alt="verify"
        :src="imgSrc"
        @load="onImgLoad"
      />
      <canvas ref="mainCanvasRef" class="slide-verify__main-canvas" />
      <canvas
        ref="moveCanvasRef"
        :class="['slide-verify__move-canvas', { 'is-ok': isOk, 'is-keep': isKeep }]"
      />

      <div v-if="showRefresh && !isPassing" class="slide-verify__refresh">
        <icon :name="refreshIcon" @click="refresh"></icon>
      </div>

      <div v-if="showTips && isPassing" class="slide-verify__tips slide-verify__tips--success">
        {{ successTip }}
      </div>
      <div
        v-if="showTips && !isPassing && showErrorTip"
        class="slide-verify__tips slide-verify__tips--danger"
      >
        {{ failTip }}
      </div>
    </div>

    <div
      ref="slideVerifyRef"
      class="slide-verify__slider"
      :style="slideVerifyStyle"
      @mousemove="dragMoving"
      @mouseup="dragFinish"
      @mouseleave="dragFinish"
      @touchmove="dragMoving"
      @touchend="dragFinish"
    >
      <div
        ref="progressRef"
        :class="['slide-verify__progress', { 'is-ok': isOk }]"
        :style="progressStyle"
      >
        {{ successMessage }}
      </div>

      <div ref="messageRef" class="slide-verify__text" :style="textStyle">
        {{ messageText }}
      </div>

      <div
        ref="handlerRef"
        :class="['slide-verify__handler', { 'is-ok': isOk }]"
        :style="handlerStyle"
        @mousedown="dragStart"
        @touchstart="dragStart"
      >
        <icon
          :name="isPassing ? successIcon : handlerIcon"
          :color="isPassing ? completedBg : textColor"
          :icon-type="isPassing ? successIconType : handlerIconType"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts" name="SlideVerifyNotch">
import type { CSSProperties } from 'vue'
import type { SlideVerifyImgProps, SlideVerifyImgEmits } from '@/components/slide-verify/types'
import { addUnit } from '@/utils/style'
import { defaultNotchProps } from '../default'
import { useSlideVerify } from '../useSlideVerify'

defineOptions({ name: 'SlideVerifyNotch' })
const isPassing = defineModel<boolean>('isPassing', { default: false })
const props = withDefaults(defineProps<SlideVerifyImgProps>(), defaultNotchProps)
const emit = defineEmits<SlideVerifyImgEmits>()

const {
  progressRef,
  checkImgRef,
  messageRef,
  handlerRef,
  handlerStyle,
  slideVerifyStyle,
  progressStyle,
  textStyle,
  messageText,
  successMessage,
} = useSlideVerify(props, isPassing)
const mainCanvasRef = useTemplateRef<HTMLCanvasElement | null>('mainCanvasRef')
const moveCanvasRef = useTemplateRef<HTMLCanvasElement | null>('moveCanvasRef')

const isMoving = ref<boolean>(false)
const isOk = ref<boolean>(false)
const isKeep = ref<boolean>(false)
const showErrorTip = ref<boolean>(false)
const startX = ref<number>(0)
const clipBarX = ref<number>(0)

// const successMessage = computed(() => (isPassing.value ? props.successText : ''))
const dragVerifyImgStyle = computed<CSSProperties>(() => ({
  width: addUnit(props.width),
  position: 'relative',
  overflow: 'hidden',
}))

const draw = (ctx: CanvasRenderingContext2D, x: number, y: number, operation: 'fill' | 'clip') => {
  const left = props.barWidth
  const right = props.barRadius
  const PI = Math.PI
  ctx.beginPath()
  ctx.moveTo(x, y)
  ctx.arc(x + left / 2, y - right + 2, right, 0.72 * PI, 2.26 * PI)
  ctx.lineTo(x + left, y)
  ctx.arc(x + left + right - 2, y + left / 2, right, 1.21 * PI, 2.78 * PI)
  ctx.lineTo(x + left, y + left)
  ctx.lineTo(x, y + left)
  ctx.arc(x + right - 2, y + left / 2, right + 0.4, 2.76 * PI, 1.24 * PI, true)
  ctx.lineTo(x, y)
  ctx.lineWidth = 2
  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)'
  ctx.stroke()
  ctx[operation]()
  ctx.globalCompositeOperation = 'destination-over'
}

const onImgLoad = () => {
  const checkImgEl = checkImgRef.value
  if (!checkImgEl || !mainCanvasRef.value || !moveCanvasRef.value) return

  const { width, barWidth, barRadius } = props
  const imgHeight = checkImgEl.height
  const imgWidth = checkImgEl.width
  const halfWidth = Math.floor(width / 2)
  const refreshHeight = 25
  const tipHeight = 20

  const x = halfWidth + Math.ceil(Math.random() * (halfWidth - barWidth - barRadius - 5))
  const y =
    refreshHeight + Math.floor(Math.random() * (imgHeight - barWidth - refreshHeight - tipHeight))

  clipBarX.value = x

  // Main Canvas
  mainCanvasRef.value.width = imgWidth
  mainCanvasRef.value.height = imgHeight
  const canvasCtx = mainCanvasRef.value.getContext('2d')
  if (canvasCtx) draw(canvasCtx, x, y, 'fill')

  // Move Canvas
  const L = barWidth + barRadius * 2 + 3
  moveCanvasRef.value.width = imgWidth
  moveCanvasRef.value.height = imgHeight
  const moveCtx = moveCanvasRef.value.getContext('2d')
  if (moveCtx) {
    moveCtx.clearRect(0, 0, imgWidth, imgHeight)
    draw(moveCtx, x, y, 'clip')
    moveCtx.drawImage(checkImgRef.value, 0, 0, imgWidth, imgHeight)
    const actualY = y - barRadius * 2 - 1
    const ImageData = moveCtx.getImageData(x, actualY, L, L)
    moveCanvasRef.value.width = L
    moveCtx.putImageData(ImageData, 0, actualY)
  }
}

const dragStart = (e: MouseEvent | TouchEvent) => {
  if (!isPassing.value) {
    isMoving.value = true
    startX.value = e instanceof MouseEvent ? e.pageX : (e.touches[0]?.pageX ?? 0)
    showErrorTip.value = false
    emit('move')
  }
}

const dragMoving = (e: MouseEvent | TouchEvent) => {
  if (isMoving.value && !isPassing.value) {
    const pageX = e instanceof MouseEvent ? e.pageX : (e.touches[0]?.pageX ?? 0)
    const _x = pageX - startX.value
    const { width, height } = props
    if (_x >= 0 && _x <= width - height) {
      if (handlerRef.value) handlerRef.value.style.left = addUnit(_x)
      if (progressRef.value) progressRef.value.style.width = addUnit(_x + height / 2)
      if (moveCanvasRef.value) moveCanvasRef.value.style.left = addUnit(_x)
    }
  }
}

const dragFinish = (e: MouseEvent | TouchEvent) => {
  if (isMoving.value && !isPassing.value) {
    let pageX = 0
    if (e instanceof MouseEvent) {
      pageX = e.pageX
    } else {
      pageX = e.changedTouches[0]?.pageX ?? 0
    }
    const _x = pageX - startX.value

    if (Math.abs(_x - clipBarX.value) > props.diffWidth) {
      isOk.value = true
      setTimeout(() => {
        if (handlerRef.value) handlerRef.value.style.left = '0'
        if (progressRef.value) progressRef.value.style.width = '0'
        if (moveCanvasRef.value) moveCanvasRef.value.style.left = '0'
        isOk.value = false
      }, 500)
      emit('fail')
      showErrorTip.value = true
    } else {
      passVerify()
    }
    isMoving.value = false
  }
}

const passVerify = () => {
  isPassing.value = true
  isMoving.value = false

  if (messageRef.value) {
    messageRef.value.style.animation = 'slide-verify-pass 3s infinite'
  }

  isKeep.value = true
  setTimeout(() => {
    if (moveCanvasRef.value) moveCanvasRef.value.style.left = addUnit(clipBarX.value)
    setTimeout(() => {
      isKeep.value = false
      if (mainCanvasRef.value) mainCanvasRef.value.style.display = 'none'
      if (moveCanvasRef.value) moveCanvasRef.value.style.display = 'none'
    }, 200)
  }, 100)
  emit('success')
}

const refresh = () => {
  emit('refresh')
}

const reset = () => {
  isPassing.value = false
  isMoving.value = false
  isOk.value = false
  isKeep.value = false
  showErrorTip.value = false

  if (handlerRef.value) handlerRef.value.style.left = '0'
  if (progressRef.value) progressRef.value.style.width = '0'
  if (moveCanvasRef.value) {
    moveCanvasRef.value.style.left = '0px'
    moveCanvasRef.value.style.display = 'block'
  }
  if (mainCanvasRef.value) mainCanvasRef.value.style.display = 'block'
}

watch(
  () => props.imgSrc,
  () => reset()
)

defineExpose({ reset })
</script>

<style scoped lang="scss">
@use '../style.scss';

.slide-verify {
  position: relative;
  line-height: 0;
  &__img-container {
    position: relative;
    overflow: hidden;
  }
  &__img {
    width: 100%;
  }
  &__main-canvas {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
  }
  &__move-canvas {
    position: absolute;
    top: 0;
    left: 0;
    &.is-ok {
      left: 0 !important;
      transition: left 0.5s;
    }
    &.is-keep {
      transition: left 0.2s;
    }
  }
  &__tips {
    height: 20px;
    line-height: 20px;
  }
}
</style>
