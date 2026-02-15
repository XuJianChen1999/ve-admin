import type { App } from 'vue'

const pinia = createPinia()

export const setupPinia = (app: App) => {
  app.use(pinia)
}

export default pinia
