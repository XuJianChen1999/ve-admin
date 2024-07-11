<!--
 * @Author: Xujianchen
 * @Date: 2024-07-11 15:03:17
 * @LastEditors: Xujianchen
 * @LastEditTime: 2024-07-11 15:56:10
 * @Description: 分段控制器
-->
<template>
  <div :class="{ segmented: true, 'segmented-block': block }">
    <div class="segmented-group">
      <div
        class="segmented-item-selected"
        :style="{
          width: `${width}px`,
          transform: `translateX(${translateX}px)`,
          display: initStatus ? 'block' : 'none',
        }"
      />
      <template v-for="(item, index) in options" :key="index">
        <label
          :ref="`labelRef${index}`"
          :class="['segmented-item', (disabled || item?.disabled) && 'segmented-item-disabled']"
          :style="{
            'background-color': mouseActive === index ? segmentedItembg : '',
            color: disabled
              ? null
              : !item.disabled && (modelValue === index || mouseActive === index)
                ? isDark
                  ? 'rgba(255, 255, 255, 0.85)'
                  : 'rgba(0,0,0,.88)'
                : '',
          }"
          @mouseenter="(e) => handleMouseEnter({ item, index }, e)"
          @mouseleave="(e) => handleMouseLeave({ item, index }, e)"
          @click="(e) => handleChange({ item, index }, e)"
        >
          <input type="radio" name="segmented" />
          <div class="segmented-item-label">
            <span
              v-if="item.icon"
              class="segmented-item-icon"
              :style="{ 'margin-right': item.label ? '6px' : 0 }"
            >
              <icon :name="item.icon" />
            </span>
            <span>{{ item.label }}</span>
          </div>
        </label>
      </template>
    </div>
  </div>
</template>

<script setup>
import { useResizeObserver } from '@vueuse/core'
import useConfigStore from '@/store/config'
import Icon from '@/components/icon'

const modelValue = defineModel({ type: Number, default: 0 })
const props = defineProps({
  options: {
    type: Array,
    default: () => [],
  },
  /** 是否跟随父元素宽度 */
  block: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  /** 当内容发生变化时，设置 `resize` 可使其自适应容器位置 */
  resize: {
    type: Boolean,
    default: false,
  },
})
const emit = defineEmits(['change'])

const configStore = useConfigStore()

const isDark = computed(() => configStore.isDark)

const width = ref(0)
const translateX = ref(0)
const mouseActive = ref(-1)
const initStatus = ref(false)
const segmentedItembg = ref('')
const instance = getCurrentInstance()

function handleChange({ item, index }, event) {
  if (props.disabled || item.disabled) return
  event.preventDefault()
  modelValue.value = index
  segmentedItembg.value = ''
  emit('change', { index, item })
}

function handleMouseEnter({ item, index }, event) {
  if (props.disabled) return
  event.preventDefault()
  mouseActive.value = index
  if (item.disabled || modelValue.value === index) {
    segmentedItembg.value = ''
  } else {
    segmentedItembg.value = isDark.value ? '#1f1f1f' : 'rgba(0, 0, 0, 0.06)'
  }
}

function handleMouseLeave(_, event) {
  if (props.disabled) return
  event.preventDefault()
  mouseActive.value = -1
}

async function handleInit(index = modelValue.value) {
  await nextTick()
  const curLabelRef = instance?.proxy?.$refs[`labelRef${index}`]
  if (!curLabelRef && !curLabelRef.length) return
  width.value = curLabelRef[0].clientWidth
  translateX.value = curLabelRef[0].offsetLeft
  initStatus.value = true
}

function handleResizeInit() {
  const el = document.querySelector('.segmented')
  useResizeObserver(el, async () => {
    await nextTick()
    handleInit(modelValue.value)
  })
}

;(props.block || props.resize) && handleResizeInit()

watch(
  () => modelValue.value,
  async (newVal) => {
    await nextTick()
    handleInit(newVal)
  },
  {
    immediate: true,
  },
)
</script>

<style scoped>
@import './index.css';
</style>
