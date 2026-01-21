import type { App } from 'vue'
import { createI18n, type Locale } from 'vue-i18n'
import { isFunc } from '@/utils/type'
import type { LocaleOptions } from './types'
import type { SupportLanguagesType } from '@/stores/interface/config'
import useConfigStore from '@/stores/modules/config'

type ImportLocaleFn = () => Promise<{ default: Record<string, string> }>
type LoadMessageFn = (lang: SupportLanguagesType) => Promise<Record<string, string> | undefined>

export const i18n = createI18n({
  globalInjection: true,
  legacy: false,
  locale: '',
  messages: {},
})

const modules = import.meta.glob('./lang/**/*.ts')
const localesMap = loadLocaleModules(modules)
let loadMessages: LoadMessageFn

// 加载本地语言包模块
function loadLocaleModules(
  modules: Record<string, () => Promise<unknown>>
): Record<Locale, ImportLocaleFn> {
  const regexp = /\.\/lang\/([^/]+)\/(.*)\.ts$/
  const localesRaw: Record<Locale, Record<string, () => Promise<unknown>>> = {}
  const localesMap: Record<Locale, ImportLocaleFn> = {}

  for (const path in modules) {
    const match = path.match(regexp)
    if (match) {
      const [_, locale, fileName] = match
      if (locale && fileName) {
        if (!localesRaw[locale]) localesRaw[locale] = {}
        if (modules[path]) localesRaw[locale][fileName] = modules[path]
      }
    }
  }

  for (const [locale, files] of Object.entries(localesRaw)) {
    localesMap[locale] = async () => {
      const messages: Record<string, any> = {}
      const importPromises = Object.entries(files).map(async ([fileName, importFn]) => {
        const module = await importFn()
        messages[fileName] = (module as any)?.default || module
      })

      await Promise.all(importPromises)
      return { default: messages }
    }
  }

  return localesMap
}

export const loadLocaleMessages = async (lang: SupportLanguagesType) => {
  if (unref(i18n.global.locale) === lang) {
    return setI18nLanguage(lang)
  }

  // 避免重复下载文件
  const existingMessages = i18n.global.getLocaleMessage(lang)
  if (Object.keys(existingMessages).length === 0) {
    const message = await localesMap[lang]?.()
    if (message?.default) {
      i18n.global.setLocaleMessage(lang, message.default)
    }
  }

  if (isFunc(loadMessages)) {
    const mergeMessage = await loadMessages(lang)
    i18n.global.mergeLocaleMessage(lang, mergeMessage)
  }

  return setI18nLanguage(lang)
}

// 设置当前语言
export function setI18nLanguage(locale: Locale) {
  i18n.global.locale.value = locale

  document?.querySelector('html')?.setAttribute('lang', locale)
}

// 初始化i18n
export async function setupI18n(app: App, options: LocaleOptions = {}) {
  const configStore = useConfigStore()
  const { lang = configStore.config.lang } = options
  loadMessages = options?.loadMessages || (async () => ({}))
  app.use(i18n)
  await loadLocaleMessages(lang)

  i18n.global.setMissingHandler((locale, key) => {
    if (options.missingWarn && key.includes('.')) {
      console.warn(`[Language] Not found '${key}' key in '${locale}' locale messages.`)
    }
  })
}
