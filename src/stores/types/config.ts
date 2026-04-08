import { SupportLanguages, Layouts, IconTypeMap, TransitionName, Themes } from '@/constant'

export type ThemeType = (typeof Themes)[keyof typeof Themes]

export type LayoutsType = (typeof Layouts)[keyof typeof Layouts]

export type IconType = (typeof IconTypeMap)[keyof typeof IconTypeMap]

export type ComponentSize = 'default' | 'small' | 'large'

export type SupportLanguagesType = (typeof SupportLanguages)[keyof typeof SupportLanguages]

export type TransitionNameType = typeof TransitionName[keyof typeof TransitionName]

export interface BaseConfigState {
  // 主色
  primaryColor: string
  // 主题
  theme: ThemeType
  // 组件大小
  size: ComponentSize
  // 组件圆角大小
  componentRadius: number
  // 语言
  lang: SupportLanguagesType
  // 路由切换动画
  transitionName: TransitionNameType
  // 布局
  layout: LayoutsType
  // aside宽度
  asideWidth: number
  // el-message最大显示条数
  maxMessageCount: number
  // el-menu是否开启手风琴模式
  accordionMode: boolean
  // 内容是否全屏
  contentFullScreen: boolean
  // 是否折叠侧边栏
  collapsed: boolean
  // 弱色模式
  isWeakMode: boolean
  // 灰色模式
  isGreyMode: boolean
  // 是否显示页脚(目前无footer区域)
  footerVisible: boolean
  // 是否显示tabs-view
  tabsViewVisible: boolean
  // 是否显示面包屑
  breadcrumbVisible: boolean
  // element-plus相关弹出层组件是否开启背景模糊
  isBlur: boolean
  // aside是否开启深色模式
  isDarkAside: boolean
}

export interface ConfigState {
  config: Ref<BaseConfigState>
  isMobile: Ref<boolean>
  isDark: ComputedRef<boolean>
  isEn: ComputedRef<boolean>
  popperEffect: ComputedRef<ThemeType>
  setConfig: <K extends keyof BaseConfigState>(
    key: K,
    value: BaseConfigState[K],
    event?: MouseEvent
  ) => void
  setIsMobile: (val: boolean) => void
  resetConfig: (event?: MouseEvent) => void
  addBlurClass: (val: boolean) => void
  setLanguage: (lang: SupportLanguagesType) => Promise<void>
}

export type EffectMapType = {
  [K in keyof BaseConfigState]?: (value: BaseConfigState[K], event?: MouseEvent) => void
}
