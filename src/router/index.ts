import type { App } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import { createRouterGuard } from './helper/guard'
import { basicRoutes } from './routes/basic'
import { errorRoutes } from './routes/error'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [...basicRoutes, ...errorRoutes],
})

export const setupRouter = async (app: App) => {
  await createRouterGuard(router)
  await app.use(router)
  await router.isReady()
}

export default router
