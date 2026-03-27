import type { CSSProperties } from 'vue'
import type { IconType } from '@/stores/types/config'

// 特殊路由类型
export const ExternalRouteType = {
  Iframe: 'iframe',
  Link: 'link',
} as const

// 组件类型
export type ComponentType = Component | Promise<Component> | string | Function

// 外部路由类型
export type ExternalRoute = (typeof ExternalRouteType)[keyof typeof ExternalRouteType]

export type RouterMode = 'hash' | 'history'

export interface RouteMetaBadge {
  isDot?: boolean
  value?: string
  type?: 'primary' | 'success' | 'warning' | 'error' | 'info'
  color?: string
  badgeStyle?: CSSProperties | null
}

export interface RouteMeta extends Record<PropertyKey, unknown> {
  title?: string // 页面标题
  icon?: string | null | undefined // 菜单图标
  iconType?: IconType // 图标类型
  iconSize?: number // 图标大小
  type?: ExternalRoute // 路由类型
  url?: string // 路由地址（外部路由需要）
  isAffix?: boolean // 是否固定在标签页
  hidden?: boolean // 是否隐藏
  isKeepAlive?: boolean // 是否缓存
  fullPage?: boolean // 是否全屏
  hiddenBreadcrumb?: boolean // 是否隐藏面包屑
  breadcrumb?: any[] // 面包屑
  badge?: RouteMetaBadge | null // 菜单徽章
}

export interface RouteItem {
  path?: string // 路由路径
  name?: string // 路由名称
  component?: ComponentType // 组件
  redirect?: string // 重定向地址
  children?: RouteItem[] | null | [] // 子路由
  meta?: RouteMeta // 路由元信息
}

export interface RouteBreadcrumbItem {
  path: string
  name?: string
  meta?: RouteMeta
  type?: IconType
}
