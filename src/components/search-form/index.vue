<template>
  <el-form :ref="changeRef" :model="modelValue" v-bind="formAttrs">
    <el-row :gutter="gutter">
      <slot />
    </el-row>
  </el-form>
</template>

<script setup lang="ts">
import type { ComponentInstance } from 'vue'
import type { FormInstance } from 'element-plus'

defineOptions({ inheritAttrs: false })
const modelValue = defineModel<Record<string, any>>({
  default: () => ({}),
})
const props = withDefaults(
  defineProps<{
    gutter?: number // 间隔
    column?: number // 一行展示多少个
  }>(),
  {
    gutter: 20,
    column: 3,
  }
)

const attrs = useAttrs()
const instance = getCurrentInstance()

const lg = computed(() => Math.floor(24 / props.column))
const formAttrs = computed(() => ({
  labelWidth: attrs.labelWidth || '80px',
  labelPosition: attrs.labelPosition || 'left',
  ...attrs,
}))

const changeRef = (exposed: FormInstance) => {
  instance!.exposed = exposed
}

provide('SEARCH_FORM_LAYOUT', { lg: lg.value })

defineExpose({} as ComponentInstance<FormInstance>)
</script>
