import { getUser } from '@/app/storage'
import apiMenu from './routes/index'

const modules = import.meta.glob('./../views/**/*.vue')
const otherModules = {
  404: () => import('../views/exception/notfound.vue'),
  empty: () => import('../views/exception/empty.vue'),
}

// 懒加载引入组件
export function lazyLoadComponent(component) {
  if (component) {
    for (const path in modules) {
      const dir = path.split('views')[1].split('.vue')[0]
      if (dir === component || dir === component + '/index') {
        return () => modules[path]()
      }
    }
  }
  return otherModules['empty']
}

// 过滤树
export function treeFilter(tree, fn) {
  return tree
    .map((node) => ({ ...node }))
    .filter((node) => {
      node.children = node.children && treeFilter(node.children, fn)
      return fn(node) || (node.children && node.children.length)
    })
}

// 路由扁平化
export function flatRoutes(routes, breadcrumb = []) {
  let result = []
  routes.forEach((route) => {
    const tmp = { ...route }
    if (tmp.children) {
      let childrenBreadcrumb = [...breadcrumb]
      childrenBreadcrumb.push(route)
      let tmpRoute = { ...route }
      tmpRoute.meta.breadcrumb = childrenBreadcrumb
      delete tmpRoute.children
      result.push(tmpRoute)
      let childrenRoutes = flatRoutes(tmp.children, childrenBreadcrumb)
      childrenRoutes.map((item) => result.push(item))
    } else {
      let tmpBreadcrumb = [...breadcrumb]
      tmpBreadcrumb.push(tmp)
      tmp.meta.breadcrumb = tmpBreadcrumb
      result.push(tmp)
    }
  })

  return result
}

// 生成路由
export function generateRouter(routes) {
  const result = []

  routes.forEach((item) => {
    item.meta = item.meta ? item.meta : {}
    // 处理外部链接特殊路由
    if (item.meta.type === 'iframe') {
      item.meta.url = item.path
      item.path = `/iframe/${item.name}`
    }

    // MAP转路由对象
    const route = {
      path: item.path,
      name: item.name,
      meta: {
        ...item.meta,
        showTitle: item.meta?.showTitle || true,
        isSubMenu: item?.children ? true : false,
      },
      redirect: item.redirect ? item.redirect : '',
      children: item.children ? generateRouter(item.children) : null,
      component: lazyLoadComponent(item.component),
    }
    result.push(route)
  })

  return result
}

// 转换外部链接的路由
export function filterUrl(map) {
  let result = []
  map &&
    map.forEach((item) => {
      item.meta = item.meta ? item.meta : {}
      // 处理隐藏
      if (item.meta.hidden) return false
      // 处理https
      if (item.meta.type === 'iframe') {
        item.path = `/iframe/${item.name}`
      }
      // 递归循环
      if (item.children && item.children.length > 0) {
        item.children = filterUrl(item.children)
      }
      result.push(item)
    })

  return result
}

// 处理动态路由菜单
export function getDynamicMenus() {
  const userInfo = getUser()
  const userMenu = treeFilter([], (node) => {
    return node.meta.role
      ? node.meta.role.filter((item) => userInfo.role.indexOf(item) > -1).length > 0
      : true
  })
  const menu = [...userMenu, ...apiMenu]

  return menu
}

// 处理children
export function processChildren(children, moduleName) {
  if (!children.length) return children

  return children.map((item) => {
    const baseName = item?.baseName
    return {
      path: item?.meta?.type === 'link' ? item.path : `/${moduleName}/${baseName || item?.path}`,
      name: `${moduleName}-${baseName || item?.name}`,
      component: `/${moduleName}/${baseName || item?.component}`,
      meta: {
        title: item.title,
        moduleName,
        ...item?.meta,
      },
      children: item?.children
        ? processChildren(item.children, `${moduleName}/${item.baseName || item.path}`)
        : null,
    }
  })
}
