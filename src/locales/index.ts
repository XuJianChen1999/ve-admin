/*
 * @Author: Xujianchen
 * @Date: 2026-01-19 10:59:16
 * @LastEditTime: 2026-01-29 09:54:15
 * @LastEditors: Xujianchen
 * @Description: i18n配置
 */
import type { App } from 'vue'
import { createI18n } from 'vue-i18n'
import { loadLocalMessage, toggleLanguage } from './i18n'

export const i18n = createI18n({
  legacy: false,
  locale: 'zh',
  fallbackLocale: 'zh',
  messages: {},
})

export const setupI18n = async (app: App) => {
  await loadLocalMessage(i18n.global.locale.value)
  app.use(i18n)
}

export { loadLocalMessage, toggleLanguage }
