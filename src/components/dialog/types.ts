/*
 * @Author: Xujianchen
 * @Date: 2026-01-21 22:02:56
 * @LastEditTime: 2026-02-10 17:11:59
 * @LastEditors: Xujianchen
 * @Description:
 */
import type { ElDialog, DialogInstance as ElDialogInstance } from 'element-plus'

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

export interface DialogExpose extends ElDialogInstance {
  isFullscreen: Ref<boolean>
  close: () => void
}

export type DialogInstance = DialogExpose & ComponentPublicInstance<InstanceType<typeof ElDialog>>
