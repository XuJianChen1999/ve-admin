import { setupRouter } from './router'
import { setupI18n } from './locales'
import { setupComponents } from './app/components'
import { setupPinia } from './stores'
import { setupDirectives } from './directives'

import App from './App.vue'

import './assets/styles/index.scss'
import 'virtual:svg-icons-register'

const app = createApp(App)

const setupApp = async () => {
  await setupPinia(app)
  await setupI18n(app)
  await setupComponents(app)
  await setupDirectives(app)
  await setupRouter(app)
  await app.mount('#app')
}

setupApp()
