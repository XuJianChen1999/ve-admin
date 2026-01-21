import { ElDialog } from 'element-plus'

export interface DialogProps {
  fullscreen?: boolean // 是否全屏
  showFullscreen?: boolean // 是否显示全屏按钮
  scrollable?: boolean // 是否可滚动
  closeable?: boolean // 是否显示关闭按钮
  showFooter?: boolean // 是否显示底部按钮
  blur?: boolean // 是否模糊背景
  followConfigBlur?: boolean // 是否跟随配置模糊背景
  modalClass?: string // 自定义弹窗类名
  height?: string | number // 弹窗最大可滚动高度
  cancelText?: string // 取消按钮文本
}

export interface DialogEmits {
  (e: 'close'): void
  (e: 'closed'): void
  (e: 'close-auto-focus'): void
  (e: 'open'): void
  (e: 'opened'): void
  (e: 'open-auto-focus'): void
}

export type DialogExpose = {
  isFullscreen: Ref<boolean>
  close: () => void
}

export type DialogInstance = DialogExpose & ComponentPublicInstance<InstanceType<typeof ElDialog>>
