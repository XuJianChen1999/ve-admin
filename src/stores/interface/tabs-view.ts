import type { RouteMeta } from '@/router/interface'

export type CloseTabsViewType = 'left' | 'right'

export interface TabViewItem extends RouteMeta {
  fullPath: string
  path: string
  name: string
  title?: string
  isKeepAlive?: boolean
  closeable?: boolean
  icon?: string
  meta?: any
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
