<!--
 * @Author: Xujianchen
 * @Date: 2026-02-09 08:44:23
 * @LastEditTime: 2026-02-10 16:28:20
 * @LastEditors: Xujianchen
 * @Description: 下拉选择器
-->
<template>
  <el-select
    :ref="(exposed: SelectInstance) => useAutoExposed(instance, exposed)"
    v-bind="$attrs"
    :model-value="modelValue"
    @change="handleChange"
    @visible-change="(value: boolean) => emits('visible-change', value)"
    @remove-tag="(value: any) => emits('remove-tag', value)"
    @clear="() => emits('clear')"
    @blur="() => emits('blur')"
    @focus="(value: FocusEvent) => emits('focus', value)"
    @popup-scroll="(value: PopupScrollType) => emits('popup-scroll', value)"
  >
    <el-option
      v-for="item in options"
      :key="item.value"
      :label="item.label"
      :value="item.value"
      :disabled="item.disabled"
    />
    <template v-for="(_, name) in $slots" #[name]="slotData">
      <slot :name="name" v-bind="slotData"></slot>
    </template>
  </el-select>
</template>

<script setup lang="ts">
import type { SelectInstance } from 'element-plus'
import type { SelectModelValue, SelectProps, SelectEmits, PopupScrollType } from './types'
import useAutoExposed from '@/hooks/useAutoExposed'

const modelValue = defineModel<SelectModelValue>({ default: undefined })
defineProps<SelectProps>()
const emits = defineEmits<SelectEmits>()

const instance = getCurrentInstance()

const handleChange = (value: SelectModelValue) => {
  modelValue.value = value
  emits('change', value)
}
</script>
