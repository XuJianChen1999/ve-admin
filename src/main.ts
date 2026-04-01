import { setupRouter } from './router'
import { setupI18n } from './locales'
import { setupComponents } from './app/components'
import { setupPinia } from './stores'
import { setupDirectives } from './directives'
import { ThemeKeys } from './constant'
import {
  addDarkClass,
  addDarkAsideClass,
  toggleWeakOrGreyMode,
  togglePrimaryColor,
  setProperty,
} from './utils/style'

import App from './App.vue'

import './assets/styles/index.scss'
import 'virtual:svg-icons-register'

const app = createApp(App)

const setupApp = async () => {
  await setupPinia(app)
  await initStyle()
  await setupI18n(app)
  await setupComponents(app)
  await setupDirectives(app)
  await setupRouter(app)
  await app.mount('#app')
}

const initStyle = async () => {
  const configStore = (await import('./stores/modules/config'))?.useConfigStore()

  togglePrimaryColor(configStore.config[ThemeKeys.PrimaryColorKey])
  setProperty('--el-border-radius-base', `${configStore.config.componentRadius}px`)
  configStore.isDark && addDarkClass(ThemeKeys.DarkKey)
  addDarkAsideClass(configStore.config.isDarkAside)

  configStore.config.isWeakMode && toggleWeakOrGreyMode('weak', true)
  configStore.config.isGreyMode && toggleWeakOrGreyMode('grey', true)
  configStore.config.isBlur && configStore.addBlurClass(true)
}

setupApp()
