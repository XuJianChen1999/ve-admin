<template>
  <el-col :lg="mergedLg" v-bind="colAttrs">
    <el-form-item v-bind="formItemAttrs">
      <template #label>
        <slot v-if="$slots.label" name="label"></slot>
        <component v-else-if="isFunc(label)" :is="label" />
        <span v-else>{{ label }}</span>
      </template>
      <slot v-bind="attrs" />
    </el-form-item>
  </el-col>
</template>

<script setup lang="ts">
import { isFunc } from '@/utils/type'

defineOptions({
  inheritAttrs: false,
})
const props = withDefaults(
  defineProps<{
    lg?: number // 允许单个 item 覆盖全局的 lg
    label?: string | ((...args: any[]) => any)
  }>(),
  {
    lg: 0,
  }
)

const layout = inject<{ lg: number }>('SEARCH_FORM_LAYOUT')
const attrs = useAttrs()

const mergedLg = computed(() => {
  const { lg } = props
  if (lg > 0) return lg

  return layout ? layout.lg : 8
})
const formItemAttrs = computed(() => {
  const { label, prop, rules, required, labelPosition, labelWidth, size } = attrs
  return { label, prop, rules, required, labelPosition, labelWidth, size }
})
const colAttrs = computed(() => {
  const { offset, push, pull, tag } = attrs
  return { offset, push, pull, tag }
})
</script>
