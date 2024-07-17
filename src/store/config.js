import { defineStore } from 'pinia'
import { baseName } from '@/const'
import { ROUTE_ICON_TYPE } from '@/const/router'
import {
  PRIMARY_COLOR,
  LIGHT_THEME,
  DARK_THEME,
  THEME_KEY,
  PRIMARY_COLOR_KEY,
} from '@/const/theme'
import { GLOBAL_CONFIG } from '@/const/storage'
import { isMobileDev } from '@/utils/regexp'
import { getStorage, setStorage } from '@/app/storage'
import {
  changePrimaryColor,
  changeThemeTransition,
  changeWeakOrGreyMode,
} from '@/app/style'

const dftConfig = {
  primaryColor: PRIMARY_COLOR,
  theme: LIGHT_THEME,
  size: 'default',
  lang: 'zhCn',
  type: ROUTE_ICON_TYPE.SVG,
  asideWidth: 210,
  maxMessageCount: 3,
  accordionMode: true,
  contentFullScreen: false,
  isCollapse: false,
  isWeakMode: false,
  isGreyMode: false,
  isShowFooter: false,
  isShowTab: true,
  isShowBreadcrumb: true,
  isBlur: false,
}

export default defineStore(`${baseName}__config`, () => {
  const globalConfig = ref(getStorage(GLOBAL_CONFIG) || dftConfig)
  const isMobile = ref(isMobileDev())

  const isDark = computed(() => globalConfig.value.theme === DARK_THEME)

  function setConfig(key, value, event) {
    globalConfig.value[key] = value
    setStorage(GLOBAL_CONFIG, globalConfig.value)

    const handlers = {
      isBlur: () => addBlurClass(value),
      isWeakMode: () => changeWeakOrGreyMode('weak', value),
      isGreyMode: () => changeWeakOrGreyMode('grey', value),
      [PRIMARY_COLOR_KEY]: () => changePrimaryColor(value),
      [THEME_KEY]: () => changeThemeTransition(event, value),
    }
    handlers[key] && handlers[key]()
  }

  function resetConfig(event) {
    setStorage(GLOBAL_CONFIG, dftConfig)
    changePrimaryColor(dftConfig.primaryColor)
    globalConfig.value.theme === DARK_THEME &&
      changeThemeTransition(event, dftConfig.theme)
    globalConfig.value = dftConfig
  }

  function setIsMobile(val) {
    isMobile.value = val
  }

  function addContentFullScreenCls(className, fullscreen) {
    const el = document.querySelector(`.${className}`)
    console.log(el)
    fullscreen
      ? el.classList.add('displayNone')
      : el.classList.remove('displayNone')
  }

  // el-overlay添加blur样式
  function addBlurClass(isBlur) {
    const elements = document.querySelectorAll('.el-overlay')
    elements.forEach((el) => {
      isBlur
        ? el.classList.add('blur-overlay')
        : el.classList.remove('blur-overlay')
    })
  }

  return {
    globalConfig,
    isMobile,
    isDark,
    dftConfig,
    setConfig,
    resetConfig,
    setIsMobile,
    addBlurClass,
    addContentFullScreenCls,
  }
})
