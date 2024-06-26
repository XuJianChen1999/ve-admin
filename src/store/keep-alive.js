import { defineStore } from 'pinia'
import { baseName } from '@/const'

export default defineStore(`${baseName}__keep-alive`, () => {
  const keepAliveList = ref([])
  const isShowRoute = ref(true)

  function addKeepAlive(component) {
    !keepAliveList.value.includes(component) && keepAliveList.value.push(component)
  }

  function setKeepAlive(components) {
    keepAliveList.value = components
  }

  function removeKeepAlive(component) {
    keepAliveList.value = keepAliveList.value.filter((item) => item !== component)
  }

  function clearKeepAlive() {
    keepAliveList.value = []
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
    setRouteShow,
  }
})
