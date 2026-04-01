<!--
 * @Author: Xujianchen
 * @Date: 2026-02-05 14:56:50
 * @LastEditTime: 2026-02-28 18:23:37
 * @LastEditors: Xujianchen
 * @Description: 动态表单组件
-->
<template>
  <el-form :ref="changeRef" :model="formData" v-bind="bindValue" :validate-on-rule-change="false">
    <template v-for="item in items" :key="item.prop">
      <el-form-item
        :prop="item.prop"
        :label="item.label"
        :rules="item.rules"
        v-bind="item.formItemProps"
      >
        <template #label v-if="item.renderLabel">
          <component :is="item.renderLabel(item)" />
        </template>
        <component v-if="item.render" :is="RenderCustomComponent(formData, item)" />
        <component
          v-else
          :ref="(el: any) => setComponentRef(el, item.component!)"
          :is="getComponent(item)"
          :model-value="getNestedValue(formData, item.prop)"
          v-bind="item.props"
          v-on="item.on || {}"
          @update:model-value="(value: any) => setNestedValue(formData, item.prop, value)"
        >
          <template
            v-for="slotConfig in item.slots"
            :key="slotConfig.name"
            #[slotConfig.name]="slotData"
          >
            <RenderSlot :content="slotConfig.content" v-bind="slotData" />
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
import type { ComponentInstance } from 'vue'
import type { FormItemRule, FormInstance } from 'element-plus'
import type { DynamicFormProps, DynamicFormInstance, FormConfig, FormModelType } from './types'
import { RenderSlot, RenderCustomComponent } from './components/render'
import { getComponent, getNestedValue, setNestedValue } from './helper/utils'
import { isArray } from '@/utils/type'
import { toCamelCase } from '@/utils/utils'

defineOptions({
  name: 'DynamicForm',
  inheritAttrs: false,
})
const modelValue = defineModel<FormModelType>({ default: () => ({}) })
const props = withDefaults(defineProps<DynamicFormProps>(), {
  configs: () => [],
  formOptions: () => ({
    labelWidth: '90px',
    labelPosition: 'left',
  }),
})

const attrs = useAttrs()
const slots = useSlots()

const instance = getCurrentInstance()
const componentRefs = shallowRef<Record<string, ComponentInstance<any>>>({})

const formData = computed({
  get: () => modelValue.value,
  set: (value) => (modelValue.value = value),
})
const bindValue = computed(() => ({ rules: dynamicRules.value, ...props.formOptions, ...attrs }))
const items = computed<FormConfig[]>(() =>
  props?.configs?.filter((item: FormConfig) => item.show !== false)
)
const dynamicRules = computed(() => {
  const rulesMap: Record<string, FormItemRule[]> = {}
  items?.value?.forEach((item: FormConfig) => {
    const itemRules: FormItemRule[] = []
    if (item?.formItemProps?.required) {
      const isInput = ['input', 'textarea'].includes(item!.component!.toLowerCase())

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

const setComponentRef = (elCompRef: ComponentInstance<any>, componentName: string) => {
  const key = toCamelCase(componentName)
  if (elCompRef) {
    componentRefs.value[key] = elCompRef
  } else {
    delete componentRefs.value[key]
  }
}

const getConfigItem = (prop: string): { item?: FormConfig; index?: number } => {
  return {
    item: items.value.find((item) => item.prop === prop),
    index: items.value.findIndex((item) => item.prop === prop),
  }
}

const changeRef = (exposed: FormInstance) => {
  instance!.exposed = {
    ...exposed,
    componentRefs,
    getConfigItem,
  }
}

defineExpose({} as ComponentInstance<DynamicFormInstance>)
</script>

<style scoped>
:deep(.el-date-editor) {
  width: 100%;
}
</style>
