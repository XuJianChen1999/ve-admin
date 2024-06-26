import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { setupRouter } from './router'
import setupElIcons from './app/element-plus-icons'

import Wrapper from './components/wrapper'

import './assets/styles/index.scss'
import './app/element-plus'
import 'virtual:svg-icons-register'

import App from './App.vue'

const app = createApp(App)

async function setupApp() {
  app.use(createPinia())

  app.component(Wrapper.name, Wrapper)
  setupElIcons(app)

  await setupRouter(app)
  app.mount('#app')
}

setupApp()
