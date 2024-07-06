import { defineStore } from 'pinia'
import { baseName } from '@/const'
import { ROUTE_ICON_TYPE } from '@/const/router'
import { PRIMARY_COLOR, LIGHT_THEME, DARK_THEME, THEME_KEY, PRIMARY_COLOR_KEY } from '@/const/theme'
import { GLOBAL_CONFIG } from '@/const/storage'
import { isMobileDev } from '@/utils/regexp'
import { getStorage, setStorage } from '@/app/storage'
import { changePrimaryColor, changeThemeTransition, changeAsideTheme } from '@/app/style'

const dftConfig = {
  primaryColor: PRIMARY_COLOR,
  theme: LIGHT_THEME,
  size: 'default',
  lang: 'zhCn',
  type: ROUTE_ICON_TYPE.SVG,
  asideWidth: 210,
  maxMessageCount: 3,
  accordionMode: true,
  isCollapse: false,
  isWeakMode: false,
  isGreyMode: false,
  isShowFooter: false,
  isShowTab: true,
  isShowBreadcrumb: true,
  isDarkAside: false,
}

export default defineStore(`${baseName}__config`, () => {
  const globalConfig = ref(getStorage(GLOBAL_CONFIG) || dftConfig)
  const isMobile = ref(isMobileDev())

  const isDark = computed(() => globalConfig.value.theme === DARK_THEME)

  function setConfig(key, value, event) {
    globalConfig.value[key] = value
    setStorage(GLOBAL_CONFIG, globalConfig.value)

    if (key === 'isDarkAside') {
      changeAsideTheme(value)
    }

    if (key === PRIMARY_COLOR_KEY) {
      changePrimaryColor(value)
    } else if (key === THEME_KEY) {
      changeThemeTransition(event, value)
    }
  }

  function resetConfig(event) {
    setStorage(GLOBAL_CONFIG, dftConfig)
    changePrimaryColor(dftConfig.primaryColor)
    changeThemeTransition(event, dftConfig.theme)
    globalConfig.value = dftConfig
  }

  function setIsMobile(val) {
    isMobile.value = val
  }

  return {
    globalConfig,
    isMobile,
    isDark,
    dftConfig,
    setConfig,
    resetConfig,
    setIsMobile,
  }
})
