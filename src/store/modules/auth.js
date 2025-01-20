import { defineStore } from 'pinia'
import { getDynamicMenus } from '@/router/helper/utils'
import { AUTH_STORE_NAME } from '../const'

export default defineStore(AUTH_STORE_NAME, () => {
  const authMenuList = ref([])

  const menuList = computed(() => authMenuList.value)
  const fltMenus = computed(() => filterAuthMenuList(authMenuList.value))

  async function getAuthMenuList() {
    const menus = await getDynamicMenus()
    // const fltMenus = filterAuthMenuList(menus)
    authMenuList.value = menus

    return menus
  }

  function clearAuthMenuList() {
    authMenuList.value = []
  }

  // 隐藏authMenuList中meta.hidden为true的菜单
  function filterAuthMenuList(menuList) {
    return menuList.filter((item) => {
      if (item.meta && item.meta.hidden) {
        return false
      }
      if (item.children) {
        item.children = filterAuthMenuList(item.children)
      }
      return true
    })
  }

  return {
    authMenuList,
    fltMenus,
    menuList,
    getAuthMenuList,
    clearAuthMenuList,
  }
})
