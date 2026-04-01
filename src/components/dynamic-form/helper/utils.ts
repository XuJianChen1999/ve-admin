import type { FormConfig, FormModelType } from '@/components/dynamic-form/types'

const ep = (name: string) => () => import('element-plus').then((m) => (m as any)[name])
const cache: Record<string, Component> = {}
const cssMap: Record<string, string> = {
  slider: 'el-slider.css',
  tree: 'el-tree.css',
  'input-tag': 'el-input-tag.css',
  'tree-select': 'el-tree-select.css',
}
const componentMap: Record<string, () => Promise<Component>> = {
  input: ep('ElInput'),
  switch: ep('ElSwitch'),
  rate: ep('ElRate'),
  slider: ep('ElSlider'),
  tree: ep('ElTree'),
  'input-tag': ep('ElInputTag'),
  'input-number': ep('ElInputNumber'),
  'time-picker': ep('ElTimePicker'),
  'date-picker': ep('ElDatePicker'),
  'color-picker': ep('ElColorPicker'),
  'tree-select': ep('ElTreeSelect'),
  select: () => import('../components/select/index.vue'),
  radio: () => import('../components/radio/index.vue'),
  checkbox: () => import('../components/checkbox/index.vue'),
  cascader: () => import('../components/cascader/index.vue'),
}

// 获取组件
export const getComponent = (item: FormConfig) => {
  const name = item.component!
  if (cache[name]) return cache[name]

  let loader = componentMap[name as keyof typeof componentMap]
  if (!loader) return null

  if (item.component === 'input' && item.props?.type === 'textarea') {
    item.props.rows = item.props?.rows || 4
  }

  // 动态加载 CSS
  if (cssMap[name]) {
    const cssName = cssMap[name]
    const componentLoader = loader
    loader = async () => {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = `/node_modules/element-plus/theme-chalk/${cssName}`
      document.head.appendChild(link)
      return componentLoader()
    }
  }

  const component = defineAsyncComponent(loader as () => Promise<Component>)
  cache[name] = component
  return component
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
