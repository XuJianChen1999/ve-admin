import { baseName } from '@/constant'
import type { AuthState } from '@/stores/interface/auth'
import type { RouteItem } from '@/router/interface'
import { IconTypeMap } from '@/constant'
import DefaultMenus from '@/constant/menus'

const authStore = defineStore(`${baseName}__auth`, (): AuthState => {
  const menuList = ref<RouteItem[]>([])
  const permissions = ref<string[]>([])

  const getMenuList = async (): Promise<RouteItem[]> => {
    const res = [...DefaultMenus] as unknown as RouteItem[]
    const resp = _processMenus(res)
    menuList.value = resp

    return resp
  }

  const clearMenuList = (): void => {
    menuList.value = []
  }

  const _processMenus = (menus: RouteItem[]): RouteItem[] => {
    return menus.map((item) => ({
      ...item,
      meta: {
        ...item.meta,
        iconType: item?.meta?.iconType || IconTypeMap.ElIcon,
      },
      children: item.children?.length ? _processMenus(item.children) : [],
    }))
  }

  return {
    menuList,
    permissions,
    getMenuList,
    clearMenuList,
  }
})

export default authStore
