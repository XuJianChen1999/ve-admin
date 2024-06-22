import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { setupRouter } from './router'

import '@/assets/styles/index.scss'

import App from './App.vue'

const app = createApp(App)

async function setupApp() {
  app.use(createPinia())

  await setupRouter(app)
  app.mount('#app')
}

setupApp()
