import { defineStore } from 'pinia'
import { baseName } from '@/const'

export default defineStore(`${baseName}__keep-alive`, () => {
  const keepAliveList = ref([])
  const routeKey = ref(null)
  const isShowRoute = ref(true)

  function addKeepAlive(component) {
    if (!keepAliveList.value.includes(component)) {
      keepAliveList.value.push(component)
    }
  }

  function setKeepAlive(components) {
    keepAliveList.value = components
  }

  function removeKeepAlive(component) {
    const index = keepAliveList.value.indexOf(component)
    if (index !== -1) {
      keepAliveList.value.splice(index, 1)
    }
  }

  function clearKeepAlive() {
    keepAliveList.value = []
  }

  function setRouteKey(key) {
    routeKey.value = key
  }

  function setRouteShow(value) {
    isShowRoute.value = value
  }

  return {
    keepAliveList,
    isShowRoute,
    addKeepAlive,
    setKeepAlive,
    removeKeepAlive,
    clearKeepAlive,
    setRouteKey,
    setRouteShow,
  }
})
