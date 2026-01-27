/*
 * @Author: Xujianchen
 * @Date: 2026-01-12 15:10:02
 * @LastEditTime: 2026-01-27 11:53:52
 * @LastEditors: Xujianchen
 * @Description: 全局配置
 */
export const baseName: string = 'vue-admin-ts'
// export const PRIMARY_COLOR: string = '#0d53ff'

// 主题相关
export const ThemeKeys = {
  LightKey: 'light',
  DarkKey: 'dark',
  PrimaryColorKey: 'primaryColor',
  ThemeKey: 'theme',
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
