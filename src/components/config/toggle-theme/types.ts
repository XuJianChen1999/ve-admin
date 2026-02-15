import type { ThemeType, IconType } from '@/stores/types/config'

export const ToggleBtnTypeMap = {
  Switch: 'switch',
  Button: 'button',
  Icon: 'icon',
} as const

export type ToggleThemeBtnType = (typeof ToggleBtnTypeMap)[keyof typeof ToggleBtnTypeMap]

export interface ToggleThemeProps {
  type?: ToggleThemeBtnType // 展示类型：el-switch、el-button、el-icon
  lightIcon?: string // 亮色图标
  darkIcon?: string // 暗色图标
  iconSize?: number // 图标大小
  lightIconType?: IconType
  darkIconType?: IconType
}

export interface ToggleThemeEmits {
  (e: 'change', theme: ThemeType): void
}
