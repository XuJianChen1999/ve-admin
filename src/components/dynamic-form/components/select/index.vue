<!--
 * @Author: Xujianchen
 * @Date: 2026-02-09 08:44:23
 * @LastEditTime: 2026-02-27 14:29:39
 * @LastEditors: Xujianchen
 * @Description: 下拉选择器
-->
<template>
  <el-select
    :ref="changeRef"
    v-bind="$attrs"
    v-model="modelValue"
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
      :key="item?.value"
      :label="item?.label"
      :value="item?.value"
      :disabled="item?.disabled"
    >
      <component :is="item.render" v-if="typeof item.render === 'function'" />
      <span v-else>{{ item.label }}</span>
    </el-option>
    <template v-for="(_, name) in $slots" #[name]="slotData">
      <slot :name="name" v-bind="slotData"></slot>
    </template>
  </el-select>
</template>

<script setup lang="ts">
import type { ComponentInstance } from 'vue'
import type { SelectInstance } from 'element-plus'
import type { SelectModelValue, SelectProps, SelectEmits, PopupScrollType } from './types'

const modelValue = defineModel<SelectModelValue>({ default: undefined })
defineProps<SelectProps>()
const emits = defineEmits<SelectEmits>()

const instance = getCurrentInstance()

const handleChange = (value: SelectModelValue) => {
  modelValue.value = value
  emits('change', value)
}

const changeRef = (exposed: SelectInstance) => {
  instance!.exposed = exposed
}

defineExpose({} as ComponentInstance<SelectInstance>)
</script>
