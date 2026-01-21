import type { RouteItem } from '@/router/interface'

export interface AuthState {
  menuList: Ref<RouteItem[]>
  permissions: Ref<string[]>
  getMenuList: () => Promise<RouteItem[]>
  clearMenuList: () => void
}
