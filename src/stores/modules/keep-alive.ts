/*
 * @Author: Xujianchen
 * @Date: 2026-02-09 09:31:02
 * @LastEditors: Xujianchen
 * @LastEditTime: 2026-04-01 21:43:40
 * @Description: keep-alive组件管理
 */
import { baseName } from '@/constant'
import type { KeepAliveState } from '@/stores/types/keep-alive'

export const useKeepAliveStore = defineStore(`${baseName}__keep-alive`, (): KeepAliveState => {
  const keepAliveList = ref<string[]>([])
  const routeVisible = ref<boolean>(true)

  // 添加keep-alive组件
  const addKeepAlive = (component: string) => {
    !keepAliveList.value.includes(component) && keepAliveList.value.push(component)
  }

  // 设置keep-alive组件列表
  const setKeepAlive = (components: string[]) => {
    keepAliveList.value = components
  }

  // 删除keep-alive组件
  const removeKeepAlive = (component: string) => {
    keepAliveList.value = keepAliveList.value.filter((item) => item !== component)
  }

  // 清空keep-alive列表
  const clearKeepAlive = () => {
    keepAliveList.value = []
  }

  // 设置路由是否显示
  const setRouteShow = (value: boolean) => {
    routeVisible.value = value
  }

  return {
    keepAliveList,
    routeVisible,
    addKeepAlive,
    setKeepAlive,
    removeKeepAlive,
    clearKeepAlive,
    setRouteShow,
  }
})

