<template>
  <div class="slide-verify">
    <div class="slide-verify__img-container" :style="dragVerifyImgStyle">
      <img
        ref="checkImgRef"
        :src="imgSrc"
        :class="['slide-verify__check-img', { 'is-origin': isOk }]"
        :style="imgStyle"
        @load="onImgLoad"
      />
    </div>
    <div class="slide-verify__tips" :style="tipsStyle">
      <div v-if="showTips && isPassing" class="slide-verify__tips--success">
        {{ successTip }}
      </div>
      <div v-if="showTips && !isPassing && showErrorTip" class="slide-verify__tips--danger">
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
        :style="handlerStyle"
        :class="['slide-verify__handler', { 'is-ok': isOk }]"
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

<script setup lang="ts" name="SlideVerifyRotate">
import type { CSSProperties } from 'vue'
import type { SlideVerifyImgProps, SlideVerifyImgEmits } from '@/components/slide-verify/types'
import { addUnit } from '@/utils/style'
import { defaultRotateProps } from '../default'
import { useSlideVerify } from '../useSlideVerify'

interface SlideVerifyRotateProps extends SlideVerifyImgProps {
  diffDegree?: number
  minDegree?: number
  maxDegree?: number
}

defineOptions({ name: 'SlideVerifyRotate' })
const isPassing = defineModel<boolean>('isPassing', { default: false })
const props = withDefaults(defineProps<SlideVerifyRotateProps>(), defaultRotateProps)
const emits = defineEmits<SlideVerifyImgEmits>()

const {
  progressRef,
  messageRef,
  handlerRef,
  handlerStyle,
  slideVerifyStyle,
  progressStyle,
  textStyle,
  messageText,
  successMessage,
} = useSlideVerify(props, isPassing)

const isMoving = ref<boolean>(false)
const isOk = ref<boolean>(false)
const showErrorTip = ref<boolean>(false)
const startX = ref<number>(0)
const ranRotate = ref<number>(0)
const cRotate = ref<number>(0)
const imgStyle = ref<CSSProperties>({})

const factor = computed(() => {
  const { minDegree, maxDegree } = props
  if (minDegree === maxDegree) {
    return Math.floor(1 + Math.random() * 6) / 10 + 1
  }
  return 1
})
const dragVerifyImgStyle = computed<CSSProperties>(() => {
  const { width } = props
  return {
    width: addUnit(width),
    height: addUnit(width),
    position: 'relative',
    overflow: 'hidden',
    borderRadius: '50%',
  }
})
const tipsStyle = computed<CSSProperties>(() => {
  const { height, width } = props
  return {
    height: addUnit(height),
    width: addUnit(width),
  }
})

const onImgLoad = () => {
  const { minDegree, maxDegree } = props
  const random = minDegree + Math.random() * (maxDegree - minDegree)
  ranRotate.value = Math.floor(random)
  imgStyle.value = {
    transform: `rotateZ(${ranRotate.value}deg)`,
  }
}

const dragStart = (e: MouseEvent | TouchEvent) => {
  if (!isPassing.value) {
    isMoving.value = true
    startX.value = e instanceof MouseEvent ? e.pageX : (e.touches[0]?.pageX ?? 0)
    showErrorTip.value = false
    emits('move')
  }
}

const dragMoving = (e: MouseEvent | TouchEvent) => {
  if (isMoving.value && !isPassing.value) {
    const pageX = e instanceof MouseEvent ? e.pageX : (e.touches[0]?.pageX ?? 0)
    const _x = pageX - startX.value

    // 限制滑动范围
    if (_x >= 0 && _x <= props.width - props.height) {
      const { height, width, maxDegree } = props
      if (handlerRef.value) handlerRef.value.style.left = addUnit(_x)
      if (progressRef.value) progressRef.value.style.width = addUnit(_x + height / 2)

      // 计算当前旋转角度
      const currentRotate = Math.ceil((_x / (width - height)) * maxDegree * factor.value)
      cRotate.value = currentRotate
      imgStyle.value = {
        transform: `rotateZ(${ranRotate.value - currentRotate}deg)`,
      }
    }
  }
}

const dragFinish = () => {
  if (isMoving.value && !isPassing.value) {
    if (Math.abs(ranRotate.value - cRotate.value) > props.diffDegree) {
      // 验证失败
      isOk.value = true
      imgStyle.value = {
        transform: `rotateZ(${ranRotate.value}deg)`,
      }
      setTimeout(() => {
        if (handlerRef.value) handlerRef.value.style.left = '0'
        if (progressRef.value) progressRef.value.style.width = '0'
        isOk.value = false
      }, 500)
      showErrorTip.value = true
      emits('fail')
    } else {
      // 验证通过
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
  emits('success')
}

const reset = () => {
  isPassing.value = false
  isMoving.value = false
  isOk.value = false
  showErrorTip.value = false
  cRotate.value = 0

  if (handlerRef.value) handlerRef.value.style.left = '0'
  if (progressRef.value) progressRef.value.style.width = '0'
  onImgLoad()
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

  &__img-container {
    position: relative;
    overflow: hidden;
    margin-bottom: 10px;
  }

  &__check-img {
    width: 100%;
    border-radius: 50%;
    display: block;
    &.is-origin {
      transition: transform 0.5s;
    }
  }

  &__tips {
    bottom: 25px;
    height: 20px;
    line-height: 20px;
  }
}
</style>
