import type { FormInstance, FormItemRule, FormProps } from 'element-plus'

export type DynamicFormInstance = FormInstance & {
  getConfigItem: (prop: string) => FormConfig | undefined
}

// 组件类型
export type ComponentType =
  | 'input'
  | 'select'
  | 'date-picker'
  | 'time-picker'
  | 'switch'
  | 'radio'
  | 'checkbox'
  | 'input-number'
  | 'rate'

// 插槽配置
export interface FormSlot {
  name: string // 插槽名称，如 'prepend', 'prefix', 'default'
  content: string | Component | (() => VNode) // 内容：可以是字符串、组件或渲染函数
}

// 组件特有的 Props
export interface ComponentProps {
  type?: string
  placeholder?: string
  disabled?: boolean
  clearable?: boolean
  options?: { label: string; value: any; disabled?: boolean }[]
  [key: string]: any // 其他透传属性
}

// 表单配置项
export interface FormConfig {
  component: ComponentType // 组件名
  prop: string // 字段名
  label?: string // form-item-label
  value?: any // 初始值 (可选，通常由外部 model 决定)
  show?: boolean // 是否显示 (可选，默认 true)
  formItemProps?: {
    // el-form-item 的属性
    labelWidth?: string | number
    required?: boolean
    [key: string]: any
  }
  rules?: FormItemRule[] // 校验规则
  props?: ComponentProps // 传递给组件内部的属性 (el-input, el-select 等)
  slots?: FormSlot[] // 插槽定义
  on?: {
    [key: string]: (...args: any[]) => void
  }
}

// form表单组件参数
export interface DynamicFormProps {
  configs?: FormConfig[]
  formOptions?: Partial<FormProps>
}
