import { setupRouter } from './router'
import { setupI18n } from './locales'
import { setupElIcons } from './utils/icons'
import { STORAGE_TOKEN } from '@/constant/storage'
import pinia from './stores'

import App from './App.vue'
import Icon from './components/icon/index.vue'
import AppDialog from './components/dialog/index.vue'

import './assets/styles/index.scss'
import 'element-plus/es/components/drawer/style/css'
import 'virtual:svg-icons-register'

const app = createApp(App)
// TODO: 模拟登录，设置 token
localStorage.setItem(STORAGE_TOKEN, '123456')

const setupApp = async () => {
  await app.use(pinia)
  await setupI18n(app)
  app.component(Icon.name!, Icon)
  app.component(AppDialog.name!, AppDialog)
  setupElIcons(app)

  await setupRouter(app)
  await app.mount('#app')
}

setupApp()
