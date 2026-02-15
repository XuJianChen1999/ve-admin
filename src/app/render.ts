import type { CSSProperties } from 'vue'
import type { MessageOptions } from 'element-plus'
import type { IconType } from '@/stores/types/config'
import { IconTypeMap } from '@/constant'

export interface RenderMessageOptions extends MessageOptions {
  closeIcon?: string | VNode | Component | (() => VNode)
  closeIconType?: IconType
  loading?: boolean
  lightMode?: boolean
  closeable?: boolean
  close?: () => void
}

export interface IconOptions {
  name: string
  type?: IconType
  size?: number
  class?: string
  style?: CSSProperties
}

const IconComp = markRaw(defineAsyncComponent(() => import('@/components/icon/index.vue')))

/* 渲染图标 */
export const renderIcon = (options: IconOptions) => {
  const { name, type = IconTypeMap.ElIcon, size = 18, class: iconClass = '', style = {} } = options

  return h(IconComp, { name, type, size, class: iconClass, style })
}

export const renderIconBox = (options: IconOptions) => {
  return h('div', { class: 'icon-box' }, [renderIcon(options)])
}

/* 渲染close message content */
export const renderCloseMsgContent = (text: string, onClose: () => void) => {
  return h('div', { class: 'close-message__content flex' }, [
    h('div', { class: 'close-message__text' }, text),
    // 自定义关闭按钮
    h(
      renderIconBox({
        name: 'close',
        size: 12,
      }),
      {
        class: 'close-message__icon',
        onClick: () => {
          onClose && onClose()
        },
      }
    ),
  ])
}

/* 渲染loading图标 */
export const renderSpinIcon = () => {
  return h(
    renderIcon({
      name: 'loading',
      type: IconTypeMap.Svg,
      size: 14,
    }),
    {
      class: 'loading',
    }
  )
}
