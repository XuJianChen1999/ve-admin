<!--
 * @Author: Xujianchen
 * @Date: 2026-02-02 18:20:21
 * @LastEditTime: 2026-04-01 22:05:02
 * @LastEditors: Xujianchen
 * @Description: 图片滑动验证
-->
<template>
  <div class="slide-verify" :style="containerStyle">
    <div class="slide-verify__img-area" :style="imgAreaStyle">
      <img
        ref="checkImgRef"
        :src="imgUrl"
        class="slide-verify__main-img"
        @load="onImageLoaded"
        alt="verify"
      />

      <div
        v-show="showBar"
        ref="moveBarRef"
        class="slide-verify__move-bar"
        :class="{ 'is-ok': isOk, 'is-keeping': isKeep }"
        :style="moveBarStyle"
      />

      <div ref="clipBarRef" class="slide-verify__clip-bar" :style="clipBarStyle"></div>

      <div v-if="showRefresh && !isPassing" class="slide-verify__refresh">
        <icon :name="refreshIcon" size="20" @click="refresh"></icon>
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
      <div class="slide-verify__progress" :class="{ 'is-ok': isOk }" :style="progressStyle">
        {{ isPassing ? successText : '' }}
      </div>

      <div class="slide-verify__text" :style="textStyle">
        {{ messageText }}
      </div>

      <div
        ref="handlerRef"
        class="slide-verify__handler"
        :class="{ 'is-ok': isOk }"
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

<script setup lang="ts" name="SlideVerifyImg">
import type { CSSProperties } from 'vue'
import type { SlideVerifyImgProps, SlideVerifyImgEmits } from '@/components/slide-verify/types'
import { addUnit } from '@/utils/style'
import { defaultImgProps } from '../default'
import { useSlideVerify } from '../useSlideVerify'

defineOptions({ name: 'SlideVerifyImg' })
const isPassing = defineModel<boolean>('isPassing', { default: false })
const props = withDefaults(defineProps<SlideVerifyImgProps>(), defaultImgProps)
const emits = defineEmits<SlideVerifyImgEmits>()

const {
  slideVerifyRef,
  checkImgRef,
  handlerRef,
  handlerStyle,
  slideVerifyStyle,
  progressStyle,
  textStyle,
  messageText,
} = useSlideVerify(props, isPassing)
const moveBarRef = useTemplateRef<HTMLElement | null>('moveBarRef')

const isMoving = ref<boolean>(false)
const isOk = ref<boolean>(false)
const isKeep = ref<boolean>(false)
const showBar = ref<boolean>(false)
const showErrorTip = ref<boolean>(false)
const startX = ref<number>(0)
const clipBarX = ref<number>(0)
const imgUrl = ref<string>(props?.imgSrc || '')
const moveBarStyle = ref<CSSProperties>({})
const clipBarStyle = ref<CSSProperties>({})

const containerStyle = computed<CSSProperties>(() => {
  const { width, textColor } = props
  return {
    width: addUnit(width),
    '--textColor': textColor,
    '--width': addUnit(Math.floor(width / 2)),
    '--progress-width': addUnit(-Math.floor(width / 2)),
  }
})
const imgAreaStyle = computed<CSSProperties>(() => ({
  width: addUnit(props.width),
  height: 'auto',
  position: 'relative',
  overflow: 'hidden',
  lineHeight: 0,
}))

const onImageLoaded = () => {
  const checkImgEl = checkImgRef.value
  if (!checkImgEl) return

  const { barWidth, barHeight, barRadius, width, imgSrc } = props
  const imgHeight = checkImgEl.height
  const halfWidth = Math.floor(width / 2)
  const refreshHeight = 25
  const tipHeight = 20
  // 生成随机缺口位置
  const x = halfWidth + Math.ceil(Math.random() * (halfWidth - barWidth))
  const y =
    refreshHeight + Math.floor(Math.random() * (imgHeight - barHeight - refreshHeight - tipHeight))

  clipBarX.value = x
  clipBarStyle.value = {
    width: addUnit(barWidth),
    height: addUnit(barHeight),
    top: addUnit(y),
    left: addUnit(x),
    borderRadius: addUnit(barRadius),
  }

  moveBarStyle.value = {
    backgroundImage: `url(${imgSrc})`,
    backgroundPosition: `-${addUnit(x)}px -${addUnit(y)}px`,
    backgroundSize: addUnit(width),
    width: addUnit(barWidth),
    height: addUnit(barHeight),
    top: addUnit(y),
    borderRadius: addUnit(barRadius),
  }
}

