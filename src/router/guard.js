/*
 * @Author: Xujianchen
 * @Date: 2024-06-22 10:59:06
 * @LastEditors: Xujianchen
 * @LastEditTime: 2024-11-02 15:56:34
 * @Description: 路由守卫
 */
import {
  REDIRECT_PATH,
  LAYOUT_NAME,
  LOGIN_NAME,
  ROUTE_WHITE_LIST,
} from '@/const/router'
import { basicRoutes, notfoundRoute } from './routes/basic'
import { generateRouter, getDynamicMenus, flatRoutes } from './utils'
import useUserStore from '@/store/user'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'

NProgress.configure({
  easing: 'ease',
  speed: 500, // 递增进度条的速度
  showSpinner: true, // 是否显示加载ico
  trickleSpeed: 200, // 自动递增间隔
  minimum: 0.3, // 初始化时的最小百分比
})

let isLoadRouter = false
let routesNotFound = () => {}

export default function createRouterGuard(router) {
  router.beforeEach(async (to, from, next) => {
    const token = useUserStore().token
    document.title = to.meta.title
    NProgress.start()

    if (to.path === `/${LOGIN_NAME}`) {
      if (token) {
        next({ path: REDIRECT_PATH })
        return false
      }
      router.addRoute(basicRoutes[0])
      routesNotFound()

      isLoadRouter = false
      next()
      return false
    }

    if (basicRoutes.findIndex((r) => r.path === to.path) >= 0) {
      next()
      return false
    }

    if (ROUTE_WHITE_LIST.includes(to.path)) {
      next()
      return false
    }

    // 未登录拦截
    if (!token) {
      next(`/${LOGIN_NAME}`)
      return false
    }

    // 整页路由处理
    if (to.meta.fullPage) {
      to.matched = [to.matched[to.matched.length - 1]]
    }

    // 加载动态/静态路由
    if (!isLoadRouter) {
      try {
        const menus = await getDynamicMenus()
        let dynamicRouter = generateRouter(menus)
        dynamicRouter = flatRoutes(dynamicRouter)
        dynamicRouter.forEach((item) => router.addRoute(LAYOUT_NAME, item))
        routesNotFound = router.addRoute(notfoundRoute)
        if (!to.matched.length) {
          router.push(to.fullPath)
        }
        isLoadRouter = true
      } catch (error) {
        router.replace('error')
      }
    }
    next()
  })

  router.afterEach(() => NProgress.done())

  router.onError((error) => {
    NProgress.done()
    console.error('路由错误：', error)
  })
}
