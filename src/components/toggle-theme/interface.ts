import type { ThemeType } from '@/stores/interface/config'
import type { RouteIconType } from '@/router/types'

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
  lightIconType?: RouteIconType
  darkIconType?: RouteIconType
}

export interface ToggleThemeEmits {
  (e: 'change', theme: ThemeType): void
}
