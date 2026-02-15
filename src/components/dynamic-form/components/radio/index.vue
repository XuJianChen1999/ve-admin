<template>
  <el-radio-group v-bind="attrs" v-model="modelValue" @change="handleChange">
    <component
      :is="componentName"
      :key="String(item.value)"
      v-for="item in options"
      v-bind="item"
    />
  </el-radio-group>
</template>

<script setup lang="ts">
import { ElRadio, ElRadioButton } from 'element-plus'

type RadioValue = string | number | boolean

interface RadioOption {
  label?: string
  value?: RadioValue
  disabled?: boolean
  border?: boolean
  name?: string
  [key: string]: any
}

const modelValue = defineModel<RadioValue>({ default: null })
const props = withDefaults(
  defineProps<{
    options: RadioOption[]
    mode?: 'radio' | 'radio-button'
  }>(),
  {
    mode: 'radio-button',
    options: () => [],
  }
)
const emits = defineEmits<{
  (e: 'change', value: RadioValue): void
}>()

const attrs = useAttrs()

const componentName = computed(() => (props.mode === 'radio-button' ? ElRadioButton : ElRadio))

const handleChange = (value: RadioValue) => {
  modelValue.value = value
  emits('change', value)
}
</script>
