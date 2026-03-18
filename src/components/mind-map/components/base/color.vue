<!--
 * @Author: Xujianchen
 * @Date: 2026-03-09 16:12:05
 * @LastEditTime: 2026-03-19 05:51:40
 * @LastEditors: Xujianchen
 * @Description: 颜色选择器
-->
<template>
  <el-popover v-bind="popoverAttrs">
    <template #reference>
      <slot name="reference">
        <div
          class="color-block"
          :style="{
            backgroundColor: modelValue,
            width: blockWidth ?? '100%',
            color: isWhiteOrTransparent(modelValue)
              ? 'var(--el-text-color-placeholder)'
              : 'var(--app-bg-white)',
            border: `1px solid ${isWhiteOrTransparent(modelValue) ? 'var(--el-border-color)' : modelValue}`,
          }"
        >
          {{ modelValue || '无' }}
        </div>
      </slot>
    </template>
    <el-color-picker-panel
      v-model="modelValue"
      :predefine="predefine ?? colorList"
      @change="handleChange"
    />
  </el-popover>
</template>

<script setup lang="ts">
import type { CSSProperties } from 'vue'
import type { Placement } from 'element-plus/es/components/popper'
import { colorList } from '@/components/mind-map/config/sidebar'

const modelValue = defineModel<string>({ default: '' })

defineOptions({
  inheritAttrs: false,
})
const props = withDefaults(
  defineProps<{
    size?: number
    label?: string
    blockWidth?: string
    placement?: Placement
    predefine?: string[]
    popperStyle?: CSSProperties
  }>(),
  {}
)
const emits = defineEmits<{
  (e: 'change', value: string): void
}>()

const attrs = useAttrs()

const popoverAttrs = computed(() => {
  const { placement, popperStyle } = props
  return {
    ...attrs,
    placement: placement ?? 'left-start',
    popperStyle: popperStyle ?? { width: 'auto' },
  }
})

const isWhiteOrTransparent = (color?: string) => {
  if (!color) return true // 无颜色时视为透明/空
  const c = color.toLowerCase().trim()
  return (
    c === 'transparent' ||
    c === '#fff' ||
    c === '#ffffff' ||
    c === 'white' ||
    c === 'rgb(255, 255, 255)' ||
    c === 'rgba(255, 255, 255, 1)'
  )
}

const handleChange = (val: string) => {
  modelValue.value = val
  emits('change', val)
}
</script>

<style scoped lang="scss">
.label {
  white-space: nowrap;
  font-size: 12px;
  color: var(--el-text-color-regular);
}
.color-block {
  height: 30px;
  line-height: 30px;
  text-indent: calc((30px / 4) + 1px);
  border-radius: var(--el-border-radius-base);
  color: var(--el-text-color-placeholder);
  font-size: 12px;
  cursor: pointer;
  border: 1px solid var(--el-border-color);
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
}
</style>
