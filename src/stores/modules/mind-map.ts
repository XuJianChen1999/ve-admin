/*
 * @Author: Xujianchen
 * @Date: 2026-03-05 08:50:08
 * @LastEditTime: 2026-03-11 09:44:29
 * @LastEditors: Xujianchen
 * @Description: 思维导图配置
 */
import { baseName } from '@/constant'
import { STORAGE_MIND_MAP_CONFIG } from '@/constant/storage'
import { setStorage } from '@/utils/storage'
import type { MindMapState, MindMapLocalConfig } from '@/stores/types/mind-map'

const useMindMapStore = defineStore(`${baseName}/mind-map`, (): MindMapState => {
  const mindMapData = ref<Record<string, any> | null>(null)
  const isHandleLocalFile = ref<boolean>(false)
  const isOutlineEdit = ref<boolean>(false)
  const isReadonly = ref<boolean>(false)
  const isDark = ref<boolean>(false)
  const activeSidebar = ref<string>('')
  const zIndex = ref<number>(0)
  const localConfig = ref<MindMapLocalConfig>({
    isZenMode: false,
    openNodeRichText: true,
    useLeftKeySelectionRightKeyDrag: false,
    isShowScrollbar: false,
    enableNodeRichText: true,
  })

  const setMindMapData = (data: Record<string, any> | null) => {
    mindMapData.value = data
  }

  const setIsHandleLocalFile = (isHandle: boolean) => {
    isHandleLocalFile.value = isHandle
  }

  const setIsOutlineEdit = (isEdit: boolean) => {
    isOutlineEdit.value = isEdit
  }

  const setIsReadonly = (readonlyMode: boolean) => {
    isReadonly.value = readonlyMode
  }

  const setActiveSidebar = (sidebar: string) => {
    activeSidebar.value = sidebar
  }

  const setLocalConfig = (config: MindMapLocalConfig) => {
    const res = {
      ...localConfig.value,
      ...config,
    }
    localConfig.value = res
    setStorage(STORAGE_MIND_MAP_CONFIG, res)
  }

  const setIsDark = (darkMode: boolean) => {
    isDark.value = darkMode
  }

  const getZIndex = () => {
    zIndex.value++
    return zIndex.value
  }

  return {
    mindMapData,
    isHandleLocalFile,
    isOutlineEdit,
    isReadonly,
    isDark,
    activeSidebar,
    localConfig,
    setMindMapData,
    setIsHandleLocalFile,
    setIsOutlineEdit,
    setIsReadonly,
    setActiveSidebar,
    setLocalConfig,
    setIsDark,
    getZIndex,
  }
})

export default useMindMapStore
