import type { ColumnProps } from '@/components/table/types'

export interface ColumnSettingProps {
  columnSetting: ColumnProps[]
}

export interface ColumnSettingExpose {
  open: () => void
  close: () => void
}
