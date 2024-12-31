import { defineStore } from 'pinia'
import { getDynamicMenus } from '@/router/helper/utils'
import { AUTH_STORE_NAME } from '../const'

export default defineStore(AUTH_STORE_NAME, () => {
  const authMenuList = ref([])

  const menuList = computed(() => authMenuList.value)

  async function getAuthMenuList() {
    const menus = await getDynamicMenus()
    authMenuList.value = menus

    return menus
  }

  function clearAuthMenuList() {
    authMenuList.value = []
  }

  return {
    authMenuList,
    menuList,
    getAuthMenuList,
    clearAuthMenuList,
  }
})
