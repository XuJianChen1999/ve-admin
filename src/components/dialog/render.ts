import { IconTypeMap } from '@/constant'
import type { IconType } from '@/stores/interface/config'
import type { DialogProps } from './interface'

interface RenderContext {
  props: DialogProps
  attrs: any
  slots: Record<string, Slot | undefined>
  state: {
    isFullscreen: Ref<boolean>
    actualHeight: Ref<number>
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
export const RenderBody = (ctx: RenderContext, contentRef: Ref<HTMLElement | null>) => {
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

  // 全屏内容区自动填充整个弹窗剩余高度
  if (isFull) {
    return h(
      components.ElScrollbar,
      {
        height: isFull
          ? '100%'
          : state.actualHeight.value > parseFloat(props.height as string)
            ? props.height
            : 'auto',
        maxHeight: isFull ? 'none' : props.height,
        class: ['dialog-scrollbar', isFull ? 'dialog-fullscreen' : ''],
      },
      {
        default: () => slotContent,
      }
    )
  }

  const limitHeight = parseFloat(props.height as string)
  if (!limitHeight || props.height === 'auto') return slotContent

  const shouldScroll = state.actualHeight.value > limitHeight
  return h(
    components.ElScrollbar,
    {
      height: shouldScroll ? props.height : 'auto',
      maxHeight: props.height,
      noresize: true,
    },
    {
      default: () => slotContent,
    }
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
