/*
 * @Author: Xujianchen
 * @Date: 2024-06-22 10:59:06
 * @LastEditors: Xujianchen
 * @LastEditTime: 2024-12-31 17:10:48
 * @Description: 路由守卫
 */
import { REDIRECT_PATH, LOGIN_NAME, ROUTE_WHITE_LIST } from '@/const/router'
import { basicRoutes } from '../routes/basic'
import { flatRoutes, initDynamicRouter } from './utils'
import useUserStore from '@/store/modules/user'
import useAuthStore from '@/store/modules/auth'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'

NProgress.configure({
  easing: 'ease',
  speed: 500, // 递增进度条的速度
  showSpinner: true, // 是否显示加载ico
  trickleSpeed: 200, // 自动递增间隔
  minimum: 0.3, // 初始化时的最小百分比
})

export default function createRouterGuard(router) {
  router.beforeEach(async (to, from, next) => {
    const userStore = useUserStore()
    const authStore = useAuthStore()

    document.title = to.meta.title
    NProgress.start()

    // 访问登录页面有token就在当前页面，没有token重定向到登录页面
    if (to.path === `/${LOGIN_NAME}`) {
      if (userStore.token) {
        next(from.fullPath || REDIRECT_PATH)
        return false
      }

      resetRouter(router)
      return next()
    }

    const routeActions = new Map([
      // 基础路由直接放行
      [() => basicRoutes.some((r) => r.path === to.path), () => next()],
      // 白名单路由直接放行
      [() => ROUTE_WHITE_LIST.includes(to.path), () => next()],
      // 未登录拦截
      [() => !userStore.token, () => next(`/${LOGIN_NAME}`)],
      // 整页路由处理
      [
        () => to.meta.fullPage,
        () => {
          to.matched = [to.matched[to.matched.length - 1]]
          next()
        },
      ],
    ])

    // // 基础路由直接放行
    // if (basicRoutes.findIndex((r) => r.path === to.path) >= 0) {
    //   return next()
    // }

    // // 白名单路由直接放行
    // if (ROUTE_WHITE_LIST.includes(to.path)) {
    //   return next()
    // }

    // // 未登录拦截
    // if (!userStore.token) {
    //   return next(`/${LOGIN_NAME}`)
    // }

    // // 整页路由处理
    // if (to.meta.fullPage) {
    //   to.matched = [to.matched[to.matched.length - 1]]
    // }

    for (const [condition, action] of routeActions) {
      if (condition()) {
        console.log(condition, '---', action)
        return action()
      }
    }

    // 处理动态路由
    if (!authStore.authMenuList.length) {
      await initDynamicRouter(to)
      console.log('initDynamicRouter---', to)
      const base = {
        path: to.path,
        meta: to.meta,
        query: to.query,
        params: to.params,
        fullPath: to.fullPath,
        href: to.href,
      }
      return next({ path: to.fullPath, replace: true })
      // return next({ ...base, replace: true })
      // return next({ ...to, replace: true })
    }

    next()
  })

  router.afterEach(() => NProgress.done())

  router.onError((error) => {
    NProgress.done()
    console.error('路由错误：', error)
  })
}

export function resetRouter(router) {
  const authStore = useAuthStore()
  const routes = flatRoutes(authStore.authMenuList)
  routes.forEach((route) => {
    const { name } = route
    if (name && router.hasRoute(name)) router.removeRoute(name)
  })
}
