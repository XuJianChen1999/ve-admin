import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { setupRouter } from './router'
import { setupElIcons } from './app/element-plus-icons'
import errorHandler from './plugins/error-handler'
import VueTippy from 'vue-tippy'

import Wrapper from './components/wrapper'
import Modal from './components/modal'
import Icon from './components/icon'

import './assets/styles/index.scss'
import 'tippy.js/dist/tippy.css'
import 'tippy.js/themes/light.css'
import 'virtual:svg-icons-register'

import App from './App.vue'

const app = createApp(App)

async function setupApp() {
  app.use(createPinia())
  app.use(VueTippy)

  app.component(Wrapper.name, Wrapper)
  app.component(Modal.name, Modal)
  app.component(Icon.name, Icon)

  setupElIcons(app)
  app.config.errorHandler = errorHandler

  await setupRouter(app)
  app.mount('#app')
}

setupApp()
