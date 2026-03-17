/*
 * @Author: Xujianchen
 * @Date: 2026-03-09 11:05:25
 * @LastEditTime: 2026-03-09 11:45:16
 * @LastEditors: Xujianchen
 * @Description: 侧边栏hooks
 */
import useMindMapStore from '@/stores/modules/mind-map'

const useSidebar = (name: string) => {
  const mindMapStore = useMindMapStore()

  const isShow = computed<boolean>(() => mindMapStore.activeSidebar === name)

  return {
    isShow,
  }
}

export default useSidebar