const dragStart = (e: MouseEvent | TouchEvent) => {
  if (isPassing.value) return

  isMoving.value = true
  startX.value = 'pageX' in e ? e.pageX : (e.touches[0]?.pageX ?? 0)
  showBar.value = true
  showErrorTip.value = false
  emits('move')
}

const dragMoving = (e: MouseEvent | TouchEvent) => {
  if (!isMoving.value || isPassing.value) return

  const pageX = 'pageX' in e ? e.pageX : (e.touches[0]?.pageX ?? 0)
  let moveX = pageX - startX.value

  if (moveX < 0) moveX = 0
  if (moveX > props.width - props.height) moveX = props.width - props.height

  // 更新 DOM 位置（为了性能，直接操作 style）
  if (handlerRef.value) handlerRef.value.style.left = addUnit(moveX)

  const progress = slideVerifyRef.value?.querySelector('.slide-verify__progress') as HTMLElement
  if (progress) progress.style.width = addUnit(moveX + props.height / 2)

  if (moveBarRef.value) moveBarRef.value.style.left = addUnit(moveX)
}

const dragFinish = (e: MouseEvent | TouchEvent) => {
  if (!isMoving.value || isPassing.value) return

  const pageX =
    'pageX' in e ? e.pageX : 'changedTouches' in e ? (e.changedTouches[0]?.pageX ?? 0) : 0
  const finalX = pageX - startX.value

  // 验证逻辑
  if (Math.abs(finalX - clipBarX.value) > props.diffWidth) {
    // 失败
    isOk.value = true
    setTimeout(() => {
      if (handlerRef.value) handlerRef.value.style.left = '0'
      const progress = slideVerifyRef.value?.querySelector('.slide-verify__progress') as HTMLElement
      if (progress) progress.style.width = '0'
      if (moveBarRef.value) moveBarRef.value.style.left = '0'
      isOk.value = false
    }, 500)
    showErrorTip.value = true
    emits('fail')
  } else {
    // 成功
    passVerify()
  }
  isMoving.value = false
}

const passVerify = () => {
  isPassing.value = true
  isKeep.value = true

  // 磁吸效果：自动对齐到正确位置
  if (handlerRef.value) handlerRef.value.style.left = addUnit(clipBarX.value)
  if (moveBarRef.value) moveBarRef.value.style.left = addUnit(clipBarX.value)

  setTimeout(() => {
    isKeep.value = false
    emits('success')
  }, 200)
}

const reset = () => {
  isOk.value = true
  showErrorTip.value = false
  showBar.value = false
  isPassing.value = false

  if (handlerRef.value) handlerRef.value.style.left = '0'
  const progress = slideVerifyRef.value?.querySelector('.slide-verify__progress') as HTMLElement
  if (progress) progress.style.width = '0'
  if (moveBarRef.value) moveBarRef.value.style.left = '0'

  setTimeout(() => {
    isOk.value = false
    onImageLoaded()
  }, 500)
}

const refresh = async (newUrl: string) => {
  if (!newUrl) {
    return console.warn('refresh: newUrl is required')
  }

  await reset()
  await nextTick()
  imgUrl.value = newUrl
}

watch(
  () => props.imgSrc,
  () => reset()
)

defineExpose({ reset, refresh })
</script>

<style lang="scss" scoped>
@use '../style.scss';

.slide-verify {
  position: relative;
  line-height: 0;
  user-select: none;
  &__img-area {
    position: relative;
    overflow: hidden;
  }

  &__main-img {
    width: 100%;
    height: auto;
  }

  &__move-bar {
    position: absolute;
    z-index: 100;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.5);

    &.is-ok {
      left: 0 !important;
      transition: left 0.5s;
    }
    &.is-keeping {
      transition: left 0.2s;
    }
  }

  &__clip-bar {
    position: absolute;
    background: rgba(255, 255, 255, 0.8);
    box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.3);
  }
}
</style>
