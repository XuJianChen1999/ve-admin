import type { RouteMeta } from '@/router/types'

export type CloseTabsViewType = 'left' | 'right'

export interface TabViewItem extends RouteMeta {
  fullPath: string
  path: string
  name: string
  title?: string
  isAffix?: boolean
  isKeepAlive?: boolean
  closeable?: boolean
  icon?: string | null | undefined
  meta?: RouteMeta
}

export interface TabsViewState {
  tabsViewList: Ref<TabViewItem[]>
  addTabs: (route: TabViewItem) => void
  closeTab: (fullPath: string, isCurrent?: boolean) => void
  closeLeftRightTabs: (fullPath: string, type: CloseTabsViewType) => void
  closeOtherTabs: (fullPath: string) => void
  closeAllTabs: () => void
  updateTabs: (route: TabViewItem) => void
  updateTabTitle: (title: string) => void
}
