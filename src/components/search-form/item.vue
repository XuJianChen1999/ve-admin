<template>
  <el-col :lg="mergedLg" v-bind="colAttrs">
    <el-form-item v-bind="formItemAttrs">
      <slot />
    </el-form-item>
  </el-col>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    lg?: number // 允许单个 item 覆盖全局的 lg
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
