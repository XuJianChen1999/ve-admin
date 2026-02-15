import type { IconType } from '@/stores/types/config'
import type { MessageOptions, MessageHandler, MessageType as ElMessageType } from 'element-plus'
import { ElMessageBox, ElMessage } from 'element-plus'
import { renderIconBox } from '@/app/render'
import { renderCloseMsgContent, renderSpinIcon } from './render'

export type MessageType = ElMessageType
export type MessageFunction = (text: string, options?: RenderMessageOptions) => MessageHandler

export interface RenderMessageOptions extends MessageOptions {
  closeIcon?: string | VNode | Component | (() => VNode)
  closeIconType?: IconType
  radius?: number
  loading?: boolean
  lightMode?: boolean
  closeable?: boolean
  close?: () => void
}

interface MessageExport extends MessageFunction {
  success: MessageFunction
  warning: MessageFunction
  info: MessageFunction
  error: MessageFunction
  primary: MessageFunction
}

const closeIcon = defineComponent({
  setup() {
    return () => renderIconBox({ name: 'close' })
  },
})
const types = ['info', 'success', 'primary', 'warning', 'error'] as const

// 确认消息弹窗
export const messageConfirm = (title: string, content: string, options: any = {}) => {
  return new Promise((resolve, reject) => {
    const { confirmButtonText = '确定', cancelButtonText = '取消', type = 'warning' } = options

    ElMessageBox.confirm(title, content, {
      confirmButtonText,
      cancelButtonText,
      type,
      closeIcon: h(closeIcon),
      ...options,
    })
      .then(() => {
        resolve('confirm')
      })
      .catch(() => {
        reject('cancel')
      })
  })
}

// message消息提示
export const message = ((message: string, options: RenderMessageOptions = {}) => {
  const {
    closeable = false,
    loading = false,
    lightMode = false,
    radius = 8,
    icon,
    customClass = '',
    close: onCloseCallback,
    ...restOptions
  } = options
  const rVal = radius !== undefined ? Math.round(Number(radius)) : null
  const radiusClass = rVal !== null ? `msg-r-${rVal}` : ''
  const classList = [
    lightMode ? 'light-message' : '',
    closeable ? 'close-message' : '',
    radiusClass,
    customClass,
  ]
    .filter(Boolean)
    .join(' ')
  let instance: MessageHandler
  const handleClose = () => {
    onCloseCallback?.()
    instance?.close()
  }
  const config = {
    ...restOptions,
    showClose: false,
    customClass: classList,
    icon: loading ? renderSpinIcon() : icon,
    message: closeable ? renderCloseMsgContent(message, handleClose) : message,
  }
  instance = ElMessage(config)

  return instance
}) as MessageExport

types.forEach((type) => {
  message[type] = (text: string, options = {}) => {
    return message(text, { ...options, type })
  }
})
