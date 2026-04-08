/*
 * @Author: Xujianchen
 * @Date: 2026-01-12 15:10:02
 * @LastEditTime: 2026-04-08 21:03:34
 * @LastEditors: Xujianchen
 * @Description: 全局配置
 */
export const baseName: string = 'VE Admin'

// 主题相关
export const Themes = {
  Light: 'light',
  Dark: 'dark',
} as const

// 布局类型
export const Layouts = {
  Default: 'default',
  Columns: 'columns',
  Classic: 'classic',
  Horizontal: 'horizontal',
} as const

// icon类型
export const IconTypeMap = {
  ElIcon: 'el-icon',
  Svg: 'svg',
} as const

// 语言类型
export const SupportLanguages = {
  Zh: 'zh',
  En: 'en',
} as const


// 路由切换动画
export const TransitionName = {
  SlideRight: 'slide-right',
  Opacity: 'opacity',
} as const