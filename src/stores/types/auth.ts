import type { RouteItem } from '@/router/types'

export interface AuthState {
  routesReady: Ref<boolean>
  menuList: Ref<RouteItem[]>
  permissions: Ref<string[]>
  getMenuList: () => Promise<RouteItem[]>
  clearMenuList: () => void
  setRoutesReady: (isReady: boolean) => void
}
