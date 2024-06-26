import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { setupRouter } from './router'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

import Wrapper from './components/wrapper'

import './assets/styles/index.scss'
import './app/element-plus'
import 'virtual:svg-icons-register'

import App from './App.vue'
console.log(window.Vue)

const app = createApp(App)

async function setupApp() {
  app.use(createPinia())

  app.component(Wrapper.name, Wrapper)
  for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
  }

  await setupRouter(app)
  app.mount('#app')
}

setupApp()
