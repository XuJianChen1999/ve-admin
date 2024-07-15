import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { setupRouter } from './router'
import { setupElIcons } from './app/element-plus-icons'
import errorHandler from './plugins/error-handler'

import Wrapper from './components/wrapper'
import Modal from './components/modal'

import './assets/styles/index.scss'
import './app/feedback-style'
import 'virtual:svg-icons-register'

import App from './App.vue'

const app = createApp(App)

async function setupApp() {
  app.use(createPinia())

  app.component(Wrapper.name, Wrapper)
  app.component(Modal.name, Modal)

  setupElIcons(app)
  app.config.errorHandler = errorHandler

  await setupRouter(app)
  app.mount('#app')
}

setupApp()
