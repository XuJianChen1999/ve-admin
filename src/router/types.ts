import { IconType } from '@/constant'

// 特殊路由类型
export const ExternalRouteType = {
  Iframe: 'iframe',
  Link: 'link',
} as const

// 组件类型
export type ComponentType = Component | Promise<Component> | string | Function

// 外部路由类型
export type ExternalRouteType = (typeof ExternalRouteType)[keyof typeof ExternalRouteType]

// icon类型
export type RouteIconType = (typeof IconType)[keyof typeof IconType]
