import { useI18n as useVueI18n } from 'vue-i18n'
import { SupportLanguages } from '@/constant'
import type { SupportLanguagesType } from '@/stores/types/config'
import useConfigStore from '@/stores/modules/config'

interface UseI18nState {
  locale: Ref<SupportLanguagesType>
  currentLocale: ComputedRef<SupportLanguagesType>
  toggleLocale: (lang: SupportLanguagesType) => Promise<void>
  $tt: (key: string, translations?: Record<string, string>) => string
  t: (key: string, ...args: any[]) => string
}

const useI18n = (): UseI18nState => {
  const { t } = useVueI18n()
  const configStore = useConfigStore()

  const locale = ref<SupportLanguagesType>(configStore.config.lang)

  const currentLocale = computed<SupportLanguagesType>(() => locale.value)
  const toggleLocale = async (lang: SupportLanguagesType) => {
    locale.value = lang
    await configStore.setLanguage(lang)
    window.location.reload()
  }

  /**
   * @description 行内文本翻译辅助函数
   * @param {string} key 显示的中文
   * @param {Record<string, string>} translations 对应其他语言的映射对象
   * @example $tt('中文', { en: 'Chinese', ja: '中国語' })
   */
  const $tt = (key: string, translations: Record<string, string> = {}) => {
    const currentLang = locale.value
    if (currentLang === SupportLanguages.Zh) return key

    return translations[currentLang] || key
  }

  return {
    locale,
    currentLocale,
    toggleLocale,
    $tt,
    t,
  }
}

export default useI18n
