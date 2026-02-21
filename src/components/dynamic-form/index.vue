<!--
 * @Author: Xujianchen
 * @Date: 2026-02-05 14:56:50
 * @LastEditTime: 2026-02-21 11:34:22
 * @LastEditors: Xujianchen
 * @Description: 动态表单组件
-->
<template>
  <el-form
    :ref="(exposed: DynamicFormInstance) => useAutoExposed(instance, { ...exposed, getConfigItem })"
    :model="modelValue"
    v-bind="bindValue"
    :validate-on-rule-change="false"
  >
    <template v-for="item in items" :key="item.prop">
      <el-form-item
        :prop="item.prop"
        :label="item.label"
        :rules="item.rules"
        v-bind="item.formItemProps"
      >
        <component
          :is="getComponent(item)"
          v-model="modelValue[item.prop]"
          v-bind="item.props"
          v-on="item.on || {}"
        >
          <template v-for="slotConfig in item.slots" :key="slotConfig.name" #[slotConfig.name]>
            <RenderSlot :content="slotConfig.content" />
          </template>
        </component>
      </el-form-item>
    </template>
    <el-form-item v-if="!!slots.action">
      <slot name="action"></slot>
    </el-form-item>
    <slot name="append"></slot>
  </el-form>
</template>

<script setup lang="ts">
import type { FormItemRule } from 'element-plus'
import type { DynamicFormProps, DynamicFormInstance, FormConfig } from './types'
import { RenderSlot } from './render'
import { isString, isArray } from '@/utils/type'
import useAutoExposed from '@/hooks/useAutoExposed'

const modelValue = defineModel<Record<string, any>>({ default: {} })
const props = withDefaults(defineProps<DynamicFormProps>(), {
  configs: () => [],
  formOptions: () => ({
    labelWidth: '90px',
    labelPosition: 'left',
  }),
})

const attrs = useAttrs()
const slots = useSlots()

const items = computed<FormConfig[]>(() =>
  props?.configs?.filter((item: FormConfig) => item.show !== false)
)
const dynamicRules = computed(() => {
  const rulesMap: Record<string, FormItemRule[]> = {}
  items?.value?.forEach((item: FormConfig) => {
    const itemRules: FormItemRule[] = []
    if (item?.formItemProps?.required) {
      const isInput = ['input', 'textarea'].includes(item.component.toLowerCase())

      itemRules.push({
        required: true,
        message: `${item.label}是必填项`,
        trigger: isInput ? 'blur' : 'change',
      })
    }

    if (item.rules && isArray(item.rules)) {
      itemRules.push(...item.rules)
    }

    rulesMap[item.prop] = itemRules
  })

  return rulesMap
})
const bindValue = computed(() => ({ rules: dynamicRules.value, ...props.formOptions, ...attrs }))

const instance = getCurrentInstance()
const componentMap: Record<string, Component | string> = {
  input: resolveComponent('el-input'),
  switch: resolveComponent('ElSwitch'),
  rate: resolveComponent('ElRate'),
  'input-number': resolveComponent('ElInputNumber'),
  'time-picker': resolveComponent('ElTimePicker'),
  'date-picker': resolveComponent('ElDatePicker'),
  select: defineAsyncComponent(() => import('./components/select/index.vue')),
  radio: defineAsyncComponent(() => import('./components/radio/index.vue')),
  checkbox: defineAsyncComponent(() => import('./components/checkbox/index.vue')),
}

const getComponent = (item: FormConfig) => {
  const component = componentMap[item.component]
  if (isString(component)) {
    return component
  }

  if (item.component === 'input' && item.props?.type === 'textarea') {
    item.props.rows = item.props?.rows || 4
  }

  return markRaw(component!)
}

const getConfigItem = (prop: string): { item?: FormConfig, index?: number } => {
  return {
    item: items.value.find((item) => item.prop === prop),
    index: items.value.findIndex((item) => item.prop === prop)
  }
}
</script>

<style scoped>
:deep(.el-date-editor) {
  width: 100%;
}
</style>
