<!--
 * @Author: Xujianchen
 * @Date: 2026-02-09 10:34:12
 * @LastEditTime: 2026-02-09 10:47:30
 * @LastEditors: Xujianchen
 * @Description: 复选框组件
-->
<template>
  <el-checkbox-group v-bind="$attrs" v-model="modelValue" @change="handleChange">
    <component
      :is="resolveComponent(mode)"
      :key="String(item.value)"
      v-for="item in options"
      v-bind="item"
    />
  </el-checkbox-group>
</template>

<script setup lang="ts">
import { isString } from '@/utils/type'
import { lazyRenderElementPlus } from '../../render'

type CheckboxValue = string | number | boolean
type ComponentType = 'checkbox' | 'checkbox-button'

interface CheckboxOption {
  label?: string
  value?: CheckboxValue
  disabled?: boolean
  border?: boolean
  name?: string
  [key: string]: any
}

const modelValue = defineModel<CheckboxValue[]>({ default: () => [] })
const props = withDefaults(
  defineProps<{
    options: CheckboxOption[]
    mode?: ComponentType
  }>(),
  {
    mode: 'checkbox-button',
    options: () => [],
  }
)
const emits = defineEmits<{
  (e: 'change', value: CheckboxValue[]): void
}>()

const componentMap: Record<string, Component | string> = {
  checkbox: lazyRenderElementPlus('ElCheckbox'),
  'checkbox-button': lazyRenderElementPlus(
    'ElCheckboxButton',
    () => import('element-plus/theme-chalk/el-checkbox-button.css')
  ),
}

const resolveComponent = (type: ComponentType) => {
  const component = componentMap[type]
  if (isString(component)) {
    return component
  }

  return markRaw(component!)
}

const handleChange = (value: CheckboxValue[]) => {
  modelValue.value = value
  emits('change', value)
}
</script>
