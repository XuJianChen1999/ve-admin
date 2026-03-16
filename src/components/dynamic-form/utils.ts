import { isString } from '@/utils/type'
import type { FormConfig, FormModelType } from '@/components/dynamic-form/types'

const componentMap: Record<string, Component | string> = {
  input: resolveComponent('ElInput'),
  switch: resolveComponent('ElSwitch'),
  rate: resolveComponent('ElRate'),
  slider: resolveComponent('ElSlider'),
  tree: resolveComponent('ElTree'),
  'input-tag': resolveComponent('ElInputTag'),
  'input-number': resolveComponent('ElInputNumber'),
  'time-picker': resolveComponent('ElTimePicker'),
  'date-picker': resolveComponent('ElDatePicker'),
  'color-picker': resolveComponent('ElColorPicker'),
  'tree-select': resolveComponent('ElTreeSelect'),
  select: defineAsyncComponent(() => import('./components/select/index.vue')),
  radio: defineAsyncComponent(() => import('./components/radio/index.vue')),
  checkbox: defineAsyncComponent(() => import('./components/checkbox/index.vue')),
  cascader: defineAsyncComponent(() => import('./components/cascader/index.vue')),
}

// 获取组件
export const getComponent = (item: FormConfig) => {
  const component = componentMap[item.component!]
  if (isString(component)) {
    return component
  }

  if (item.component === 'input' && item.props?.type === 'textarea') {
    item.props.rows = item.props?.rows || 4
  }

  return markRaw(component!)
}

// 获取 'a.b.c' 格式的对象属性
export const getNestedValue = (formModel: FormModelType, prop: string) => {
  return prop.split('.').reduce((prev, curr) => prev?.[curr], formModel)
}

// 设置嵌套对象数据
export const setNestedValue = (formModel: FormModelType, prop: string, value: any) => {
  const keys = prop.split('.')
  const lastKey = keys.pop()!
  const target = keys.reduce((prev, curr) => (prev[curr] = prev[curr] || {}), formModel)
  target[lastKey] = value
}
