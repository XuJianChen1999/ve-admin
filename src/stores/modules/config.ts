import { breakpointsTailwind, useBreakpoints } from '@vueuse/core'
import { baseName, ThemeKeys, SupportLanguages } from '@/constant'
import { DefaultConfig } from '@/constant/config'
import { STORAGE_CONFIG } from '@/constant/storage'
import { setStorage, getStorage } from '@/utils/storage'
import { toggleLanguage } from '@/locales/i18n'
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
  EffectMapType,
} from '@/stores/types/config'

const configStore = defineStore(`${baseName}/config`, (): ConfigState => {
  const breakpoints = useBreakpoints(breakpointsTailwind)
  const effectHandlers: EffectMapType = {
    isBlur: (val: boolean) => addBlurClass(val),
    isWeakMode: (val: boolean) => toggleWeakOrGreyMode('weak', val),
    isGreyMode: (val: boolean) => toggleWeakOrGreyMode('grey', val),
    isDarkAside: (val: boolean) => addDarkAsideClass(val),
    lang: (val: SupportLanguagesType) => setLanguage(val),
    [ThemeKeys.PrimaryColorKey]: (val: string) => togglePrimaryColor(val),
    [ThemeKeys.ThemeKey]: (val: ThemeType, event?: MouseEvent) => toggleTheme(event, val),
  } satisfies Partial<EffectMapType>

  const config = ref<BaseConfigState>(getStorage(STORAGE_CONFIG) || DefaultConfig)
  const isMobile = ref<boolean>(breakpoints.smaller('md').value)

  const isDark = computed<boolean>(() => config.value.theme === ThemeKeys.DarkKey)
  const isEn = computed<boolean>(() => config.value.lang === SupportLanguages.En)
  const popperEffect = computed(
    (): ThemeType => (!isDark.value ? ThemeKeys.DarkKey : ThemeKeys.LightKey)
  )

  // 设置配置项
  const setConfig = <K extends keyof BaseConfigState>(
    key: K,
    value: BaseConfigState[K],
    event?: MouseEvent
  ) => {
    // if (Object.is(config.value[key], value)) return
    // FIXME: 副作用导致递归调用: 改config -> 存storage -> 触发effect -> effect中又调用setConfig
    if (key === 'lang') {
      setLanguage(value as SupportLanguagesType)
      return
    }

    config.value[key] = value
    setStorage(STORAGE_CONFIG, config.value)

    const handler = effectHandlers[key]
    handler?.(value, event)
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
    config.value.lang = lang
    setStorage(STORAGE_CONFIG, config.value)
    await toggleLanguage(lang)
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
