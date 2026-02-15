import { baseName } from '@/constant'
<<<<<<< HEAD
import type { AuthState } from '@/stores/types/auth'
import type { RouteItem } from '@/router/types'
=======
import type { AuthState } from '@/stores/interface/auth'
import type { RouteItem } from '@/router/interface'
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
import { IconTypeMap } from '@/constant'
import DefaultMenus from '@/constant/menus'

const authStore = defineStore(`${baseName}__auth`, (): AuthState => {
  const routesReady = ref<boolean>(false)
  const menuList = ref<RouteItem[]>([])
  const permissions = ref<string[]>(['sys:user:add', 'sys:user:preview'])

  const getMenuList = async (): Promise<RouteItem[]> => {
    const res = [...DefaultMenus] as unknown as RouteItem[]
    const resp = _processMenus(res)
    menuList.value = resp

    return resp
  }

  const clearMenuList = (): void => {
    menuList.value = []
  }

  const setRoutesReady = (isReady: boolean): void => {
    routesReady.value = isReady
  }

  const _processMenus = (menus: RouteItem[]): RouteItem[] => {
<<<<<<< HEAD
    return menus
      .filter((item) => !item.meta?.hidden)
      .map((item) => ({
        ...item,
        meta: {
          ...item.meta,
          iconType: item?.meta?.iconType || IconTypeMap.ElIcon,
        },
        children: item.children?.length ? _processMenus(item.children) : [],
      }))
=======
    return menus.map((item) => ({
      ...item,
      meta: {
        ...item.meta,
        iconType: item?.meta?.iconType || IconTypeMap.ElIcon,
      },
      children: item.children?.length ? _processMenus(item.children) : [],
    }))
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
  }

  return {
    routesReady,
    menuList,
    permissions,
    getMenuList,
    clearMenuList,
    setRoutesReady,
  }
})

export default authStore
