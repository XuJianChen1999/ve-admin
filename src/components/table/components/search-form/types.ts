import type { ComponentType } from '@/components/dynamic-form/types'
import type { EnumProps, ColumnProps } from '@/components/table/types'

export type SearchValueType = string | number | boolean | null | any[] | Ref<any>

export type SearchData = Record<string, SearchValueType>

export interface FormItemProps {
  labelWidth?: string | number
  labelPosition?: 'left' | 'right' | 'top'
}

export interface SearchRenderScope {
  searchParam: { [key: string]: any }
  placeholder: string
  clearable: boolean
  options: EnumProps[]
  data: EnumProps[]
}

export interface SearchProps extends FormItemProps {
  el?: ComponentType // 组件类型
  label?: string
  props?: any // 传递给element plus组件的参数
  key?: string // 当搜索项 key 不为 prop 属性时，可通过 key 指定
  order?: number // 搜索项排序（从大到小）
  defaultValue?: SearchValueType
  render?: (scope: SearchRenderScope) => VNode // 自定义搜索内容渲染（tsx语法）
  renderLabel?: (scope: SearchRenderScope) => VNode // 自定义搜索 label 渲染（tsx语法）
}

export interface SearchFormProps extends FormItemProps {
  columns: ColumnProps[]
  initParams: any
}

export interface SearchEmits {
  (e: 'update:modelValue', value: SearchData): void
  (e: 'search', value: SearchData): void
  (e: 'reset', value: SearchData): void
  (e: 'refresh'): void
}

export interface SearchFormExpose {
  getValue: () => SearchData
  setValue: (value: SearchData) => void
}
