import { setupRouter } from './router'
import { setupI18n } from './locales'
<<<<<<< HEAD
import { setupComponents } from './app/components'
import { setupPinia } from './stores'
import { setupDirectives } from './directives'
=======
import { setupElIcons } from './utils/icons'
import pinia from './stores'
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425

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
