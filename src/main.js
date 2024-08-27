/*
 * @Author: Xujianchen
 * @Date: 2024-06-21 16:40:29
 * @LastEditors: xujianchen
 * @LastEditTime: 2024-08-27 16:28:53
 * @Description:
 */
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { setupRouter } from './router'
import { setupElIcons } from './app/element-plus-icons'
import setupDirectives from './directives'
import errorHandler from './plugins/error-handler'
import VueTippy from 'vue-tippy'

import Wrapper from './components/wrapper'
import Modal from './components/modal'
import Icon from './components/icon'

import './assets/styles/index.scss'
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
  setupDirectives(app)
  app.config.errorHandler = errorHandler

  await setupRouter(app)
  await app.mount('#app')
}

setupApp()
