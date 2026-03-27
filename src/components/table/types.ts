import type { TableColumnCtx, TableInstance } from 'element-plus'
import type { PaginationData } from './components/pagination/types'
import type { SearchProps, SearchEmits, SearchData } from './components/search-form/types'

export type TypeProps = 'index' | 'selection' | 'radio' | 'expand' | 'sort'

/* 字段配置项 */
export type FieldNamesProps = {
  label: string
  value: string
  _children?: string
}

/* 枚举项 */
export interface EnumProps {
  label?: string // 选项框显示的文字
  value?: string | number | boolean | any[] // 选项框值
  disabled?: boolean // 是否禁用此选项
  tagType?: string // 当 tag 为 true 时，此选择会指定 tag 显示类型
  _children?: EnumProps[] // 为树形选择时，可以通过 _children 属性指定子选项
  [key: string]: any
}

/* 单元格渲染作用域 */
export type RenderScope<T extends Record<string, any>> = {
  row: T
  $index: number
  column: TableColumnCtx<T>
  [key: string]: any
}

/* 表头渲染作用域 */
export type HeaderRenderScope<T extends Record<string, any>> = {
  $index: number
  column: TableColumnCtx<T>
  [key: string]: any
}

/* table-column 列配置项 */
export interface ColumnProps<T extends Record<string, any> = any> extends Partial<
  Omit<TableColumnCtx<T>, 'type' | '_children' | 'renderCell' | 'renderHeader'>
> {
  type?: TypeProps // 列类型
  tag?: boolean | Ref<boolean> // 是否是标签展示
  tagSize?: string | Ref<string> // 标签大小
  isShow?: boolean | Ref<boolean> // 是否显示在表格当中
  enum?: EnumProps[] | Ref<EnumProps[]> | ((params?: any) => Promise<any>) // 枚举字典
  fieldNames?: FieldNamesProps // 指定 label && value && _children 的 key 值
  search?: SearchProps | undefined // 搜索项配置
  headerRender?: (scope: HeaderRenderScope<T>) => VNode // 自定义表头内容渲染（tsx语法）
  render?: (scope: RenderScope<T>) => VNode | string // 自定义单元格内容渲染（tsx语法）
  _children?: ColumnProps<T>[] // 多级表头
  isSetting?: boolean
}

/* table组件参数 */
export interface TableProps {
  columns: ColumnProps[] // 列配置项
  data?: any[] // 静态 table data 数据，若存在则不会使用 requestApi 返回的
  requestApi?: (params: any) => Promise<any>
  requestAuto?: boolean
  requestError?: (params: any) => void
  dataCallback?: (data: any) => any // 返回数据的回调函数
  title?: string
  showPagination?: boolean // 是否需要分页组件
  pagination?: PaginationData
  initParams?: any // 初始化请求参数
  border?: boolean // 是否带有纵向边框
  showTableHeader?: boolean
  loading?: boolean
  showSearch?: boolean
  rowKey?: string
  loadingText?: string
}

export interface TableEmits extends SearchEmits {
  (e: 'add'): void
  (e: 'refresh'): void
  (e: 'print'): void
  (e: 'download'): void
  (e: 'pagination-change', val: PaginationData): void
}

export interface TableExposed {
  table?: Ref<TableInstance | undefined>
  search?: (value: SearchData) => void
  reset?: (value: SearchData) => void
  refresh?: () => void
}
