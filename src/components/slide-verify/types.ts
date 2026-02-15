import type { IconType } from '@/stores/types/config'

export interface SlideVerifyProps {
  width?: number // 组件宽度
  height?: number // 组件高度
  text?: string // 验证文本
  successText?: string // 验证通过文本
  background?: string // 组件背景颜色
  progressBg?: string // 进度条背景颜色
  completedBg?: string // 验证通过背景颜色
  circle?: boolean // 是否使用圆形滑块
  radius?: string // 滑块圆角半径
  handlerIcon?: string // 滑块图标
  successIcon?: string // 验证通过图标
  handlerIconType?: IconType // 滑块图标类型
  successIconType?: IconType // 验证通过图标类型
  handlerBg?: string // 滑块背景颜色
  textSize?: string // 验证文本字体大小
  textColor?: string // 验证文本字体颜色
}

export interface SlideVerifyImgProps extends SlideVerifyProps {
  imgSrc?: string
  barWidth?: number
  barHeight?: number
  barRadius?: number
  showRefresh?: boolean
  refreshIcon?: string
  showTips?: boolean
  successTip?: string
  failTip?: string
  diffWidth?: number
}

export interface SlideVerifyEmits {
  (e: 'move'): void
  (e: 'fail'): void
  (e: 'success'): void
}

export interface SlideVerifyImgEmits extends SlideVerifyEmits {
  (e: 'refresh'): void
}
