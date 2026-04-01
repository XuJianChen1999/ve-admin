import type { RouteRecordRaw, RouteComponent } from 'vue-router'
import type { RouteItem } from '@/router/types'
import type { ComponentType } from '@/router/types'
import { isString } from '@/utils/type'
import { LAYOUT_NAME, ERROR_NAME } from '@/constant/router'
import { useAuthStore } from '@/stores/modules/auth'
import router from '@/router'

const modules = import.meta.glob('@/views/**/*.vue')
const componentMap = Object.keys(modules).reduce(
  (acc, path) => {
    const key = path.split('views')[1]?.replace('.vue', '')
    if (key) {
      acc[key] = modules[path]
      if (key.endsWith('/index')) {
        const baseKey = key.replace(/\/index$/, '')
        acc[baseKey] = modules[path]
      }
    }
    return acc
  },
  {} as Record<string, any>
)

// 动态加载组件
export const lazyLoadComponent = (component: ComponentType): (() => Promise<RouteComponent>) => {
  const componentPath =
    isString(component) && !component.startsWith('/') ? `/${component}` : (component as string)

  return componentMap[componentPath] ?? (() => import('@/views/exception/empty.vue'))
}

// 初始化动态路由
export const initDynamicRouter = async () => {
  const authStore = useAuthStore()
  try {
    const menus = await authStore.getMenuList()
    let dynamicRouter = generateRouter(menus)
    dynamicRouter = flatRoutes(dynamicRouter)
    dynamicRouter.forEach((item) => router.addRoute(LAYOUT_NAME, item))
    authStore.setRoutesReady(true)
  } catch (error) {
    console.error('router error:', error)
    router.replace(ERROR_NAME)
  }
}

// 扁平化路由
export const flatRoutes = (
  routes: RouteRecordRaw[],
  breadcrumb: RouteRecordRaw[] = []
): RouteRecordRaw[] => {
  return routes.flatMap((route: RouteRecordRaw) => {
    const currentBreadcrumb = [...breadcrumb, route]
    const { children, ...routeWithoutChildren } = route
    const flattenedRoute = {
      ...routeWithoutChildren,
      meta: {
        ...(route.meta || {}),
        breadcrumb: currentBreadcrumb,
      },
    } as RouteRecordRaw

    // 有子路由就递归处理；否则只返回当前节点
    return children?.length
      ? [flattenedRoute, ...flatRoutes(children, currentBreadcrumb)]
      : [flattenedRoute]
  })
}

export const generateRouter = (routes: RouteItem[]): RouteRecordRaw[] => {
  return routes.map(
    ({ component, children, redirect, ...rest }) =>
      ({
        ...rest,
        // 确保 meta 至少是一个空对象
        meta: rest.meta ?? {},
        // 只有在存在时才赋值，避免空字符串导致的重定向循环
        ...(redirect && { redirect }),
        // 递归处理子路由，仅在有子节点时进行
        children: children?.length ? generateRouter(children) : undefined,
        // 动态加载组件逻辑
        component: component ? lazyLoadComponent(component) : undefined,
      }) as RouteRecordRaw
  )
}
