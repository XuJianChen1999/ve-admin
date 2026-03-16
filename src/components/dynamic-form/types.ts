import type { FormInstance, FormItemRule, FormProps } from 'element-plus'

export type FormModelType = Record<string, any>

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
  | 'slider'
  | 'color-picker'
  | 'input-tag'
  | 'rate'
  | 'calendar'
  | 'cascader'
  | 'tree'
  | 'tree-select'

// 插槽配置
export interface FormSlot {
  name: string // 插槽名称，如 'prepend', 'prefix', 'default'
  content: string | Component | (() => VNode) // 内容：可以是字符串、组件或渲染函数
}

export interface Options {
  label: string
  value: any
  disabled?: boolean
  children?: Options[]
  [key: string]: any
}

// 组件特有的 Props
export interface ComponentProps {
  type?: string
  placeholder?: string
  disabled?: boolean
  clearable?: boolean
  options?: Options[]
  [key: string]: any // 其他透传属性
}

// 自定义组件渲染
export interface RenderComponentContext {
  value: any // 当前的值
  setValue: (val: any) => void // 用于更新值的函数
  formData: FormModelType // 整个表单数据
  item: FormConfig // 当前配置对象
}

// 表单配置项
export interface FormConfig {
  component?: ComponentType // 组件名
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
  slots?: FormSlot[] // 表单组件的插槽
  render?: (context: RenderComponentContext) => VNode
  renderLabel?: (item: FormConfig) => VNode
  on?: {
    [key: string]: (...args: any[]) => void
  }
}

// form表单组件参数
export interface DynamicFormProps {
  configs?: FormConfig[]
  formOptions?: Partial<FormProps>
}
