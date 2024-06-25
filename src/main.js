/*
 * @Author: Xujianchen
 * @Date: 2024-06-21 16:40:29
 * @LastEditors: xujianchen
 * @LastEditTime: 2024-06-25 09:52:32
 * @Description:
 */
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { setupRouter } from './router'

import Wrapper from './components/wrapper'

import './assets/styles/index.scss'
import './app/element-plus'
import 'virtual:svg-icons-register'

import App from './App.vue'

const app = createApp(App)

async function setupApp() {
  app.use(createPinia())

  app.component(Wrapper.name, Wrapper)

  await setupRouter(app)
  app.mount('#app')
}

setupApp()
