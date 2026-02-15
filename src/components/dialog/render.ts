import { IconTypeMap } from '@/constant'
<<<<<<< HEAD
import type { IconType } from '@/stores/types/config'
import type { DialogProps } from './types'
=======
import type { IconType } from '@/stores/interface/config'
import type { DialogProps } from './interface'
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425

interface RenderContext {
  props: DialogProps
  attrs: any
  slots: Record<string, Slot | undefined>
  state: {
    isFullscreen: Ref<boolean>
  }
  methods: {
    close: () => void
  }
  components: {
    ElScrollbar: Component
    ElButton: Component
    Icon: Component
  }
}

const RenderIconButton = (
  iconName: string,
  onClick: () => void,
  components: RenderContext['components'],
  iconType: IconType = IconTypeMap.ElIcon
) => {
  return h(
    'div',
    {
      class: 'icon-box',
      onClick: onClick,
    },
    [h(components.Icon, { name: iconName, type: iconType })]
  )
}

// 渲染头部
export const RenderHeader = (ctx: RenderContext) => {
  const { slots, attrs, props, state, methods, components } = ctx
  const titleNode = slots.header
    ? slots.header()
    : h('span', { class: 'dialog-header__title' }, attrs.title as string)

  const buttonsNode = h('div', { class: 'dialog-header__btns' }, [
    props.showFullscreen &&
      RenderIconButton(
        state.isFullscreen.value ? 'fullscreen-exit' : 'fullscreen',
        () => (state.isFullscreen.value = !state.isFullscreen.value),
        components,
        IconTypeMap.Svg
      ),
    props.closeable && RenderIconButton('Close', methods.close, components),
  ])

  return h('div', { class: 'dialog-header' }, [titleNode, buttonsNode])
}

// 渲染内容
export const RenderBody = (ctx: any, contentRef: Ref<HTMLElement | null>) => {
  const { slots, props, state, components } = ctx
  const isFull = state.isFullscreen.value
  const slotContent = h(
    'div',
    {
      ref: contentRef,
      class: 'dialog-body__measure',
      style: isFull ? { minHeight: '100%' } : {},
    },
    slots.default?.()
  )
  if (!props.scrollable) return slotContent

  // 全屏模式：强制高度 100%
  if (isFull) {
    return h(
      components.ElScrollbar,
      {
        height: '100%',
        class: ['dialog-scrollbar', 'dialog-fullscreen'],
      },
      { default: () => slotContent }
    )
  }

  return h(
    components.ElScrollbar,
    {
      maxHeight: props.height,
      noresize: true,
    },
    { default: () => slotContent }
  )
}

// 渲染底部
export const RenderFooter = (ctx: RenderContext) => {
  const { slots, props, methods, components } = ctx
  if (!props.showFooter) return null

  return slots.footer
    ? slots.footer()
    : h(components.ElButton, { onClick: methods.close }, { default: () => props.cancelText })
}
