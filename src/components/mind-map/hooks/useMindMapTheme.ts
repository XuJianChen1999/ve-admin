import { messageConfirm } from '@/app/message'
import { manualSave } from '@/components/mind-map/utils/data'
import { useMindMapStore } from '@/stores/modules/mind-map'
import { useConfigStore } from '@/stores/modules/config'
import { Themes } from '@/constant'
import themeList from 'simple-mind-map-plugin-themes/themeList.js'
import themeImgMap from 'simple-mind-map-plugin-themes/themeImgMap.js'

const mindMapThemeList = themeList.map((item: any) => {
  return {
    ...item,
    imgSrc: themeImgMap[item.value],
  }
})

export const useMindMapTheme = () => {
  const mindMapStore = useMindMapStore()
  const configStore = useConfigStore()

  const theme = ref<string>('')
  const active = ref<string>('')
  const themeGroupList = ref<any[]>([])

  const isDark = computed(() => mindMapStore.isDark || configStore.isDark)
  const currentList = computed(() => {
    const groupList = themeGroupList.value
    if (groupList.length > 0) {
      return groupList.find((item) => item.value === active.value).list
    }
  })

  // 初始化主题数据
  const initMindMapTheme = () => {
    themeGroupList.value = [
      {
        label: '经典',
        value: 'classic',
        list: mindMapThemeList.filter((item: any) => item.value.includes('classic') && !item.dark),
      },
      {
        label: '深色',
        value: Themes.Dark,
        list: mindMapThemeList.filter((item: any) => item.dark),
      },
      {
        label: '朴素',
        value: 'plain',
        list: mindMapThemeList.filter((item: any) => !item.value.includes('classic') && !item.dark),
      },
    ]
    active.value = themeGroupList.value[0].value
  }

  // 注册主题
  const registerTheme = (mindMap: any) => {
    mindMapThemeList.forEach((item: any) => {
      mindMap.defineTheme(item.name, item.theme)
    })
  }

  // 切换主题
  const toggleTheme = (themeName: string, mindMap: any) => {
    if (theme.value === themeName || !themeName) return

    const customThemeConfig = mindMap.getCustomThemeConfig()
    const hasCustomThemeConfig = Object.keys(customThemeConfig).length > 0
    if (hasCustomThemeConfig) {
      messageConfirm('你当前自定义过基础样式，是否覆盖？', '提示', {
        confirmButtonText: '覆盖',
        cancelButtonText: '保留',
        type: 'warning',
      })
        .then(() => {
          mindMap.setThemeConfig({}, true)
          setTheme(themeName, mindMap, {})
        })
        .catch(() => setTheme(themeName, mindMap, customThemeConfig))
    } else {
      const selected = currentList.value.find((i: any) => i.value === themeName)
      setTheme(themeName, mindMap, selected.theme)
    }
  }

  // 设置新主题
  const setTheme = (themeName: string, mindMap: any, config: any) => {
    if (theme.value === themeName || !themeName) return

    updateCurrentTheme(themeName)
    mindMap.setTheme(themeName)
    manualSave({
      theme: {
        template: themeName,
        config,
      },
    })
  }

  // 更新当前主题
  const updateCurrentTheme = (themeName: string) => {
    theme.value = themeName
  }

  // 设置暗色模式
  const toggleMindMapDarkMode = (mindMap: any) => {
    const target = mindMapThemeList.find((item: any) => item.value === theme.value)
    if (!target) return

    mindMap.setThemeConfig({ darkMode: target.dark })
    mindMapStore.setIsDark(target.dark)
  }

  return {
    theme,
    active,
    themeGroupList,
    mindMapThemeList,
    currentList,
    isDark,
    initMindMapTheme,
    registerTheme,
    setTheme,
    toggleTheme,
    updateCurrentTheme,
    toggleMindMapDarkMode,
  }
}

