import type { TableColumnCtx } from 'element-plus'

export type TableColumnAlign = 'left' | 'center' | 'right'

export interface ColumnProps extends Partial<Omit<TableColumnCtx<any>, 'children'>> {
  label?: string
  prop?: string
  align?: TableColumnAlign
  show?: boolean
  emptyValue?: string
  children?: ColumnProps[]
  tagType?: string | ((row: any) => string)
  headerRender?: (scope: ColumnScope) => Component | (() => VNode)
  render?: (scope: ColumnScope) => Component | (() => VNode)
  [key: string]: any
}

export interface ColumnScope<T extends Record<string, any> = any> {
  row?: T
  $index: number
  column: TableColumnCtx<T>
  [key: string]: any
}

export type HeaderColumnScope<T extends Record<string, any> = any> = {
  $index: number
  column: TableColumnCtx<T>
  [key: string]: any
}
