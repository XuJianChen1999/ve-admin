import { defineStore } from 'pinia'
import { baseName } from '@/const'
import router from '@/router'
import useKeepAliveStore from './keep-alive'

export default defineStore(`${baseName}__tabsView`, () => {
  const keepAliveStore = useKeepAliveStore()

  const tabsList = ref([])

  // 添加tabs
  function addTabs(route) {
    const tabs = tabsList.value
    const backPathIndex = tabs?.findIndex(
      (item) => item.fullPath === router.options.history.state.back,
    )
    const target = tabs?.find((item) => item.fullPath === route.fullPath)
    if (!target && route.name) {
      if (backPathIndex === -1) {
        tabsList.value.push(route)
      } else {
        tabsList.value.splice(backPathIndex + 1, 0, route)
      }
    }
  }

  // 关闭当前
  function closeCurrentTabs(route) {
    tabsList.value.forEach((item, index) => {
      if (item.fullPath === route.fullPath) {
        tabsList.value.splice(index, 1)
      }
    })
  }

  // 关闭左
  function closeLeftTabs(fullPath) {
    const list = tabsList.value
    const index = list.findIndex((item) => item.fullPath === fullPath)
    keepAliveStore.setKeepAlive(tabsList.value.splice(0, index))
  }

  // 关闭右
  function closeRightTabs(fullPath) {
    const index = tabsList.value.findIndex((item) => item.fullPath === fullPath)
    keepAliveStore.setKeepAlive(tabsList.value.splice(index + 1))
  }

  // 关闭其他
  function closeOtherTabs(fullPath) {
    const index = tabsList.value.findIndex((item) => item.fullPath === fullPath)
    if (index !== -1) {
      const current = tabsList.value.splice(index, 1)
      tabsList.value = current
      keepAliveStore.setKeepAlive(current)
    }
  }

  // 关闭所有
  function closeAllTabs() {
    tabsList.value = []
    keepAliveStore.clearKeepAlive()
  }

  function updateTabs(route) {
    tabsList.value.forEach((item) => {
      if (item.fullPath === route.fullPath) {
        item = Object.assign(item, route)
      }
    })
  }

  function updateTabTitle(title = '') {
    const nowFullPath = location.hash.substring(1)
    tabsList.value.forEach((item) => {
      if (item.fullPath === nowFullPath) {
        item.meta.title = title
      }
    })
  }

  return {
    tabsList,
    addTabs,
    closeCurrentTabs,
    closeLeftTabs,
    closeRightTabs,
    closeOtherTabs,
    closeAllTabs,
    updateTabs,
    updateTabTitle,
  }
})
