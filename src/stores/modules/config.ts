import { breakpointsTailwind, useBreakpoints } from '@vueuse/core'
import { baseName, ThemeKeys, Layouts, SupportLanguages } from '@/constant'
import { STORAGE_CONFIG } from '@/constant/storage'
import { setStorage, getStorage } from '@/utils/storage'
import { loadLocaleMessages, setI18nLanguage } from '@/locales/i18n'
import {
  toggleWeakOrGreyMode,
  togglePrimaryColor,
  addDarkAsideClass,
  toggleTheme,
} from '@/utils/style'
import type {
  BaseConfigState,
  ConfigState,
  SupportLanguagesType,
  ThemeType,
} from '@/stores/interface/config'
import { getBrowserLang } from '@/utils/utils'

const DefaultConfig: BaseConfigState = {
  [ThemeKeys.PrimaryColorKey]: '#0d53ff',
  theme: ThemeKeys.LightKey,
  size: 'default',
  lang: getStorage(STORAGE_CONFIG)?.lang || getBrowserLang() || SupportLanguages.Zh,
  transitionName: 'slide-right',
  layout: Layouts.Default,
  asideWidth: 210,
  maxMessageCount: 3,
  componentRadius: 6,
  accordionMode: true,
  contentFullScreen: false,
  collapsed: false,
  isWeakMode: false,
  isGreyMode: false,
  footerVisible: false,
  tabsViewVisible: true,
  breadcrumbVisible: true,
  isBlur: false,
  isDarkAside: false,
}

const configStore = defineStore(`${baseName}/config`, (): ConfigState => {
  const breakpoints = useBreakpoints(breakpointsTailwind)

  const config = ref<BaseConfigState>(getStorage(STORAGE_CONFIG) || DefaultConfig)
  const isMobile = ref<boolean>(breakpoints.smaller('md').value)

  // const isMobile = computed((): boolean => breakpoints.smaller('md').value)
  const isDark = computed((): boolean => config.value.theme === ThemeKeys.DarkKey)
  const isEn = computed((): boolean => config.value.lang === SupportLanguages.En)
  const popperEffect = computed(
    (): ThemeType => (!isDark.value ? ThemeKeys.DarkKey : ThemeKeys.LightKey)
  )

  const effectHandlers: Partial<Record<keyof ConfigState, (val: any, event?: MouseEvent) => void>> =
    {}
  Object.assign(effectHandlers, {
    isBlur: (val: boolean) => addBlurClass(val),
    isWeakMode: (val: boolean) => toggleWeakOrGreyMode('weak', val),
    isGreyMode: (val: boolean) => toggleWeakOrGreyMode('grey', val),
    isDarkAside: (val: boolean) => addDarkAsideClass(val),
    lang: (val: SupportLanguagesType) => setLanguage(val),
    [ThemeKeys.PrimaryColorKey]: (val: string) => togglePrimaryColor(val),
    [ThemeKeys.ThemeKey]: (val: ThemeType, event?: MouseEvent) => toggleTheme(event, val),
  })

  // 设置配置项
  const setConfig = <K extends keyof BaseConfigState>(
    key: K,
    value: BaseConfigState[K],
    event?: MouseEvent
  ) => {
    ;(config.value as any)[key] = value
    setStorage(STORAGE_CONFIG, config.value)

    const handler = effectHandlers[key as keyof ConfigState]

    if (handler) {
      handler(value, event)
    }
  }

  const setIsMobile = (val: boolean) => {
    isMobile.value = val
  }

  const addBlurClass = (isBlur: boolean) => {
    const elements = document.querySelectorAll('.el-overlay')
    elements.forEach((el) => {
      isBlur ? el.classList.add('blur-overlay') : el.classList.remove('blur-overlay')
    })
  }

  const resetConfig = (event?: MouseEvent) => {
    setStorage(STORAGE_CONFIG, DefaultConfig)
    togglePrimaryColor(DefaultConfig[ThemeKeys.PrimaryColorKey])
    config.value.theme === ThemeKeys.DarkKey && toggleTheme(event, DefaultConfig.theme)
    config.value = DefaultConfig
  }

  const setLanguage = async (lang: SupportLanguagesType) => {
    await setConfig('lang', lang)
    await loadLocaleMessages(lang)
    await setI18nLanguage(lang)
  }

  return {
    config,
    isMobile,
    isDark,
    isEn,
    popperEffect,
    setConfig,
    resetConfig,
    addBlurClass,
    setLanguage,
    setIsMobile,
  }
})

export default configStore
