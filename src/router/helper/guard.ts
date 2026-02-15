import type { Router, RouteRecordRaw } from 'vue-router'
import { initDynamicRouter, flatRoutes } from '@/router/helper/utils'
import { basicRoutes } from '@/router/routes/basic'
import { LOGIN_NAME, REDIRECT_HOME_NAME, ROUTE_WHITE_LIST } from '@/constant/router'
import useBProgress from '@/hooks/useBProgress'
import useAuthStore from '@/stores/modules/auth'
import useUserStore from '@/stores/modules/user'

const bp = useBProgress()

export const createRouterGuard = (router: Router) => {
  router.beforeEach(async (to, from, next) => {
    const authStore = useAuthStore()
    const userStore = useUserStore()

    document.title = to.meta.title as string
    bp.start()

    // 处理登录相关路由
    if (to.path === `/${LOGIN_NAME}`) {
      if (userStore.token) {
        return next(from.fullPath || `/${REDIRECT_HOME_NAME}`)
      }

      return next()
    }

    // 处理基础路由
    const routerActions = [
      // 基础路由直接放行
      [() => basicRoutes.some((r: RouteRecordRaw) => r.path === to.path), () => next()],
      // 白名单路由直接放行
      [() => ROUTE_WHITE_LIST.includes(to.path), () => next()],
      // 未登录拦截
      [() => !userStore.token, () => next(`/${LOGIN_NAME}`)],
      // 整页路由处理
      [
        () => to.meta.fullPage,
        () => {
          to.matched = [to.matched[to.matched.length - 1]!]
          next()
        },
      ],
    ] as [() => boolean, () => void][]
    for (const [condition, action] of routerActions) {
      if (condition()) {
        return action()
      }
    }

    // 处理动态路由
    if (!authStore.menuList.length) {
      await initDynamicRouter()
      return next({ ...to, replace: true })
    }

    next()
  })

<<<<<<< HEAD
  router.afterEach(() => bp.done())
=======
  router.afterEach(() => {
    bp.done()
  })
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425

  router.onError((error) => {
    bp.done()
    console.error('路由错误：', error)
  })
}

export const resetRouter = (router: Router) => {
  const authStore = useAuthStore()
  const routes = flatRoutes(authStore.menuList as RouteRecordRaw[])
  routes.forEach((route: RouteRecordRaw) => {
    const { name } = route
    if (name && router.hasRoute(name)) router.removeRoute(name)
  })
}
