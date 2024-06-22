import { defineStore } from 'pinia'
import { componentSizes } from 'element-plus/es/constants/size'
import { baseName } from '@/const'
import { PRIMARY_COLOR, LIGHT_THEME, DARK_THEME, THEME_KEY, PRIMARY_COLOR_KEY } from '@/const/theme'
import { GLOBAL_CONFIG } from '@/const/storage'
import { isMobileDev } from '@/utils/regexp'
import { getStorage, setStorage } from '@/app/storage'
import { changePrimaryColor, addThemeClass } from '@/app/style'

console.log(componentSizes)
const dftConfig = {
  primaryColor: PRIMARY_COLOR,
  theme: LIGHT_THEME,
  size: 'large',
  type: 'image',
  asideWidth: 210,
  isCollapse: false,
  isWeakMode: false,
  isGreyMode: false,
  isShowFooter: false,
}

export default defineStore(`${baseName}__config`, () => {
  const globalConfig = ref(getStorage(GLOBAL_CONFIG) || dftConfig)
  const isMobile = ref(isMobileDev())

  const isDark = computed(() => globalConfig.value.theme === DARK_THEME)

  function setConfig(key, value) {
    globalConfig.value[key] = value
    setStorage(GLOBAL_CONFIG, globalConfig.value)

    if (key === PRIMARY_COLOR_KEY) {
      changePrimaryColor(value)
    } else if (key === THEME_KEY) {
      addThemeClass(value)
    }
  }

  function resetConfig() {
    setStorage(GLOBAL_CONFIG, dftConfig)
    changePrimaryColor(dftConfig.primaryColor)
    addThemeClass(dftConfig.theme)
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
