<!--
 * @Author: Xujianchen
 * @Date: 2026-01-28 08:20:21
 * @LastEditTime: 2026-02-03 15:49:22
 * @LastEditors: Xujianchen
 * @Description: 普通滑块验证
-->
<template>
  <div
    ref="slideVerifyRef"
    class="slide-verify"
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
    />

    <div ref="messageRef" class="slide-verify__text" :style="textStyle">
      <slot name="textBefore" v-if="$slots.textBefore"></slot>
      {{ messageText }}
      <slot name="textAfter" v-if="$slots.textAfter"></slot>
    </div>

    <div
      ref="handlerRef"
      :class="['slide-verify__handler slide-verify__handler-bg flex', { 'is-ok': isOk }]"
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
</template>

<script setup lang="ts" name="SlideVerify">
import type { CSSProperties } from 'vue'
import { addUnit } from '@/utils/style'
import { defaultProps } from '../default'
import type { SlideVerifyProps, SlideVerifyEmits } from '../types'
import useSlideVerify from '../useSlideVerify'

defineOptions({ name: 'SlideVerify' })
const isPassing = defineModel<boolean>('isPassing', { default: false })
const props = withDefaults(defineProps<SlideVerifyProps>(), defaultProps)
const emits = defineEmits<SlideVerifyEmits>()

const {
  progressRef,
  messageRef,
  handlerRef,
  handlerStyle,
  slideVerifyStyle,
  progressStyle,
  textStyle,
  messageText,
} = useSlideVerify(props, isPassing)

const isMoving = ref<boolean>(false)
const isOk = ref<boolean>(false)
const startX = ref<number>(0)

const dragStart = (e: MouseEvent | TouchEvent) => {
  if (!isPassing.value) {
    isMoving.value = true
    startX.value = e instanceof MouseEvent ? e.pageX : e.touches[0]!.pageX
  }
  emits('move')
}

const dragMoving = (e: MouseEvent | TouchEvent) => {
  if (isMoving.value && !isPassing.value) {
    const pageX = e instanceof MouseEvent ? e.pageX : e.touches[0]!.pageX
    const _x = pageX - startX.value
    const handler = handlerRef.value
    const progress = progressRef.value
    const { width, height } = props

    if (handler && progress) {
      if (_x > 0 && _x <= width - height) {
        handler.style.left = addUnit(_x)
        progress.style.width = addUnit(_x + height / 2)
      } else if (_x > width - height) {
        handler.style.left = addUnit(width - height)
        progress.style.width = addUnit(width - height / 2)
        passVerify()
      }
    }
  }
}

const dragFinish = (e: MouseEvent | TouchEvent) => {
  if (isMoving.value && !isPassing.value) {
    let pageX = 0
    if (e instanceof MouseEvent) {
      pageX = e.pageX
    } else {
      pageX = e.changedTouches[0]!.pageX
    }

    const _x = pageX - startX.value
    const { width, height } = props
    if (_x < width - height) {
      isOk.value = true
      setTimeout(() => {
        if (handlerRef.value) handlerRef.value.style.left = '0'
        if (progressRef.value) progressRef.value.style.width = '0'
        isOk.value = false
      }, 500)
      emits('fail')
    } else {
      const handler = handlerRef.value
      const progress = progressRef.value
      if (handler && progress) {
        handler.style.left = addUnit(width - height)
        progress.style.width = addUnit(width - height / 2)
        passVerify()
      }
    }
    isMoving.value = false
  }
}

const passVerify = () => {
  isPassing.value = true
  isMoving.value = false

  if (progressRef.value) {
    progressRef.value.style.background = props.completedBg
  }

  if (messageRef.value) {
    const msgStyle = messageRef.value.style
    msgStyle.setProperty('-webkit-text-fill-color', 'unset')
    msgStyle.animation = 'slide-verify-pass 3s infinite'
    msgStyle.color = 'var(--app-bg-white)'
  }
  emits('success')
}

const reset = () => {
  isMoving.value = false
  startX.value = 0
  isOk.value = false
  isPassing.value = false
  const { progressBg } = props

  if (handlerRef.value && progressRef.value && messageRef.value) {
    handlerRef.value.style.left = '0'
    progressRef.value.style.width = '0'
    progressRef.value.style.background = progressBg

    const msgStyle = messageRef.value.style
    msgStyle.removeProperty('-webkit-text-fill-color')
    msgStyle.removeProperty('animation')
    msgStyle.removeProperty('color')
  }
}

defineExpose({ reset })
</script>

<style scoped lang="scss">
@use '../style.scss';

.slide-verify {
  position: relative;
  z-index: 0;
  background-color: #e8e8e8;
  text-align: center;
  overflow: hidden;
  border: 1px solid var(--el-border-color);
}
</style>
