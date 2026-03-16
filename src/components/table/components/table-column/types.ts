import type { ColumnProps } from '@/components/table/types'

export interface TableColumnProps {
  column: ColumnProps
}

export interface TableColumnExtraProps {
  rowKey: string
  item: ColumnProps
}
