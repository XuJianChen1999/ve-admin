<<<<<<< HEAD
import type { IconType } from '@/stores/types/config'

=======
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
// 特殊路由类型
export const ExternalRouteType = {
  Iframe: 'iframe',
  Link: 'link',
} as const

// 组件类型
export type ComponentType = Component | Promise<Component> | string | Function

// 外部路由类型
export type ExternalRouteType = (typeof ExternalRouteType)[keyof typeof ExternalRouteType]
<<<<<<< HEAD

export type RouterMode = 'hash' | 'history'

export interface RouteMeta extends Record<PropertyKey, unknown> {
  // 页面标题
  title?: string
  // 菜单图标
  icon?: string | null | undefined
  // 图标类型
  iconType?: IconType
  // 图标大小
  iconSize?: number
  // 路由类型
  type?: ExternalRouteType
  // 路由地址（外部路由需要）
  url?: string
  // 是否固定在标签页
  isAffix?: boolean
  // 是否隐藏
  hidden?: boolean
  // 是否缓存
  isKeepAlive?: boolean
  // 是否全屏
  fullPage?: boolean
  // 是否隐藏面包屑
  hiddenBreadcrumb?: boolean
  // 面包屑
  breadcrumb?: any[]
}

export interface RouteItem {
  // 路由路径
  path?: string
  // 路由名称
  name?: string
  // 组件
  component?: ComponentType
  // 重定向地址
  redirect?: string
  // 子路由
  children?: RouteItem[] | null | []
  // 路由元信息
  meta?: RouteMeta
}

export interface RouteBreadcrumbItem {
  path: string
  name?: string
  meta?: RouteMeta
  type?: IconType
}
=======
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
