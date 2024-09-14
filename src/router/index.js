import { createRouter, createWebHashHistory } from 'vue-router'
import { basicRoutes } from './routes/basic'
import createRouterGuard from './guard'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: basicRoutes,
})

export async function setupRouter(app) {
  createRouterGuard(router)
  app.use(router)
  await router.isReady()
}

export default router
