import { i18n } from './index'

export type LocaleModule = Record<string, string>

const modules = import.meta.glob('./lang/**/*.ts', { eager: false })
const loadedLocales: Set<string> = new Set<string>()

export const loadLocalMessage = async (locale: string) => {
  if (loadedLocales.has(locale)) return

  const messages: Record<string, Record<string, unknown>> = {}
  for (const path in modules) {
    if (!path.includes(`/lang/${locale}/`)) continue
    const module = (await modules[path]?.()) as { default: LocaleModule }
    const name = path.match(/\/([^/]+)\.ts$/)?.[1]
    messages[name!] = module.default
  }

  if (Object.keys(messages).length === 0) {
    console.warn(`[i18n] locale ${locale} not found`)
    return
  }

  // 设置到 i18n
  i18n.global.setLocaleMessage(locale, messages)
  loadedLocales.add(locale)
}

// 切换语言
export const toggleLanguage = async (locale: string) => {
  if (i18n.global.locale.value === locale) return
  await loadLocalMessage(locale)
  i18n.global.locale.value = locale
  return nextTick()
}
