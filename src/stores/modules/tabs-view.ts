import { baseName, IconTypeMap } from '@/constant'
import { REDIRECT_HOME_NAME } from '@/constant/router'
import { STORAGE_TABS_VIEW } from '@/constant/storage'
import { setStorage, getStorage } from '@/utils/storage'
import { getUrlWithParams } from '@/utils/utils'
import type { RouteItem } from '@/router/types'
import type { TabsViewState, TabViewItem, CloseTabsViewType } from '@/stores/types/tabs-view'
import useKeepAliveStore from '@/stores/modules/keep-alive'
import useAuthStore from '@/stores/modules/auth'
import router from '@/router'

const getRedirect = (menus: RouteItem[]) => {
  const redirect = menus.find((item: RouteItem) => item.name === REDIRECT_HOME_NAME)
  const basePath = redirect?.path || '/'
  return {
    fullPath: basePath,
    path: basePath,
    name: redirect?.name || REDIRECT_HOME_NAME,
    title: (redirect?.meta?.title as string) || REDIRECT_HOME_NAME,
    isAffix: true,
    isKeepAlive: true,
    closeable: false,
    icon: redirect?.meta?.icon || '',
    iconType: redirect?.meta?.iconType || IconTypeMap.ElIcon,
    meta: redirect?.meta || {},
  }
}

const tabsViewStore = defineStore(`${baseName}__tabs-view`, (): TabsViewState => {
  const keepAliveStore = useKeepAliveStore()
  const authStore = useAuthStore()

  const tabsViewList = ref<TabViewItem[]>(
    getStorage(STORAGE_TABS_VIEW) || [{ ...getRedirect(authStore.menuList) }]
  )

  // 添加tabs
  const addTabs = (route: TabViewItem) => {
    if (tabsViewList.value.every((item) => item?.fullPath !== route?.fullPath)) {
      tabsViewList.value.push(route)
    }
    if (keepAliveStore.keepAliveList.includes(route.name) && route.isKeepAlive) {
      keepAliveStore.addKeepAlive(route.name)
    }

    setStorage(STORAGE_TABS_VIEW, tabsViewList.value)
  }

  // 关闭当前
  const closeTab = (fullPath: string, isCurrent: boolean = true) => {
    if (isCurrent) {
      tabsViewList.value.forEach((item: TabViewItem, index) => {
        if (item.fullPath !== fullPath) return

        const nextTab = tabsViewList.value[index + 1] || tabsViewList.value[index - 1]
        if (!nextTab) return

        router.push({ path: nextTab.fullPath })
      })
    }
    const tabs = tabsViewList.value
    const item = tabs.find((item) => item.path === fullPath)
    item?.isKeepAlive && keepAliveStore.removeKeepAlive(item.name)
    const tmpTabs = tabs.filter((item) => item.fullPath !== fullPath)
    setStorage(STORAGE_TABS_VIEW, tmpTabs)
    tabsViewList.value = tmpTabs
  }

  // 关闭左/右
  const closeLeftRightTabs = (fullPath: string, type: CloseTabsViewType) => {
    const index = tabsViewList.value.findIndex((item: TabViewItem) => item.fullPath === fullPath)
    if (index !== -1) {
      const range = type === 'left' ? [0, index] : [index + 1, tabsViewList.value.length]
      tabsViewList.value = tabsViewList.value.filter(
        (item, index) => index < range[0]! || index >= range[1]! || !item.closeable
      )
    }

    const tabs = tabsViewList.value
    const keepAliveList = tabs.filter((item) => item.isKeepAlive)
    keepAliveStore.setKeepAlive(keepAliveList.map((item) => item.fullPath))
    setStorage(STORAGE_TABS_VIEW, tabs)
  }

  // 关闭其他
  const closeOtherTabs = (fullPath: string) => {
    const tabs = tabsViewList.value.filter(
      (item: TabViewItem) => item.fullPath === fullPath || !item.closeable
    )
    setStorage(STORAGE_TABS_VIEW, tabs)
    tabsViewList.value = tabs
    const keepAliveList = tabs.filter((item: TabViewItem) => item.isKeepAlive)
    keepAliveStore.setKeepAlive(keepAliveList.map((item) => item.name))
  }

  // 关闭所有
  const closeAllTabs = () => {
    const tabs = tabsViewList.value.filter((item) => item.isAffix)
    tabsViewList.value = tabs
    keepAliveStore.setKeepAlive(
      tabs.filter((item: TabViewItem) => item.isKeepAlive).map((item) => item.name)
    )
    setStorage(STORAGE_TABS_VIEW, tabs)
  }

  // 更新tabs
  const updateTabs = (route: TabViewItem) => {
    tabsViewList.value.forEach((item: TabViewItem) => {
      if (item.fullPath === route.fullPath) {
        item = Object.assign(item, route)
      }
    })

    setStorage(STORAGE_TABS_VIEW, tabsViewList.value)
  }

  // 更新tab title
  const updateTabTitle = (title = '') => {
    tabsViewList.value.forEach((item) => {
      if (item.fullPath === getUrlWithParams()) {
        item.meta!.title = title
      }
    })

    setStorage(STORAGE_TABS_VIEW, tabsViewList.value)
  }

  return {
    tabsViewList,
    addTabs,
    closeTab,
    closeLeftRightTabs,
    closeOtherTabs,
    closeAllTabs,
    updateTabs,
    updateTabTitle,
  }
})

export default tabsViewStore
